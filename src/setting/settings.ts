import { useSyncExternalStore } from 'react';
import { setSoundMuted } from '../game/sound';
import { syncMusic } from './music';

export type Language = 'en' | 'sw';

export interface Settings {
  sound: boolean;
  music: boolean;
  language: Language;
}

/** Change these to change what a first-time player gets. */
const DEFAULT_SETTINGS: Settings = {
  sound: true,
  music: true,
  language: 'en',
};

const STORAGE_KEY = 'last-card-settings';
const OLD_SOUND_KEY = 'tanzania-sound-muted';

function load(): Settings {
  const loaded: Settings = { ...DEFAULT_SETTINGS };
  try {
    const old = localStorage.getItem(OLD_SOUND_KEY);
    if (old !== null) loaded.sound = old !== 'true';
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<Settings>;
      if (typeof saved.sound === 'boolean') loaded.sound = saved.sound;
      if (typeof saved.music === 'boolean') loaded.music = saved.music;
      if (saved.language === 'en' || saved.language === 'sw') loaded.language = saved.language;
    }
  } catch {
    /* storage unavailable: use defaults */
  }
  return loaded;
}

let settings: Settings = load();
let panelOpen = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function applySettings() {
  setSoundMuted(!settings.sound);
  syncMusic(settings.music);
  try {
    document.documentElement.lang = settings.language;
  } catch {
    /* ignore */
  }
}

applySettings();

export function updateSettings(patch: Partial<Settings>) {
  settings = { ...settings, ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* ignore */
  }
  applySettings();
  emit();
}

export function openSettings() {
  panelOpen = true;
  emit();
}

export function closeSettings() {
  panelOpen = false;
  emit();
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, () => settings);
}

export function useSettingsOpen(): boolean {
  return useSyncExternalStore(subscribe, () => panelOpen);
}
