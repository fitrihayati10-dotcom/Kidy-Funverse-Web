import React from 'react';
import { Volume2, Play } from 'lucide-react';

interface SplashScreenProps {
  childName: string;
  onStart: () => void;
  onReplayGreeting: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  childName,
  onStart,
  onReplayGreeting,
}) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 py-6">
      {/* Full-Screen Kawaii 3D World Landscape */}
      <img
        src="/src/assets/images/splash_kawaii_world_1798389524517.jpg"
        alt="Dunia ceria KidyFunverse dengan masjid pastel, pelangi, dan hewan lucu"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Gentle atmospheric radial readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-sky-900/10 via-white/15 to-emerald-950/20"
      />

      {/* Centered Content Overlay */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full gap-4 md:gap-5">
        {/* a) Floating 3D App Icon (tap to replay greeting) */}
        <button
          type="button"
          onClick={onReplayGreeting}
          aria-label="Putar ulang suara sambutan KidyFunverse"
          className="group relative animate-float-slow rounded-[2rem] p-2 bg-white/90 border-4 border-white shadow-[0_12px_28px_rgba(37,182,245,0.45)] transition-transform active:scale-95 focus-visible:outline-4 focus-visible:outline-yellow-400 cursor-pointer"
        >
          <img
            src="/src/assets/images/app_icon_kawaii_1798389526398.jpg"
            alt="Ikon utama KidyFunverse"
            referrerPolicy="no-referrer"
            className="w-24 h-24 md:w-32 md:h-32 rounded-[1.5rem] object-cover"
          />
          <span className="absolute -bottom-2 -right-2 bg-sky-500 text-white rounded-full p-2 border-2 border-white shadow-md group-hover:scale-110 transition-transform">
            <Volume2 className="w-4 h-4" />
          </span>
        </button>

        {/* b) Colorful Text Logo "Kidy Funverse" in clean white frame */}
        <div className="bg-white/95 px-6 py-3 md:px-8 md:py-4 rounded-[2rem] border-4 border-white shadow-[0_10px_0_rgba(14,165,233,0.22),0_18px_32px_rgba(15,23,42,0.18)]">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-none flex items-center justify-center gap-1.5 flex-wrap">
            <span>
              <span className="text-sky-500">K</span>
              <span className="text-rose-500">i</span>
              <span className="text-amber-500">d</span>
              <span className="text-emerald-500">y</span>
            </span>
            <span>
              <span className="text-purple-500">F</span>
              <span className="text-pink-500">u</span>
              <span className="text-orange-500">n</span>
              <span className="text-sky-500">v</span>
              <span className="text-emerald-500">e</span>
              <span className="text-amber-500">r</span>
              <span className="text-rose-500">s</span>
              <span className="text-purple-500">e</span>
            </span>
          </h1>
        </div>

        {/* c) Slogan Badge */}
        <div className="bg-sky-500/95 text-white px-5 py-2 rounded-2xl border-2 border-white shadow-lg">
          <p className="text-sm md:text-lg font-semibold tracking-wide">
            Play, Learn, Grow with Islamic Values!
          </p>
        </div>

        {/* Greeting preview for child */}
        <p className="bg-white/90 text-slate-800 px-4 py-1.5 rounded-xl border-2 border-white text-sm md:text-base font-readable font-bold shadow">
          Assalamu’alaikum, <span className="text-sky-600">{childName}</span>!
        </p>

        {/* d) Big Yellow 3D Toy CTA Button + Info */}
        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="toy-btn toy-btn-yellow px-8 py-4 md:px-11 md:py-5 text-xl md:text-2xl font-bold flex items-center gap-3 mt-1"
        >
          <Play className="w-7 h-7 fill-current" />
          <span>Mulai Bermain!</span>
        </button>

        <p className="bg-white/90 text-slate-700 px-4 py-2 rounded-2xl border-2 border-white text-xs md:text-sm font-readable font-bold shadow-sm">
          20 Pulau Belajar • 400 Aktivitas Seru • Usia 3–8 Tahun
        </p>
      </div>
    </div>
  );
};
