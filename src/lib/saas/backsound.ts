import type { ThemeId } from "@/types/saas";

// Frekuensi nada lembut (Hz) untuk arpeggio ambient berdasarkan karakter tema
const THEME_CHORDS: Record<string, number[][]> = {
  "kampung-senja": [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G6
  ],
  sakinah: [
    [293.66, 329.63, 392.0, 440.0], // D pentatonik tenang
    [261.63, 329.63, 392.0, 523.25],
    [246.94, 293.66, 392.0, 440.0],
    [220.0, 293.66, 329.63, 440.0],
  ],
  "istana-putri": [
    [523.25, 659.25, 783.99, 987.77], // Music box oktaf atas
    [440.0, 523.25, 659.25, 783.99],
    [349.23, 440.0, 523.25, 659.25],
    [392.0, 493.88, 587.33, 783.99],
  ],
  "noir-celebration": [
    [220.0, 261.63, 329.63, 392.0, 493.88], // Am9 jazz
    [196.0, 246.94, 293.66, 349.23, 440.0], // G13
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
  ],
  "swiss-editorial": [
    [261.63, 329.63, 392.0, 523.25],
    [246.94, 293.66, 392.0, 493.88],
    [220.0, 261.63, 329.63, 440.0],
    [196.0, 246.94, 293.66, 392.0],
  ],
};

export class BacksoundPlayer {
  private ctx: AudioContext | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private step = 0;
  private playing = false;

  start(themeId: ThemeId, customUrl?: string): boolean {
    if (typeof window === "undefined") return false;
    this.stop();

    if (customUrl && customUrl.trim().length > 0) {
      try {
        const audio = new Audio(customUrl);
        audio.loop = true;
        audio.volume = 0.35;
        audio.play().catch(() => {});
        this.audioEl = audio;
        this.playing = true;
        return true;
      } catch {
        // Fallback ke Web Audio
      }
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      this.ctx = ctx;
      const key =
        themeId === "warm-ivory"
          ? "kampung-senja"
          : themeId === "obsidian-modern"
            ? "noir-celebration"
            : themeId;
      const chords = THEME_CHORDS[key] ?? THEME_CHORDS["swiss-editorial"];
      const waveType: OscillatorType =
        key === "istana-putri" ? "triangle" : "sine";

      const playNote = () => {
        if (!this.ctx) return;
        const chord = chords[Math.floor(this.step / 4) % chords.length];
        const freq = chord[this.step % chord.length];
        this.step += 1;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = waveType;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.038, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.6);
      };

      playNote();
      this.timer = setInterval(playNote, 650);
      this.playing = true;
      return true;
    } catch {
      return false;
    }
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    this.playing = false;
  }

  isPlaying(): boolean {
    return this.playing;
  }
}
