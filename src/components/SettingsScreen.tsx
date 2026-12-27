import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SoundSettings } from '../types';

interface SettingsScreenProps {
  settings: SoundSettings;
  onUpdateSettings: (next: SoundSettings) => void;
  onResetProgress: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const toggle = (key: keyof SoundSettings) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <section aria-labelledby="settings-heading" className="max-w-2xl mx-auto flex flex-col gap-5">
      <div className="toy-card bg-white/95 p-5 md:p-6">
        <h1 id="settings-heading" className="text-2xl md:text-3xl font-bold text-slate-800">
          Pengaturan Suara & Progres
        </h1>
        <p className="text-sm font-readable font-semibold text-slate-600 mt-1">
          Atur efek suara, musik latar ceria, dan pemandu suara Indonesia.
        </p>
      </div>

      <div className="toy-card bg-white/95 p-5 md:p-6 flex flex-col gap-4">
        {/* SFX Toggle */}
        <div className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 border-2 border-white shadow-sm flex items-center justify-center shrink-0">
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M14 26 H25 L39 14 V50 L25 38 H14 C11 38 11 26 14 26 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M46 23 Q52 32 46 41" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <path d="M51 18 Q59 32 51 46" stroke="#FB7185" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <circle cx="29" cy="30" r="1.8" fill="#1E293B" />
                <circle cx="29" cy="35" r="1.8" fill="#FB7185" opacity="0.7" />
              </svg>
            </div>
            <div>
              <p className="text-base font-bold text-slate-800">Suara Efek</p>
              <p className="text-xs font-readable font-medium text-slate-500">
                Bunyi ketukan, mewarnai, dan fanfare bintang
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.sfx}
            aria-label="Aktifkan Suara Efek"
            onClick={() => toggle('sfx')}
            className={`toy-btn px-5 py-2 text-sm font-bold min-w-[84px] ${
              settings.sfx ? 'toy-btn-mint' : 'toy-btn-white text-slate-500'
            }`}
          >
            {settings.sfx ? 'Aktif' : 'Mati'}
          </button>
        </div>

        {/* Music Toggle */}
        <div className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-white shadow-sm flex items-center justify-center shrink-0">
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M26 42 V18 L48 13 V37" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M26 24 L48 19" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="20" cy="44" r="8" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
                <circle cx="42" cy="39" r="8" fill="#FB7185" stroke="#1E293B" strokeWidth="2.4" />
                <circle cx="18" cy="43" r="1.4" fill="#1E293B" />
                <circle cx="22" cy="43" r="1.4" fill="#1E293B" />
                <circle cx="40" cy="38" r="1.4" fill="#1E293B" />
                <circle cx="44" cy="38" r="1.4" fill="#1E293B" />
              </svg>
            </div>
            <div>
              <p className="text-base font-bold text-slate-800">Musik Latar</p>
              <p className="text-xs font-readable font-medium text-slate-500">
                Melodi ceria lembut selama bermain
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.music}
            aria-label="Aktifkan Musik Latar"
            onClick={() => toggle('music')}
            className={`toy-btn px-5 py-2 text-sm font-bold min-w-[84px] ${
              settings.music ? 'toy-btn-mint' : 'toy-btn-white text-slate-500'
            }`}
          >
            {settings.music ? 'Aktif' : 'Mati'}
          </button>
        </div>

        {/* Voice Guide Toggle */}
        <div className="flex items-center justify-between gap-4 py-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 border-2 border-white shadow-sm flex items-center justify-center shrink-0">
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect x="23" y="12" width="18" height="26" rx="9" fill="#C084FC" stroke="#1E293B" strokeWidth="2.4" />
                <path d="M16 32 C16 42, 48 42, 48 32" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M32 41 V52 M24 52 H40" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
                <circle cx="29" cy="23" r="1.7" fill="#1E293B" />
                <circle cx="35" cy="23" r="1.7" fill="#1E293B" />
                <circle cx="27" cy="26" r="1.8" fill="#FB7185" opacity="0.7" />
                <circle cx="37" cy="26" r="1.8" fill="#FB7185" opacity="0.7" />
              </svg>
            </div>
            <div>
              <p className="text-base font-bold text-slate-800">Pemandu Suara</p>
              <p className="text-xs font-readable font-medium text-slate-500">
                Sapaan sambutan & pembacaaan soal Bahasa Indonesia
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.voice}
            aria-label="Aktifkan Pemandu Suara"
            onClick={() => toggle('voice')}
            className={`toy-btn px-5 py-2 text-sm font-bold min-w-[84px] ${
              settings.voice ? 'toy-btn-mint' : 'toy-btn-white text-slate-500'
            }`}
          >
            {settings.voice ? 'Aktif' : 'Mati'}
          </button>
        </div>
      </div>

      {/* Reset Progress Card */}
      <div className="toy-card bg-rose-50/95 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-rose-900">Ulangi Progres Belajar</h2>
          <p className="text-xs md:text-sm font-readable font-medium text-rose-700 mt-0.5">
            Menghapus seluruh bintang dan mengulang 400 aktivitas dari awal.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="toy-btn toy-btn-coral px-5 py-2.5 text-sm font-bold flex items-center gap-2 shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Progres</span>
        </button>
      </div>

      {/* Confirmation Dialog */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-reset-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="toy-card bg-white max-w-md w-full p-6 flex flex-col gap-4 animate-pop-bounce text-center">
            <h3 id="confirm-reset-title" className="text-xl font-bold text-slate-800">
              Yakin ingin Reset Progres?
            </h3>
            <p className="text-sm font-readable font-semibold text-slate-600">
              Semua bintang emas dan catatan aktivitas selesai akan kembali menjadi 0.
            </p>
            <div className="flex items-center justify-center gap-3 mt-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="toy-btn toy-btn-white px-5 py-2.5 text-sm font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="toy-btn toy-btn-coral px-5 py-2.5 text-sm font-bold"
              >
                Ya, Reset Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
