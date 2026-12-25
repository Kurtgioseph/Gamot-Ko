import React from 'react';

/**
 * Displays each medicine's real photograph from public/medicines/<id>.jpg
 * on a clean warm studio backdrop with balanced framing so packaging isn't cropped.
 */
export default function MedicineIllustration({ medicine, size = 'card' }) {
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
      <img
        src={src}
        alt={`${medicine.genericName} (${medicine.brandNames[0] || medicine.form})`}
        loading="lazy"
        className="w-full h-full object-contain rounded-lg"
      />
    </div>
  );
}
