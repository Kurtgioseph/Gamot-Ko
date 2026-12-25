import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Wallet,
  AlertTriangle,
} from 'lucide-react';
import { formatPeso } from './MedicineCard';

export default function CabinetSummary({ savedMedicines, alerts, lang }) {
  if (!savedMedicines || savedMedicines.length === 0) return null;

  const totalGenericMin = savedMedicines.reduce(
    (sum, m) => sum + m.prices.generic.min,
    0
  );
  const totalGenericMax = savedMedicines.reduce(
    (sum, m) => sum + m.prices.generic.max,
    0
  );
  const totalBrandedMin = savedMedicines.reduce(
    (sum, m) => sum + m.prices.branded.min,
    0
  );
  const totalBrandedMax = savedMedicines.reduce(
    (sum, m) => sum + m.prices.branded.max,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* 1. Duplicate-Ingredient & Safety Checker */}
      {alerts.length > 0 ? (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-800 font-semibold text-sm">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
            <span>
              {lang === 'tl'
                ? `${alerts.length} Babala sa Kaligtasan sa Iyong Cabinet`
                : `${alerts.length} Safety Alert${alerts.length > 1 ? 's' : ''} in Your Cabinet`}
            </span>
          </div>

          <div className="space-y-2.5">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`rounded-xl p-3.5 text-sm leading-relaxed border ${
                  alert.severity === 'high'
                    ? 'bg-white border-rose-200 text-rose-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5 mb-1">
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 ${
                      alert.severity === 'high'
                        ? 'text-rose-600'
                        : 'text-amber-700'
                    }`}
                  />
                  <span>{alert.title[lang]}</span>
                </div>
                <p className="text-[#57534E] font-normal">
                  {alert.message[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#E6F4F1]/80 border border-[#0F5C52]/20 p-4 sm:p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white text-[#0F5C52] border border-[#0F5C52]/15 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#0F5C52]">
              {lang === 'tl'
                ? 'Walang nakitang doble o conflict'
                : 'No duplicate-ingredient conflicts detected'}
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed font-normal">
              {lang === 'tl'
                ? 'Sinuri offline ang mga naka-save mong gamot. Magpakonsulta pa rin sa doktor o parmasyutiko.'
                : 'Checked offline across your saved medicines. Always verify with a doctor or pharmacist.'}
            </p>
          </div>
        </div>
      )}

      {/* 2. Pharmacy Budget Calculator (Warm Clean Card — No Blue Gradient) */}
      <div className="rounded-2xl bg-white border border-[#E7E5E0] p-4 sm:p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
          <span className="w-8 h-8 rounded-lg bg-[#E6F4F1] text-[#0F5C52] flex items-center justify-center shrink-0">
            <Wallet className="w-4 h-4" />
          </span>
          <span>
            {lang === 'tl'
              ? 'Tinatayang Budget ng Cabinet'
              : 'Estimated Cabinet Budget'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-medium text-[#0F5C52]">
              {lang === 'tl' ? 'Total (Generiko)' : 'Generic Total'}
            </div>
            <div className="text-xl font-bold text-[#0F5C52] tabular-nums mt-0.5">
              {formatPeso(totalGenericMin)}–{formatPeso(totalGenericMax)}
            </div>
          </div>

          <div className="pl-4 border-l border-[#E7E5E0]">
            <div className="text-xs font-medium text-[#57534E]">
              {lang === 'tl' ? 'Total (Branded)' : 'Branded Total'}
            </div>
            <div className="text-xl font-bold text-[#1C1917] tabular-nums mt-0.5">
              {formatPeso(totalBrandedMin)}–{formatPeso(totalBrandedMax)}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#57534E]">
          {lang === 'tl'
            ? `Base sa 1 yunit bawat naka-save na gamot (${savedMedicines.length} item). Tinatayang presyo lamang.`
            : `Based on 1 unit per saved medicine (${savedMedicines.length} items). Estimated prices only.`}
        </p>
      </div>
    </div>
  );
}
