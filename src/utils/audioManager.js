// Web Audio API Sound Synthesizer for Scissor Snips, UI Clicks, and Ambient Lounge Music

const UNLOCK_EVENTS = ['click', 'touchend', 'pointerup', 'keydown'];

class SalonAudioManager {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.isPlayingAmbient = false;
    this.ambientTimer = null;
    this.ambientNodes = [];
    this.masterGain = null;
    this.listeners = new Set();
    this.gestureHandlersBound = false;
    this._justUnlockedAt = 0;

    if (typeof window !== 'undefined') {
      this._handleGestureUnlock = () => {
        if (this.isMuted) {
          this.unbindUnlockListeners();
          return;
        }
        const ctx = this.getOrCreateContext();
        if (!ctx) return;

        // Call resume() synchronously inside the gesture handler (required for iOS Safari)
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
          const p = ctx.resume();
          if (p && typeof p.then === 'function') {
            p.then(() => this._afterContextAttempt()).catch(() => this._notify());
          }
        } else {
          this._afterContextAttempt();
        }
      };

      this.bindUnlockListeners();
      // Attempt autoplay immediately on load (succeeds on browsers/origins where autoplay is allowed)
      this.tryAutoStart();
    }
  }

  getPlaybackState() {
    if (this.isMuted) return 'muted';
    if (this.ctx && this.ctx.state === 'running') return 'playing';
    return 'awaiting';
  }

  subscribe(cb) {
    this.listeners.add(cb);
    cb(this.getPlaybackState());
    return () => this.listeners.delete(cb);
  }

  _notify() {
    const state = this.getPlaybackState();
    this.listeners.forEach((cb) => {
      try {
        cb(state);
      } catch {}
    });
  }

  bindUnlockListeners() {
    if (typeof window === 'undefined' || this.gestureHandlersBound) return;
    this.gestureHandlersBound = true;
    // Keep listeners attached until AudioContext actually enters 'running'
    // (never lock out future clicks if an earlier gesture was rejected by autoplay policy)
    UNLOCK_EVENTS.forEach((evt) => {
      window.addEventListener(evt, this._handleGestureUnlock, { passive: true, capture: true });
    });
  }

  unbindUnlockListeners() {
    if (typeof window === 'undefined' || !this.gestureHandlersBound) return;
    this.gestureHandlersBound = false;
    UNLOCK_EVENTS.forEach((evt) => {
      window.removeEventListener(evt, this._handleGestureUnlock, { capture: true });
    });
  }

  _afterContextAttempt() {
    if (this.ctx && this.ctx.state === 'running') {
      if (this.gestureHandlersBound) {
        this._justUnlockedAt = performance.now();
      }
      this.unbindUnlockListeners();
      if (!this.isMuted && !this.isPlayingAmbient) {
        this.playAmbientLounge();
      }
    }
    this._notify();
  }

  tryAutoStart() {
    if (this.isMuted || typeof window === 'undefined') return;
    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    if (ctx.state === 'running') {
      this._afterContextAttempt();
      return;
    }

    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => this._afterContextAttempt()).catch(() => this._notify());
      }
    } catch {
      this._notify();
    }
  }

  getOrCreateContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1.0, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.ctx.onstatechange = () => {
          if (this.ctx && this.ctx.state === 'running') {
            this.unbindUnlockListeners();
            if (!this.isMuted && !this.isPlayingAmbient) {
              this.playAmbientLounge();
            }
          } else if (!this.isMuted) {
            // Re-arm gesture unlock if iOS/Android suspends audio after tab switch
            this.bindUnlockListeners();
          }
          this._notify();
        };
      }
    }
    return this.ctx;
  }

  async ensureContextRunning() {
    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        await ctx.resume();
      } catch {}
    }
    this._afterContextAttempt();
  }

  init() {
    this.ensureContextRunning();
  }

  // Force enable / unmute audio explicitly
  unmute() {
    this.isMuted = false;
    const ctx = this.getOrCreateContext();
    if (!ctx) {
      this._notify();
      return true;
    }

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(1.0, ctx.currentTime);
    }

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      this.bindUnlockListeners();
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => this._afterContextAttempt()).catch(() => this._notify());
      }
    } else {
      this._afterContextAttempt();
    }

    this._notify();
    return true;
  }

  // Mute audio explicitly
  mute() {
    this.isMuted = true;
    this.unbindUnlockListeners();
    const ctx = this.getOrCreateContext();
    if (this.masterGain && ctx) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(0, ctx.currentTime);
    }
    this.stopAmbientLounge();
    this._notify();
    return false;
  }

  // Smart toggle: if audio is conceptually ON but still browser-locked (or just unlocked
  // by this very tap), keep it ON and play instead of requiring Off -> On
  toggleMute() {
    const justUnlocked = performance.now() - this._justUnlockedAt < 250;
    if (this.isMuted || this.getPlaybackState() === 'awaiting' || justUnlocked) {
      return this.unmute();
    }
    return this.mute();
  }

  // Realistic, Crisp, Metallic Scissor "SCHIK-SNIP!" Sound Synthesis
  async playScissorSnip(pitch = 1.0) {
    if (this.isMuted) return;
    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        await ctx.resume();
      } catch {}
    }

    try {
      const now = ctx.currentTime;

      // 1. Blade Friction White Noise "SCHIK" Burst
      const bufferSize = Math.floor(ctx.sampleRate * 0.12);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      // Bandpass filter centered around 3800Hz for sharp Japanese steel edge
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3800 * pitch, now);
      filter.Q.setValueAtTime(4.0, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.01, now);
      noiseGain.gain.exponentialRampToValueAtTime(1.0, now + 0.008);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.12);

      // 2. High-Frequency Metallic Resonant Ring (Titanium Pivot)
      const osc1 = ctx.createOscillator();
      const osc1Gain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(5400 * pitch, now);
      osc1.frequency.exponentialRampToValueAtTime(2800 * pitch, now + 0.06);

      osc1Gain.gain.setValueAtTime(0.55, now);
      osc1Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc1.connect(osc1Gain);
      osc1Gain.connect(this.masterGain);

      osc1.start(now);
      osc1.stop(now + 0.09);

      // 3. Low Mechanical Contact "Snap"
      const osc2 = ctx.createOscillator();
      const osc2Gain = ctx.createGain();

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(950 * pitch, now);
      osc2.frequency.exponentialRampToValueAtTime(150 * pitch, now + 0.045);

      osc2Gain.gain.setValueAtTime(0.6, now);
      osc2Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc2.connect(osc2Gain);
      osc2Gain.connect(this.masterGain);

      osc2.start(now);
      osc2.stop(now + 0.06);
    } catch {
      // ignore
    }
  }

  // Subtle UI click / tactile snap
  async playClick() {
    if (this.isMuted) return;
    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        await ctx.resume();
      } catch {}
    }

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(900, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.035);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore
    }
  }

  // Atmospheric Chill Lounge Chord Progression Synthesizer
  playAmbientLounge() {
    const ctx = this.getOrCreateContext();
    if (!ctx || this.isMuted || ctx.state !== 'running') return;

    if (this.isPlayingAmbient) return;
    this.isPlayingAmbient = true;
    this.ambientNodes = [];

    const chordFrequencies = [
      [185.0, 277.18, 369.99, 440.0, 523.25], // F#m9
      [146.83, 220.0, 293.66, 369.99, 440.0], // Dmaj9
      [220.0, 277.18, 329.63, 440.0, 554.37], // Aadd9
      [138.59, 207.65, 277.18, 329.63, 415.3], // C#m7
    ];

    let chordIndex = 0;
    const playChordStep = () => {
      if (!this.isPlayingAmbient || this.isMuted || !this.ctx || this.ctx.state !== 'running') {
        this.isPlayingAmbient = false;
        return;
      }

      const freqs = chordFrequencies[chordIndex % chordFrequencies.length];
      chordIndex++;

      const now = this.ctx.currentTime;
      const stepDuration = 6.0;

      freqs.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(750 + i * 150, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.07 / (i + 1), now + 1.8);
        gain.gain.exponentialRampToValueAtTime(0.001, now + stepDuration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + stepDuration + 0.1);
        this.ambientNodes.push(osc);
      });

      this.ambientTimer = setTimeout(playChordStep, (stepDuration - 0.8) * 1000);
    };

    playChordStep();
  }

  stopAmbientLounge() {
    this.isPlayingAmbient = false;
    if (this.ambientTimer) {
      clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
    this.ambientNodes.forEach((node) => {
      try {
        node.stop();
      } catch {}
    });
    this.ambientNodes = [];
  }
}

export const audioManager = new SalonAudioManager();
