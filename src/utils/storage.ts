import { AppState } from '../types';

const STORAGE_KEY = 'kidyfunverse_state_v1';

export const DEFAULT_APP_STATE: AppState = {
  profile: {
    name: 'Azzam',
    avatar: 'boy',
  },
  settings: {
    sfx: true,
    music: true,
    voice: true,
  },
  progress: {},
};

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: {
        name:
          typeof parsed.profile?.name === 'string' && parsed.profile.name.trim().length > 0
            ? parsed.profile.name
            : DEFAULT_APP_STATE.profile.name,
        avatar: parsed.profile?.avatar === 'girl' ? 'girl' : 'boy',
      },
      settings: {
        sfx: parsed.settings?.sfx ?? true,
        music: parsed.settings?.music ?? true,
        voice: parsed.settings?.voice ?? true,
      },
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearAppProgress(current: AppState): AppState {
  const next: AppState = {
    ...current,
    progress: {},
  };
  saveAppState(next);
  return next;
}
