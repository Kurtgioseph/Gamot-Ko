import React, { useEffect, useState } from 'react';

export default function SplashScreen({ lang, onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 400 : 1450;
    const fadeMs = prefersReduced ? 150 : 380;

    const exitTimer = setTimeout(() => setExiting(true), holdMs);
    const doneTimer = setTimeout(() => onComplete(), holdMs + fadeMs);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => onComplete(), 220);
  };

  return (
    <div
      onClick={handleSkip}
      role="status"
      aria-label={lang === 'tl' ? 'Binubuksan ang Gamot Ko' : 'Opening Gamot Ko'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F8FC] px-6 select-none cursor-pointer transition-all duration-350 ease-out ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-xs">
        {/* Soft Logo-Matched Sky Halo + App Icon */}
        <div className="relative flex items-center justify-center mb-5">
          <span
            aria-hidden="true"
            className="absolute w-24 h-24 rounded-3xl bg-[#E0F2FE] animate-splash-ring"
          />
          <div className="relative w-20 h-20 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(30,64,175,0.14)] flex items-center justify-center p-2.5 animate-splash-logo">
            <img
              src="./icon.svg"
              alt="Gamot Ko"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] animate-splash-text">
          Gamot Ko
        </h1>

        {/* Bilingual Subtitle */}
        <p className="text-sm text-[#475569] font-medium mt-1.5 animate-splash-sub">
          {lang === 'tl'
            ? 'Offline na Diksyonaryo ng Gamot'
            : 'Offline Philippine Medicine Dictionary'}
        </p>

        {/* Minimal Logo-Blue Progress Bar */}
        <div className="w-28 h-1 rounded-full bg-[#E2E8F0] overflow-hidden mt-7 animate-splash-sub">
          <div className="h-full bg-[#1E40AF] rounded-full animate-splash-bar" />
        </div>
      </div>

      {/* Subtle Bottom Tagline */}
      <p className="absolute bottom-8 text-xs text-[#64748B] font-medium animate-splash-sub">
        {lang === 'tl'
          ? 'Handa kahit walang internet'
          : 'Ready even without internet'}
      </p>
    </div>
  );
}
