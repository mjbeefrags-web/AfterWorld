import type { ActiveRoomId } from '../content/rooms';

const BASE_FREQUENCY: Record<ActiveRoomId, number> = {
  monolith: 55,
  tidal: 43.65,
  circuit: 65.41,
  bloom: 73.42,
  finale: 49,
};

const TEXTURE_GAIN: Record<ActiveRoomId, number> = {
  monolith: 0.82,
  tidal: 0.7,
  circuit: 0.92,
  bloom: 0.76,
  finale: 0.86,
};

/**
 * Development-only ambient drone. This is not the final soundtrack and uses no
 * third-party music. It exists so the consent flow, crossfade behavior, and
 * per-room sonic identity can be tested before licensed tracks arrive.
 */
export class AmbientEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private texture: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;

  private volume = 0.35;
  private muted = false;
  private room: ActiveRoomId = 'monolith';

  async start(): Promise<void> {
    if (!this.ctx) {
      this.init();
    }
    if (!this.ctx) {
      throw new Error('Web Audio is unavailable.');
    }
    if (this.ctx.state !== 'running') {
      await this.ctx.resume();
    }
    this.muted = false;
    this.applyGain();
  }

  private init(): void {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtor) {
      throw new Error('Web Audio is unavailable.');
    }

    const ctx = new AudioCtor({ latencyHint: 'playback' });
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;
    master.connect(ctx.destination);

    const texture = ctx.createGain();
    texture.gain.value = 0.82;
    texture.connect(master);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    filter.Q.value = 0.6;
    filter.connect(texture);

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    const gainA = ctx.createGain();
    gainA.gain.value = 0.52;
    oscA.connect(gainA);
    gainA.connect(filter);

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    const gainB = ctx.createGain();
    gainB.gain.value = 0.16;
    oscB.connect(gainB);
    gainB.connect(filter);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain);
    lfoGain.connect(texture.gain);

    this.ctx = ctx;
    this.master = master;
    this.texture = texture;
    this.filter = filter;
    this.oscA = oscA;
    this.oscB = oscB;
    this.lfo = lfo;

    this.applyRoom(true);
    oscA.start();
    oscB.start();
    lfo.start();
  }

  setRoom(room: ActiveRoomId): void {
    this.room = room;
    this.applyRoom(false);
  }

  setVolume(volume: number): void {
    this.volume = Math.min(1, Math.max(0, volume));
    this.applyGain();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyGain();
  }

  pause(): void {
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  async resume(): Promise<void> {
    if (this.ctx && this.ctx.state !== 'running') {
      await this.ctx.resume();
    }
  }

  stop(): void {
    this.muted = true;
    this.applyGain();
    this.pause();
  }

  dispose(): void {
    this.oscA?.stop();
    this.oscB?.stop();
    this.lfo?.stop();
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
    this.texture = null;
    this.filter = null;
    this.oscA = null;
    this.oscB = null;
    this.lfo = null;
  }

  private applyGain(): void {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const target = this.muted ? 0 : this.volume;
    this.master.gain.setTargetAtTime(target, now, 0.06);
  }

  private applyRoom(immediate: boolean): void {
    if (!this.ctx || !this.oscA || !this.oscB || !this.filter || !this.texture) return;

    const base = BASE_FREQUENCY[this.room];
    const now = this.ctx.currentTime;
    const smoothing = immediate ? 0.01 : 1.4;

    this.oscA.frequency.setTargetAtTime(base, now, smoothing);
    this.oscB.frequency.setTargetAtTime(base * 1.5 + 0.4, now, smoothing);
    this.filter.frequency.setTargetAtTime(Math.min(1400, 240 + base * 9), now, smoothing);
    this.texture.gain.setTargetAtTime(TEXTURE_GAIN[this.room], now, smoothing);
  }
}
