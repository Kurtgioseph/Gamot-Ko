import React, { useEffect, useState, useRef, useMemo } from 'react';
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
  ChevronLeft,
  ChevronRight,
  ZoomIn,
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
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [failedSlides, setFailedSlides] = useState({});
  const touchStartX = useRef(null);

  const slides = useMemo(() => {
    if (!medicine) return [];
    const mainSrc = medicine.image
      ? `./medicines/${medicine.image}`
      : `./medicines/${medicine.id}.jpg`;
    const list = [
      {
        src: mainSrc,
        label: lang === 'tl' ? 'Generiko / Reference' : 'Generic / Reference',
        brand: null,
      },
    ];
    if (Array.isArray(medicine.brandImages)) {
      for (const item of medicine.brandImages) {
        if (item?.image && item?.brand) {
          list.push({
            src: `./medicines/${item.image}`,
            label: item.brand,
            brand: item.brand,
          });
        }
      }
    }
    return list;
  }, [medicine, lang]);

  const hasMultipleSlides = slides.length > 1;
  const safeSlideIndex =
    slides.length > 0 ? Math.min(activeSlideIndex, slides.length - 1) : 0;
  const currentSlide = slides[safeSlideIndex] || null;

  const goToPrevSlide = (e) => {
    if (e) e.stopPropagation();
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNextSlide = (e) => {
    if (e) e.stopPropagation();
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    if (endX !== null) {
      const delta = endX - touchStartX.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) goToPrevSlide();
        else goToNextSlide();
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    setActiveSlideIndex(0);
    setIsLightboxOpen(false);
    setFailedSlides({});
  }, [medicine?.id]);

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
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
          return;
        }
        stopSpeech();
        onClose();
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        e.preventDefault();
        setActiveSlideIndex(
          (prev) => (prev - 1 + slides.length) % slides.length
        );
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        e.preventDefault();
        setActiveSlideIndex((prev) => (prev + 1) % slides.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      stopSpeech();
    };
  }, [medicine, onClose, isLightboxOpen, slides.length]);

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
          {/* Medicine Photo Carousel (clickable for full-screen lightbox) */}
          <div className="space-y-2">
            <div
              onClick={() => setIsLightboxOpen(true)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsLightboxOpen(true);
                }
              }}
              aria-label={
                lang === 'tl'
                  ? `Palakihin ang larawan ng ${currentSlide?.label || medicine.genericName}`
                  : `Zoom ${currentSlide?.label || medicine.genericName} photo`
              }
              className="group relative w-full h-52 sm:h-60 rounded-xl p-3 bg-[#F5F4F0] border border-[#E7E5E0] hover:border-[#0F5C52]/40 flex items-center justify-center overflow-hidden select-none cursor-zoom-in transition-colors"
            >
              {currentSlide && !failedSlides[currentSlide.src] ? (
                <img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={`${medicine.genericName} — ${currentSlide.label}`}
                  onError={() =>
                    setFailedSlides((prev) => ({
                      ...prev,
                      [currentSlide.src]: true,
                    }))
                  }
                  className="w-full h-full object-contain rounded-lg transition-transform duration-200 group-hover:scale-[1.02]"
                />
              ) : (
                <MedicineIllustration medicine={medicine} size="detail" />
              )}

              {/* Brand / Slide Label Pill (top-left) */}
              {currentSlide && hasMultipleSlides && (
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs border border-[#E7E5E0] shadow-xs text-xs font-semibold text-[#1C1917] flex items-center gap-1.5 pointer-events-none">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      currentSlide.brand ? 'bg-[#0F5C52]' : 'bg-[#78716C]'
                    }`}
                  />
                  <span>{currentSlide.label}</span>
                  <span className="text-[#78716C] font-normal tabular-nums">
                    {safeSlideIndex + 1}/{slides.length}
                  </span>
                </div>
              )}

              {/* Zoom Hint (top-right) */}
              <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E7E5E0] text-[#57534E] group-hover:text-[#0F5C52] shadow-xs transition-colors pointer-events-none">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Inline Left / Right Arrows */}
              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevSlide}
                    aria-label={
                      lang === 'tl' ? 'Nakaraang larawan' : 'Previous image'
                    }
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/92 hover:bg-white border border-[#E7E5E0] shadow-sm flex items-center justify-center text-[#1C1917] hover:text-[#0F5C52] transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextSlide}
                    aria-label={
                      lang === 'tl' ? 'Susunod na larawan' : 'Next image'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/92 hover:bg-white border border-[#E7E5E0] shadow-sm flex items-center justify-center text-[#1C1917] hover:text-[#0F5C52] transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Dot Indicators + Hint */}
            {hasMultipleSlides && (
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={slide.label}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === safeSlideIndex
                          ? 'w-5 bg-[#0F5C52]'
                          : 'w-1.5 bg-[#D6D3CD] hover:bg-[#A8A29E]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] text-[#78716C]">
                  {lang === 'tl'
                    ? 'I-tap ang larawan o pumili ng brand'
                    : 'Tap photo to zoom or pick a brand'}
                </span>
              </div>
            )}
          </div>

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
                {medicine.brandNames.map((brand) => {
                  const slideIdx = slides.findIndex(
                    (s) => s.brand?.toLowerCase() === brand.toLowerCase()
                  );
                  const hasPhoto = slideIdx !== -1;
                  const isActiveBrand = hasPhoto && slideIdx === safeSlideIndex;

                  if (hasPhoto) {
                    return (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setActiveSlideIndex(slideIdx)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                          isActiveBrand
                            ? 'bg-[#E6F4F1] border-[#0F5C52] text-[#0F5C52] font-semibold'
                            : 'bg-[#F7F6F2] border-[#E7E5E0] text-[#1C1917] hover:border-[#0F5C52]/50 hover:bg-[#E6F4F1]/50'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActiveBrand ? 'bg-[#0F5C52]' : 'bg-[#0F5C52]/50'
                          }`}
                        />
                        <span>{brand}</span>
                      </button>
                    );
                  }

                  return (
                    <span
                      key={brand}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F6F2] border border-[#E7E5E0] text-[#1C1917] text-xs font-medium"
                    >
                      {brand}
                    </span>
                  );
                })}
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

      {/* Full-Screen Image Lightbox */}
      {isLightboxOpen && currentSlide && (
        <div
          className="fixed inset-0 z-[60] bg-[#1C1917]/92 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6 animate-backdrop"
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(false);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={currentSlide.label}
        >
          {/* Lightbox Top Bar */}
          <div
            className="w-full max-w-3xl flex items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-semibold truncate">
                {currentSlide.brand
                  ? `${currentSlide.brand} — ${medicine.genericName}`
                  : medicine.genericName}
              </div>
              <div className="text-xs text-white/70">
                {currentSlide.label}
                {hasMultipleSlides &&
                  ` · ${safeSlideIndex + 1} / ${slides.length}`}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label={lang === 'tl' ? 'Isara ang larawan' : 'Close viewer'}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Center Image + Left/Right Arrows */}
          <div
            className="relative w-full max-w-3xl flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {hasMultipleSlides && (
              <button
                type="button"
                onClick={goToPrevSlide}
                aria-label={
                  lang === 'tl' ? 'Nakaraang larawan' : 'Previous image'
                }
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="max-h-[70vh] max-w-[82vw] sm:max-w-[75vw] rounded-2xl bg-[#F5F4F0] p-3 sm:p-4 shadow-2xl flex items-center justify-center overflow-hidden">
              {!failedSlides[currentSlide.src] ? (
                <img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={`${medicine.genericName} — ${currentSlide.label}`}
                  className="max-h-[65vh] max-w-full object-contain rounded-xl"
                />
              ) : (
                <div className="w-64 h-64">
                  <MedicineIllustration medicine={medicine} size="detail" />
                </div>
              )}
            </div>

            {hasMultipleSlides && (
              <button
                type="button"
                onClick={goToNextSlide}
                aria-label={lang === 'tl' ? 'Susunod na larawan' : 'Next image'}
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Lightbox Bottom Brand Switcher Pills */}
          {hasMultipleSlides && (
            <div
              className="flex flex-wrap items-center justify-center gap-2 max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                    idx === safeSlideIndex
                      ? 'bg-white text-[#1C1917] border-white font-semibold'
                      : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
