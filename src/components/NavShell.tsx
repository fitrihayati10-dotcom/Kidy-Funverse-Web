import React from 'react';
import { Star } from 'lucide-react';
import { AppScreen, UserProfile } from '../types';
import { TOTAL_ACTIVITIES } from '../utils/gameLogic';
import { KawaiiMenuIcon } from './KawaiiIcons';

interface NavShellProps {
  activeScreen: AppScreen;
  profile: UserProfile;
  completedCount: number;
  totalStars: number;
  onNavigate: (screen: AppScreen) => void;
  onGoSplashHome: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: AppScreen;
  label: string;
  shortLabel: string;
  iconKey: 'pulau' | 'profil' | 'hadiah' | 'sertifikat' | 'pengaturan';
}[] = [
  { id: 'home', label: 'Pulau Belajar', shortLabel: 'Pulau', iconKey: 'pulau' },
  { id: 'profile', label: 'Profil Anak', shortLabel: 'Profil', iconKey: 'profil' },
  { id: 'rewards', label: 'Hadiah', shortLabel: 'Hadiah', iconKey: 'hadiah' },
  { id: 'certificate', label: 'Sertifikat', shortLabel: 'Sertifikat', iconKey: 'sertifikat' },
  { id: 'settings', label: 'Pengaturan', shortLabel: 'Atur', iconKey: 'pengaturan' },
];

export const NavShell: React.FC<NavShellProps> = ({
  activeScreen,
  profile,
  completedCount,
  totalStars,
  onNavigate,
  onGoSplashHome,
  children,
}) => {
  const avatarSrc =
    profile.avatar === 'girl'
      ? '/src/assets/images/avatar_muslim_girl_1798389526477.jpg'
      : '/src/assets/images/avatar_muslim_boy_1798389527196.jpg';

  const currentNavId =
    activeScreen === 'island' || activeScreen === 'activity' ? 'home' : activeScreen;

  return (
    <div className="relative z-10 min-h-screen flex flex-col md:flex-row">
      {/* Desktop & Tablet Left Navigation Rail */}
      <aside
        aria-label="Navigasi Utama"
        className="no-print hidden md:flex md:flex-col md:w-24 lg:w-52 shrink-0 bg-white/75 backdrop-blur-md border-r-4 border-white/90 shadow-lg p-3 lg:p-3.5 justify-between sticky top-0 h-screen z-20"
      >
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onGoSplashHome}
            aria-label="Kembali ke Halaman Pembuka"
            className="flex items-center gap-2.5 p-2 rounded-2xl hover:bg-sky-50/90 transition-colors cursor-pointer"
          >
            <img
              src="/src/assets/images/app_icon_kawaii_1798389526398.jpg"
              alt="KidyFunverse"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-2xl border-2 border-white shadow shrink-0"
            />
            <span className="hidden lg:block text-base font-bold text-sky-600 leading-tight text-left">
              KidyFunverse
            </span>
          </button>

          <nav className="flex flex-col gap-2.5 mt-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`toy-btn flex items-center justify-center lg:justify-start gap-2.5 px-3 py-2.5 text-sm font-bold whitespace-nowrap ${
                    isActive ? 'toy-btn-sky' : 'toy-btn-white text-slate-700'
                  }`}
                >
                  <KawaiiMenuIcon name={item.iconKey} avatar={profile.avatar} size={30} />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 bg-sky-50/90 p-3 rounded-2xl border-2 border-white">
          <p className="text-xs font-readable font-bold text-sky-700">
            Progres Belajar
          </p>
          <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-sky-200">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${Math.min(100, (completedCount / TOTAL_ACTIVITIES) * 100)}%` }}
            />
          </div>
          <p className="text-xs font-readable font-bold text-slate-700 tabular-nums">
            {completedCount} / {TOTAL_ACTIVITIES} Aktivitas
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 md:pb-8">
        {/* Top Child Status Header */}
        <header className="no-print sticky top-0 z-10 bg-white/75 backdrop-blur-md border-b-4 border-white/90 shadow-sm px-3 py-2.5 md:px-5 md:py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 md:gap-4">
            {/* Avatar + Greeting + Progress */}
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="flex items-center gap-2.5 md:gap-3 text-left min-w-0 group cursor-pointer"
            >
              <img
                src={avatarSrc}
                alt={`Avatar ${profile.name}`}
                referrerPolicy="no-referrer"
                className="w-11 h-11 md:w-12 md:h-12 rounded-2xl border-3 border-sky-300 shadow-sm object-cover shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0">
                <p className="text-sm md:text-lg font-bold text-slate-800 truncate">
                  Halo, {profile.name}!
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm font-readable font-bold text-sky-700 tabular-nums whitespace-nowrap">
                  <span>{completedCount} / {TOTAL_ACTIVITIES}</span>
                  <span className="sm:hidden"> Selesai</span>
                  <span className="hidden sm:inline"> Aktivitas Selesai</span>
                </p>
              </div>
            </button>

            {/* Right Controls: Total Gold Stars + Home + Settings */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                aria-label={`Total bintang emas: ${totalStars}`}
                className="flex items-center gap-1 sm:gap-1.5 bg-amber-100 border-2 border-amber-300 px-2.5 sm:px-3 py-1.5 rounded-2xl shadow-sm"
              >
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-400 shrink-0" />
                <span className="text-xs sm:text-sm md:text-base font-bold text-amber-900 tabular-nums">
                  {totalStars}
                </span>
              </div>

              <button
                type="button"
                onClick={onGoSplashHome}
                aria-label="Home (Halaman Pembuka)"
                className="toy-btn toy-btn-yellow p-1.5 sm:px-3 sm:py-1.5 flex items-center gap-1.5"
              >
                <KawaiiMenuIcon name="home" size={24} />
                <span className="hidden sm:inline text-sm font-bold">Home</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('settings')}
                aria-label="Pengaturan"
                className="toy-btn toy-btn-sky p-1.5 sm:px-3 sm:py-1.5 flex items-center gap-1.5"
              >
                <KawaiiMenuIcon name="pengaturan" size={24} />
                <span className="hidden lg:inline text-sm font-bold">Pengaturan</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-3 py-4 md:px-5 md:py-5">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (< md) */}
      <nav
        aria-label="Navigasi Bawah"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/90 backdrop-blur-md border-t-4 border-sky-200 shadow-[0_-6px_20px_rgba(15,23,42,0.1)] px-1.5 pt-1.5 pb-[calc(0.4rem+env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center justify-around gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentNavId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded-2xl min-w-[60px] transition-transform active:scale-95 ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md'
                    : 'text-slate-600 hover:bg-sky-50'
                }`}
              >
                <KawaiiMenuIcon name={item.iconKey} avatar={profile.avatar} size={26} />
                <span className="text-[11px] font-bold mt-0.5 whitespace-nowrap">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
