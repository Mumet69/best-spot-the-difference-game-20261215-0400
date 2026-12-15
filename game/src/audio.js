// audio.js — every sound is synthesised with WebAudio: a bright chime
// arpeggio for a find, a low thud for a wrong click, a soft tick as the
// clock runs down, and a little fanfare when a scene is complete.
// No audio files, nothing loaded from anywhere.

let context = null;
let enabled = true;

export function setSoundEnabled(on) {
  enabled = on;
}

export function soundEnabled() {
  return enabled;
}

function ensureContext() {
  if (!enabled) return null;
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, startOffset, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playFoundChime(combo = 1) {
  const base = 659.25 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  tone(base, 0, 0.34, "sine", 0.18);
  tone(base * 1.335, 0.07, 0.38, "sine", 0.16);
  tone(base * 2, 0.14, 0.46, "triangle", 0.14);
}

export function playWrongThud() {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime;
  osc.type = "triangle";
  osc.frequency.setValueAtTime(150, start);
  osc.frequency.exponentialRampToValueAtTime(72, start + 0.22);
  gain.gain.setValueAtTime(0.22, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.3);
}

export function playHintShimmer() {
  tone(1174.66, 0, 0.5, "sine", 0.1);
  tone(1567.98, 0.1, 0.55, "sine", 0.09);
  tone(2093, 0.2, 0.6, "sine", 0.07);
}

export function playClockTick() {
  tone(1046.5, 0, 0.07, "square", 0.045);
}

export function playSceneFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.5, "triangle", 0.17));
  tone(1318.5, notes.length * 0.13, 0.9, "sine", 0.16);
}

export function playTimeUp() {
  tone(392, 0, 0.4, "triangle", 0.16);
  tone(329.63, 0.24, 0.4, "triangle", 0.16);
  tone(261.63, 0.48, 0.8, "triangle", 0.16);
}

export function playButtonClick() {
  tone(880, 0, 0.09, "triangle", 0.08);
}
