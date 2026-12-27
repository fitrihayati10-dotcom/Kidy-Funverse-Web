import React from 'react';

export const KawaiiBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #4FD1FF 0%, #8CE7FF 24%, #C7F9CC 52%, #FFF3B0 76%, #FFC2D1 100%)',
      }}
    >
      {/* Full-color Glowing Rainbow Arc */}
      <svg
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[1100px] max-w-none h-[340px] opacity-65 animate-float-slow"
        viewBox="0 0 900 320"
      >
        <path d="M60 300 A390 250 0 0 1 840 300" fill="none" stroke="#FB7185" strokeWidth="22" strokeLinecap="round" />
        <path d="M84 300 A366 226 0 0 1 816 300" fill="none" stroke="#FB923C" strokeWidth="22" strokeLinecap="round" />
        <path d="M108 300 A342 202 0 0 1 792 300" fill="none" stroke="#FACC15" strokeWidth="22" strokeLinecap="round" />
        <path d="M132 300 A318 178 0 0 1 768 300" fill="none" stroke="#4ADE80" strokeWidth="22" strokeLinecap="round" />
        <path d="M156 300 A294 154 0 0 1 744 300" fill="none" stroke="#38BDF8" strokeWidth="22" strokeLinecap="round" />
        <path d="M180 300 A270 130 0 0 1 720 300" fill="none" stroke="#C084FC" strokeWidth="22" strokeLinecap="round" />
      </svg>

      {/* Colorful Twinkling Stars */}
      <svg className="absolute top-10 left-[10%] w-7 h-7 animate-twinkle" viewBox="0 0 24 24">
        <path
          d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z"
          fill="#FDE047"
          stroke="#F59E0B"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute top-24 right-[20%] w-6 h-6 animate-twinkle"
        style={{ animationDelay: '0.9s' }}
        viewBox="0 0 24 24"
      >
        <path
          d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z"
          fill="#F472B6"
          stroke="#EC4899"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute top-44 left-[44%] w-5 h-5 animate-twinkle"
        style={{ animationDelay: '0.4s' }}
        viewBox="0 0 24 24"
      >
        <path
          d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z"
          fill="#FFFFFF"
        />
      </svg>
      <svg
        className="hidden sm:block absolute top-1/2 left-[22%] w-6 h-6 animate-twinkle"
        style={{ animationDelay: '1.4s' }}
        viewBox="0 0 24 24"
      >
        <path
          d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z"
          fill="#A855F7"
        />
      </svg>

      {/* Smiling Kawaii Sun with Rotating Sunbeams */}
      <div className="absolute top-4 right-4 md:right-14 w-24 h-24 md:w-32 md:h-32 animate-float-slow">
        <svg className="w-full h-full" viewBox="0 0 140 140">
          <g className="animate-spin-sun" style={{ transformOrigin: '70px 70px' }}>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <rect
                key={deg}
                x="66"
                y="6"
                width="8"
                height="18"
                rx="4"
                fill="#FDE047"
                transform={`rotate(${deg} 70 70)`}
              />
            ))}
          </g>
          <circle cx="70" cy="70" r="44" fill="#FEF08A" opacity="0.55" />
          <circle cx="70" cy="70" r="35" fill="#FACC15" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="58" cy="65" r="4" fill="#1E293B" />
          <circle cx="56.8" cy="63.6" r="1.4" fill="#FFFFFF" />
          <circle cx="82" cy="65" r="4" fill="#1E293B" />
          <circle cx="80.8" cy="63.6" r="1.4" fill="#FFFFFF" />
          <circle cx="51" cy="73" r="5" fill="#FB7185" opacity="0.65" />
          <circle cx="89" cy="73" r="5" fill="#FB7185" opacity="0.65" />
          <path
            d="M61 75 Q70 84 79 75"
            fill="none"
            stroke="#1E293B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Floating Smiling Cartoon Cloud Left */}
      <svg
        className="absolute top-12 left-3 md:left-24 w-28 md:w-44 animate-drift-cloud opacity-95"
        viewBox="0 0 160 90"
      >
        <path
          d="M35,72 C16,72 10,54 24,44 C26,24 52,16 68,28 C82,12 114,16 122,38 C142,40 148,68 126,72 Z"
          fill="#FFFFFF"
          stroke="#7DD3FC"
          strokeWidth="3"
        />
        <circle cx="66" cy="49" r="3.2" fill="#1E293B" />
        <circle cx="92" cy="49" r="3.2" fill="#1E293B" />
        <circle cx="59" cy="55" r="4.5" fill="#FDA4AF" opacity="0.8" />
        <circle cx="99" cy="55" r="4.5" fill="#FDA4AF" opacity="0.8" />
        <path
          d="M73,54 Q79,61 85,54"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Smiling Cartoon Cloud Right */}
      <svg
        className="hidden md:block absolute top-32 right-44 w-40 animate-drift-cloud opacity-95"
        style={{ animationDelay: '2.2s' }}
        viewBox="0 0 160 90"
      >
        <path
          d="M35,72 C16,72 10,54 24,44 C26,24 52,16 68,28 C82,12 114,16 122,38 C142,40 148,68 126,72 Z"
          fill="#FFF1F2"
          stroke="#FBCFE8"
          strokeWidth="3"
        />
        <circle cx="66" cy="49" r="3.2" fill="#1E293B" />
        <circle cx="92" cy="49" r="3.2" fill="#1E293B" />
        <circle cx="59" cy="55" r="4.2" fill="#FB7185" opacity="0.65" />
        <circle cx="99" cy="55" r="4.2" fill="#FB7185" opacity="0.65" />
        <path
          d="M73,54 Q79,61 85,54"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Fluttering Kawaii Butterfly Left */}
      <svg
        className="absolute top-[34%] left-[5%] w-12 h-12 md:w-14 md:h-14 animate-flutter opacity-90"
        viewBox="0 0 64 64"
      >
        <ellipse cx="21" cy="25" rx="11" ry="12" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2.5" />
        <ellipse cx="43" cy="25" rx="11" ry="12" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2.5" />
        <ellipse cx="23" cy="40" rx="8" ry="9" fill="#C084FC" stroke="#FFFFFF" strokeWidth="2.5" />
        <ellipse cx="41" cy="40" rx="8" ry="9" fill="#C084FC" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="29.5" y="18" width="5" height="28" rx="2.5" fill="#FACC15" />
        <circle cx="20" cy="24" r="3" fill="#FEF08A" />
        <circle cx="44" cy="24" r="3" fill="#FEF08A" />
      </svg>

      {/* Fluttering Happy Kawaii Bee Right */}
      <svg
        className="hidden sm:block absolute top-[45%] right-[6%] w-12 h-12 md:w-14 md:h-14 animate-flutter opacity-90"
        style={{ animationDelay: '1.8s' }}
        viewBox="0 0 64 64"
      >
        <ellipse cx="24" cy="20" rx="9" ry="7" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="2" />
        <ellipse cx="40" cy="20" rx="9" ry="7" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="2" />
        <ellipse cx="32" cy="36" rx="16" ry="13" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M25 24 V48 M35 23 V49" stroke="#1E293B" strokeWidth="4" />
        <circle cx="21" cy="35" r="2.2" fill="#1E293B" />
        <circle cx="19" cy="39" r="2.5" fill="#FB7185" opacity="0.7" />
      </svg>

      {/* Floating Pastel Bubbles */}
      <div className="absolute bottom-36 left-[18%] w-8 h-8 rounded-full bg-pink-300/45 border-2 border-white/70 animate-bubble" />
      <div
        className="absolute bottom-44 right-[26%] w-10 h-10 rounded-full bg-sky-300/45 border-2 border-white/70 animate-bubble"
        style={{ animationDelay: '1.6s' }}
      />
      <div
        className="hidden md:block absolute bottom-48 left-[58%] w-7 h-7 rounded-full bg-yellow-300/50 border-2 border-white/70 animate-bubble"
        style={{ animationDelay: '2.8s' }}
      />

      {/* Full-color Rolling Pastel & Green Hills + Swaying Kawaii Flowers */}
      <svg
        className="absolute bottom-0 left-0 w-full h-36 md:h-48"
        preserveAspectRatio="none"
        viewBox="0 0 1440 220"
      >
        <path
          d="M0,105 Q320,25 680,95 T1440,75 L1440,220 L0,220 Z"
          fill="#6EE7B7"
        />
        <path
          d="M0,135 Q360,55 760,120 T1440,100 L1440,220 L0,220 Z"
          fill="#4ADE80"
        />
        <path
          d="M0,165 Q460,100 920,160 T1440,135 L1440,220 L0,220 Z"
          fill="#22C55E"
        />
        {/* Colorful Kawaii Flowers with swaying animation */}
        <g className="animate-sway" style={{ transformOrigin: '140px 185px' }}>
          <path d="M140 162 V190" stroke="#15803D" strokeWidth="4" />
          <circle cx="140" cy="158" r="10" fill="#FB7185" />
          <circle cx="140" cy="158" r="4.5" fill="#FDE047" />
        </g>
        <g className="animate-sway" style={{ transformOrigin: '380px 180px', animationDelay: '0.6s' }}>
          <path d="M380 156 V185" stroke="#15803D" strokeWidth="4" />
          <circle cx="380" cy="152" r="10" fill="#FDE047" />
          <circle cx="380" cy="152" r="4.5" fill="#FFFFFF" />
        </g>
        <g className="animate-sway" style={{ transformOrigin: '640px 190px', animationDelay: '1.1s' }}>
          <path d="M640 166 V195" stroke="#15803D" strokeWidth="4" />
          <circle cx="640" cy="162" r="10" fill="#C084FC" />
          <circle cx="640" cy="162" r="4.5" fill="#FDE047" />
        </g>
        <g className="animate-sway" style={{ transformOrigin: '960px 185px', animationDelay: '0.4s' }}>
          <path d="M960 158 V188" stroke="#15803D" strokeWidth="4" />
          <circle cx="960" cy="154" r="10" fill="#FB7185" />
          <circle cx="960" cy="154" r="4.5" fill="#FDE047" />
        </g>
        <g className="animate-sway" style={{ transformOrigin: '1260px 182px', animationDelay: '1.5s' }}>
          <path d="M1260 154 V184" stroke="#15803D" strokeWidth="4" />
          <circle cx="1260" cy="150" r="10" fill="#38BDF8" />
          <circle cx="1260" cy="150" r="4.5" fill="#FDE047" />
        </g>
      </svg>
    </div>
  );
};
