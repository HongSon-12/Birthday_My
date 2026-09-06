"use client";

class SoundManager {
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgmAudio: HTMLAudioElement | null = null;
  private customSounds: Record<string, HTMLAudioElement> = {};

  constructor() {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("birthday_os_muted");
      if (saved !== null) {
        this.isMuted = saved === "true";
      }
    }
  }

  private initCtx() {
    if (!this.audioCtx && typeof window !== "undefined") {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (typeof window !== "undefined") {
      localStorage.setItem("birthday_os_muted", String(this.isMuted));
    }
    if (this.bgmAudio) {
      this.bgmAudio.muted = this.isMuted;
      if (this.isMuted) {
        this.bgmAudio.pause();
      } else {
        this.bgmAudio.play().catch(() => {});
      }
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private playFileOrSynth(name: string, synthCallback: () => void) {
    if (this.isMuted) return;
    if (typeof window === "undefined") return;

    const path = "/sounds/" + name + ".mp3";
    if (!this.customSounds[name]) {
      const audio = new Audio(path);
      audio.volume = 0.85;
      this.customSounds[name] = audio;

      audio.play().catch(() => {
        synthCallback();
      });
    } else {
      const audio = this.customSounds[name];
      audio.volume = 0.85;
      audio.currentTime = 0;
      audio.play().catch(() => {
        synthCallback();
      });
    }
  }

  // 1. Typing sound (boosted gain)
  public playTyping() {
    this.playFileOrSynth("typing", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(380 + Math.random() * 250, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(0.06, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.04);
      } catch {}
    });
  }

  // 2. Click sound (boosted gain)
  public playClick() {
    this.playFileOrSynth("click", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(550, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(850, this.audioCtx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.06);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.06);
      } catch {}
    });
  }

  // 3. Error sound (boosted gain)
  public playError() {
    this.playFileOrSynth("error", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, this.audioCtx.currentTime);
        osc.frequency.setValueAtTime(110, this.audioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.4);
      } catch {}
    });
  }

  // 4. Success sound (boosted gain)
  public playSuccess() {
    this.playFileOrSynth("success", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          if (!this.audioCtx) return;
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          const startTime = this.audioCtx.currentTime + idx * 0.09;
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.18, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.3);
        });
      } catch {}
    });
  }

  // 5. Blow sound (boosted gain)
  public playBlow() {
    this.playFileOrSynth("blow", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const bufferSize = this.audioCtx.sampleRate * 0.45;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = this.audioCtx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(500, this.audioCtx.currentTime);
        filter.Q.setValueAtTime(1.2, this.audioCtx.currentTime);

        const gain = this.audioCtx.createGain();
        gain.gain.setValueAtTime(0.35, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.45);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.audioCtx.destination);
        noise.start();
      } catch {}
    });
  }

  // 6. Fireworks sound (boosted gain)
  public playFireworks() {
    this.playFileOrSynth("fireworks", () => {
      if (this.isMuted) return;
      this.initCtx();
      if (!this.audioCtx) return;

      try {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(180, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, this.audioCtx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.40, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.45);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.45);

        setTimeout(() => {
          if (!this.audioCtx || this.isMuted) return;
          const bufferSize = this.audioCtx.sampleRate * 0.35;
          const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          const noise = this.audioCtx.createBufferSource();
          noise.buffer = buffer;
          const gainNoise = this.audioCtx.createGain();
          gainNoise.gain.setValueAtTime(0.20, this.audioCtx.currentTime);
          gainNoise.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.35);
          noise.connect(gainNoise);
          gainNoise.connect(this.audioCtx.destination);
          noise.start();
        }, 120);
      } catch {}
    });
  }

  // 7. Background Music (boosted volume & synth gain)
  public playBGM() {
    if (this.isMuted) return;
    if (typeof window === "undefined") return;

    if (!this.bgmAudio) {
      const audio = new Audio("/sounds/bgm.mp3");
      audio.loop = true;
      audio.volume = 0.75;
      audio.onerror = () => {
        this.playSynthBGM();
      };
      audio.play().catch(() => {
        this.playSynthBGM();
      });
      this.bgmAudio = audio;
    } else {
      this.bgmAudio.volume = 0.75;
      this.bgmAudio.play().catch(() => {
        this.playSynthBGM();
      });
    }
  }

  private playSynthBGM() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.audioCtx) return;

    const notes = [
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 0.9 },
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 0.9 },
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 523.25, d: 0.6 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 0.6 }, { f: 293.66, d: 0.9 },
    ];

    let currentTime = this.audioCtx.currentTime + 0.1;
    notes.forEach((note) => {
      if (!this.audioCtx) return;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.f, currentTime);
      gain.gain.setValueAtTime(0.18, currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, currentTime + note.d - 0.04);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(currentTime);
      osc.stop(currentTime + note.d);

      currentTime += note.d;
    });
  }
}

export const soundManager = new SoundManager();