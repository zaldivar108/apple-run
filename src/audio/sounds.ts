let _ctx: AudioContext | null = null;
let _musicPlaying = false;
let _muted = false;
let _musicTimeout: ReturnType<typeof setTimeout> | null = null;

function getCtx(): AudioContext | null {
  try {
    if (!_ctx) {
      _ctx = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    if (_ctx.state === 'suspended') _ctx.resume();
    return _ctx;
  } catch {
    return null;
  }
}

function note(
  ctx: AudioContext,
  freq: number,
  t: number,
  dur: number,
  vol: number,
  type: OscillatorType = 'square'
) {
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, 0.02));
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  } catch { /* ignore */ }
}

export function resumeAudio() { getCtx(); }

export function setMuted(m: boolean) {
  _muted = m;
  if (m) stopMusic();
}
export function getMuted() { return _muted; }

export function playJump() {
  if (_muted) return;
  const ctx = getCtx(); if (!ctx) return;
  const t = ctx.currentTime;
  note(ctx, 440, t,        0.06, 0.20);
  note(ctx, 660, t + 0.05, 0.09, 0.14);
}

export function playLand() {
  if (_muted) return;
  const ctx = getCtx(); if (!ctx) return;
  note(ctx, 220, ctx.currentTime, 0.06, 0.10);
}

export function playGameOver() {
  if (_muted) return;
  const ctx = getCtx(); if (!ctx) return;
  const t = ctx.currentTime;
  [392, 330, 277, 196].forEach((f, i) => note(ctx, f, t + i * 0.14, 0.15, 0.22));
}

export function playMilestone() {
  if (_muted) return;
  const ctx = getCtx(); if (!ctx) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1047].forEach((f, i) => note(ctx, f, t + i * 0.07, 0.09, 0.16));
}

// ── 8-bit background music ────────────────────────────────────────────────
// Melody: C5 E5 G5 E5 C5 A4 B4 C5  (8 notes)
const MELODY = [523, 659, 784, 659, 523, 440, 494, 523] as const;
// Bass:   G3  -  A3  -  C3  -  E3  -
const BASS   = [196, 0,   220, 0,   131, 0,   165, 0  ] as const;
const NS = 0.18; // seconds per note step

export function startMusic() {
  if (_muted) return;
  _musicPlaying = true;
  scheduleLoop();
}

export function stopMusic() {
  _musicPlaying = false;
  if (_musicTimeout) { clearTimeout(_musicTimeout); _musicTimeout = null; }
}

function scheduleLoop() {
  if (!_musicPlaying || _muted) return;
  const ctx = getCtx(); if (!ctx) return;
  const t = ctx.currentTime;
  MELODY.forEach((f, i) => note(ctx, f, t + i * NS, NS * 0.82, 0.065));
  BASS.forEach((f, i) => { if (f > 0) note(ctx, f, t + i * NS, NS * 1.7, 0.08, 'triangle'); });
  _musicTimeout = setTimeout(scheduleLoop, MELODY.length * NS * 1000 - 150);
}
