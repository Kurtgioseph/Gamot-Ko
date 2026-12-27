import React, { useEffect, useState } from 'react';
import {
  X,
  Bookmark,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Languages,
  Volume2,
  VolumeX,
} from 'lucide-react';
import MedicineIllustration from './MedicineIllustration';
import { formatPeso } from './MedicineCard';

export default function MedicineModal({
  medicine,
  lang,
  onToggleLang,
  isSaved,
  onToggleSave,
  cabinetAlerts = [],
  onClose,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (!medicine) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        stopSpeech();
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      stopSpeech();
    };
  }, [medicine, onClose]);

  useEffect(() => {
    stopSpeech();
  }, [lang]);

  if (!medicine) return null;

  const isRx = medicine.prescriptionType === 'Rx';

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();
    const statusText = isRx
      ? lang === 'tl'
        ? 'Kailangan ng reseta ng doktor.'
        : 'Prescription required.'
      : lang === 'tl'
      ? 'Over the counter, walang kailangang reseta.'
      : 'Over the counter medicine.';

    const spokenText = [
      `${medicine.genericName}, ${medicine.strength}.`,
      statusText,
      medicine.purpose[lang],
      medicine.description[lang],
      lang === 'tl' ? 'Paalala:' : 'Safety reminder:',
      medicine.warnings[lang][0],
    ].join(' ');

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = lang === 'tl' ? 'fil-PH' : 'en-US';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const canSpeak =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1917]/50 backdrop-blur-xs p-0 sm:p-4 animate-backdrop"
      onClick={() => {
        stopSpeech();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="medicine-modal-title"
    >
      <div
        className="bg-white w-full max-w-lg max-h-[92vh] rounded-t-3xl sm:rounded-2xl shadow-xl border border-[#E7E5E0] overflow-hidden flex flex-col animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Sticky Top Bar: Mobile Drag Handle + OTC/Rx Badge + Close */}
        <div className="bg-white border-b border-[#E7E5E0] px-5 pt-2.5 sm:pt-3.5 pb-3.5">
          <div className="w-10 h-1 rounded-full bg-[#E7E5E0] mx-auto mb-3 sm:hidden" />
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                isRx
                  ? 'bg-rose-50 text-rose-700 border border-rose-200/80'
                  : 'bg-[#E6F4F1] text-[#0F5C52] border border-[#0F5C52]/15'
              }`}
            >
              {isRx ? (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'tl'
                      ? 'Rx • Kailangan ng Reseta'
                      : 'Rx • Prescription Only'}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'tl'
                      ? 'OTC • Walang Reseta'
                      : 'OTC • Over the Counter'}
                  </span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              aria-label={lang === 'tl' ? 'Isara' : 'Close'}
              className="p-2 -mr-1 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-5 space-y-6">
          {/* Medicine Photo */}
          <MedicineIllustration medicine={medicine} size="detail" />

          {/* Title, Strength, Brands & Clean Action Row */}
          <div className="space-y-4">
            <div>
              <h2
                id="medicine-modal-title"
                className="text-2xl font-bold text-[#1C1917] leading-tight tracking-tight"
              >
                {medicine.genericName}
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                {medicine.strength} ·{' '}
                <span className="capitalize">{medicine.form}</span>
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {medicine.brandNames.map((brand) => (
                  <span
                    key={brand}
                    className="px-2.5 py-1 rounded-lg bg-[#F7F6F2] border border-[#E7E5E0] text-[#1C1917] text-xs font-medium"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Uncrowded Action Row Directly Below Title */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleSave(medicine.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#E6F4F1] text-[#0F5C52] border border-[#0F5C52]/25'
                    : 'bg-[#0F5C52] hover:bg-[#0B463E] text-white'
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                />
                <span>
                  {isSaved
                    ? lang === 'tl'
                      ? 'Nasa Cabinet'
                      : 'Saved in Cabinet'
                    : lang === 'tl'
                    ? 'I-save sa Cabinet'
                    : 'Save to Cabinet'}
                </span>
              </button>

              {canSpeak && (
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-white text-[#1C1917] border-[#E7E5E0] hover:bg-[#F7F6F2]'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>{lang === 'tl' ? 'Itigil' : 'Stop'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-[#0F5C52]" />
                      <span>{lang === 'tl' ? 'Pakinggan' : 'Listen'}</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-white text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] border border-[#E7E5E0] transition-colors cursor-pointer"
              >
                <Languages className="w-4 h-4 text-[#0F5C52]" />
                <span>{lang === 'en' ? 'Taglish' : 'English'}</span>
              </button>
            </div>
          </div>

          {/* Safety-Critical Callout: Cabinet Conflict Warning */}
          {cabinetAlerts.length > 0 && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-700 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'tl'
                    ? 'Babala sa Iyong Cabinet'
                    : 'Safety Alert With Your Cabinet'}
                </span>
              </div>
              {cabinetAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="text-sm text-rose-950 leading-relaxed"
                >
                  <strong className="block font-semibold">
                    {alert.title[lang]}
                  </strong>
                  <span>{alert.message[lang]}</span>
                </div>
              ))}
            </div>
          )}

          {/* Estimated Price Comparison (Clean Divider Section) */}
          <section className="pt-5 border-t border-stone-200 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              {lang === 'tl'
                ? 'Tinatayang Presyo (PHP)'
                : 'Estimated Price (PHP)'}
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-[#0F5C52]">
                  {lang === 'tl' ? 'Generiko' : 'Generic'}
                </div>
                <div className="text-xl font-bold text-[#0F5C52] tabular-nums mt-0.5">
                  {formatPeso(medicine.prices.generic.min)}–
                  {formatPeso(medicine.prices.generic.max)}
                </div>
                <div className="text-xs text-[#57534E] mt-0.5">
                  {medicine.prices.unit}
                </div>
              </div>

              <div className="pl-4 border-l border-stone-200">
                <div className="text-xs font-medium text-[#57534E]">
                  {lang === 'tl' ? 'Branded' : 'Branded'}
                </div>
                <div className="text-xl font-bold text-[#1C1917] tabular-nums mt-0.5">
                  {formatPeso(medicine.prices.branded.min)}–
                  {formatPeso(medicine.prices.branded.max)}
                </div>
                <div className="text-xs text-[#57534E] mt-0.5 truncate">
                  {medicine.prices.branded.exampleBrand}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#57534E]">
              {lang === 'tl'
                ? 'Base sa aktwal na presyo sa mga botika sa PH (Watsons, Southstar, TGP, RiteMED); maaaring mag-iba sa bawat sangay.'
                : 'Based on actual PH retail pharmacy prices (Watsons, Southstar, TGP, RiteMED); branch prices may vary.'}
            </p>
          </section>

          {/* Purpose & How It Works (Clean Divider Section) */}
          <section className="pt-5 border-t border-stone-200 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              {lang === 'tl' ? 'Para Saan Ito?' : 'What Is It For?'}
            </h3>
            <p className="text-[15px] font-semibold text-[#1C1917] leading-relaxed">
              {medicine.purpose[lang]}
            </p>
            <p className="text-[15px] font-normal text-[#57534E] leading-relaxed">
              {medicine.description[lang]}
            </p>
            <p className="text-sm text-[#57534E] pt-1 leading-relaxed">
              <strong className="font-semibold text-[#1C1917]">
                {lang === 'tl' ? 'Paano gumagana: ' : 'How it works: '}
              </strong>
              {medicine.howItWorks[lang]}
            </p>
          </section>

          {/* Symptoms & Uses (Clean Divider Section) */}
          <section className="pt-5 border-t border-stone-200 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              {lang === 'tl' ? 'Mga Sintomas at Gamit' : 'Symptoms & Uses'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {medicine.symptoms.map((sym) => (
                <span
                  key={sym}
                  className="px-2.5 py-1 rounded-lg bg-[#F7F6F2] border border-[#E7E5E0] text-[#57534E] text-xs font-medium capitalize"
                >
                  {sym}
                </span>
              ))}
            </div>
          </section>

          {/* Safety-Critical Callout: Safety Warnings (Amber) */}
          <section className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                {lang === 'tl'
                  ? 'Paalala sa Kaligtasan'
                  : 'Important Safety Reminders'}
              </span>
            </h3>
            <ul className="space-y-1.5 text-sm sm:text-[15px] text-amber-950 list-disc pl-5 font-normal">
              {medicine.warnings[lang].map((warning, idx) => (
                <li key={idx} className="leading-relaxed">
                  {warning}
                </li>
              ))}
            </ul>
          </section>

          {/* Safety-Critical Callout: When to Consult a Doctor */}
          <section
            className={`rounded-xl p-4 border space-y-2 ${
              isRx
                ? 'bg-rose-50/90 border-rose-200/90'
                : 'bg-[#E6F4F1]/70 border-[#0F5C52]/20'
            }`}
          >
            <h3
              className={`text-xs font-semibold uppercase tracking-wide flex items-center gap-1.5 ${
                isRx ? 'text-rose-800' : 'text-[#0F5C52]'
              }`}
            >
              <Stethoscope
                className={`w-4 h-4 shrink-0 ${
                  isRx ? 'text-rose-700' : 'text-[#0F5C52]'
                }`}
              />
              <span>
                {isRx
                  ? lang === 'tl'
                    ? 'Kailangan ng Reseta — Magpakonsulta'
                    : 'Prescription Needed — Consult a Doctor'
                  : lang === 'tl'
                  ? 'Kailan Magpapatingin sa Doktor?'
                  : 'When to Consult a Doctor'}
              </span>
            </h3>
            <p
              className={`text-sm sm:text-[15px] leading-relaxed font-normal ${
                isRx ? 'text-rose-950' : 'text-[#1C1917]'
              }`}
            >
              {medicine.whenToConsult[lang]}
            </p>
          </section>

          {/* Concise Footer Disclaimer */}
          <p className="text-xs text-[#57534E] text-center leading-relaxed pt-1">
            {lang === 'tl'
              ? 'Gabay lamang — hindi kapalit ng payo ng doktor o parmasyutiko.'
              : 'For reference only — not medical advice. Always consult a doctor or pharmacist.'}
          </p>
        </div>
      </div>
    </div>
  );
}
