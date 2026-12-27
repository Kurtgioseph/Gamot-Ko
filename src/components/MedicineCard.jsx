import React from 'react';
import { Bookmark, ShieldAlert, CheckCircle2 } from 'lucide-react';
import MedicineIllustration from './MedicineIllustration';

export function formatPeso(amount) {
  return `₱${amount.toFixed(2).replace(/\.00$/, '')}`;
}

export default function MedicineCard({
  medicine,
  lang,
  isSaved,
  onToggleSave,
  onSelect,
}) {
  const isRx = medicine.prescriptionType === 'Rx';

  return (
    <article
      onClick={() => onSelect(medicine)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(medicine);
        }
      }}
      className="group flex flex-col h-full bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#0284C7]/50 hover:shadow-[0_4px_16px_rgba(30,64,175,0.08)] active:scale-[0.995] transition-all p-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/30"
    >
      {/* Top Row: Thumbnail + Core Info */}
      <div className="flex gap-3.5 items-start flex-1">
        <MedicineIllustration medicine={medicine} size="thumb" />

        <div className="flex-1 min-w-0">
          {/* OTC/Rx Tag + Bookmark Toggle */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${
                isRx
                  ? 'bg-rose-50 text-rose-700 border border-rose-200/80'
                  : 'bg-[#E0F2FE] text-[#1E40AF] border border-[#0284C7]/20'
              }`}
            >
              {isRx ? (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'tl' ? 'Rx • Reseta' : 'Rx Only'}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'tl' ? 'OTC • Walang Reseta' : 'OTC'}</span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(medicine.id);
              }}
              aria-label={
                isSaved
                  ? lang === 'tl'
                    ? 'Alisin sa Cabinet'
                    : 'Remove from Cabinet'
                  : lang === 'tl'
                  ? 'I-save sa Cabinet'
                  : 'Save to Cabinet'
              }
              aria-pressed={isSaved}
              className={`w-8 h-8 -mt-1 -mr-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'text-[#1E40AF] bg-[#E0F2FE]'
                  : 'text-[#64748B] hover:text-[#1E40AF] hover:bg-[#F5F8FC]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Generic Name */}
          <h3 className="text-base font-semibold text-[#0F172A] leading-snug mt-1.5 truncate group-hover:text-[#1E40AF] transition-colors">
            {medicine.genericName}
          </h3>

          {/* Common Brands + Strength */}
          <p className="text-xs text-[#475569] truncate mt-0.5">
            <span className="font-medium text-[#0284C7]">
              {medicine.brandNames.slice(0, 2).join(', ')}
            </span>
            <span className="mx-1.5 text-[#94A3B8]">·</span>
            <span>{medicine.strength}</span>
          </p>

          {/* 1-Line Purpose */}
          <p className="text-sm text-[#475569] mt-2 line-clamp-1 leading-snug font-normal">
            {medicine.purpose[lang]}
          </p>
        </div>
      </div>

      {/* Clean Inline Price Comparison Footer */}
      <div className="mt-3.5 pt-3 border-t border-[#E2E8F0]/80 flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs sm:text-sm tabular-nums">
        <span className="text-[#475569]">
          {lang === 'tl' ? 'Generiko' : 'Generic'}{' '}
          <strong className="font-semibold text-[#1E40AF]">
            {formatPeso(medicine.prices.generic.min)}–
            {formatPeso(medicine.prices.generic.max)}
          </strong>
        </span>
        <span className="text-[#94A3B8]" aria-hidden="true">
          ·
        </span>
        <span className="text-[#475569]">
          {lang === 'tl' ? 'Branded' : 'Branded'}{' '}
          <strong className="font-semibold text-[#0F172A]">
            {formatPeso(medicine.prices.branded.min)}–
            {formatPeso(medicine.prices.branded.max)}
          </strong>
        </span>
      </div>
    </article>
  );
}
