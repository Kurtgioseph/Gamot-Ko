import React, { useState, useEffect } from 'react';

/**
 * Clean, lightweight SVG packaging fallback for medicines without a local photo,
 * tailored to each medicine's dosage form and accent color so it works 100% offline.
 */
function FormFallbackSvg({ medicine, size }) {
  const accent = medicine.accentColor || '#0F5C52';
  const form = (medicine.form || 'tablet').toLowerCase();
  const isDetail = size === 'detail';
  const label = (medicine.brandNames?.[0] || medicine.genericName || '').slice(0, 16);

  const renderShape = () => {
    if (form === 'inhaler') {
      return (
        <g>
          <rect x="44" y="16" width="32" height="58" rx="8" fill={accent} opacity="0.92" />
          <rect x="50" y="8" width="20" height="12" rx="3" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M44 58 L76 58 L76 76 Q76 84 68 84 L32 84 Q24 84 24 76 L24 68 Q24 60 32 60 L44 60 Z" fill={accent} />
          <rect x="26" y="65" width="12" height="14" rx="2" fill="#FFFFFF" opacity="0.85" />
          <rect x="50" y="28" width="20" height="22" rx="3" fill="#FFFFFF" opacity="0.9" />
          <line x1="54" y1="36" x2="66" y2="36" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="54" y1="42" x2="63" y2="42" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>
      );
    }

    if (form === 'nebule') {
      return (
        <g>
          {[28, 52, 76].map((x) => (
            <g key={x} transform={`translate(${x}, 14)`}>
              <path d="M8 0 L16 0 L14 14 L18 22 L18 64 Q18 70 12 70 Q6 70 6 64 L6 22 L10 14 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
              <rect x="8" y="34" width="8" height="28" rx="3" fill={accent} opacity="0.35" />
            </g>
          ))}
        </g>
      );
    }

    if (form === 'cream' || form === 'ointment') {
      return (
        <g>
          <path d="M24 38 L86 30 L90 66 L24 58 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="86" y="28" width="10" height="40" rx="2" fill={accent} />
          <rect x="14" y="42" width="10" height="12" rx="2" fill={accent} />
          <rect x="38" y="39" width="38" height="18" rx="3" fill={accent} opacity="0.18" />
          <line x1="43" y1="46" x2="71" y2="46" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="43" y1="52" x2="62" y2="52" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </g>
      );
    }

    if (form === 'spray' || form === 'drops') {
      return (
        <g>
          <path d="M54 12 L66 12 L64 28 L56 28 Z" fill={accent} />
          <rect x="48" y="28" width="24" height="8" rx="2" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <rect x="38" y="36" width="44" height="50" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <rect x="44" y="46" width="32" height="28" rx="4" fill={accent} opacity="0.16" />
          <circle cx="60" cy="60" r="7" fill={accent} opacity="0.85" />
          <path d="M60 55 L60 65 M55 60 L65 60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    }

    if (form === 'syrup' || form === 'topical' || form === 'lotion') {
      return (
        <g>
          <rect x="48" y="10" width="24" height="12" rx="3" fill={accent} />
          <path d="M46 22 L74 22 L80 34 L80 82 Q80 88 74 88 L46 88 Q40 88 40 82 L40 34 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <rect x="44" y="42" width="32" height="34" rx="4" fill={accent} opacity="0.16" />
          <rect x="44" y="42" width="32" height="10" rx="2" fill={accent} opacity="0.88" />
          <line x1="50" y1="60" x2="70" y2="60" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="50" y1="67" x2="64" y2="67" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>
      );
    }

    if (form === 'capsule') {
      return (
        <g transform="rotate(-24 60 48)">
          <rect x="26" y="34" width="68" height="28" rx="14" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M60 34 L80 34 A14 14 0 0 1 80 62 L60 62 Z" fill={accent} />
          <line x1="36" y1="43" x2="50" y2="43" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    }

    // Default: tablet blister / pill pack
    return (
      <g>
        <rect x="20" y="18" width="80" height="62" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
        {[38, 60, 82].map((cx) =>
          [36, 62].map((cy) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="9" fill={accent} opacity="0.16" stroke={accent} strokeWidth="1.8" />
              <line x1={cx - 4.5} y1={cy} x2={cx + 4.5} y2={cy} stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
            </g>
          ))
        )}
      </g>
    );
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-lg relative overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${accent}14 0%, #FFFFFF 65%, ${accent}0D 100%)`,
      }}
    >
      <svg
        viewBox="0 0 120 96"
        className={isDetail ? 'w-40 h-32' : 'w-full h-full max-w-[74px] max-h-[60px]'}
        aria-hidden="true"
      >
        {renderShape()}
      </svg>
      {isDetail && (
        <div className="mt-2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] shadow-xs">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: accent }}
          />
          <span className="text-xs font-semibold text-[#1C1917]">{label}</span>
          <span className="text-xs text-[#78716C]">·</span>
          <span className="text-xs text-[#57534E] capitalize">{medicine.form}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Displays each medicine's real photograph from public/medicines/<id>.jpg
 * on a clean warm studio backdrop, with an offline-ready SVG packaging fallback.
 */
export default function MedicineIllustration({ medicine, size = 'card' }) {
  const [imgFailed, setImgFailed] = useState(Boolean(medicine.useIllustration));

  useEffect(() => {
    setImgFailed(Boolean(medicine.useIllustration));
  }, [medicine.id, medicine.useIllustration]);

  const src = medicine.image
    ? `./medicines/${medicine.image}`
    : `./medicines/${medicine.id}.jpg`;

  const containerClass =
    size === 'detail'
      ? 'w-full h-52 sm:h-60 rounded-xl p-3'
      : size === 'thumb'
      ? 'w-20 h-20 rounded-xl p-1.5'
      : 'w-full h-40 rounded-xl p-2';

  return (
    <div
      className={`${containerClass} bg-[#F5F4F0] border border-[#E7E5E0] flex items-center justify-center overflow-hidden select-none shrink-0`}
    >
      {imgFailed ? (
        <FormFallbackSvg medicine={medicine} size={size} />
      ) : (
        <img
          src={src}
          alt={`${medicine.genericName} (${medicine.brandNames[0] || medicine.form})`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain rounded-lg"
        />
      )}
    </div>
  );
}
