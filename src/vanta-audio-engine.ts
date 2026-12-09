// Web Audio API synthesizer exclusively for VANTA R engine/speed sound in the Power section

class VantaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineRunning = false;
  private muted = false;

  private idleOsc1: OscillatorNode | null = null;
  private idleOsc2: OscillatorNode | null = null;
  private idleSub: OscillatorNode | null = null;
  private idleFilter: BiquadFilterNode | null = null;
  private idleGain: GainNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isEngineRunning(): boolean {
    return this.engineRunning;
  }

  public toggleEngine(): boolean {
    if (this.engineRunning) {
      this.stopEngine();
      return false;
    } else {
      this.startEngine();
      return true;
    }
  }

  public startEngine(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.engineRunning) return;
    this.engineRunning = true;
    const now = ctx.currentTime;

    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.11;
      const crank = ctx.createOscillator();
      const cg = ctx.createGain();
      crank.type = 'sawtooth';
      crank.frequency.setValueAtTime(95, t);
      crank.frequency.linearRampToValueAtTime(130, t + 0.08);
      cg.gain.setValueAtTime(0.08, t);
      cg.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      crank.connect(cg);
      cg.connect(this.masterGain);
      crank.start(t);
      crank.stop(t + 0.095);
    }

    const ignAt = now + 0.32;
    this.idleFilter = ctx.createBiquadFilter();
    this.idleFilter.type = 'lowpass';
    this.idleFilter.frequency.setValueAtTime(950, ignAt);
    this.idleFilter.frequency.exponentialRampToValueAtTime(240, ignAt + 0.9);
    this.idleFilter.Q.value = 2.4;

    this.idleGain = ctx.createGain();
    this.idleGain.gain.setValueAtTime(0.001, ignAt);
    this.idleGain.gain.linearRampToValueAtTime(0.28, ignAt + 0.12);
    this.idleGain.gain.exponentialRampToValueAtTime(0.14, ignAt + 0.95);

    this.idleOsc1 = ctx.createOscillator();
    this.idleOsc1.type = 'sawtooth';
    this.idleOsc1.frequency.setValueAtTime(145, ignAt);
    this.idleOsc1.frequency.exponentialRampToValueAtTime(56, ignAt + 0.85);

    this.idleOsc2 = ctx.createOscillator();
    this.idleOsc2.type = 'sawtooth';
    this.idleOsc2.frequency.setValueAtTime(218, ignAt);
    this.idleOsc2.frequency.exponentialRampToValueAtTime(84.5, ignAt + 0.85);

    this.idleSub = ctx.createOscillator();
    this.idleSub.type = 'triangle';
    this.idleSub.frequency.setValueAtTime(72, ignAt);
    this.idleSub.frequency.exponentialRampToValueAtTime(28, ignAt + 0.85);

    this.lfoOsc = ctx.createOscillator();
    this.lfoOsc.frequency.value = 11.5;
    this.lfoGain = ctx.createGain();
    this.lfoGain.gain.value = 3.2;
    this.lfoOsc.connect(this.lfoGain);
    this.lfoGain.connect(this.idleOsc1.frequency);

    this.idleOsc1.connect(this.idleFilter);
    this.idleOsc2.connect(this.idleFilter);
    this.idleSub.connect(this.idleFilter);
    this.idleFilter.connect(this.idleGain);
    this.idleGain.connect(this.masterGain);

    this.idleOsc1.start(ignAt);
    this.idleOsc2.start(ignAt);
    this.idleSub.start(ignAt);
    this.lfoOsc.start(ignAt);
  }

  public stopEngine(): void {
    if (!this.engineRunning || !this.ctx) return;
    this.engineRunning = false;
    const now = this.ctx.currentTime;

    if (this.idleGain) {
      this.idleGain.gain.cancelScheduledValues(now);
      this.idleGain.gain.setValueAtTime(this.idleGain.gain.value, now);
      this.idleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    }

    const stopAt = now + 0.28;
    [this.idleOsc1, this.idleOsc2, this.idleSub, this.lfoOsc].forEach((osc) => {
      if (osc) {
        try {
          osc.stop(stopAt);
        } catch {
          // ignore
        }
      }
    });

    this.idleOsc1 = null;
    this.idleOsc2 = null;
    this.idleSub = null;
    this.lfoOsc = null;
    this.lfoGain = null;
    this.idleFilter = null;
    this.idleGain = null;
  }

  public revEngine(modeFactor = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (!this.engineRunning) {
      this.startEngine();
    }
    const now = ctx.currentTime;
    const peakMult = 1 + 0.22 * (modeFactor - 1);

    if (this.idleOsc1 && this.idleOsc2 && this.idleSub && this.idleFilter && this.idleGain) {
      this.idleOsc1.frequency.cancelScheduledValues(now);
      this.idleOsc2.frequency.cancelScheduledValues(now);
      this.idleSub.frequency.cancelScheduledValues(now);
      this.idleFilter.frequency.cancelScheduledValues(now);
      this.idleGain.gain.cancelScheduledValues(now);

      this.idleOsc1.frequency.setValueAtTime(56, now);
      this.idleOsc1.frequency.exponentialRampToValueAtTime(220 * peakMult, now + 0.34);
      this.idleOsc1.frequency.exponentialRampToValueAtTime(56, now + 1.25);

      this.idleOsc2.frequency.setValueAtTime(84.5, now);
      this.idleOsc2.frequency.exponentialRampToValueAtTime(332 * peakMult, now + 0.34);
      this.idleOsc2.frequency.exponentialRampToValueAtTime(84.5, now + 1.25);

      this.idleSub.frequency.setValueAtTime(28, now);
      this.idleSub.frequency.exponentialRampToValueAtTime(110 * peakMult, now + 0.34);
      this.idleSub.frequency.exponentialRampToValueAtTime(28, now + 1.25);

      this.idleFilter.frequency.setValueAtTime(240, now);
      this.idleFilter.frequency.exponentialRampToValueAtTime(2600 * peakMult, now + 0.32);
      this.idleFilter.frequency.exponentialRampToValueAtTime(240, now + 1.25);

      this.idleGain.gain.setValueAtTime(0.14, now);
      this.idleGain.gain.linearRampToValueAtTime(0.32, now + 0.28);
      this.idleGain.gain.exponentialRampToValueAtTime(0.14, now + 1.25);
    }

    [0.52, 0.64, 0.78].forEach((offset) => {
      const popT = now + offset;
      const bufLen = Math.floor(ctx.sampleRate * 0.045);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.28));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 380 + Math.random() * 260;
      bp.Q.value = 1.2;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16, popT);
      g.gain.exponentialRampToValueAtTime(0.001, popT + 0.045);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain!);
      src.start(popT);
    });
  }

  public dispose(): void {
    this.stopEngine();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const vantaAudio = new VantaAudioEngine();
