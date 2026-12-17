// MauPintar Instant Sticky Voice Guide Manager (Zero-delay Web Speech id-ID)

export interface VoiceState {
  currentText: string;
  isPlaying: boolean;
  isPaused: boolean;
  waitingTap: boolean;
  hasStarted: boolean;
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

function pickIndonesianVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith('id') && /google|gadis|ardi|natural/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
    voices.find((v) => v.lang.toLowerCase().includes('indones'))
  );
}

class MauPintarVoice {
  private queue: Array<{ text: string; audioId?: string }> = [];
  private index = 0;
  private isPlaying = false;
  private isPaused = false;
  private waitingTap = false;
  private hasStarted = false;
  private enabled = true;
  private speed: 'lambat' | 'normal' = 'normal';
  private listeners = new Set<Listener>();
  private lastPlayedQueue: Array<{ text: string; audioId?: string }> = [];
  private cachedVoice: SpeechSynthesisVoice | undefined;
  private gestureCheckTimer: ReturnType<typeof setTimeout> | null = null;
  private keepAliveTimer: ReturnType<typeof setInterval> | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.cachedVoice = pickIndonesianVoice();
      const handleVoices = () => {
        this.cachedVoice = pickIndonesianVoice();
      };
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', handleVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = handleVoices;
      }
    }
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  hasStartedPlayback(): boolean {
    return this.hasStarted;
  }

  getState(): VoiceState {
    const item = this.queue[this.index] || this.lastPlayedQueue[0];
    return {
      currentText: item ? stripExpressionTags(item.text) : '',
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      waitingTap: this.waitingTap,
      hasStarted: this.hasStarted,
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
    this.waitingTap = false;

    if (!this.enabled) {
      // Keep subtitle text visible even when muted
      this.isPlaying = false;
      this.emit();
      return;
    }

    this.playCurrent();
  }

  resumePendingAutoplay(): boolean {
    if (!this.enabled || this.hasStarted) return false;
    if (this.lastPlayedQueue.length === 0) return false;
    this.speak(this.lastPlayedQueue);
    return true;
  }

  private clearTimers() {
    if (this.gestureCheckTimer) {
      clearTimeout(this.gestureCheckTimer);
      this.gestureCheckTimer = null;
    }
    if (this.keepAliveTimer) {
      clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
  }

  private cancelPlayback() {
    this.clearTimers();
    this.currentUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  private playCurrent() {
    if (this.index >= this.queue.length) {
      this.clearTimers();
      this.isPlaying = false;
      this.isPaused = false;
      this.waitingTap = false;
      this.emit();
      return;
    }
    const item = this.queue[this.index];
    const cleanText = stripExpressionTags(item.text);
    this.speakWithSynthesis(cleanText);
  }

  private speakWithSynthesis(cleanText: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.isPlaying = false;
      this.waitingTap = false;
      this.emit();
      return;
    }

    try {
      this.clearTimers();
      window.speechSynthesis.cancel();

      const utt = new SpeechSynthesisUtterance(cleanText);
      this.currentUtterance = utt;
      utt.lang = 'id-ID';
      utt.rate = this.speed === 'lambat' ? 0.84 : 0.98;
      utt.pitch = 1.2; // Bright, cheerful child-friendly tone

      const idVoice = this.cachedVoice || pickIndonesianVoice();
      if (idVoice) {
        this.cachedVoice = idVoice;
        utt.voice = idVoice;
      }

      this.isPlaying = true;
      this.isPaused = false;
      this.waitingTap = false;
      this.emit();

      // Detect if browser blocked autoplay before user gesture
      let utteranceStarted = false;
      this.gestureCheckTimer = setTimeout(() => {
        if (this.currentUtterance !== utt || utteranceStarted) return;
        const synth = window.speechSynthesis;
        if (!synth.speaking && !synth.pending) {
          this.isPlaying = false;
          this.waitingTap = true;
          this.emit();
        }
      }, 380);

      utt.onstart = () => {
        if (this.currentUtterance !== utt) return;
        utteranceStarted = true;
        this.hasStarted = true;
        this.waitingTap = false;
        this.isPlaying = true;
        this.isPaused = false;
        if (this.gestureCheckTimer) {
          clearTimeout(this.gestureCheckTimer);
          this.gestureCheckTimer = null;
        }
        // Keep-alive prevents Chromium from stalling long speech after ~15s
        this.keepAliveTimer = setInterval(() => {
          if (this.isPlaying && !this.isPaused && window.speechSynthesis.speaking) {
            try {
              window.speechSynthesis.pause();
              window.speechSynthesis.resume();
            } catch {
              // ignore
            }
          }
        }, 11000);
        this.emit();
      };

      utt.onend = () => {
        if (this.currentUtterance !== utt) return;
        this.clearTimers();
        if (!this.isPlaying || this.isPaused) return;
        this.index++;
        this.playCurrent();
      };

      utt.onerror = (ev) => {
        if (this.currentUtterance !== utt) return;
        this.clearTimers();
        const reason = (ev as SpeechSynthesisErrorEvent | undefined)?.error;
        if ((reason === 'not-allowed' || reason === 'interrupted') && !this.hasStarted) {
          this.waitingTap = true;
        }
        this.isPlaying = false;
        this.isPaused = false;
        this.emit();
      };

      window.speechSynthesis.speak(utt);
    } catch {
      this.clearTimers();
      this.isPlaying = false;
      this.waitingTap = true;
      this.emit();
    }
  }

  togglePause() {
    if (!this.enabled) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (this.waitingTap) {
        this.replay();
        return;
      }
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
      this.waitingTap = false;
      this.emit();
    }
  }

  stop(keepText = true) {
    this.cancelPlayback();
    this.isPlaying = false;
    this.isPaused = false;
    this.waitingTap = false;
    if (!keepText) {
      this.queue = [];
      this.lastPlayedQueue = [];
      this.index = 0;
    }
    this.emit();
  }
}

export const voiceGuide = new MauPintarVoice();
