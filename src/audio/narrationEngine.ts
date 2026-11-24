import type { Language } from '../spec/types';
import { estimateSpeechDurationSec, splitIntoSentences } from '../tour/tourStops';

export interface SpeakOptions {
  lang: Language;
  rate: number;
  voiceURI?: string | null;
  muted: boolean;
  onProgress: (fraction: number, sentenceIndex: number) => void;
  onEnd: () => void;
}

function voiceScore(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;
  if (name.includes('natural') || name.includes('neural')) score += 40;
  if (name.includes('google') || name.includes('microsoft') || name.includes('apple')) score += 20;
  if (v.default) score += 10;
  if (!v.localService) score += 5;
  return score;
}

export function getAvailableVoices(lang: Language): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const prefix = lang === 'ko' ? 'ko' : 'en';
  const voices = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith(prefix));
  return voices.sort((a, b) => voiceScore(b) - voiceScore(a));
}

export class NarrationEngine {
  private sessionId = 0;
  private timerId: number | null = null;
  private safetyTimeoutId: number | null = null;
  private paused = false;
  private activeOptions: SpeakOptions | null = null;
  private sentences: string[] = [];
  private currentSentenceIdx = 0;
  private totalDurationMs = 10000;
  private elapsedMs = 0;
  private lastTickMs = 0;
  private usingSpeech = false;

  public speak(text: string, options: SpeakOptions): void {
    this.stop();
    const mySession = ++this.sessionId;
    this.paused = false;
    this.activeOptions = options;
    this.sentences = splitIntoSentences(text);
    this.currentSentenceIdx = 0;
    this.totalDurationMs = estimateSpeechDurationSec(text, options.lang, options.rate) * 1000;
    this.elapsedMs = 0;
    this.lastTickMs = performance.now();

    const canSpeak =
      !options.muted &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined' &&
      this.sentences.length > 0 &&
      window.speechSynthesis.getVoices().length > 0;

    this.usingSpeech = canSpeak;

    this.startProgressTicker(mySession);

    if (canSpeak) {
      this.speakSentence(mySession, 0);
    }
  }

  public pause(): void {
    if (this.paused) return;
    this.paused = true;
    this.clearTicker();
    this.clearSafetyTimeout();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speech cancellation errors on unsupported hosts
      }
    }
  }

  public resume(): void {
    if (!this.paused || !this.activeOptions) return;
    const mySession = this.sessionId;
    this.paused = false;
    this.lastTickMs = performance.now();
    this.startProgressTicker(mySession);

    const opts = this.activeOptions;
    const canSpeak =
      !opts.muted &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined' &&
      window.speechSynthesis.getVoices().length > 0 &&
      this.currentSentenceIdx < this.sentences.length;

    this.usingSpeech = canSpeak;
    if (canSpeak) {
      this.speakSentence(mySession, this.currentSentenceIdx);
    }
  }

  public stop(): void {
    this.sessionId += 1;
    this.paused = false;
    this.activeOptions = null;
    this.clearTicker();
    this.clearSafetyTimeout();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private clearTicker(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private clearSafetyTimeout(): void {
    if (this.safetyTimeoutId !== null) {
      window.clearTimeout(this.safetyTimeoutId);
      this.safetyTimeoutId = null;
    }
  }

  private startProgressTicker(mySession: number): void {
    this.clearTicker();
    this.timerId = window.setInterval(() => {
      if (mySession !== this.sessionId || this.paused || !this.activeOptions) return;

      const now = performance.now();
      const dt = Math.max(0, Math.min(250, now - this.lastTickMs));
      this.lastTickMs = now;
      this.elapsedMs += dt;

      const rawFraction = Math.min(1, this.elapsedMs / this.totalDurationMs);
      // While real TTS is actively speaking, hold slightly shy of 1.0 until speech completes
      const reportedFraction = this.usingSpeech ? Math.min(0.97, rawFraction) : rawFraction;
      const estimatedIdx = Math.min(
        Math.max(0, this.sentences.length - 1),
        Math.floor(reportedFraction * this.sentences.length),
      );
      const sentenceIdx = this.usingSpeech ? this.currentSentenceIdx : estimatedIdx;
      this.activeOptions.onProgress(reportedFraction, sentenceIdx);

      if (!this.usingSpeech && rawFraction >= 1) {
        this.finish(mySession);
      }
    }, 80);
  }

  private speakSentence(mySession: number, index: number): void {
    if (mySession !== this.sessionId || this.paused || !this.activeOptions) return;

    const sentence = this.sentences[index];
    if (!sentence) {
      this.finish(mySession);
      return;
    }

    this.currentSentenceIdx = index;
    const opts = this.activeOptions;
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = opts.lang === 'ko' ? 'ko-KR' : 'en-US';
    utterance.rate = opts.rate;

    const voices = getAvailableVoices(opts.lang);
    const matched = opts.voiceURI ? voices.find((v) => v.voiceURI === opts.voiceURI) : voices[0];
    if (matched) {
      utterance.voice = matched;
    }

    const sentenceEstMs = estimateSpeechDurationSec(sentence, opts.lang, opts.rate) * 1000 + 3500;
    this.clearSafetyTimeout();
    this.safetyTimeoutId = window.setTimeout(() => {
      if (mySession !== this.sessionId || this.paused) return;
      this.speakSentence(mySession, index + 1);
    }, sentenceEstMs);

    utterance.onend = () => {
      this.clearSafetyTimeout();
      if (mySession !== this.sessionId || this.paused) return;
      this.speakSentence(mySession, index + 1);
    };

    utterance.onerror = () => {
      this.clearSafetyTimeout();
      if (mySession !== this.sessionId || this.paused) return;
      // Gracefully fall back to timer-driven progression if TTS fails
      this.usingSpeech = false;
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      this.clearSafetyTimeout();
      this.usingSpeech = false;
    }
  }

  private finish(mySession: number): void {
    if (mySession !== this.sessionId) return;
    const opts = this.activeOptions;
    this.stop();
    if (opts) {
      opts.onProgress(1, Math.max(0, this.sentences.length - 1));
      opts.onEnd();
    }
  }
}
