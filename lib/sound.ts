export type SoundKind = "hover" | "press";
export const soundStorageKey = "portfolio-sound";

type Listener = (enabled: boolean) => void;

let enabled: boolean | null = null;
let context: AudioContext | null = null;
let lastHoverAt = 0;
const listeners = new Set<Listener>();

export function isSoundEnabled(): boolean {
  if (enabled !== null) return enabled;
  let saved: string | null = null;
  try { saved = localStorage.getItem(soundStorageKey); } catch { /* Default on for this visit. */ }
  enabled = saved !== "off";
  return enabled;
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  try { localStorage.setItem(soundStorageKey, next ? "on" : "off"); } catch { /* Still applies for this visit. */ }
  listeners.forEach((listener) => listener(next));
}

export function subscribeSound(listener: Listener) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor: typeof AudioContext | undefined =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context) {
    try { context = new Ctor(); } catch { return null; }
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

// One chiptune note: square wave, instant attack, stepped decay.
function note(ctx: AudioContext, frequency: number, delay: number, duration: number, peak: number, type: OscillatorType = "square") {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSound(kind: SoundKind) {
  if (!isSoundEnabled()) return;
  const ctx = audioContext();
  // Browsers keep audio locked until a real gesture, so early hovers stay silent.
  if (!ctx || ctx.state !== "running") return;

  if (kind === "hover") {
    const now = performance.now();
    if (now - lastHoverAt < 70) return;
    lastHoverAt = now;
    // Game Boy cursor tick: a quick, bright pip.
    note(ctx, 1568, 0, 0.028, 0.03);
    note(ctx, 2093, 0.024, 0.03, 0.022);
    return;
  }

  // Menu confirm: rising three-step arpeggio.
  note(ctx, 784, 0, 0.05, 0.045);
  note(ctx, 1046.5, 0.048, 0.05, 0.045);
  note(ctx, 1568, 0.096, 0.09, 0.055);
}
