import React from 'react';
import {
  WifiOff,
  Search,
  ShieldAlert,
  Volume2,
  Languages,
  X,
} from 'lucide-react';

export default function OnboardingModal({ lang, onToggleLang, onFinish }) {
  const features = [
    {
      icon: WifiOff,
      title:
        lang === 'tl'
          ? 'Gumagana Kahit Walang Internet'
          : 'Works 100% Offline',
      desc:
        lang === 'tl'
          ? '75 karaniwang gamot, aktwal na presyo sa PH, at gabay — handa kahit brownout o mahina ang signal.'
          : '75 common Philippine medicines, verified PH pharmacy prices, and safety info cached locally for offline use.',
    },
    {
      icon: Search,
      title:
        lang === 'tl'
          ? 'Hanap gamit ang Sintomas at Presyo'
          : 'Symptom Search & Price Comparison',
      desc:
        lang === 'tl'
          ? 'Maghanap sa Taglish o English at ikumpara ang Generiko vs. Branded na presyo (₱).'
          : 'Search by brand, generic name, or symptom and compare estimated Generic vs. Branded prices (₱).',
    },
    {
      icon: ShieldAlert,
      title:
        lang === 'tl'
          ? 'OTC/Rx Badge at Cabinet Safety Check'
          : 'OTC/Rx Status & Cabinet Safety Check',
      desc:
        lang === 'tl'
          ? 'Nagbababala kung doble ang sangkap (hal. Biogesic + Neozep) sa iyong Cabinet.'
          : 'Automatically warns if saved medicines share active ingredients (e.g. double Paracetamol).',
    },
    {
      icon: Volume2,
      title:
        lang === 'tl'
          ? 'May Boses na Gabay (Voice Readout)'
          : 'Voice Readout for Easy Reading',
      desc:
        lang === 'tl'
          ? 'Pindutin ang Pakinggan sa bawat gamot para basahin nang malakas ang gamit at paalala.'
          : 'Tap Listen on any medicine to hear its purpose and safety reminders read aloud.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1917]/50 backdrop-blur-xs p-0 sm:p-4 animate-backdrop"
      onClick={onFinish}
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div
        className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-2xl shadow-xl border border-[#E7E5E0] overflow-hidden animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Calm Warm Header (No Blue Gradient) */}
        <div className="px-6 pt-5 pb-4 border-b border-[#E7E5E0] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="./icon.svg"
              alt="Gamot Ko"
              className="w-11 h-11 rounded-xl border border-[#E7E5E0] shrink-0"
            />
            <div>
              <h2
                id="guide-modal-title"
                className="text-lg font-bold text-[#1C1917] leading-tight"
              >
                {lang === 'tl' ? 'Gabay sa Gamot Ko' : 'About Gamot Ko'}
              </h2>
              <p className="text-xs text-[#57534E] mt-0.5">
                {lang === 'tl'
                  ? 'Offline na diksyonaryo ng gamot sa Pilipinas'
                  : 'Offline Philippine medicine dictionary'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F7F6F2] hover:bg-[#ECEAE4] text-xs font-medium text-[#1C1917] border border-[#E7E5E0] transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-[#0F5C52]" />
              <span>{lang === 'en' ? 'Taglish' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={onFinish}
              aria-label={lang === 'tl' ? 'Isara' : 'Close'}
              className="p-1.5 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Key Features with Cohesive Muted Teal Icons */}
        <div className="p-6 space-y-5">
          <div className="space-y-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F4F1] text-[#0F5C52] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mt-0.5 font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onFinish}
            className="w-full py-2.5 rounded-xl bg-[#0F5C52] hover:bg-[#0B463E] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {lang === 'tl' ? 'Magsimula' : 'Continue to Gamot Ko'}
          </button>

          <p className="text-xs text-center text-[#57534E] leading-relaxed">
            {lang === 'tl'
              ? 'Gabay lamang — hindi kapalit ng payo ng doktor o parmasyutiko.'
              : 'For reference only — not medical advice. Always consult a doctor or pharmacist.'}
          </p>
        </div>
      </div>
    </div>
  );
}
