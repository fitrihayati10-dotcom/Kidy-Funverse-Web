import React, { useRef, useState } from 'react';
import { Check, Eraser } from 'lucide-react';
import { AvatarId, UserProfile } from '../types';
import { KeyEventRecord, processAntiDoubleInput } from '../utils/antiDoubleInput';

interface ProfileScreenProps {
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ profile, onSaveProfile }) => {
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState<AvatarId>(profile.avatar);
  const [savedNotice, setSavedNotice] = useState(false);

  const lastKeyRef = useRef<KeyEventRecord | null>(null);
  const isComposingRef = useRef(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const now = performance.now();
    const res = processAntiDoubleInput(
      name,
      raw,
      now,
      lastKeyRef.current,
      isComposingRef.current
    );
    lastKeyRef.current = res.lastKey;
    setName(res.value);
    setSavedNotice(false);
  };

  const handleClearName = () => {
    lastKeyRef.current = null;
    setName('');
    setSavedNotice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim() || 'Sahabat';
    setName(clean);
    onSaveProfile({ name: clean, avatar });
    setSavedNotice(true);
  };

  return (
    <section
      aria-labelledby="profile-heading"
      className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-xl min-h-[540px] flex items-center justify-center p-4 md:p-8"
    >
      {/* Full Kawaii World Backdrop */}
      <img
        src="/src/assets/images/profile_kawaii_world_1798389528996.jpg"
        alt="Latar dunia kawaii ceria KidyFunverse"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-white/35 backdrop-blur-[2px]" />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 toy-card bg-white/95 w-full max-w-xl p-6 md:p-8 flex flex-col gap-6"
      >
        <div className="text-center">
          <h1 id="profile-heading" className="text-2xl md:text-3xl font-bold text-slate-800">
            Profil Anak Hebat
          </h1>
          <p className="text-sm font-readable font-semibold text-slate-600 mt-1">
            Tulis namamu dan pilih karakter 3D kesukaanmu!
          </p>
        </div>

        {/* Name Input with Anti-Double Keyboard & Clear Button */}
        <div className="flex flex-col gap-2">
          <label htmlFor="child-name-input" className="text-sm font-bold text-slate-700">
            Nama Anak
          </label>
          <div className="flex items-center gap-2">
            <input
              id="child-name-input"
              type="text"
              value={name}
              onChange={handleNameChange}
              onCompositionStart={() => {
                isComposingRef.current = true;
              }}
              onCompositionEnd={(e) => {
                isComposingRef.current = false;
                const res = processAntiDoubleInput(
                  name,
                  e.currentTarget.value,
                  performance.now(),
                  lastKeyRef.current,
                  true
                );
                lastKeyRef.current = res.lastKey;
                setName(res.value);
              }}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="words"
              spellCheck={false}
              inputMode="text"
              placeholder="Contoh: Azzam atau Aisyah"
              className="flex-1 px-4 py-3 text-lg font-bold text-slate-800 bg-sky-50 border-3 border-sky-300 rounded-2xl focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={handleClearName}
              aria-label="Hapus teks nama"
              className="toy-btn toy-btn-coral p-3.5 shrink-0"
            >
              <Eraser className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs font-readable font-semibold text-slate-500">
            Mendukung huruf kembar alami seperti “Azzam” tanpa ketik ganda tak sengaja.
          </p>
        </div>

        {/* Exact 2 3D Avatar Choices */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold text-slate-700">Pilih Karakter 3D</span>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setAvatar('boy');
                setSavedNotice(false);
              }}
              aria-pressed={avatar === 'boy'}
              className={`toy-card p-3 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                avatar === 'boy'
                  ? 'bg-sky-100 border-sky-500 ring-4 ring-sky-300'
                  : 'bg-white hover:bg-slate-50'
              }`}
            >
              <img
                src="/src/assets/images/avatar_muslim_boy_1798389527196.jpg"
                alt="Anak Laki-Laki Muslim Berpeci"
                referrerPolicy="no-referrer"
                className="w-28 h-28 md:w-32 md:h-32 rounded-2xl object-cover border-2 border-white shadow"
              />
              <span className="text-sm md:text-base font-bold text-slate-800">
                Anak Muslim Berpeci
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAvatar('girl');
                setSavedNotice(false);
              }}
              aria-pressed={avatar === 'girl'}
              className={`toy-card p-3 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                avatar === 'girl'
                  ? 'bg-pink-100 border-pink-500 ring-4 ring-pink-300'
                  : 'bg-white hover:bg-slate-50'
              }`}
            >
              <img
                src="/src/assets/images/avatar_muslim_girl_1798389526477.jpg"
                alt="Anak Perempuan Muslimah Berhijab"
                referrerPolicy="no-referrer"
                className="w-28 h-28 md:w-32 md:h-32 rounded-2xl object-cover border-2 border-white shadow"
              />
              <span className="text-sm md:text-base font-bold text-slate-800">
                Anak Muslimah Berhijab
              </span>
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="toy-btn toy-btn-mint py-3.5 px-6 text-lg font-bold flex items-center justify-center gap-2"
        >
          <Check className="w-6 h-6" />
          <span>Simpan Profil</span>
        </button>

        {savedNotice && (
          <p
            role="status"
            className="text-center text-sm font-readable font-bold text-emerald-700 bg-emerald-50 border-2 border-emerald-200 rounded-xl py-2"
          >
            Profil berhasil disimpan! Halo, {name}!
          </p>
        )}
      </form>
    </section>
  );
};
