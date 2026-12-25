// Educational Duplicate-Ingredient & Safety Interaction Checker for Gamot Ko.
// Runs 100% locally offline against the user's saved My Cabinet medicines.

export function checkCabinetSafety(savedMedicines) {
  const alerts = [];
  if (!savedMedicines || savedMedicines.length < 2) return alerts;

  const withTag = (tag) =>
    savedMedicines.filter((m) => (m.ingredients || []).includes(tag));

  // 1. Duplicate Paracetamol (Liver Overdose Risk)
  const paracetamolMeds = withTag('paracetamol');
  if (paracetamolMeds.length >= 2) {
    const names = paracetamolMeds
      .map((m) => m.brandNames[0] || m.genericName)
      .join(' + ');
    alerts.push({
      id: 'dup-paracetamol',
      severity: 'high',
      medIds: paracetamolMeds.map((m) => m.id),
      title: {
        en: 'Double Paracetamol Alert',
        tl: 'Babala: Doble ang Paracetamol!',
      },
      message: {
        en: `${names} both contain Paracetamol. Taking them together can accidentally exceed the safe daily limit and harm your liver.`,
        tl: `Parehong may Paracetamol ang ${names}. Ang pagsabay nito ay maaaring magdulot ng overdose at makasira sa atay.`,
      },
    });
  }

  // 2. Duplicate NSAIDs (Stomach Ulcer & Kidney Risk)
  const nsaidMeds = withTag('nsaid');
  if (nsaidMeds.length >= 2) {
    const names = nsaidMeds
      .map((m) => m.brandNames[0] || m.genericName)
      .join(' + ');
    alerts.push({
      id: 'dup-nsaid',
      severity: 'high',
      medIds: nsaidMeds.map((m) => m.id),
      title: {
        en: 'Double NSAID Painkiller Warning',
        tl: 'Babala: Dalawang NSAID Painkiller!',
      },
      message: {
        en: `${names} are both NSAIDs. Combining multiple NSAIDs raises the risk of stomach bleeding, ulcers, and kidney strain.`,
        tl: `Parehong NSAID ang ${names}. Huwag pagsabayin dahil mataas ang panganib ng ulcer, pagdurugo ng sikmura, at problema sa bato.`,
      },
    });
  }

  // 3. Decongestant + High Blood Pressure Maintenance
  const decongestants = withTag('decongestant');
  const bpMeds = withTag('bp_med');
  if (decongestants.length >= 1 && bpMeds.length >= 1) {
    const dNames = decongestants.map((m) => m.brandNames[0]).join(', ');
    const bpNames = bpMeds.map((m) => m.genericName).join(', ');
    alerts.push({
      id: 'bp-decongestant',
      severity: 'high',
      medIds: [...decongestants, ...bpMeds].map((m) => m.id),
      title: {
        en: 'High Blood Pressure Caution',
        tl: 'Paalala para sa May High Blood',
      },
      message: {
        en: `${dNames} contains Phenylephrine (a decongestant), which can raise blood pressure and counteract ${bpNames}. Ask a doctor for a BP-safe cold option (like Saline spray).`,
        tl: `Ang ${dNames} ay may Phenylephrine na nakakapagpataas ng presyon at maaaring kumontra sa ${bpNames}. Magtanong sa doktor ng mas ligtas na gamot sa sipon (tulad ng Saline spray).`,
      },
    });
  }

  // 4. Duplicate Antihistamines (Excess Drowsiness)
  const antihistamines = withTag('antihistamine');
  if (antihistamines.length >= 2) {
    const names = antihistamines
      .map((m) => m.brandNames[0] || m.genericName)
      .join(' + ');
    alerts.push({
      id: 'dup-antihistamine',
      severity: 'medium',
      medIds: antihistamines.map((m) => m.id),
      title: {
        en: 'Multiple Allergy Meds Saved',
        tl: 'Doble ang Gamot sa Allergy',
      },
      message: {
        en: `${names} are both antihistamines. Taking them together can cause excessive drowsiness without added benefit unless advised by a doctor.`,
        tl: `Parehong antihistamine ang ${names}. Ang pagsabay nito ay maaaring magdulot ng matinding antok.`,
      },
    });
  }

  // 5. Antacid + Antibiotic / Iron Spacing Reminder
  const antacids = withTag('antacid');
  const absorptionSensitive = [...withTag('antibiotic'), ...withTag('iron')];
  if (antacids.length >= 1 && absorptionSensitive.length >= 1) {
    const aNames = antacids.map((m) => m.brandNames[0]).join(', ');
    const sNames = absorptionSensitive
      .map((m) => m.genericName)
      .slice(0, 2)
      .join(', ');
    alerts.push({
      id: 'spacing-antacid',
      severity: 'medium',
      medIds: [...antacids, ...absorptionSensitive].map((m) => m.id),
      title: {
        en: 'Space Medicines 2 Hours Apart',
        tl: 'Magbigay ng 2 Oras na Pagitan',
      },
      message: {
        en: `${aNames} (antacid) can reduce how well your body absorbs ${sNames}. Take them at least 2 hours apart.`,
        tl: `Maaaring pahinain ng ${aNames} ang pagsipsip ng katawan sa ${sNames}. Paghiwalayin ng hindi bababa sa 2 oras.`,
      },
    });
  }

  return alerts;
}
