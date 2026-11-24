import type { AmbientProfile } from '../tour/tourStops';

const BASE_MASTER_GAIN = 0.16;

interface ProfileParams {
  filterType: BiquadFilterType;
  freqHz: number;
  q: number;
  noiseGain: number;
  padGain: number;
}

const PROFILE_PARAMS: Record<AmbientProfile, ProfileParams> = {
  'mountain-wind': {
    filterType: 'bandpass',
    freqHz: 440,
    q: 0.9,
    noiseGain: 0.55,
    padGain: 0.06,
  },
  'courtyard-stone': {
    filterType: 'lowpass',
    freqHz: 290,
    q: 0.7,
    noiseGain: 0.35,
    padGain: 0.08,
  },
  'sanctuary-stillness': {
    filterType: 'lowpass',
    freqHz: 210,
    q: 0.6,
    noiseGain: 0.22,
    padGain: 0.18,
  },
  'flowing-water': {
    filterType: 'bandpass',
    freqHz: 880,
    q: 1.4,
    noiseGain: 0.72,
    padGain: 0.07,
  },
};

export class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private muted = false;

  public start(profile: AmbientProfile, muted: boolean): void {
    this.muted = muted;

    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {
        // Autoplay policy may keep suspended until gesture
      });
    }

    this.applyProfile(profile);
    this.applyMute(muted);
  }

  public setProfile(profile: AmbientProfile): void {
    if (!this.ctx) return;
    this.applyProfile(profile);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!this.ctx) return;
    this.applyMute(muted);
  }

  public playTransitionChime(): void {
    if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  public dispose(): void {
    try {
      this.noiseSource?.stop();
      this.osc1?.stop();
      this.osc2?.stop();
      if (this.ctx && this.ctx.state !== 'closed') {
        void this.ctx.close();
      }
    } catch {
      // Ignore Web Audio cleanup errors
    } finally {
      this.ctx = null;
      this.masterGain = null;
      this.noiseFilter = null;
      this.noiseGain = null;
      this.padGain = null;
      this.noiseSource = null;
      this.osc1 = null;
      this.osc2 = null;
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    if (typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = this.muted ? 0 : BASE_MASTER_GAIN;
      masterGain.connect(ctx.destination);

      // 3-second gentle pink-filtered noise loop
      const length = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.06;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 440;
      noiseFilter.Q.value = 0.9;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.5;

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      noiseSource.start();

      // Subtle warm architectural fifth pad (D3 + A3)
      const padGain = ctx.createGain();
      padGain.gain.value = 0.06;
      padGain.connect(masterGain);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 146.83; // D3
      osc1.connect(padGain);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 220.0; // A3
      const osc2Filter = ctx.createBiquadFilter();
      osc2Filter.type = 'lowpass';
      osc2Filter.frequency.value = 360;
      const osc2SubGain = ctx.createGain();
      osc2SubGain.gain.value = 0.35;
      osc2.connect(osc2Filter);
      osc2Filter.connect(osc2SubGain);
      osc2SubGain.connect(padGain);
      osc2.start();

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.noiseFilter = noiseFilter;
      this.noiseGain = noiseGain;
      this.padGain = padGain;
      this.noiseSource = noiseSource;
      this.osc1 = osc1;
      this.osc2 = osc2;
      return ctx;
    } catch {
      return null;
    }
  }

  private applyProfile(profile: AmbientProfile): void {
    if (!this.ctx || !this.noiseFilter || !this.noiseGain || !this.padGain) return;
    const params = PROFILE_PARAMS[profile];
    const now = this.ctx.currentTime;

    this.noiseFilter.type = params.filterType;
    this.noiseFilter.frequency.cancelScheduledValues(now);
    this.noiseFilter.frequency.setValueAtTime(this.noiseFilter.frequency.value, now);
    this.noiseFilter.frequency.linearRampToValueAtTime(params.freqHz, now + 0.8);
    this.noiseFilter.Q.setValueAtTime(params.q, now);

    this.noiseGain.gain.cancelScheduledValues(now);
    this.noiseGain.gain.setValueAtTime(this.noiseGain.gain.value, now);
    this.noiseGain.gain.linearRampToValueAtTime(params.noiseGain, now + 0.8);

    this.padGain.gain.cancelScheduledValues(now);
    this.padGain.gain.setValueAtTime(this.padGain.gain.value, now);
    this.padGain.gain.linearRampToValueAtTime(params.padGain, now + 0.8);
  }

  private applyMute(muted: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = muted ? 0 : BASE_MASTER_GAIN;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + 0.25);
  }
}
