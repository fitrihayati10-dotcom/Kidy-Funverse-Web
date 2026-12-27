import React, { useState } from 'react';
import { Award, PartyPopper, Printer, Star } from 'lucide-react';
import { UserProfile } from '../types';
import { TOTAL_ACTIVITIES } from '../utils/gameLogic';
import { playLevelCompleteSound } from '../utils/audio';

interface CertificateScreenProps {
  profile: UserProfile;
  completedCount: number;
  totalStars: number;
}

const PENNANT_COLORS = [
  '#FB7185',
  '#FB923C',
  '#FACC15',
  '#4ADE80',
  '#38BDF8',
  '#C084FC',
  '#F472B6',
  '#FB7185',
  '#FACC15',
  '#4ADE80',
  '#38BDF8',
  '#C084FC',
];

export const CertificateScreen: React.FC<CertificateScreenProps> = ({
  profile,
  completedCount,
  totalStars,
}) => {
  const [celebrating, setCelebrating] = useState(false);

  const avatarSrc =
    profile.avatar === 'girl'
      ? '/src/assets/images/avatar_muslim_girl_1798389526477.jpg'
      : '/src/assets/images/avatar_muslim_boy_1798389527196.jpg';

  const handlePrint = () => {
    window.print();
  };

  const handleCelebrate = () => {
    playLevelCompleteSound(true);
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 1800);
  };

  return (
    <section aria-labelledby="certificate-heading" className="flex flex-col items-center gap-5">
      <div className="no-print w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-4xl">
        <div>
          <h1 id="certificate-heading" className="text-2xl md:text-3xl font-bold text-slate-800">
            Sertifikat Penghargaan Kawaii
          </h1>
          <p className="text-sm font-readable font-semibold text-slate-700">
            Sertifikat penuh warna untuk ananda tersayang! Bisa dicetak atau disimpan PDF.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleCelebrate}
            className="toy-btn toy-btn-yellow px-4 py-3 text-sm md:text-base font-bold flex items-center gap-2"
          >
            <PartyPopper className="w-5 h-5" />
            <span>Rayakan!</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="toy-btn toy-btn-sky px-5 py-3 text-sm md:text-base font-bold flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Super Cute Rainbow Kawaii Certificate (STRICTLY NO DATE anywhere) */}
      <div
        className={`print-only-certificate rainbow-frame p-3 md:p-4 rounded-[2.5rem] shadow-2xl w-full max-w-4xl transition-transform duration-300 ${
          celebrating ? 'scale-[1.02]' : ''
        }`}
      >
        <div className="bg-gradient-to-b from-pink-50 via-amber-50/80 to-sky-50 rounded-[2rem] pt-10 pb-8 px-5 md:px-12 border-4 border-white flex flex-col items-center text-center gap-5 relative overflow-hidden">
          {/* Colorful Party Bunting Pennants Across Top */}
          <svg
            aria-hidden="true"
            viewBox="0 0 720 48"
            className="w-full h-10 md:h-12 absolute top-0 left-0 pointer-events-none"
            preserveAspectRatio="none"
          >
            <path d="M0,4 Q360,24 720,4" fill="none" stroke="#FB7185" strokeWidth="3" />
            {PENNANT_COLORS.map((c, i) => {
              const x1 = i * 60 + 6;
              const x2 = x1 + 48;
              const mid = (x1 + x2) / 2;
              const drop = 4 + Math.sin((mid / 720) * Math.PI) * 10;
              return (
                <polygon
                  key={i}
                  points={`${x1},${drop} ${x2},${drop} ${mid},${drop + 26}`}
                  fill={c}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>

          {/* Celebratory Pop-Confetti Dots */}
          {celebrating && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {[
                { left: '14%', top: '24%', bg: '#FB7185' },
                { left: '26%', top: '16%', bg: '#FACC15' },
                { left: '72%', top: '18%', bg: '#38BDF8' },
                { left: '84%', top: '28%', bg: '#4ADE80' },
                { left: '18%', top: '76%', bg: '#C084FC' },
                { left: '82%', top: '74%', bg: '#FB923C' },
              ].map((dot, idx) => (
                <span
                  key={idx}
                  className="absolute w-4 h-4 rounded-full animate-ping"
                  style={{ left: dot.left, top: dot.top, backgroundColor: dot.bg }}
                />
              ))}
            </div>
          )}

          {/* Kawaii Sticker 1: Smiling Cloud (Top Left) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 110 70"
            className="w-20 md:w-28 absolute top-11 left-3 md:left-6 animate-float-slow opacity-95"
          >
            <path
              d="M25,58 C10,58 6,42 18,34 C20,16 42,10 55,20 C68,8 92,14 96,32 C108,36 108,58 90,58 Z"
              fill="#FFFFFF"
              stroke="#7DD3FC"
              strokeWidth="3"
            />
            <circle cx="46" cy="39" r="3" fill="#1E293B" />
            <circle cx="68" cy="39" r="3" fill="#1E293B" />
            <ellipse cx="39" cy="44" rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
            <ellipse cx="75" cy="44" rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
            <path d="M52 44 Q57 49 62 44" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* Kawaii Sticker 2: Smiling Golden Star Buddy (Top Right) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="w-16 md:w-24 absolute top-10 right-3 md:right-6 animate-twinkle opacity-95"
          >
            <polygon
              points="40,6 49,26 71,29 55,44 59,66 40,56 21,66 25,44 9,29 31,26"
              fill="#FDE047"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="33" cy="38" r="2.8" fill="#1E293B" />
            <circle cx="47" cy="38" r="2.8" fill="#1E293B" />
            <ellipse cx="28" cy="43" rx="3.2" ry="2" fill="#FB7185" opacity="0.7" />
            <ellipse cx="52" cy="43" rx="3.2" ry="2" fill="#FB7185" opacity="0.7" />
            <path d="M36 44 Q40 48 44 44" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          </svg>

          {/* Kawaii Sticker 3: Smiling Crescent & Little Star (Bottom Left) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="hidden sm:block w-16 md:w-20 absolute bottom-4 left-4 md:left-7 animate-float-slow opacity-95"
            style={{ animationDelay: '0.8s' }}
          >
            <path
              d="M48 12 C28 12, 16 26, 16 41 C16 57, 30 66, 48 61 C36 57, 31 47, 31 37 C31 25, 38 17, 48 12 Z"
              fill="#FDE047"
              stroke="#F59E0B"
              strokeWidth="3"
            />
            <circle cx="25" cy="39" r="2.4" fill="#1E293B" />
            <ellipse cx="22" cy="44" rx="3" ry="2" fill="#FB7185" opacity="0.75" />
            <path d="M23 46 Q27 49 30 45" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
            <polygon points="58,24 61,31 68,32 63,37 64,44 58,40 52,44 53,37 48,32 55,31" fill="#F472B6" />
          </svg>

          {/* Kawaii Sticker 4: Blushing Heart Buddy (Bottom Right) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="hidden sm:block w-16 md:w-20 absolute bottom-4 right-4 md:right-7 animate-float-slow opacity-95"
            style={{ animationDelay: '1.4s' }}
          >
            <path
              d="M40 66 C40 66, 12 48, 12 29 C12 18, 21 12, 30 12 C35 12, 38 16, 40 20 C42 16, 45 12, 50 12 C59 12, 68 18, 68 29 C68 48, 40 66, 40 66 Z"
              fill="#FB7185"
              stroke="#E11D48"
              strokeWidth="3"
            />
            <circle cx="31" cy="34" r="2.8" fill="#1E293B" />
            <circle cx="49" cy="34" r="2.8" fill="#1E293B" />
            <ellipse cx="25" cy="39" rx="3.2" ry="2" fill="#FDE047" opacity="0.8" />
            <ellipse cx="55" cy="39" rx="3.2" ry="2" fill="#FDE047" opacity="0.8" />
            <path d="M35 39 Q40 44 45 39" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          </svg>

          {/* Crown + 3D Trophy Mascot */}
          <div className="relative mt-4">
            <img
              src="/src/assets/images/certificate_trophy_mascot_1798389526195.jpg"
              alt="Maskot piala 3D pelangi dan bulan sabit"
              referrerPolicy="no-referrer"
              className="w-32 h-32 md:w-40 md:h-40 rounded-[2rem] object-cover border-4 border-amber-300 shadow-xl animate-float-slow"
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gradient-to-r from-rose-500 via-amber-400 to-sky-500 text-white text-xs md:text-sm font-bold px-4 py-1 rounded-full border-2 border-white shadow">
              Anak Juara Kawaii!
            </span>
          </div>

          <div className="mt-2">
            <p className="text-xs md:text-base font-bold text-sky-600 tracking-wide">
              KidyFunverse · Play, Learn, Grow with Islamic Values!
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-rose-500 mt-1 drop-shadow-xs">
              Sertifikat Anak Hebat
            </h2>
          </div>

          <p className="text-sm md:text-base font-readable font-bold text-slate-600 max-w-lg">
            Diberikan dengan penuh cinta dan bangga kepada sahabat pintar:
          </p>

          {/* Child Avatar & Name Ribbon */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-white px-7 py-4 rounded-[2rem] border-4 border-pink-200 shadow-lg">
            <img
              src={avatarSrc}
              alt={`Foto profil ${profile.name}`}
              referrerPolicy="no-referrer"
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover border-3 border-amber-300 shadow-sm"
            />
            <span className="text-3xl md:text-4xl font-bold text-slate-800">
              {profile.name}
            </span>
          </div>

          {/* Achievement Summary (Stars & Activities ONLY — STRICTLY NO DATE) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-1">
            <div className="bg-amber-100 border-3 border-amber-300 rounded-3xl p-4 flex items-center justify-center gap-3 shadow-sm">
              <Star className="w-9 h-9 text-amber-500 fill-amber-400 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-readable font-bold text-amber-800">
                  Total Bintang Emas
                </p>
                <p className="text-2xl font-bold text-amber-950 tabular-nums">
                  {totalStars} Bintang
                </p>
              </div>
            </div>

            <div className="bg-emerald-100 border-3 border-emerald-300 rounded-3xl p-4 flex items-center justify-center gap-3 shadow-sm">
              <Award className="w-9 h-9 text-emerald-600 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-readable font-bold text-emerald-800">
                  Aktivitas Selesai
                </p>
                <p className="text-2xl font-bold text-emerald-950 tabular-nums">
                  {completedCount} / {TOTAL_ACTIVITIES}
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm md:text-base font-readable font-bold text-purple-700 mt-1 max-w-md">
            Teruslah tersenyum, rajin belajar, dan tumbuh dengan akhlak Islami yang ceria!
          </p>
        </div>
      </div>
    </section>
  );
};
