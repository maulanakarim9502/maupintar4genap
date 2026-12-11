// MauPintar Voice Guide Manager (Audio-first with expressive Web Speech id-ID fallback)

export interface VoiceState {
  currentText: string;
  isPlaying: boolean;
  isPaused: boolean;
  queueIndex: number;
  queueLength: number;
}

type Listener = (state: VoiceState) => void;

function stripExpressionTags(text: string): string {
  return text
    .replace(/\[(ceria|jeda|semangat|antusias|tenang|lembut)\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

class MauPintarVoice {
  private audio: HTMLAudioElement | null = null;
  private queue: Array<{ text: string; audioId?: string }> = [];
  private index = 0;
  private isPlaying = false;
  private isPaused = false;
  private enabled = true;
  private speed: 'lambat' | 'normal' = 'normal';
  private listeners = new Set<Listener>();
  private lastPlayedQueue: Array<{ text: string; audioId?: string }> = [];

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  getState(): VoiceState {
    const item = this.queue[this.index] || this.lastPlayedQueue[0];
    return {
      currentText: item ? stripExpressionTags(item.text) : '',
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      queueIndex: this.index,
      queueLength: this.queue.length,
    };
  }

  private emit() {
    const snap = this.getState();
    this.listeners.forEach((fn) => fn(snap));
  }

  setConfig(enabled: boolean, speed: 'lambat' | 'normal') {
    this.enabled = enabled;
    this.speed = speed;
    if (!enabled) {
      this.stop(true);
    }
    if (this.audio) {
      this.audio.playbackRate = speed === 'lambat' ? 0.85 : 1.0;
    }
  }

  speak(items: Array<{ text: string; audioId?: string }> | string, audioId?: string) {
    const normalized =
      typeof items === 'string' ? [{ text: items, audioId }] : items.filter((i) => i.text.trim());
    if (normalized.length === 0) return;

    this.cancelPlayback();
    this.queue = normalized;
    this.lastPlayedQueue = normalized;
    this.index = 0;
    this.isPaused = false;

    if (!this.enabled) {
      // Keep subtitle text visible even when muted
      this.isPlaying = false;
      this.emit();
      return;
    }

    this.playCurrent();
  }

  private cancelPlayback() {
    if (this.audio) {
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.pause();
      this.audio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  private playCurrent() {
    if (this.index >= this.queue.length) {
      this.isPlaying = false;
      this.isPaused = false;
      this.emit();
      return;
    }
    const item = this.queue[this.index];
    const cleanText = stripExpressionTags(item.text);
    this.isPlaying = true;
    this.isPaused = false;
    this.emit();

    // Try pre-recorded Gemini TTS clip if audioId supplied
    if (item.audioId) {
      const audio = new Audio(`/audio/${item.audioId}.wav`);
      audio.playbackRate = this.speed === 'lambat' ? 0.85 : 1.0;
      this.audio = audio;
      audio.onended = () => {
        if (this.audio !== audio) return;
        this.index++;
        this.playCurrent();
      };
      audio.onerror = () => {
        if (this.audio !== audio) return;
        this.audio = null;
        this.speakWithSynthesis(cleanText);
      };
      audio.play().catch(() => {
        if (this.audio !== audio) return;
        this.audio = null;
        this.speakWithSynthesis(cleanText);
      });
    } else {
      this.speakWithSynthesis(cleanText);
    }
  }

  private speakWithSynthesis(cleanText: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.isPlaying = false;
      this.emit();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(cleanText);
      utt.lang = 'id-ID';
      utt.rate = this.speed === 'lambat' ? 0.82 : 0.96;
      utt.pitch = 1.24; // Bright, cheerful child-friendly tone

      const voices = window.speechSynthesis.getVoices();
      const idVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('id') && /google|gadis|ardi/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) utt.voice = idVoice;

      utt.onend = () => {
        if (!this.isPlaying || this.isPaused) return;
        this.index++;
        this.playCurrent();
      };
      utt.onerror = () => {
        this.isPlaying = false;
        this.isPaused = false;
        this.emit();
      };
      window.speechSynthesis.speak(utt);
    } catch {
      this.isPlaying = false;
      this.emit();
    }
  }

  togglePause() {
    if (!this.enabled) return;
    if (this.audio) {
      if (this.isPaused) {
        this.audio.play().catch(() => {});
        this.isPaused = false;
        this.isPlaying = true;
      } else {
        this.audio.pause();
        this.isPaused = true;
      }
      this.emit();
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (this.isPlaying && !this.isPaused) {
        window.speechSynthesis.pause();
        this.isPaused = true;
        this.emit();
      } else if (this.isPaused) {
        window.speechSynthesis.resume();
        this.isPaused = false;
        this.emit();
      } else if (this.lastPlayedQueue.length > 0) {
        this.replay();
      }
    }
  }

  replay() {
    if (this.lastPlayedQueue.length === 0) return;
    this.speak(this.lastPlayedQueue);
  }

  skip() {
    this.cancelPlayback();
    if (this.index + 1 < this.queue.length) {
      this.index++;
      if (this.enabled) this.playCurrent();
      else this.emit();
    } else {
      this.isPlaying = false;
      this.isPaused = false;
      this.emit();
    }
  }

  stop(keepText = true) {
    this.cancelPlayback();
    this.isPlaying = false;
    this.isPaused = false;
    if (!keepText) {
      this.queue = [];
      this.lastPlayedQueue = [];
      this.index = 0;
    }
    this.emit();
  }
}

export const voiceGuide = new MauPintarVoice();
