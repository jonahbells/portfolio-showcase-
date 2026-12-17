export type SoundKind = "hover" | "press" | "release";
export const soundStorageKey = "portfolio-sound";

type Listener = (enabled: boolean) => void;

let enabled: boolean | null = null;
let context: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let lastHoverAt = 0;
const listeners = new Set<Listener>();

export function isSoundEnabled(): boolean {
  if (enabled !== null) return enabled;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(soundStorageKey);
  } catch {
    /* Default on for this visit. */
  }
  enabled = saved !== "off";
  return enabled;
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  try {
    localStorage.setItem(soundStorageKey, next ? "on" : "off");
  } catch {
    /* Still applies for this visit. */
  }
  listeners.forEach((listener) => listener(next));
}

export function subscribeSound(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor: typeof AudioContext | undefined =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context) {
    try {
      context = new Ctor();
    } catch {
      return null;
    }
  }
  return context;
}

// Pre-generated short white-noise buffer reused for every click transient.
function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.ceil(ctx.sampleRate * 0.03); // 30ms burst
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    channel[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function jitter(amount = 0.04): number {
  return 1 + (Math.random() * 2 - 1) * amount;
}

// Filtered noise snap mimicking a microswitch leaf spring.
function playNoiseBurst(
  ctx: AudioContext,
  start: number,
  frequency: number,
  q: number,
  duration: number,
  peak: number
) {
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(frequency, start);
  filter.Q.setValueAtTime(q, start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.0007);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(start);
  source.stop(start + duration + 0.004);
}

// Short damped shell resonance that gives a physical mouse housing its body.
function playShellThud(
  ctx: AudioContext,
  start: number,
  startHz: number,
  endHz: number,
  duration: number,
  peak: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(startHz, start);
  osc.frequency.exponentialRampToValueAtTime(endHz, start + duration);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.0008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.005);
}

const SOUND_VOLUME: Record<SoundKind, number> = {
  hover: 0.35,
  press: 0.42,
  release: 0.38,
};

function triggerClick(ctx: AudioContext, kind: SoundKind) {
  const volume = SOUND_VOLUME[kind];
  if (volume <= 0) return;

  const now = ctx.currentTime;
  const v = jitter(0.045);

  if (kind === "hover") {
    // Crisp, light micro-tick on hover.
    playNoiseBurst(ctx, now, 3400 * v, 2.0, 0.011, 0.45 * volume);
    return;
  }

  if (kind === "release") {
    // Lighter, slightly higher-pitched microswitch release snap.
    playNoiseBurst(ctx, now, 3900 * v, 2.0, 0.014, 0.52 * volume);
    playNoiseBurst(ctx, now, 1750 * v, 2.2, 0.013, 0.28 * volume);
    playShellThud(ctx, now, 520 * v, 210 * v, 0.01, 0.12 * volume);
    return;
  }

  // Primary physical mouse button click (press down):
  // crisp high-mid switch snap + hollow plastic housing resonance (kept well below 1.0 to avoid clipping).
  playNoiseBurst(ctx, now, 3100 * v, 1.8, 0.018, 0.62 * volume);
  playNoiseBurst(ctx, now + 0.001, 1300 * v, 2.0, 0.02, 0.42 * volume);
  playShellThud(ctx, now, 440 * v, 140 * v, 0.014, 0.18 * volume);
}

export function unlockSound() {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    void ctx.resume();
  }
}

export function playSound(kind: SoundKind) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (kind === "hover") {
    // Browsers lock audio until the first real gesture; keep early hovers silent.
    if (ctx.state !== "running") return;
    const now = performance.now();
    if (now - lastHoverAt < 65) return;
    lastHoverAt = now;
    triggerClick(ctx, "hover");
    return;
  }

  if (ctx.state === "running") {
    triggerClick(ctx, kind);
  } else if (ctx.state === "suspended") {
    void ctx.resume().then(() => {
      if (isSoundEnabled() && ctx.state === "running") {
        triggerClick(ctx, kind);
      }
    });
  }
}
