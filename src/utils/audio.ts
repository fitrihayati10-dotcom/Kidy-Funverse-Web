let audioCtx: AudioContext | null = null;
let musicInterval: number | null = null;
let musicStep = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(620, 0.08, 'triangle', 0.12);
}

export function playColorFillSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.09, 'sine', 0.12, 0);
  playTone(783.99, 0.12, 'sine', 0.12, 0.045);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.18, 'triangle', 0.14, idx * 0.075);
  });
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(310, 0.14, 'sine', 0.1, 0);
  playTone(255, 0.2, 'sine', 0.1, 0.09);
}

export function playLevelCompleteSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
  notes.forEach((n, idx) => {
    playTone(n, 0.25, 'triangle', 0.14, idx * 0.07);
  });
}

// Gentle cheerful children's music-box pentatonic melody
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  880.0, 783.99, 659.25, 587.33,
  523.25, 587.33, 659.25, 783.99,
  659.25, 587.33, 523.25, 0,
];

export function startBackgroundMusic(enabled: boolean) {
  if (!enabled) {
    stopBackgroundMusic();
    return;
  }
  if (musicInterval !== null) return;
  getAudioContext();
  musicInterval = window.setInterval(() => {
    const freq = MELODY_NOTES[musicStep % MELODY_NOTES.length];
    musicStep += 1;
    if (freq > 0) {
      playTone(freq, 0.26, 'sine', 0.045);
    }
  }, 420);
}

export function stopBackgroundMusic() {
  if (musicInterval !== null) {
    window.clearInterval(musicInterval);
    musicInterval = null;
  }
}

export function speakIndonesian(text: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.94;
    utterance.pitch = 1.12;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors in restricted environments
  }
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export function speakWelcome(childName: string, enabled: boolean) {
  const safeName = childName.trim() || 'Sahabat';
  speakIndonesian(
    `Assalamu'alaikum ${safeName}! Selamat datang di KidyFunverse! Ayo mulai bermain dan belajar bersama!`,
    enabled
  );
}

export function speakChooseIsland(childName: string, enabled: boolean) {
  const safeName = childName.trim() || 'Sahabat';
  speakIndonesian(`Ayo pilih pulau belajarmu, ${safeName}!`, enabled);
}
