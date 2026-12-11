// =========================================================
// RETRO 8-BIT SOUND EFFECTS (NO EXTERNAL AUDIO FILES NEEDED)
// =========================================================

const SoundFX = {
  enabled: true,
  ctx: null,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },

  tone(freq, type = "square", duration = 0.12, gainVal = 0.08) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  slash() { this.tone(240, "sawtooth", 0.1, 0.1); },
  hit() { this.tone(140, "square", 0.14, 0.12); },
  coin() {
    this.tone(987, "sine", 0.08, 0.1);
    setTimeout(() => this.tone(1318, "sine", 0.16, 0.1), 70);
  },
  correct() {
    this.tone(523, "triangle", 0.1, 0.1);
    setTimeout(() => this.tone(659, "triangle", 0.1, 0.1), 90);
    setTimeout(() => this.tone(784, "triangle", 0.18, 0.12), 180);
  },
  wrong() {
    this.tone(200, "sawtooth", 0.18, 0.1);
    setTimeout(() => this.tone(150, "sawtooth", 0.25, 0.1), 140);
  }
};
