/**
 * Soft background music made with the Web Audio API (no audio files needed).
 * Browsers only allow sound after the player taps or clicks once, so the
 * music starts on the first interaction if it is switched on.
 */

const SCALE = [220.0, 246.94, 277.18, 329.63, 369.99, 440.0, 493.88, 554.37];
const MUSIC_VOLUME = 0.45;

let context: AudioContext | null = null;
let master: GainNode | null = null;
let tickTimer: number | null = null;
let stopTimer: number | null = null;
let padOscillators: OscillatorNode[] = [];
let wanted = false;
let unlocked = false;
let noteIndex = 3;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
  }
  return context;
}

function playNote(ctx: AudioContext, frequency: number, when: number, length: number, volume: number) {
  if (!master) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
  oscillator.connect(gain).connect(master);
  oscillator.start(when);
  oscillator.stop(when + length + 0.05);
}

function startPad(ctx: AudioContext) {
  if (!master) return;
  for (const frequency of [110, 164.81, 220]) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.035;
    oscillator.connect(gain).connect(master);
    oscillator.start();
    padOscillators.push(oscillator);
  }
}

function tick() {
  if (!context) return;
  if (Math.random() < 0.2) return; // small pauses make it feel calmer
  const step = Math.floor(Math.random() * 5) - 2;
  noteIndex = Math.max(0, Math.min(SCALE.length - 1, noteIndex + step));
  const now = context.currentTime + 0.02;
  playNote(context, SCALE[noteIndex], now, 2.8, 0.055);
  if (Math.random() < 0.3) playNote(context, SCALE[noteIndex] / 2, now, 3.4, 0.04);
}

function startMusic() {
  const ctx = ensureContext();
  if (!ctx || !master) return;
  void ctx.resume();
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(MUSIC_VOLUME, ctx.currentTime, 0.8);
  if (padOscillators.length === 0) startPad(ctx);
  if (tickTimer === null) {
    tick();
    tickTimer = window.setInterval(tick, 750);
  }
}

function stopMusic() {
  if (!context || !master) return;
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(0, context.currentTime, 0.3);
  if (tickTimer !== null) {
    window.clearInterval(tickTimer);
    tickTimer = null;
  }
  if (stopTimer !== null) window.clearTimeout(stopTimer);
  stopTimer = window.setTimeout(() => {
    for (const oscillator of padOscillators) {
      try {
        oscillator.stop();
      } catch {
        /* already stopped */
      }
    }
    padOscillators = [];
    void context?.suspend();
    stopTimer = null;
  }, 1500);
}

function unlock() {
  if (unlocked) return;
  unlocked = true;
  for (const name of ['pointerdown', 'keydown', 'touchstart']) {
    window.removeEventListener(name, unlock);
  }
  if (wanted) startMusic();
}

if (typeof window !== 'undefined') {
  for (const name of ['pointerdown', 'keydown', 'touchstart']) {
    window.addEventListener(name, unlock, { passive: true });
  }
}

/** Turn the music on or off. Safe to call at any time. */
export function syncMusic(enabled: boolean) {
  wanted = enabled;
  if (!unlocked) return;
  if (enabled) startMusic();
  else stopMusic();
}
