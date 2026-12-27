// Curated dataset of 75 common Philippine medicines for Gamot Ko.
// All 75 medicines use local photographs in public/medicines/<id>.jpg (with crisp offline SVG packaging fallback if an image fails to load).
// Retail PHP price ranges verified against major Philippine pharmacies (Watsons PH, Southstar Drug, Rose Pharmacy, TGP, Generika, RiteMED, DOH GMAP).
// Educational reference only — not a substitute for professional medical advice.

export const CATEGORIES = [
  {
    "id": "all",
    "en": "All",
    "tl": "Lahat"
  },
  {
    "id": "fever-pain",
    "en": "Fever & Pain",
    "tl": "Lagnat & Sakit"
  },
  {
    "id": "cough-cold",
    "en": "Cough & Cold",
    "tl": "Ubo & Sipon"
  },
  {
    "id": "allergy",
    "en": "Allergies",
    "tl": "Allergy"
  },
  {
    "id": "stomach",
    "en": "Stomach & GI",
    "tl": "Tiyan & LBM"
  },
  {
    "id": "maintenance",
    "en": "Heart, BP & Diabetes",
    "tl": "Maintenance"
  },
  {
    "id": "infections",
    "en": "Infections (Rx)",
    "tl": "Impeksyon (Rx)"
  },
  {
    "id": "skin-eyes",
    "en": "Skin, Eyes & First Aid",
    "tl": "Balat & Mata"
  },
  {
    "id": "vitamins",
    "en": "Vitamins",
    "tl": "Bitamina"
  }
];

export const QUICK_SYMPTOMS = [
  {
    "query": "lagnat",
    "en": "Fever",
    "tl": "Lagnat"
  },
  {
    "query": "sakit ng ulo",
    "en": "Headache",
    "tl": "Sakit ng Ulo"
  },
  {
    "query": "ubo",
    "en": "Cough",
    "tl": "Ubo"
  },
  {
    "query": "sipon",
    "en": "Colds",
    "tl": "Sipon"
  },
  {
    "query": "allergy",
    "en": "Allergy",
    "tl": "Allergy"
  },
  {
    "query": "pagtatae",
    "en": "Diarrhea",
    "tl": "Pagtatae"
  },
  {
    "query": "acid",
    "en": "Acid / Ulcer",
    "tl": "Hyperacidity"
  },
  {
    "query": "high blood",
    "en": "High Blood",
    "tl": "High Blood"
  },
  {
    "query": "hika",
    "en": "Asthma",
    "tl": "Hika"
  },
  {
    "query": "sugat",
    "en": "Wound / Skin",
    "tl": "Sugat / Balat"
  }
];

export const MEDICINES = [
  {
    "id": "paracetamol-500",
    "brandImages": [
      {
        "brand": "Biogesic",
        "image": "brands/biogesic.webp"
      },
      {
        "brand": "Panadol",
        "image": "brands/panadol.jpg"
      },
      {
        "brand": "Tylenol",
        "image": "brands/tylenol.jpg"
      }
    ],
    "genericName": "Paracetamol",
    "brandNames": [
      "Biogesic",
      "Panadol",
      "Tylenol"
    ],
    "strength": "500 mg",
    "form": "tablet",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#0284C7",
    "ingredients": [
      "paracetamol"
    ],
    "symptoms": [
      "fever",
      "lagnat",
      "headache",
      "sakit ng ulo",
      "body aches",
      "sakit ng katawan",
      "toothache",
      "trangkaso"
    ],
    "purpose": {
      "en": "Reduces fever and relieves mild to moderate pain like headaches and body aches.",
      "tl": "Pampababa ng lagnat at pampawala ng sakit ng ulo, ngipin, o katawan."
    },
    "description": {
      "en": "One of the most widely used over-the-counter fever reducers and pain relievers in the Philippines. Generally gentle on the stomach at the right dose.",
      "tl": "Pinakakaraniwang over-the-counter na gamot para sa lagnat at pananakit. Hindi mabigat sa tiyan basta tama ang dosage."
    },
    "howItWorks": {
      "en": "Regulates the brain’s temperature center to lower fever and calms pain signals.",
      "tl": "Tumutulong magpababa ng temperatura ng katawan at magpahupa ng sakit."
    },
    "warnings": {
      "en": [
        "Do not exceed 4,000 mg (8 tablets of 500 mg) in 24 hours.",
        "Do NOT combine with flu/cold meds that also contain Paracetamol (risk of liver injury).",
        "Consult a doctor if you have liver disease."
      ],
      "tl": [
        "Huwag lumampas sa 4,000 mg (8 tableta) sa loob ng 24 oras.",
        "HUWAG isabay sa gamot sa sipon/trangkaso na may Paracetamol din (nakakasira ng atay).",
        "Magpakonsulta sa doktor kung may sakit sa atay."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if fever lasts over 3 days, exceeds 39.5°C, or comes with rashes or severe weakness.",
      "tl": "Magpatingin sa doktor kung lampas 3 araw ang lagnat, sobrang taas, o may pantal."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 5,
        "max": 6,
        "exampleBrand": "Biogesic 500mg"
      },
      "generic": {
        "min": 2,
        "max": 3
      }
    }
  },
  {
    "id": "paracetamol-syrup",
    "brandImages": [
      {
        "brand": "Tempra",
        "image": "brands/tempra.jpg"
      },
      {
        "brand": "Calpol",
        "image": "brands/calpol.jpg"
      },
      {
        "brand": "Biogesic for Kids",
        "image": "brands/biogesic-for-kids.jpg"
      }
    ],
    "genericName": "Paracetamol Syrup",
    "brandNames": [
      "Tempra",
      "Calpol",
      "Biogesic for Kids"
    ],
    "strength": "250 mg / 5 mL (60 mL)",
    "form": "syrup",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#EC4899",
    "ingredients": [
      "paracetamol"
    ],
    "symptoms": [
      "kids fever",
      "lagnat ng bata",
      "fever",
      "lagnat",
      "teething pain",
      "post-vaccine fever"
    ],
    "purpose": {
      "en": "Liquid fever reducer and pain reliever formulated for children.",
      "tl": "Syrup na pampababa ng lagnat at pampawala ng kirot para sa mga bata."
    },
    "description": {
      "en": "Child-friendly liquid Paracetamol dosed strictly by the child’s weight (not just age). Commonly used for childhood fever and post-vaccination discomfort.",
      "tl": "Pang-batang Paracetamol syrup na sinusukat ayon sa timbang ng bata. Karaniwang gamit sa lagnat o pagkatapos ng bakuna."
    },
    "howItWorks": {
      "en": "Lowers elevated body temperature and eases mild pain gently in children.",
      "tl": "Pinapababa ang lagnat at pinapakalma ang kirot sa mga bata."
    },
    "warnings": {
      "en": [
        "Always measure with an oral syringe or dosing cup — never a kitchen spoon.",
        "Check concentration carefully (Drops 100mg/mL vs. Syrup 120mg/5mL vs. 250mg/5mL).",
        "Never give adult tablets or extra Paracetamol alongside this syrup."
      ],
      "tl": [
        "Laging gumamit ng syringe o measuring cup — huwag kutsarita sa kusina.",
        "Suriin ang lakas ng syrup (120mg vs. 250mg/5mL) bago magpainom.",
        "Huwag sabayan ng ibang gamot na may Paracetamol."
      ]
    },
    "whenToConsult": {
      "en": "See a pediatrician immediately for babies under 3 months with any fever, or if a child is lethargic or dehydrated.",
      "tl": "Dalhin agad sa pediatrician ang sanggol na wala pang 3 buwan kung may lagnat, o kung nanghihina ang bata."
    },
    "prices": {
      "unit": "per 60 mL bottle",
      "branded": {
        "min": 147,
        "max": 180,
        "exampleBrand": "Tempra Forte / Calpol 60mL"
      },
      "generic": {
        "min": 45,
        "max": 85
      }
    }
  },
  {
    "id": "ibuprofen-200",
    "brandImages": [
      {
        "brand": "Advil",
        "image": "brands/advil.jpg"
      },
      {
        "brand": "Medicol Advance",
        "image": "brands/medicol-advance.webp"
      }
    ],
    "genericName": "Ibuprofen",
    "brandNames": [
      "Advil",
      "Medicol Advance"
    ],
    "strength": "200 mg",
    "form": "capsule",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#EA580C",
    "ingredients": [
      "ibuprofen",
      "nsaid"
    ],
    "symptoms": [
      "headache",
      "sakit ng ulo",
      "muscle pain",
      "sakit ng katawan",
      "menstrual cramps",
      "dysmenorrhea",
      "puson",
      "fever",
      "lagnat",
      "swelling",
      "pamamaga"
    ],
    "purpose": {
      "en": "Relieves pain, inflammation, menstrual cramps, muscle aches, and fever.",
      "tl": "Pampawala ng sakit ng ulo, puson (dysmenorrhea), muscle pain, pamamaga, at lagnat."
    },
    "description": {
      "en": "A non-steroidal anti-inflammatory drug (NSAID) that targets both pain and swelling. Widely used for headaches, sprains, and period cramps.",
      "tl": "Anti-inflammatory na gamot (NSAID) para sa kirot at pamamaga tulad ng sakit ng ulo, pilay, at dysmenorrhea."
    },
    "howItWorks": {
      "en": "Reduces body chemicals that cause inflammation, swelling, and pain.",
      "tl": "Pinapababa ang mga kemikal na nagdudulot ng pamamaga at kirot."
    },
    "warnings": {
      "en": [
        "Take with food or milk to protect your stomach lining.",
        "Avoid if you have stomach ulcers, kidney disease, or suspected dengue fever.",
        "Do NOT combine with other NSAIDs (e.g., Mefenamic Acid, Naproxen, Alaxan)."
      ],
      "tl": [
        "Inumin pagkatapos kumain para hindi masaktan ang sikmura.",
        "Iwasan kung may ulcer, sakit sa bato, o pinaghihinalaang dengue.",
        "HUWAG isabay sa ibang NSAID tulad ng Mefenamic Acid o Naproxen."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if pain lasts over 5 days, stomach pain develops, or dengue is suspected.",
      "tl": "Magpakonsulta sa doktor kung hindi nawawala ang sakit, sumasakit ang tiyan, o may hinalang dengue."
    },
    "prices": {
      "unit": "per softgel/tablet",
      "branded": {
        "min": 8,
        "max": 10,
        "exampleBrand": "Advil / Medicol Advance 200mg"
      },
      "generic": {
        "min": 3.5,
        "max": 5.5
      }
    }
  },
  {
    "id": "mefenamic-500",
    "brandImages": [
      {
        "brand": "Ponstan",
        "image": "brands/ponstan.jpg"
      },
      {
        "brand": "Dolfenal",
        "image": "brands/dolfenal.jpg"
      },
      {
        "brand": "Gardan",
        "image": "brands/gardan.jpg"
      }
    ],
    "genericName": "Mefenamic Acid",
    "brandNames": [
      "Ponstan",
      "Dolfenal",
      "Gardan"
    ],
    "strength": "500 mg",
    "form": "capsule",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#D97706",
    "ingredients": [
      "mefenamic_acid",
      "nsaid"
    ],
    "symptoms": [
      "toothache",
      "sakit ng ngipin",
      "menstrual cramps",
      "dysmenorrhea",
      "puson",
      "post-dental pain",
      "kirot"
    ],
    "purpose": {
      "en": "Short-term relief of moderate pain such as toothache and menstrual cramps.",
      "tl": "Panandaliang lunas para sa matinding kirot tulad ng sakit ng ngipin at dysmenorrhea."
    },
    "description": {
      "en": "A popular NSAID painkiller in the Philippines often used for acute dental pain or heavy period cramps.",
      "tl": "Sikat na painkiller sa Pilipinas na madalas gamitin sa sakit ng ngipin at matinding sakit ng puson."
    },
    "howItWorks": {
      "en": "Blocks prostaglandin production to calm pain and tissue inflammation.",
      "tl": "Pinipigilan ang nagdudulot ng pamamaga at kirot sa katawan."
    },
    "warnings": {
      "en": [
        "Always take after a meal to avoid stomach irritation.",
        "Do not use for more than 7 days without doctor supervision.",
        "Avoid if you have peptic ulcer, kidney disease, or NSAID allergy."
      ],
      "tl": [
        "Laging inumin pagkatapos kumain para hindi mangasim ang sikmura.",
        "Huwag gamitin nang lampas 7 araw nang walang payo ng doktor.",
        "Iwasan kung may ulcer, sakit sa bato, o allergy sa NSAIDs."
      ]
    },
    "whenToConsult": {
      "en": "See a dentist or doctor if toothache comes with facial swelling or fever.",
      "tl": "Magpatingin sa dentista o doktor kung namamaga ang pisngi o may lagnat."
    },
    "prices": {
      "unit": "per capsule/tablet",
      "branded": {
        "min": 36,
        "max": 41,
        "exampleBrand": "Ponstan / Dolfenal 500mg"
      },
      "generic": {
        "min": 3,
        "max": 6
      }
    }
  },
  {
    "id": "naproxen-550",
    "brandImages": [
      {
        "brand": "Flanax",
        "image": "brands/flanax.webp"
      },
      {
        "brand": "Skelan",
        "image": "brands/skelan.webp"
      }
    ],
    "genericName": "Naproxen Sodium",
    "brandNames": [
      "Flanax",
      "Skelan"
    ],
    "strength": "550 mg",
    "form": "tablet",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#0369A1",
    "ingredients": [
      "naproxen",
      "nsaid"
    ],
    "symptoms": [
      "joint pain",
      "rayuma",
      "arthritis",
      "gout",
      "muscle pain",
      "dysmenorrhea",
      "migraine",
      "sprain"
    ],
    "purpose": {
      "en": "Longer-lasting relief for joint pain, arthritis, muscle sprains, and menstrual cramps.",
      "tl": "Mas matagalang lunas para sa pananakit ng kasukasuan (rayuma), pilay, at dysmenorrhea."
    },
    "description": {
      "en": "A longer-acting NSAID (often lasts up to 8–12 hours per dose) helpful for joint inflammation and persistent aches.",
      "tl": "Isang NSAID na mas matagal ang bisa (8–12 oras) para sa pamamaga ng kasukasuan at kalamnan."
    },
    "howItWorks": {
      "en": "Reduces inflammatory hormones for sustained pain and swelling relief.",
      "tl": "Pinapababa ang pamamaga sa kasukasuan para mas matagal ang ginhawa."
    },
    "warnings": {
      "en": [
        "Take with food and a full glass of water.",
        "Do NOT combine with Ibuprofen, Mefenamic Acid, or Aspirin.",
        "Use caution if you have high blood pressure, heart, or kidney conditions."
      ],
      "tl": [
        "Inumin pagkatapos kumain nang may isang basong tubig.",
        "HUWAG isabay sa Ibuprofen, Mefenamic Acid, o Aspirin.",
        "Mag-ingat kung may high blood, sakit sa puso, o sakit sa bato."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if joint swelling is hot, red, or keeps returning (may need gout or arthritis workup).",
      "tl": "Magpakonsulta sa doktor kung namumula, mainit, o pabalik-balik ang pamamaga ng kasukasuan."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 22.5,
        "max": 25,
        "exampleBrand": "Flanax Forte / Skelan 550mg"
      },
      "generic": {
        "min": 9.5,
        "max": 15
      }
    }
  },
  {
    "id": "aspirin-80",
    "brandImages": [
      {
        "brand": "Aspilets",
        "image": "brands/aspilets.webp"
      }
    ],
    "genericName": "Aspirin",
    "brandNames": [
      "Aspilets",
      "Bayer Aspirin"
    ],
    "strength": "80 mg",
    "form": "tablet",
    "category": "fever-pain",
    "prescriptionType": "Rx",
    "accentColor": "#BE123C",
    "ingredients": [
      "aspirin",
      "nsaid",
      "antiplatelet"
    ],
    "symptoms": [
      "heart protection",
      "blood thinner",
      "stroke prevention",
      "maintenance",
      "puso"
    ],
    "purpose": {
      "en": "Low-dose blood thinner prescribed by doctors to help prevent heart attack or stroke.",
      "tl": "Mababang dose na pampalabnaw ng dugo na inirereseta para makaiwas sa atake sa puso o stroke."
    },
    "description": {
      "en": "Unlike painkiller doses, 80 mg low-dose Aspirin is taken daily ONLY when prescribed for cardiovascular protection.",
      "tl": "Iniinom araw-araw bilang proteksyon sa puso LAMANG kung may reseta ng doktor."
    },
    "howItWorks": {
      "en": "Prevents blood platelets from clumping together into dangerous clots.",
      "tl": "Pinipigilan ang pamumuo ng dugo sa mga ugat."
    },
    "warnings": {
      "en": [
        "Prescription guidance required (Rx) for daily heart prevention — never self-start.",
        "Never give Aspirin to children/teens with fever (risk of Reye’s syndrome) or anyone with dengue.",
        "Increases bleeding risk; tell your dentist or doctor before any procedure."
      ],
      "tl": [
        "Kailangan ng payo/reseta ng doktor (Rx) — huwag basta simulan nang mag-isa.",
        "BAWAL ibigay sa bata o may hinalang dengue (delikado sa pagdurugo).",
        "Ipaalam sa dentista o doktor bago magpabunot o magpa-opera."
      ]
    },
    "whenToConsult": {
      "en": "Seek urgent care for unusual bruising, black/tarry stools, or vomiting blood.",
      "tl": "Magpatingin agad kung may hindi karaniwang pasa o maitim na dumi."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 4,
        "max": 5.5,
        "exampleBrand": "Aspilets 80mg"
      },
      "generic": {
        "min": 2,
        "max": 4
      }
    }
  },
  {
    "id": "ambroxol-30",
    "brandImages": [
      {
        "brand": "Mucosolvan",
        "image": "brands/mucosolvan.webp"
      }
    ],
    "genericName": "Ambroxol",
    "brandNames": [
      "Mucosolvan",
      "Ambrolex"
    ],
    "strength": "30 mg",
    "form": "tablet",
    "category": "cough-cold",
    "prescriptionType": "OTC",
    "accentColor": "#0F766E",
    "ingredients": [
      "ambroxol"
    ],
    "symptoms": [
      "cough with phlegm",
      "ubo",
      "plema",
      "chest congestion",
      "bronchitis"
    ],
    "purpose": {
      "en": "Clears stubborn phlegm and eases productive wet coughs.",
      "tl": "Tumutulong magtunaw at magpalabas ng makapit na plema sa ubo."
    },
    "description": {
      "en": "A mucolytic that helps thin mucus and stimulates airway clearance so breathing feels clearer.",
      "tl": "Gamot sa ubong may plema na tumutulong maglinis ng daanan ng hangin."
    },
    "howItWorks": {
      "en": "Reduces mucus viscosity and helps tiny airway cilia sweep phlegm upward.",
      "tl": "Pinapahina ang lagkit ng plema para mas madaling mailuwa."
    },
    "warnings": {
      "en": [
        "Best taken after meals with plenty of fluids.",
        "Stop immediately and seek care if any skin rash or blistering appears.",
        "Avoid during the first trimester of pregnancy unless prescribed."
      ],
      "tl": [
        "Inumin pagkatapos kumain at uminom ng maraming tubig.",
        "Itigil agad kung magkaroon ng pantal sa balat.",
        "Magtanong muna sa doktor kung buntis."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if cough lasts more than 2 weeks or comes with persistent fever.",
      "tl": "Magpatingin sa doktor kung matagal na ang ubo o may kasamang lagnat."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 15,
        "max": 22,
        "exampleBrand": "Mucosolvan 30mg"
      },
      "generic": {
        "min": 2,
        "max": 9.75
      }
    }
  },
  {
    "id": "guaifenesin-syrup",
    "brandImages": [
      {
        "brand": "Robitussin Expectorant",
        "image": "brands/robitussin-expectorant.webp"
      }
    ],
    "genericName": "Guaifenesin",
    "brandNames": [
      "Robitussin Expectorant",
      "Mucinex"
    ],
    "strength": "100 mg / 5 mL (60 mL)",
    "form": "syrup",
    "category": "cough-cold",
    "prescriptionType": "OTC",
    "accentColor": "#16A34A",
    "ingredients": [
      "guaifenesin"
    ],
    "symptoms": [
      "cough",
      "ubo",
      "chest congestion",
      "plema",
      "phlegm",
      "mucus"
    ],
    "purpose": {
      "en": "Expectorant syrup that loosens chest congestion and makes coughs more productive.",
      "tl": "Syrup na nagpapaluwag ng nakabarang plema sa dibdib para mas madaling mailabas."
    },
    "description": {
      "en": "Helps hydrate and thin airway mucus without causing drowsiness, suitable for daytime wet coughs.",
      "tl": "Tumutulong palambutin ang plema nang hindi nakakaantok, bagay sa araw."
    },
    "howItWorks": {
      "en": "Increases fluid in the respiratory tract to thin sticky mucus.",
      "tl": "Dinadagdagan ang likido sa plema para hindi ito kumapit sa lalamunan at baga."
    },
    "warnings": {
      "en": [
        "Drink a full glass of water after each dose for best results.",
        "Check the bottle for sugar content if diabetic.",
        "Not for chronic smoker’s cough or asthma without doctor guidance."
      ],
      "tl": [
        "Uminom ng isang basong tubig pagkatapos uminom nito.",
        "Suriin kung may asukal ang syrup kung ikaw ay diabetic.",
        "Magtanong sa doktor kung may hika."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if cough persists past 7–10 days or fever develops.",
      "tl": "Magpakonsulta sa doktor kung lampas 1 linggo na ang ubo o nagkalagnat."
    },
    "prices": {
      "unit": "per 60 mL bottle",
      "branded": {
        "min": 131,
        "max": 145,
        "exampleBrand": "Robitussin Expectorant 60mL"
      },
      "generic": {
        "min": 44,
        "max": 75
      }
    }
  },
  {
    "id": "saline-nasal",
    "brandImages": [
      {
        "brand": "Salinase",
        "image": "brands/salinase.webp"
      },
      {
        "brand": "Muconase",
        "image": "brands/muconase.webp"
      }
    ],
    "genericName": "Saline Nasal Spray",
    "brandNames": [
      "Salinase",
      "Muconase"
    ],
    "strength": "0.65% Isotonic Solution (30 mL)",
    "form": "drops",
    "category": "cough-cold",
    "prescriptionType": "OTC",
    "accentColor": "#0EA5E9",
    "ingredients": [
      "saline"
    ],
    "symptoms": [
      "clogged nose",
      "baradong ilong",
      "sipon",
      "dry nose",
      "baby colds",
      "sinus"
    ],
    "purpose": {
      "en": "Gentle drug-free saline mist/drops to clear clogged, dry, or stuffy noses.",
      "tl": "Banayad at walang-gamot na saline spray/drops para sa baradong ilong ng bata at matanda."
    },
    "description": {
      "en": "Safe for babies, pregnant women, and people with high blood pressure who cannot take oral decongestants.",
      "tl": "Ligtas para sa sanggol, buntis, at mga may high blood na bawal sa karaniwang gamot sa baradong ilong."
    },
    "howItWorks": {
      "en": "Moisturizes nasal passages and softens thick mucus naturally using sterile salt water.",
      "tl": "Pinapalambot ang matigas na sipon gamit ang malinis na tubig-alat."
    },
    "warnings": {
      "en": [
        "Do not share the same spray/dropper bottle between people to avoid spreading germs.",
        "Wipe the nozzle clean after each use.",
        "Safe for frequent daily use."
      ],
      "tl": [
        "Huwag ipahiram sa iba ang parehong bote para hindi magkahawaan.",
        "Punasan ang dulo ng bote pagkatapos gamitin.",
        "Ligtas gamitin kahit ilang beses sa isang araw."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if nasal congestion lasts more than 10 days with facial pain or high fever.",
      "tl": "Magpatingin sa doktor kung may matinding sakit ng mukha/sinus o mataas na lagnat."
    },
    "prices": {
      "unit": "per 30 mL spray/drops",
      "branded": {
        "min": 105,
        "max": 125,
        "exampleBrand": "Salinase 30mL Spray"
      },
      "generic": {
        "min": 75,
        "max": 95
      }
    }
  },
  {
    "id": "cetirizine-10",
    "brandImages": [
      {
        "brand": "Alnix",
        "image": "brands/alnix.jpg"
      },
      {
        "brand": "Virlix",
        "image": "brands/virlix.jpg"
      },
      {
        "brand": "Zyrtec",
        "image": "brands/zyrtec.jpg"
      }
    ],
    "genericName": "Cetirizine",
    "brandNames": [
      "Alnix",
      "Virlix",
      "Zyrtec"
    ],
    "strength": "10 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "OTC",
    "accentColor": "#7C3AED",
    "ingredients": [
      "cetirizine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "sneezing",
      "bahing",
      "itchy skin",
      "pangangati",
      "hives",
      "pantal",
      "watery eyes"
    ],
    "purpose": {
      "en": "Relieves allergy symptoms like sneezing, itchy/watery eyes, hives, and skin rashes.",
      "tl": "Pampawala ng allergy tulad ng bahing, makating mata, pantal, at pangangati ng balat."
    },
    "description": {
      "en": "Once-daily second-generation antihistamine. Much less sedating than older allergy pills.",
      "tl": "Isang beses sa isang araw na gamot sa allergy. Mas hindi nakakaantok kumpara sa lumang antihistamine."
    },
    "howItWorks": {
      "en": "Blocks histamine released during allergic reactions.",
      "tl": "Pinipigilan ang histamine na nagdudulot ng pangangati at pantal."
    },
    "warnings": {
      "en": [
        "Usually 1 tablet daily; take at bedtime if it makes you slightly sleepy.",
        "Not for severe emergency allergic reactions (trouble breathing/swollen lips → go to ER).",
        "Ask a doctor if you have kidney disease."
      ],
      "tl": [
        "Karaniwang 1 tableta kada araw; inumin sa gabi kung inaantok ka rito.",
        "Hindi sapat sa malubhang allergy (hirap huminga/namamagang labi → ER agad).",
        "Magtanong sa doktor kung may sakit sa bato."
      ]
    },
    "whenToConsult": {
      "en": "Seek urgent care for breathing trouble or facial swelling.",
      "tl": "Pumunta agad sa ER kung hirap huminga o namamaga ang mukha."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 32.5,
        "max": 37,
        "exampleBrand": "Alnix / Virlix 10mg"
      },
      "generic": {
        "min": 3,
        "max": 18
      }
    }
  },
  {
    "id": "loratadine-10",
    "brandImages": [
      {
        "brand": "Claritin",
        "image": "brands/claritin.jpg"
      },
      {
        "brand": "Allerta",
        "image": "brands/allerta.jpg"
      }
    ],
    "genericName": "Loratadine",
    "brandNames": [
      "Claritin",
      "Allerta"
    ],
    "strength": "10 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "OTC",
    "accentColor": "#9333EA",
    "ingredients": [
      "loratadine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "sneezing",
      "bahing",
      "runny nose",
      "sipon",
      "hives",
      "pantal",
      "itchy",
      "non-drowsy"
    ],
    "purpose": {
      "en": "Non-drowsy 24-hour daytime relief for allergic rhinitis, sneezing, and hives.",
      "tl": "Hindi nakakaantok na gamot sa allergy para sa araw—pang-bahing, sipon, at pantal."
    },
    "description": {
      "en": "Ideal for work or school days when you need allergy relief without feeling sleepy.",
      "tl": "Bagay kapag may pasok sa trabaho o eskwela dahil hindi ito nakakaantok."
    },
    "howItWorks": {
      "en": "Blocks peripheral histamine receptors without heavily affecting alertness.",
      "tl": "Pinipigilan ang allergic reaction nang hindi ka pinapaantok."
    },
    "warnings": {
      "en": [
        "Do not exceed 1 tablet (10 mg) in 24 hours.",
        "Consult a doctor if you have liver disease or are pregnant.",
        "Avoid doubling with Cetirizine or other antihistamines."
      ],
      "tl": [
        "Huwag lumampas sa 1 tableta sa loob ng 24 oras.",
        "Magtanong sa doktor kung may sakit sa atay o buntis.",
        "Huwag isabay sa Cetirizine o ibang antihistamine."
      ]
    },
    "whenToConsult": {
      "en": "Talk to a doctor if allergy symptoms do not improve after several days.",
      "tl": "Magpakonsulta sa doktor kung hindi nawawala ang allergy."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 23.5,
        "max": 38.5,
        "exampleBrand": "Allerta / Claritin 10mg"
      },
      "generic": {
        "min": 5,
        "max": 19.25
      }
    }
  },
  {
    "id": "diphenhydramine-25",
    "brandImages": [
      {
        "brand": "Benadryl AH",
        "image": "brands/benadryl-ah.webp"
      },
      {
        "brand": "Benadryl",
        "image": "brands/benadryl.webp"
      }
    ],
    "genericName": "Diphenhydramine",
    "brandNames": [
      "Benadryl",
      "Benadryl AH"
    ],
    "strength": "25 mg",
    "form": "capsule",
    "category": "allergy",
    "prescriptionType": "OTC",
    "accentColor": "#DB2777",
    "ingredients": [
      "diphenhydramine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "hives",
      "pantal",
      "itchy skin",
      "pangangati",
      "insect bite",
      "motion sickness",
      "hilo sa biyahe"
    ],
    "purpose": {
      "en": "Fast-acting antihistamine for sudden itchy hives, insect bites, and allergy flare-ups.",
      "tl": "Mabilisang gamot sa biglaang pantal, pangangati, at kagat ng insekto."
    },
    "description": {
      "en": "A classic first-generation antihistamine that acts quickly on itching and hives, but causes noticeable drowsiness.",
      "tl": "Mabilis tumalab sa makating pantal pero malakas makaantok."
    },
    "howItWorks": {
      "en": "Blocks histamine rapidly to calm itching, redness, and sneezing.",
      "tl": "Mabilis pinipigilan ang pangangati at pamumula dulot ng allergy."
    },
    "warnings": {
      "en": [
        "Causes strong drowsiness — do NOT drive, work with machines, or drink alcohol.",
        "Avoid in elderly adults without doctor guidance (can cause confusion or falls).",
        "Do not combine with other antihistamines or sleeping pills."
      ],
      "tl": [
        "Malakas makaantok — HUWAG magmaneho o uminom ng alak.",
        "Iwasan sa matatanda nang walang payo ng doktor (maaaring magdulot ng pagkahilo).",
        "Huwag isabay sa ibang gamot sa allergy."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER immediately if hives come with swollen lips/tongue or trouble breathing.",
      "tl": "Pumunta agad sa ER kung namamaga ang labi/dila o hirap huminga."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 25,
        "max": 28.5,
        "exampleBrand": "Benadryl AH 25mg"
      },
      "generic": {
        "min": 2,
        "max": 5
      }
    }
  },
  {
    "id": "montelukast-10",
    "brandImages": [
      {
        "brand": "Montiget",
        "image": "brands/montiget.webp"
      },
      {
        "brand": "Kast",
        "image": "brands/montelukast-10--kast.webp"
      }
    ],
    "genericName": "Montelukast",
    "brandNames": [
      "Singulair",
      "Montiget",
      "Kast"
    ],
    "strength": "10 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#6D28D9",
    "ingredients": [
      "montelukast"
    ],
    "symptoms": [
      "allergic rhinitis",
      "allergy",
      "asthma prevention",
      "hika",
      "nighttime cough"
    ],
    "purpose": {
      "en": "Prescription daily controller for persistent allergic rhinitis and asthma prevention.",
      "tl": "Inireresetang gamot sa gabi para kontrolin ang pabalik-balik na allergic rhinitis at hika."
    },
    "description": {
      "en": "Taken once daily in the evening as prescribed to prevent airway inflammation — NOT for sudden asthma attacks.",
      "tl": "Iniinom tuwing gabi ayon sa reseta para maiwasan ang pag-atake ng allergy o hika."
    },
    "howItWorks": {
      "en": "Blocks leukotrienes, chemicals that trigger airway swelling and nasal allergies.",
      "tl": "Pinipigilan ang pamamaga sa ilong at daanan ng hangin."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). Not a rescue medicine for acute asthma attacks.",
        "Tell your doctor if you notice unusual mood changes, vivid dreams, or agitation.",
        "Keep your rescue inhaler handy if you have asthma."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). Hindi pang-emergency sa biglaang atake ng hika.",
        "Ipaalam sa doktor kung makaranas ng kakaibang pagbabago sa mood o panaginip.",
        "Laging magdala ng rescue inhaler kung may hika."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor for proper diagnosis and prescription before starting.",
      "tl": "Magpakonsulta sa doktor para sa tamang reseta."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 42,
        "max": 80,
        "exampleBrand": "Montiget / Singulair 10mg"
      },
      "generic": {
        "min": 10,
        "max": 34.5
      }
    }
  },
  {
    "id": "loperamide-2",
    "brandImages": [
      {
        "brand": "Diatabs",
        "image": "brands/diatabs.webp"
      },
      {
        "brand": "Imodium",
        "image": "brands/imodium.webp"
      }
    ],
    "genericName": "Loperamide",
    "brandNames": [
      "Diatabs",
      "Imodium"
    ],
    "strength": "2 mg",
    "form": "capsule",
    "category": "stomach",
    "prescriptionType": "OTC",
    "accentColor": "#0891B2",
    "ingredients": [
      "loperamide"
    ],
    "symptoms": [
      "diarrhea",
      "pagtatae",
      "lbm",
      "loose stool",
      "upset stomach"
    ],
    "purpose": {
      "en": "Helps control sudden, non-infectious diarrhea (LBM) in adults.",
      "tl": "Pampatigil o pampabagal ng biglaang pagtatae (LBM) sa mga matanda."
    },
    "description": {
      "en": "Slows overactive gut movement so stools become less watery. Always pair with Oral Rehydration Salts (ORS).",
      "tl": "Pinapabagal ang sobrang galaw ng bituka. Laging sabayan ng tubig o ORS."
    },
    "howItWorks": {
      "en": "Slows intestinal contractions so the body absorbs more water.",
      "tl": "Pinapakalma ang bituka para hindi ma-dehydrate."
    },
    "warnings": {
      "en": [
        "Do NOT use if you have high fever or blood/mucus in stool.",
        "Not recommended for young children without a pediatrician’s order.",
        "Hydration (water/ORS) is still the #1 priority."
      ],
      "tl": [
        "HUWAG uminom kung may mataas na lagnat o may dugo/uhog ang dumi.",
        "Huwag ibigay sa maliliit na bata nang walang reseta.",
        "Pinakamahalaga pa rin ang tubig at ORS."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if diarrhea lasts over 48 hours, or immediately if dizzy or bloody stools appear.",
      "tl": "Magpatingin agad kung lampas 2 araw ang LBM, nahihilo, o may dugo ang dumi."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 10.5,
        "max": 20.5,
        "exampleBrand": "Diatabs / Imodium 2mg"
      },
      "generic": {
        "min": 3,
        "max": 6
      }
    }
  },
  {
    "id": "ors-hydrite",
    "brandImages": [
      {
        "brand": "Hydrite",
        "image": "brands/hydrite.webp"
      },
      {
        "brand": "Pedialyte",
        "image": "brands/pedialyte.webp"
      }
    ],
    "genericName": "Oral Rehydration Salts",
    "brandNames": [
      "Hydrite",
      "Oresol",
      "Pedialyte"
    ],
    "strength": "20.5 g / sachet",
    "form": "sachet",
    "category": "stomach",
    "prescriptionType": "OTC",
    "accentColor": "#0284C7",
    "ingredients": [
      "ors"
    ],
    "symptoms": [
      "dehydration",
      "diarrhea",
      "pagtatae",
      "lbm",
      "vomiting",
      "pagsusuka",
      "heat exhaustion"
    ],
    "purpose": {
      "en": "Replaces lost water and electrolytes during diarrhea, vomiting, or heavy sweating.",
      "tl": "Pampalit sa nawalang tubig at electrolytes dahil sa pagtatae (LBM) o pagsusuka."
    },
    "description": {
      "en": "Balanced glucose-electrolyte powder mixed with clean water. Safe and essential for kids and adults.",
      "tl": "Pulbos na hinahalo sa malinis na tubig para ibalik ang lakas at likido ng katawan."
    },
    "howItWorks": {
      "en": "Uses the WHO ratio of salts and glucose for rapid intestinal water absorption.",
      "tl": "May tamang timpla ng asin at asukal para mabilis masipsip ng katawan ang tubig."
    },
    "warnings": {
      "en": [
        "Mix with the exact amount of clean water on the sachet (usually 200 mL for Hydrite).",
        "Discard unused mixture after 24 hours; do not boil after mixing.",
        "Take small sips if vomiting."
      ],
      "tl": [
        "Ihalo sa eksaktong dami ng malinis na tubig (hal. 200 mL).",
        "Itapon ang tira makalipas ang 24 oras.",
        "Paunti-unti lang ang inom kung nagsusuka."
      ]
    },
    "whenToConsult": {
      "en": "Go to a clinic or ER if unable to keep fluids down, very little urine, or extreme drowsiness.",
      "tl": "Pumunta agad sa ER kung hindi mapigil ang pagsusuka o sobrang nanghihina."
    },
    "prices": {
      "unit": "per sachet",
      "branded": {
        "min": 19,
        "max": 22,
        "exampleBrand": "Hydrite Sachet"
      },
      "generic": {
        "min": 10,
        "max": 15
      }
    }
  },
  {
    "id": "omeprazole-20",
    "brandImages": [
      {
        "brand": "Omepron",
        "image": "brands/omepron.webp"
      },
      {
        "brand": "Losec",
        "image": "brands/losec.webp"
      },
      {
        "brand": "Risek",
        "image": "brands/risek.webp"
      }
    ],
    "genericName": "Omeprazole",
    "brandNames": [
      "Omepron",
      "Losec",
      "Risek"
    ],
    "strength": "20 mg",
    "form": "capsule",
    "category": "stomach",
    "prescriptionType": "Rx",
    "accentColor": "#BE123C",
    "ingredients": [
      "omeprazole",
      "ppi"
    ],
    "symptoms": [
      "gerd",
      "acid reflux",
      "hyperacidity",
      "ulcer",
      "heartburn",
      "sakit ng sikmura"
    ],
    "purpose": {
      "en": "Reduces stomach acid production for GERD, frequent acid reflux, and stomach ulcers.",
      "tl": "Nagpapababa ng paggawa ng acid sa tiyan para sa GERD, matinding acid reflux, at ulcer."
    },
    "description": {
      "en": "A proton pump inhibitor (PPI) providing 24-hour acid control, prescribed for a specific treatment course.",
      "tl": "Mas matagalang kontrol sa acid kumpara sa antacid. Nirereseta ng doktor para sa tiyak na bilang ng araw."
    },
    "howItWorks": {
      "en": "Turns off acid-producing pumps in the stomach lining so irritated tissue can heal.",
      "tl": "Pinapahina ang paggawa ng sobrang acid sa sikmura."
    },
    "warnings": {
      "en": [
        "Prescription medicine (Rx) — follow your doctor’s duration.",
        "Take 30–60 minutes before breakfast; swallow whole.",
        "Long-term unsupervised use can affect magnesium, B12, or bone health."
      ],
      "tl": [
        "Kailangan ng reseta (Rx) — sundin ang haba ng pag-inom na sinabi ng doktor.",
        "Inumin 30–60 minuto bago mag-almusal; lunukin nang buo.",
        "Huwag inumin nang matagalan nang walang gabay ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor (e.g., via E-Konsulta) before starting, or urgently for black stools or chest pain.",
      "tl": "Magpakonsulta sa doktor bago uminom, o agad kung maitim ang dumi o masakit ang dibdib."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 42,
        "max": 50,
        "exampleBrand": "Omepron / Risek 20mg"
      },
      "generic": {
        "min": 5,
        "max": 27.5
      }
    }
  },
  {
    "id": "amlodipine-5",
    "brandImages": [
      {
        "brand": "Norvasc",
        "image": "brands/norvasc.webp"
      },
      {
        "brand": "Amvasc",
        "image": "brands/amvasc.webp"
      }
    ],
    "genericName": "Amlodipine",
    "brandNames": [
      "Norvasc",
      "Amvasc"
    ],
    "strength": "5 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#DC2626",
    "ingredients": [
      "amlodipine",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "hypertension",
      "mataas na presyon",
      "blood pressure",
      "maintenance"
    ],
    "purpose": {
      "en": "Daily maintenance medicine to lower high blood pressure and protect the heart.",
      "tl": "Araw-araw na maintenance na gamot para mapababa ang high blood at maprotektahan ang puso."
    },
    "description": {
      "en": "Widely prescribed calcium channel blocker for hypertension. Helps prevent stroke and heart attack.",
      "tl": "Karaniwang maintenance medicine para sa high blood na tumutulong makaiwas sa stroke at atake sa puso."
    },
    "howItWorks": {
      "en": "Relaxes and widens blood vessels so blood flows at lower pressure.",
      "tl": "Pinapaluwag ang mga ugat para bumaba ang presyon ng dugo."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). Never stop suddenly or change dose on your own.",
        "Take daily even when you feel completely fine.",
        "Report persistent ankle swelling or dizziness to your doctor."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). Huwag itigil nang biglaan nang walang payo ng doktor.",
        "Inumin araw-araw kahit maayos ang pakiramdam.",
        "Ipaalam sa doktor kung magkaroon ng pamamanas ng paa."
      ]
    },
    "whenToConsult": {
      "en": "Regular BP checkups recommended; seek ER care if BP ≥ 180/120 with chest pain or numbness.",
      "tl": "Magpa-check ng BP nang regular; pumunta agad sa ER kung sobrang taas ng BP na may sakit sa dibdib."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 21,
        "max": 26,
        "exampleBrand": "Norvasc / Amvasc 5mg"
      },
      "generic": {
        "min": 2,
        "max": 7.5
      }
    }
  },
  {
    "id": "losartan-50",
    "brandImages": [
      {
        "brand": "Cozaar",
        "image": "brands/cozaar.webp"
      },
      {
        "brand": "Lifezar",
        "image": "brands/lifezar.webp"
      }
    ],
    "genericName": "Losartan",
    "brandNames": [
      "Cozaar",
      "Lifezar"
    ],
    "strength": "50 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#E11D48",
    "ingredients": [
      "losartan",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "hypertension",
      "mataas na presyon",
      "blood pressure",
      "maintenance"
    ],
    "purpose": {
      "en": "Maintenance medicine for high blood pressure and kidney protection in diabetic patients.",
      "tl": "Maintenance na gamot para sa high blood at proteksyon ng bato (kidney)."
    },
    "description": {
      "en": "First-line ARB blood pressure medicine widely prescribed in the Philippines.",
      "tl": "Isa sa pinakakaraniwang inireresetang maintenance medicine para sa high blood."
    },
    "howItWorks": {
      "en": "Blocks a hormone that tightens blood vessels.",
      "tl": "Pinipigilan ang paninikip ng mga ugat para manatiling kontrolado ang presyon."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). Do NOT use during pregnancy.",
        "Avoid excess potassium supplements unless approved by your doctor.",
        "Take consistently every day."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). BAWAL sa buntis.",
        "Iwasan ang sobrang potassium supplements nang walang payo ng doktor.",
        "Huwag biglang itigil ang pag-inom."
      ]
    },
    "whenToConsult": {
      "en": "Schedule periodic kidney and potassium lab checks with your doctor.",
      "tl": "Regular na magpa-checkup at lab test ayon sa payo ng doktor."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 20,
        "max": 26,
        "exampleBrand": "Lifezar / Cozaar 50mg"
      },
      "generic": {
        "min": 4,
        "max": 16
      }
    }
  },
  {
    "id": "atorvastatin-20",
    "brandImages": [
      {
        "brand": "Lipitor",
        "image": "brands/lipitor.webp"
      },
      {
        "brand": "Avamax",
        "image": "brands/avamax.webp"
      }
    ],
    "genericName": "Atorvastatin",
    "brandNames": [
      "Lipitor",
      "Avamax"
    ],
    "strength": "20 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#B45309",
    "ingredients": [
      "atorvastatin",
      "statin"
    ],
    "symptoms": [
      "high cholesterol",
      "mataas na kolesterol",
      "heart health",
      "maintenance"
    ],
    "purpose": {
      "en": "Lowers LDL cholesterol and triglycerides to protect against heart disease and stroke.",
      "tl": "Pampababa ng mataas na kolesterol para maiwasan ang sakit sa puso at stroke."
    },
    "description": {
      "en": "A statin maintenance medicine paired with a heart-healthy diet.",
      "tl": "Statin maintenance medicine na kasabay ng pag-iwas sa sobrang mamantikang pagkain."
    },
    "howItWorks": {
      "en": "Slows cholesterol production in the liver.",
      "tl": "Binabawasan ang paggawa ng kolesterol sa atay."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). Commonly taken once daily.",
        "Report unexplained muscle pain or dark urine to your doctor.",
        "Avoid during pregnancy or breastfeeding."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). Karaniwang iniinom isang beses sa isang araw.",
        "Ipaalam agad sa doktor kung magkaroon ng hindi maipaliwanag na pananakit ng kalamnan.",
        "Iwasan kung buntis o nagpapasuso."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor for periodic lipid profile and liver tests.",
      "tl": "Magpa-check ng lipid profile at liver test ayon sa schedule ng doktor."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 36,
        "max": 45,
        "exampleBrand": "Lipitor / Avamax 20mg"
      },
      "generic": {
        "min": 12,
        "max": 19
      }
    }
  },
  {
    "id": "salbutamol-inhaler",
    "brandImages": [
      {
        "brand": "Ventolin",
        "image": "brands/ventolin.webp"
      },
      {
        "brand": "Asmalin",
        "image": "brands/asmalin.webp"
      }
    ],
    "genericName": "Salbutamol",
    "brandNames": [
      "Ventolin",
      "Asmalin"
    ],
    "strength": "100 mcg / puff (MDI)",
    "form": "inhaler",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0284C7",
    "ingredients": [
      "salbutamol"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "wheezing",
      "shortness of breath",
      "hirap huminga",
      "hingal"
    ],
    "purpose": {
      "en": "Fast-acting rescue inhaler to open airways during an asthma attack or sudden wheezing.",
      "tl": "Mabilisang rescue inhaler para bumuka ang daanan ng hangin kapag inaatake ng hika."
    },
    "description": {
      "en": "Bronchodilator inhaler that works within minutes for asthma or COPD relief.",
      "tl": "Inhaler na mabilis nagpapaluwag ng paghinga sa loob ng ilang minuto."
    },
    "howItWorks": {
      "en": "Relaxes tight muscles around the airways.",
      "tl": "Pinaparelax ang naninikip na daanan ng hangin sa baga."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). Shake well before each puff.",
        "May cause temporary shaky hands or slightly faster heartbeat.",
        "Needing it more than twice a week means your asthma needs a doctor review."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). I-shake nang mabuti bago gamitin.",
        "Normal ang bahagyang panginginig ng kamay pansamantala.",
        "Magpatingin sa doktor kung halos araw-araw mo itong kailangan."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER immediately if puffs do not relieve shortness of breath or lips turn bluish.",
      "tl": "Pumunta agad sa ER kung hindi lumuluwag ang paghinga pagkatapos mag-inhaler."
    },
    "prices": {
      "unit": "per inhaler (200 doses)",
      "branded": {
        "min": 465,
        "max": 570,
        "exampleBrand": "Ventolin / Asmalin Inhaler"
      },
      "generic": {
        "min": 185,
        "max": 280
      }
    }
  },
  {
    "id": "amoxicillin-500",
    "brandImages": [
      {
        "brand": "Himox",
        "image": "brands/himox.webp"
      },
      {
        "brand": "Amoxil",
        "image": "brands/amoxil.webp"
      }
    ],
    "genericName": "Amoxicillin",
    "brandNames": [
      "Amoxil",
      "Himox"
    ],
    "strength": "500 mg",
    "form": "capsule",
    "category": "infections",
    "prescriptionType": "Rx",
    "accentColor": "#DC2626",
    "ingredients": [
      "amoxicillin",
      "antibiotic"
    ],
    "symptoms": [
      "bacterial infection",
      "impeksyon",
      "ear infection",
      "strep throat",
      "dental infection"
    ],
    "purpose": {
      "en": "Antibiotic prescribed ONLY for confirmed bacterial infections (never viral colds/flu).",
      "tl": "Antibiotic na inirereseta LAMANG sa bacterial infection (hindi sa karaniwang sipon/trangkaso)."
    },
    "description": {
      "en": "A penicillin-type antibiotic. Must only be taken with a licensed doctor’s prescription.",
      "tl": "Antibiotic na kailangang may reseta ng doktor. Huwag kailanman uminom nang walang konsultasyon."
    },
    "howItWorks": {
      "en": "Stops susceptible bacteria from building cell walls.",
      "tl": "Pinapatay ang bacteria na nagdudulot ng impeksyon."
    },
    "warnings": {
      "en": [
        "STRICTLY Prescription Only (Rx). Does NOT cure viral flu, dengue, or colds.",
        "Finish the full prescribed course to prevent antibiotic resistance.",
        "Tell your doctor immediately if you have a penicillin allergy."
      ],
      "tl": [
        "MAHIGPIT na kailangan ng reseta (Rx). HINDI gamot sa trangkaso, dengue, o sipon.",
        "Ubusin ang buong reseta kahit magaling na ang pakiramdam.",
        "Ipaalam agad kung may allergy sa penicillin."
      ]
    },
    "whenToConsult": {
      "en": "Always consult a doctor (e.g., via E-Konsulta) before taking any antibiotic.",
      "tl": "Laging magpakonsulta sa doktor bago uminom ng antibiotic."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 17.5,
        "max": 21,
        "exampleBrand": "Himox / Amoxil 500mg"
      },
      "generic": {
        "min": 3.5,
        "max": 9
      }
    }
  },
  {
    "id": "co-amoxiclav-625",
    "brandImages": [
      {
        "brand": "Augmentin",
        "image": "brands/augmentin.webp"
      },
      {
        "brand": "Natravox",
        "image": "brands/natravox.webp"
      },
      {
        "brand": "Amoclav",
        "image": "brands/co-amoxiclav-625--amoclav.webp"
      }
    ],
    "genericName": "Co-Amoxiclav",
    "brandNames": [
      "Augmentin",
      "Amoclav",
      "Natravox"
    ],
    "strength": "625 mg",
    "form": "tablet",
    "category": "infections",
    "prescriptionType": "Rx",
    "accentColor": "#991B1B",
    "ingredients": [
      "amoxicillin",
      "clavulanic_acid",
      "antibiotic"
    ],
    "symptoms": [
      "bacterial infection",
      "impeksyon",
      "sinusitis",
      "pneumonia",
      "wound infection",
      "animal bite",
      "uti"
    ],
    "purpose": {
      "en": "Stronger prescription antibiotic for specific bacterial sinus, chest, or wound infections.",
      "tl": "Mas malakas na antibiotic na may reseta para sa partikular na bacterial infection."
    },
    "description": {
      "en": "Combines Amoxicillin + Clavulanic Acid to fight tougher bacteria. Strictly doctor-prescribed.",
      "tl": "Pinagsamang Amoxicillin at Clavulanic Acid para sa mas matibay na bacteria. Kailangan ng reseta."
    },
    "howItWorks": {
      "en": "Shields Amoxicillin from bacterial enzymes to clear resistant bacteria.",
      "tl": "Pinoprotektahan ang Amoxicillin para mas epektibong mapuksa ang bacteria."
    },
    "warnings": {
      "en": [
        "STRICTLY Prescription Only (Rx). Take at the start of a meal to reduce stomach upset.",
        "Complete the entire prescribed course — never save leftovers.",
        "Do not take if allergic to penicillin."
      ],
      "tl": [
        "MAHIGPIT na kailangan ng reseta (Rx). Inumin sa simula ng pagkain.",
        "Tapusin ang buong kurso ng gamot.",
        "Huwag uminom kung may allergy sa penicillin."
      ]
    },
    "whenToConsult": {
      "en": "Consult a physician for proper diagnosis; seek urgent care for severe diarrhea or rash.",
      "tl": "Magpakonsulta sa doktor para sa tamang reseta."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 59,
        "max": 73,
        "exampleBrand": "Augmentin 625mg"
      },
      "generic": {
        "min": 26,
        "max": 42
      }
    }
  },
  {
    "id": "azithromycin-500",
    "brandImages": [
      {
        "brand": "Zithromax",
        "image": "brands/zithromax.webp"
      },
      {
        "brand": "Azithro",
        "image": "brands/azithromycin-500--azithro.webp"
      }
    ],
    "genericName": "Azithromycin",
    "brandNames": [
      "Zithromax",
      "Azithro"
    ],
    "strength": "500 mg",
    "form": "tablet",
    "category": "infections",
    "prescriptionType": "Rx",
    "accentColor": "#7F1D1D",
    "ingredients": [
      "azithromycin",
      "antibiotic"
    ],
    "symptoms": [
      "bacterial infection",
      "impeksyon",
      "pneumonia",
      "tonsillitis",
      "bronchitis"
    ],
    "purpose": {
      "en": "Macrolide antibiotic prescribed for specific respiratory or bacterial infections.",
      "tl": "Antibiotic na inirereseta para sa partikular na bacterial infection sa baga o lalamunan."
    },
    "description": {
      "en": "Often prescribed as a shorter 3- to 5-day once-daily course, especially for patients allergic to penicillin.",
      "tl": "Karaniwang 3–5 araw lang ang kurso ayon sa reseta, lalo na kung may allergy sa penicillin."
    },
    "howItWorks": {
      "en": "Stops bacteria from making proteins needed to multiply.",
      "tl": "Pinipigilan ang pagdami ng bacteria sa katawan."
    },
    "warnings": {
      "en": [
        "STRICTLY Prescription Only (Rx). Never self-medicate for viral coughs or COVID/flu.",
        "Space 2 hours away from antacids (like Kremil-S).",
        "Inform your doctor if you have heart rhythm issues."
      ],
      "tl": [
        "MAHIGPIT na kailangan ng reseta (Rx). Huwag gamitin sa viral na ubo o trangkaso.",
        "Magbigay ng 2 oras na pagitan sa antacid (Kremil-S).",
        "Ipaalam sa doktor kung may problema sa tibok ng puso."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor to confirm whether an antibiotic is truly needed.",
      "tl": "Magpakonsulta muna sa doktor kung kailangan talaga ng antibiotic."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 150,
        "max": 165,
        "exampleBrand": "Zithromax 500mg"
      },
      "generic": {
        "min": 60,
        "max": 119
      }
    }
  },
  {
    "id": "cefalexin-500",
    "brandImages": [
      {
        "brand": "Cefalin",
        "image": "brands/cefalin.webp"
      }
    ],
    "genericName": "Cefalexin",
    "brandNames": [
      "Keflex",
      "Ceporex",
      "Cefalin"
    ],
    "strength": "500 mg",
    "form": "capsule",
    "category": "infections",
    "prescriptionType": "Rx",
    "accentColor": "#B91C1C",
    "ingredients": [
      "cefalexin",
      "antibiotic"
    ],
    "symptoms": [
      "skin infection",
      "impeksyon sa sugat",
      "uti",
      "bacterial infection",
      "impeksyon"
    ],
    "purpose": {
      "en": "Prescription antibiotic commonly used for bacterial skin/wound infections and certain UTIs.",
      "tl": "Inireresetang antibiotic para sa impeksyon sa balat/sugat at ilang kaso ng UTI."
    },
    "description": {
      "en": "A cephalosporin antibiotic prescribed by doctors for susceptible bacterial infections.",
      "tl": "Isang uri ng antibiotic na kailangan ng reseta ng doktor."
    },
    "howItWorks": {
      "en": "Breaks down bacterial cell walls to clear infection.",
      "tl": "Pinapatay ang bacteria na nagdudulot ng impeksyon."
    },
    "warnings": {
      "en": [
        "STRICTLY Prescription Only (Rx). Finish the entire course.",
        "Tell your doctor if you have severe penicillin or cephalosporin allergies.",
        "Drink plenty of water."
      ],
      "tl": [
        "MAHIGPIT na kailangan ng reseta (Rx). Ubusin ang buong reseta.",
        "Ipaalam sa doktor kung may allergy sa penicillin.",
        "Uminom ng maraming tubig."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if symptoms don’t start improving after 2–3 days of treatment.",
      "tl": "Magpakonsulta ulit sa doktor kung hindi bumubuti pagkatapos ng 2–3 araw."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 44,
        "max": 59,
        "exampleBrand": "Cefalin / Ceporex 500mg"
      },
      "generic": {
        "min": 9,
        "max": 22
      }
    }
  },
  {
    "id": "povidone-iodine",
    "brandImages": [
      {
        "brand": "Betadine",
        "image": "brands/betadine.webp"
      }
    ],
    "genericName": "Povidone-Iodine",
    "brandNames": [
      "Betadine"
    ],
    "strength": "10% Antiseptic (15 mL)",
    "form": "topical",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#B45309",
    "ingredients": [
      "povidone_iodine"
    ],
    "symptoms": [
      "wound",
      "sugat",
      "cut",
      "hiwa",
      "scrape",
      "galos",
      "first aid",
      "antiseptic"
    ],
    "purpose": {
      "en": "Topical antiseptic to clean minor cuts, scrapes, and wounds and help prevent infection.",
      "tl": "Panlinis ng maliliit na sugat, hiwa, at galos para maiwasan ang impeksyon."
    },
    "description": {
      "en": "A Filipino first-aid staple applied to minor wounds after rinsing with clean water.",
      "tl": "Karaniwang panlinis ng sugat sa first-aid kit pagkatapos hugasan ng malinis na tubig."
    },
    "howItWorks": {
      "en": "Slowly releases iodine to kill common bacteria and germs on the skin.",
      "tl": "Pinapatay ang mikrobyo at bacteria sa balat."
    },
    "warnings": {
      "en": [
        "For EXTERNAL USE ONLY — do not swallow or put in eyes.",
        "Avoid if allergic to iodine or with certain thyroid issues.",
        "Not enough for deep puncture wounds or animal bites (see a doctor for tetanus/rabies care)."
      ],
      "tl": [
        "PANLABAS NA GAMIT LAMANG — huwag inumin o ilagay sa mata.",
        "Iwasan kung may allergy sa iodine.",
        "Magpatingin sa doktor kung malalim ang sugat o kagat ng hayop."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor for deep wounds, animal bites, or wounds that become red, hot, and filled with pus.",
      "tl": "Magpatingin agad sa doktor kung kagat ng hayop o nagnanana ang sugat."
    },
    "prices": {
      "unit": "per 15 mL bottle",
      "branded": {
        "min": 72,
        "max": 82,
        "exampleBrand": "Betadine 15mL"
      },
      "generic": {
        "min": 34,
        "max": 60
      }
    }
  },
  {
    "id": "mupirocin-ointment",
    "brandImages": [
      {
        "brand": "Bactroban",
        "image": "brands/bactroban.webp"
      },
      {
        "brand": "Foskina",
        "image": "brands/foskina.webp"
      }
    ],
    "genericName": "Mupirocin",
    "brandNames": [
      "Bactroban",
      "Foskina"
    ],
    "strength": "2% Topical Ointment (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#0284C7",
    "ingredients": [
      "mupirocin",
      "antibiotic"
    ],
    "symptoms": [
      "skin infection",
      "impeksyon sa sugat",
      "impetigo",
      "infected wound",
      "nagnananang sugat"
    ],
    "purpose": {
      "en": "Prescription antibiotic ointment for localized bacterial skin infections and minor infected wounds.",
      "tl": "Inireresetang antibiotic ointment para sa naimpeksyong sugat o impeksyon sa balat."
    },
    "description": {
      "en": "Applied thinly to affected skin areas as prescribed by a doctor.",
      "tl": "Pinapahid nang manipis sa apektadong balat ayon sa reseta ng doktor."
    },
    "howItWorks": {
      "en": "Stops skin bacteria (like Staph) from growing directly at the wound site.",
      "tl": "Pinapatay ang bacteria sa ibabaw ng balat."
    },
    "warnings": {
      "en": [
        "Prescription required (Rx). External skin use only (keep out of eyes).",
        "Wash hands before and after applying.",
        "Do not use on large open burns without doctor advice."
      ],
      "tl": [
        "Kailangan ng reseta (Rx). Panlabas na gamit lamang.",
        "Maghugas ng kamay bago at pagkatapos magpahid.",
        "Huwag ipahid sa malalaking paso nang walang payo ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if redness spreads rapidly or fever develops.",
      "tl": "Magpatingin sa doktor kung kumakalat ang pamumula o nagkalagnat."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 298,
        "max": 445,
        "exampleBrand": "Bactroban / Foskina 5g"
      },
      "generic": {
        "min": 195,
        "max": 289
      }
    }
  },
  {
    "id": "hydrocortisone-cream",
    "brandImages": [
      {
        "brand": "Cortizan",
        "image": "brands/hydrocortisone-cream--cortizan.webp"
      },
      {
        "brand": "Eczacort",
        "image": "brands/hydrocortisone-cream--eczacort.webp"
      },
      {
        "brand": "Hovicor",
        "image": "brands/hydrocortisone-cream--hovicor.webp"
      }
    ],
    "genericName": "Hydrocortisone",
    "brandNames": [
      "Cortizan",
      "Eczacort",
      "Hovicor"
    ],
    "strength": "1% Cream (10–15 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#0D9488",
    "ingredients": [
      "hydrocortisone",
      "steroid_topical"
    ],
    "symptoms": [
      "itchy skin",
      "pangangati",
      "eczema",
      "rashes",
      "pantal",
      "insect bite",
      "kagat ng insekto"
    ],
    "purpose": {
      "en": "Mild topical steroid cream to calm itchy rashes, insect bites, and mild eczema.",
      "tl": "Banayad na pamahid para sa makating pantal, kagat ng insekto, at mild na eczema."
    },
    "description": {
      "en": "Reduces local skin redness, swelling, and itching for short-term relief.",
      "tl": "Pinapababa ang pamumula, pamamaga, at pangangati ng balat."
    },
    "howItWorks": {
      "en": "Calms local inflammatory response in the skin.",
      "tl": "Pinapakalma ang pamamaga sa balat."
    },
    "warnings": {
      "en": [
        "Apply a thin layer only; avoid prolonged use on the face or broken/infected skin.",
        "Do NOT use on fungal infections (buni/alipunga) — steroids can make fungus worse.",
        "For short-term use (up to 7 days) unless directed by a dermatologist."
      ],
      "tl": [
        "Manipis lang ang pahid; iwasang gamitin nang matagal sa mukha o bukas na sugat.",
        "HUWAG ipahid sa buni o alipunga (fungal) dahil lalo itong lalala.",
        "Panandaliang gamit lamang (hanggang 7 araw) maliban kung reseta ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if rash doesn’t improve in 7 days or starts oozing.",
      "tl": "Magpatingin sa doktor kung hindi gumagaling pagkatapos ng 7 araw."
    },
    "prices": {
      "unit": "per 10–15 g tube",
      "branded": {
        "min": 269,
        "max": 370,
        "exampleBrand": "Cortizan / Eczacort 1% (10g)"
      },
      "generic": {
        "min": 125,
        "max": 216
      }
    }
  },
  {
    "id": "ketoconazole-cream",
    "brandImages": [
      {
        "brand": "Nizoral Cream",
        "image": "brands/nizoral-cream.webp"
      }
    ],
    "genericName": "Ketoconazole",
    "brandNames": [
      "Nizoral Cream",
      "Keto"
    ],
    "strength": "2% Antifungal Cream (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#0369A1",
    "ingredients": [
      "ketoconazole",
      "antifungal"
    ],
    "symptoms": [
      "ringworm",
      "buni",
      "athlete foot",
      "alipunga",
      "an-an",
      "fungal",
      "itchy skin"
    ],
    "purpose": {
      "en": "Antifungal cream for ringworm (buni), athlete’s foot (alipunga), and tinea versicolor (an-an).",
      "tl": "Pampahid na pang-fungus para sa buni, alipunga, at an-an."
    },
    "description": {
      "en": "Treats common humid-weather fungal skin infections in the Philippines.",
      "tl": "Gamot sa mga karaniwang fungal infection sa balat tulad ng buni at alipunga."
    },
    "howItWorks": {
      "en": "Disrupts fungal cell membranes to stop fungus from growing.",
      "tl": "Pinapatay ang fungus na nagdudulot ng pangangati at pantal."
    },
    "warnings": {
      "en": [
        "Keep the area clean and dry; continue applying for a few days after symptoms fade to prevent recurrence.",
        "External use only — avoid eyes.",
        "Wash hands after applying."
      ],
      "tl": [
        "Panatilihing malinis at tuyo ang balat; ituloy ang pahid nang ilang araw kahit nawala na ang kati para hindi bumalik.",
        "Panlabas na gamit lamang — iwasan ang mata.",
        "Maghugas ng kamay pagkatapos magpahid."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if the fungal patch spreads or does not improve after 2–4 weeks.",
      "tl": "Magpatingin sa doktor kung hindi nawawala pagkatapos ng 2–4 linggo."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 255,
        "max": 270,
        "exampleBrand": "Nizoral Cream 5g"
      },
      "generic": {
        "min": 75,
        "max": 115
      }
    }
  },
  {
    "id": "eyedrops-mo",
    "brandImages": [
      {
        "brand": "Eye Mo Red Eyes",
        "image": "brands/eye-mo-red-eyes.webp"
      },
      {
        "brand": "Systane (lubricant)",
        "image": "brands/systane.webp"
      }
    ],
    "genericName": "Eye Drops",
    "brandNames": [
      "Eye Mo Red Eyes",
      "Systane (lubricant)"
    ],
    "strength": "0.05% Ophthalmic Drops (7.5 mL)",
    "form": "drops",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#2563EB",
    "ingredients": [
      "tetrahydrozoline"
    ],
    "symptoms": [
      "red eyes",
      "namumulang mata",
      "dry eyes",
      "tired eyes",
      "pagod na mata",
      "itchy eyes"
    ],
    "purpose": {
      "en": "Temporary relief for minor eye redness and irritation from dust, wind, or screen strain.",
      "tl": "Panandaliang ginhawa sa namumula o pagod na mata dahil sa alikabok o puyat."
    },
    "description": {
      "en": "Clears minor redness quickly. For everyday dry eyes from screens, preservative-free artificial tears are gentler for daily use.",
      "tl": "Mabilis magpabawas ng pamumula ng mata. Para sa araw-araw na tuyong mata, mas banayad ang artificial tears."
    },
    "howItWorks": {
      "en": "Temporarily narrows tiny swollen blood vessels on the eye surface.",
      "tl": "Pinapakalma ang pamumula ng maliliit na ugat sa mata."
    },
    "warnings": {
      "en": [
        "Do NOT use redness-reliever drops for more than 3–4 days straight (can cause rebound redness).",
        "Remove contact lenses before applying; never touch the bottle tip to your eye.",
        "Avoid if you have glaucoma or eye pain/pus (possible sore eyes / infection)."
      ],
      "tl": [
        "HUWAG gamitin nang lampas 3–4 araw nang tuloy-tuloy.",
        "Tanggalin ang contact lens bago magpatak; huwag idikit ang dulo ng bote sa mata.",
        "Iwasan kung may sakit sa mata, muta/nana, o glaucoma."
      ]
    },
    "whenToConsult": {
      "en": "See an eye doctor urgently for eye pain, blurred vision, sensitivity to light, or yellow/green discharge.",
      "tl": "Magpatingin agad sa doktor ng mata kung masakit ang mata, lumalabo ang paningin, o maraming muta."
    },
    "prices": {
      "unit": "per 7.5 mL bottle",
      "branded": {
        "min": 100,
        "max": 115,
        "exampleBrand": "Eye Mo Red Eyes 7.5mL"
      },
      "generic": {
        "min": 75,
        "max": 100
      }
    }
  },
  {
    "id": "vitamin-c-500",
    "brandImages": [
      {
        "brand": "Poten-Cee",
        "image": "brands/poten-cee.webp"
      },
      {
        "brand": "Ceelin",
        "image": "brands/ceelin.webp"
      },
      {
        "brand": "Immunpro",
        "image": "brands/immunpro.webp"
      }
    ],
    "genericName": "Vitamin C",
    "brandNames": [
      "Poten-Cee",
      "Ceelin",
      "Immunpro"
    ],
    "strength": "500 mg",
    "form": "tablet",
    "category": "vitamins",
    "prescriptionType": "OTC",
    "accentColor": "#F59E0B",
    "ingredients": [
      "vitamin_c"
    ],
    "symptoms": [
      "immunity",
      "vitamins",
      "bitamina",
      "low energy",
      "pampalakas",
      "resistensya"
    ],
    "purpose": {
      "en": "Daily vitamin supplement supporting immune health, wound healing, and iron absorption.",
      "tl": "Araw-araw na bitamina para sa dagdag resistensya at mabilis na paggaling ng sugat."
    },
    "description": {
      "en": "Available as regular Ascorbic Acid or non-acidic Sodium Ascorbate (gentler for sensitive stomachs).",
      "tl": "May regular na Ascorbic Acid at may non-acidic (Sodium Ascorbate) para sa madaling mangasim ang sikmura."
    },
    "howItWorks": {
      "en": "Antioxidant that supports white blood cells and collagen formation.",
      "tl": "Tumutulong palakasin ang depensa ng katawan."
    },
    "warnings": {
      "en": [
        "Choose Sodium Ascorbate (non-acidic) or take after meals if you have hyperacidity.",
        "Avoid excessive doses over 2,000 mg/day (can cause diarrhea or kidney stones).",
        "Supplements do not replace balanced meals."
      ],
      "tl": [
        "Pumili ng Sodium Ascorbate o inumin pagkatapos kumain kung may hyperacidity.",
        "Iwasan ang sobrang taas na dose (lampas 2,000 mg/araw).",
        "Suplemento lamang ito at hindi kapalit ng masustansyang pagkain."
      ]
    },
    "whenToConsult": {
      "en": "Ask a doctor before high-dose Vitamin C if you have a history of kidney stones.",
      "tl": "Magtanong sa doktor kung may kasaysayan ka ng kidney stones."
    },
    "prices": {
      "unit": "per tablet/capsule",
      "branded": {
        "min": 7.25,
        "max": 9.5,
        "exampleBrand": "Poten-Cee / Immunpro"
      },
      "generic": {
        "min": 2,
        "max": 3.5
      }
    }
  },
  {
    "id": "vitamin-b-complex",
    "brandImages": [
      {
        "brand": "Neurobion",
        "image": "brands/neurobion.webp"
      },
      {
        "brand": "Pharex B-Complex",
        "image": "brands/pharex-b-complex.webp"
      }
    ],
    "genericName": "Vitamin B-Complex",
    "brandNames": [
      "Neurobion",
      "Pharex B-Complex"
    ],
    "strength": "100 mg / 200 mg / 200 mcg",
    "form": "tablet",
    "category": "vitamins",
    "prescriptionType": "OTC",
    "accentColor": "#E11D48",
    "ingredients": [
      "vitamin_b"
    ],
    "symptoms": [
      "numbness",
      "pamamanhid",
      "tingling",
      "tusok-tusok",
      "nerve health",
      "fatigue",
      "pagod",
      "vitamins"
    ],
    "purpose": {
      "en": "Supports nerve health and helps relieve mild tingling, numbness (pamamanhid), and fatigue.",
      "tl": "Bitamina para sa ugat (nerves) na tumutulong sa pamamanhid, tusok-tusok, at pagod."
    },
    "description": {
      "en": "Essential B-vitamins widely used by workers, seniors, and people with B-vitamin deficiency.",
      "tl": "Mahalagang B-vitamins para sa lakas at kalusugan ng mga ugat."
    },
    "howItWorks": {
      "en": "Nourishes nerve sheaths and supports cellular energy metabolism.",
      "tl": "Nagbibigay ng sustansya sa mga ugat at enerhiya sa katawan."
    },
    "warnings": {
      "en": [
        "Do not exceed recommended daily dose (very high Vitamin B6 long-term can irritate nerves).",
        "Harmless bright yellow urine is normal after taking B vitamins.",
        "Persistent numbness in diabetes needs a doctor check."
      ],
      "tl": [
        "Huwag lumampas sa inirerekomendang dose araw-araw.",
        "Normal lang ang matingkad na dilaw na ihi pagkatapos uminom ng B-Complex.",
        "Magpatingin sa doktor kung pabalik-balik ang pamamanhid, lalo na kung may diabetes."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if numbness is sudden, one-sided, or accompanied by weakness.",
      "tl": "Pumunta agad sa doktor kung biglaan ang pamamanhid o nanghihina ang isang bahagi ng katawan."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 20,
        "max": 26,
        "exampleBrand": "Neurobion"
      },
      "generic": {
        "min": 4,
        "max": 10
      }
    }
  },
  {
    "id": "alaxan-combo",
    "genericName": "Alaxan FR",
    "brandNames": [
      "Ibuprofen + Paracetamol"
    ],
    "strength": "200 mg / 325 mg",
    "form": "capsule",
    "category": "fever-pain",
    "prescriptionType": "OTC",
    "accentColor": "#DC2626",
    "ingredients": [
      "ibuprofen",
      "nsaid",
      "paracetamol"
    ],
    "symptoms": [
      "body pain",
      "sakit ng katawan",
      "muscle pain",
      "ngalay",
      "back pain",
      "sakit ng likod",
      "headache",
      "sprain"
    ],
    "purpose": {
      "en": "Dual-action relief for body aches, muscle pain, back pain, and tension headaches.",
      "tl": "Dalawahang bisa para sa matinding sakit ng katawan, ngalay, likod, at ulo."
    },
    "description": {
      "en": "Combines Ibuprofen (anti-inflammatory) and Paracetamol (pain reliever) in one capsule for tougher body aches.",
      "tl": "Pinagsamang Ibuprofen at Paracetamol sa iisang kapsula para sa mas mabilis na ginhawa sa pananakit ng katawan."
    },
    "howItWorks": {
      "en": "Reduces inflammation and blocks pain signals simultaneously.",
      "tl": "Sabay na binabawasan ang pamamaga at pinapahupa ang kirot sa kalamnan."
    },
    "warnings": {
      "en": [
        "Contains BOTH Ibuprofen and Paracetamol — do NOT take extra Biogesic, Advil, or Neozep with it.",
        "Take after meals; avoid if you have ulcer, kidney issues, or suspected dengue.",
        "For short-term relief only."
      ],
      "tl": [
        "May Ibuprofen AT Paracetamol na ito — HUWAG sabayan ng Biogesic, Advil, o Neozep.",
        "Inumin nang may laman ang tiyan; iwasan kung may ulcer o hinalang dengue.",
        "Para lamang sa panandaliang gamit."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if back or muscle pain radiates to legs, causes numbness, or lasts more than a week.",
      "tl": "Magpatingin sa doktor kung may pamamanhid o lampas 1 linggo na ang pananakit."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 8.5,
        "max": 11.5,
        "exampleBrand": "Alaxan FR"
      },
      "generic": {
        "min": 3.5,
        "max": 5.5
      }
    }
  },
  {
    "id": "neozep-combo",
    "brandImages": [
      {
        "brand": "Bioflu",
        "image": "brands/bioflu.webp"
      },
      {
        "brand": "Decolgen",
        "image": "brands/decolgen.webp"
      }
    ],
    "genericName": "Neozep Forte",
    "brandNames": [
      "Bioflu",
      "Decolgen"
    ],
    "strength": "10 mg / 2 mg / 500 mg",
    "form": "tablet",
    "category": "cough-cold",
    "prescriptionType": "OTC",
    "accentColor": "#2563EB",
    "ingredients": [
      "phenylephrine",
      "decongestant",
      "chlorphenamine",
      "antihistamine",
      "paracetamol"
    ],
    "symptoms": [
      "colds",
      "sipon",
      "clogged nose",
      "baradong ilong",
      "runny nose",
      "sneezing",
      "bahing",
      "flu",
      "trangkaso",
      "fever",
      "lagnat"
    ],
    "purpose": {
      "en": "Multi-symptom relief for clogged/runny nose, sneezing, headache, and fever from colds or flu.",
      "tl": "All-in-one na gamot para sa baradong ilong, sipon, bahing, sakit ng ulo, at lagnat."
    },
    "description": {
      "en": "Combines Phenylephrine (decongestant), Chlorphenamine (antihistamine), and Paracetamol in one tablet.",
      "tl": "Pinagsamang Phenylephrine, Chlorphenamine, at Paracetamol sa iisang tableta para sa sipon at trangkaso."
    },
    "howItWorks": {
      "en": "Shrinks swollen nasal passages, dries runny nose, and lowers fever simultaneously.",
      "tl": "Pinapaluwag ang baradong ilong, pinapatuyo ang sipon, at pinapababa ang lagnat."
    },
    "warnings": {
      "en": [
        "May cause drowsiness — avoid driving after taking.",
        "Already has 500 mg Paracetamol: do NOT take extra Biogesic/Paracetamol.",
        "Ask a doctor first if you have HIGH BLOOD PRESSURE or heart disease."
      ],
      "tl": [
        "Nakakaantok — iwasang magmaneho pagkatapos uminom.",
        "May 500 mg Paracetamol na ito: HUWAG sabayan ng Biogesic/Paracetamol.",
        "Magtanong muna sa doktor kung may HIGH BLOOD o sakit sa puso."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if flu lasts beyond 5–7 days, or if you have hypertension and need a BP-safe cold option.",
      "tl": "Magpakonsulta sa doktor kung lampas 5–7 araw na ang trangkaso o kung may high blood ka."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 8,
        "max": 10,
        "exampleBrand": "Neozep Forte / Bioflu"
      },
      "generic": {
        "min": 3.75,
        "max": 5.5
      }
    }
  },
  {
    "id": "dextromethorphan-combo",
    "brandImages": [
      {
        "brand": "Robitussin DM",
        "image": "brands/robitussin-dm.webp"
      }
    ],
    "genericName": "Tuseran Forte",
    "brandNames": [
      "Robitussin DM"
    ],
    "strength": "15 mg / 10 mg / 325 mg",
    "form": "capsule",
    "category": "cough-cold",
    "prescriptionType": "OTC",
    "accentColor": "#4F46E5",
    "ingredients": [
      "dextromethorphan",
      "phenylephrine",
      "decongestant",
      "paracetamol"
    ],
    "symptoms": [
      "dry cough",
      "tuyong ubo",
      "ubo",
      "clogged nose",
      "baradong ilong",
      "sipon"
    ],
    "purpose": {
      "en": "Calms dry, non-productive cough along with clogged nose and mild body aches.",
      "tl": "Pampahupa ng tuyong ubo (walang plema) na may kasamang baradong ilong o lagnat."
    },
    "description": {
      "en": "Contains Dextromethorphan, Phenylephrine, and Paracetamol. Best for irritating dry coughs — NOT for wet coughs with heavy phlegm.",
      "tl": "May Dextromethorphan, Phenylephrine, at Paracetamol. Para sa makating tuyong ubo — HINDI para sa ubong maraming plema."
    },
    "howItWorks": {
      "en": "Calms the cough reflex while decongesting nasal passages.",
      "tl": "Pinapakalma ang pag-ubo habang pinapaluwag ang ilong."
    },
    "warnings": {
      "en": [
        "Contains Paracetamol and Phenylephrine — avoid doubling with Biogesic/Neozep and be cautious with high blood pressure.",
        "Do not use for wet/phlegmy coughs.",
        "May cause mild dizziness or drowsiness."
      ],
      "tl": [
        "May Paracetamol at Phenylephrine — huwag isabay sa Biogesic/Neozep at mag-ingat kung may high blood.",
        "Huwag gamitin kung maraming plema ang ubo.",
        "Maaaring magdulot ng bahagyang pagkahilo o antok."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if dry cough lasts over 2 weeks or comes with chest pain or wheezing.",
      "tl": "Magpatingin sa doktor kung lampas 2 linggo na ang tuyong ubo o masakit ang dibdib."
    },
    "prices": {
      "unit": "per capsule",
      "branded": {
        "min": 11,
        "max": 14,
        "exampleBrand": "Tuseran Forte"
      },
      "generic": {
        "min": 5,
        "max": 10
      }
    }
  },
  {
    "id": "kremil-s",
    "brandImages": [
      {
        "brand": "Maalox Plus",
        "image": "brands/maalox-plus.webp"
      }
    ],
    "genericName": "Kremil-S",
    "brandNames": [
      "Maalox Plus"
    ],
    "strength": "178 mg / 233 mg / 30 mg",
    "form": "chewable",
    "category": "stomach",
    "prescriptionType": "OTC",
    "accentColor": "#059669",
    "ingredients": [
      "antacid",
      "simeticone"
    ],
    "symptoms": [
      "hyperacidity",
      "acid",
      "heartburn",
      "kabag",
      "gas",
      "bloating",
      "sakit ng sikmura",
      "indigestion"
    ],
    "purpose": {
      "en": "Fast relief for hyperacidity, heartburn, gas pain (kabag), and sour stomach.",
      "tl": "Mabilis na lunas para sa pangangasim ng sikmura (hyperacidity), heartburn, at kabag."
    },
    "description": {
      "en": "Chewable antacid + anti-gas tablet (Aluminum Hydroxide, Magnesium Hydroxide, Simeticone) that neutralizes stomach acid and relieves gas.",
      "tl": "Nginunguyang tableta na pampababa ng acid at pampawala ng kabag sa tiyan."
    },
    "howItWorks": {
      "en": "Neutralizes stomach acid on contact while Simeticone disperses trapped gas.",
      "tl": "Pinapawalang-bisa ang sobrang acid habang pinapawala ang hangin sa tiyan."
    },
    "warnings": {
      "en": [
        "Chew thoroughly before swallowing.",
        "Space at least 2 hours apart from antibiotics or iron tablets.",
        "Ask a doctor before frequent use if you have kidney disease."
      ],
      "tl": [
        "Nguyain nang mabuti bago lunukin.",
        "Magbigay ng 2 oras na pagitan sa antibiotics o iron.",
        "Magtanong sa doktor kung may sakit sa bato."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if heartburn happens more than twice a week or causes trouble swallowing.",
      "tl": "Magpakonsulta sa doktor kung madalas ang pananakit ng sikmura."
    },
    "prices": {
      "unit": "per chewable tablet",
      "branded": {
        "min": 10.5,
        "max": 12,
        "exampleBrand": "Kremil-S"
      },
      "generic": {
        "min": 3,
        "max": 5.5
      }
    }
  },
  {
    "id": "levocetirizine-5",
    "brandImages": [
      {
        "brand": "Xyzal",
        "image": "brands/xyzal.webp"
      },
      {
        "brand": "Allerzet",
        "image": "brands/levocetirizine-5--allerzet.webp"
      }
    ],
    "genericName": "Levocetirizine",
    "brandNames": [
      "Xyzal",
      "Allerzet"
    ],
    "strength": "5 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#7C3AED",
    "ingredients": [
      "levocetirizine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "sneezing",
      "bahing",
      "hives",
      "pantal",
      "itchy skin",
      "pangangati",
      "sipon"
    ],
    "purpose": {
      "en": "Once-daily antihistamine for stubborn allergic rhinitis, sneezing, and chronic hives.",
      "tl": "Isang beses sa isang araw na gamot para sa matinding allergy, bahing, at pabalik-balik na pantal."
    },
    "description": {
      "en": "A purified active form of cetirizine that provides strong 24-hour allergy relief with generally less drowsiness.",
      "tl": "Mas pinong bersyon ng cetirizine na nagbibigay ng 24-oras na ginhawa sa allergy at mas kaunting antok."
    },
    "howItWorks": {
      "en": "Selectively blocks histamine H1 receptors to calm sneezing, itching, and skin wheals.",
      "tl": "Pinipigilan ang histamine para humupa ang bahing, pangangati, at pamamantal."
    },
    "warnings": {
      "en": [
        "May still cause mild drowsiness in some people — take in the evening if it makes you sleepy.",
        "Do NOT combine with other oral antihistamines (Cetirizine, Loratadine, Diphenhydramine).",
        "Dose adjustment is needed for patients with kidney disease."
      ],
      "tl": [
        "Maaari pa ring magdulot ng bahagyang antok — inumin sa gabi kung inaantok ka rito.",
        "HUWAG isabay sa ibang antihistamine tulad ng Cetirizine o Loratadine.",
        "Kailangan ng payo ng doktor kung may sakit sa bato."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER immediately if hives come with swollen lips/tongue or trouble breathing.",
      "tl": "Pumunta agad sa ER kung may pamamaga ng labi/dila o hirap sa paghinga."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 31,
        "max": 38,
        "exampleBrand": "Xyzal / Allerzet 5mg"
      },
      "generic": {
        "min": 10,
        "max": 20
      }
    }
  },
  {
    "id": "fexofenadine-120",
    "brandImages": [
      {
        "brand": "Telfast 120mg",
        "image": "brands/telfast.webp"
      }
    ],
    "genericName": "Fexofenadine",
    "brandNames": [
      "Telfast 120mg",
      "Neofex"
    ],
    "strength": "120 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#8B5CF6",
    "ingredients": [
      "fexofenadine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "sneezing",
      "bahing",
      "runny nose",
      "sipon",
      "itchy eyes",
      "non-drowsy"
    ],
    "purpose": {
      "en": "Non-drowsy daytime allergy relief for sneezing, runny nose, and itchy watery eyes.",
      "tl": "Hindi nakakaantok na gamot sa allergy sa araw — para sa bahing, sipon, at makating mata."
    },
    "description": {
      "en": "A truly non-sedating second-generation antihistamine popular for workers, students, and drivers with allergic rhinitis.",
      "tl": "Gamot sa allergy na hindi nakakaantok kaya madalas irekomenda sa mga nagtatrabaho o nagmamaneho."
    },
    "howItWorks": {
      "en": "Blocks peripheral histamine receptors without crossing significantly into the brain.",
      "tl": "Pinipigilan ang histamine sa katawan nang hindi nagdudulot ng antok sa utak."
    },
    "warnings": {
      "en": [
        "Take with plain water — avoid fruit juices (orange, apple, grapefruit) which reduce absorption.",
        "Space at least 2 hours apart from aluminum/magnesium antacids (e.g., Kremil-S).",
        "Do not combine with other oral antihistamines unless prescribed."
      ],
      "tl": [
        "Inumin gamit ang tubig — iwasan ang fruit juice na nagpapahina ng bisa nito.",
        "Paghiwalayin ng 2 oras mula sa mga antacid tulad ng Kremil-S.",
        "Huwag isabay sa ibang gamot sa allergy maliban kung inireseta."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if symptoms persist past 2 weeks or interfere with sleep and daily work.",
      "tl": "Magpakonsulta sa doktor kung lampas 2 linggo na ang allergy o sagabal na sa araw-araw."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 78,
        "max": 90,
        "exampleBrand": "Telfast 120mg"
      },
      "generic": {
        "min": 23,
        "max": 50
      }
    }
  },
  {
    "id": "desloratadine-5",
    "genericName": "Desloratadine",
    "brandNames": [
      "Aerius",
      "Deslogen"
    ],
    "strength": "5 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#A855F7",
    "ingredients": [
      "desloratadine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "hives",
      "pantal",
      "sneezing",
      "bahing",
      "itchy skin",
      "non-drowsy"
    ],
    "purpose": {
      "en": "Long-acting 24-hour non-drowsy relief for allergic rhinitis and chronic hives.",
      "tl": "24-oras na hindi nakakaantok na lunas para sa allergic rhinitis at pamamantal."
    },
    "description": {
      "en": "The active metabolite of loratadine, offering steady once-daily control of nasal and skin allergy symptoms.",
      "tl": "Mas aktibong anyo ng loratadine na tumutulong makontrol ang allergy sa ilong at balat buong araw."
    },
    "howItWorks": {
      "en": "Blocks histamine and reduces inflammatory signals triggered by allergens.",
      "tl": "Pinipigilan ang histamine at pamamaga dulot ng alikabok, pollen, o pagkain."
    },
    "warnings": {
      "en": [
        "Usually taken once daily with or without food.",
        "Avoid doubling up with Loratadine, Cetirizine, or other antihistamines.",
        "Consult a doctor if you have severe kidney or liver problems."
      ],
      "tl": [
        "Karaniwang 1 tableta kada araw, may laman man o wala ang tiyan.",
        "Huwag isabay sa Loratadine, Cetirizine, o ibang antihistamine.",
        "Magtanong sa doktor kung may malubhang sakit sa bato o atay."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if hives keep returning for weeks or come with swelling of the face.",
      "tl": "Magpatingin sa doktor kung paulit-ulit ang pantal o may kasamang pamamaga ng mukha."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 55,
        "max": 65,
        "exampleBrand": "Aerius 5mg"
      },
      "generic": {
        "min": 10,
        "max": 30
      }
    }
  },
  {
    "id": "bilastine-20",
    "brandImages": [
      {
        "brand": "Bilaxten",
        "image": "brands/bilaxten.webp"
      }
    ],
    "genericName": "Bilastine",
    "brandNames": [
      "Bilaxten"
    ],
    "strength": "20 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#6D28D9",
    "ingredients": [
      "bilastine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "hives",
      "urticaria",
      "pantal",
      "sneezing",
      "bahing",
      "itchy",
      "non-drowsy"
    ],
    "purpose": {
      "en": "Modern non-drowsy antihistamine for allergic rhinitis and hives (urticaria).",
      "tl": "Makabagong hindi nakakaantok na gamot para sa allergic rhinitis at makating pantal (urticaria)."
    },
    "description": {
      "en": "Widely prescribed in the Philippines for daytime allergy control without sedation, when taken properly on an empty stomach.",
      "tl": "Madalas ireseta sa Pilipinas dahil epektibo sa allergy nang hindi nakakaantok kapag tamang oras ininom."
    },
    "howItWorks": {
      "en": "Selectively blocks peripheral H1 histamine receptors for 24 hours without sedating the brain.",
      "tl": "Pinipigilan ang histamine sa loob ng 24 oras nang hindi nakakaapekto sa pagkaalerto."
    },
    "warnings": {
      "en": [
        "MUST be taken on an empty stomach — 1 hour before or 2 hours after food or fruit juice.",
        "Food and fruit juices significantly reduce how well Bilastine works.",
        "Do not combine with other antihistamines unless directed by your doctor."
      ],
      "tl": [
        "KAILANGANG inumin nang walang laman ang tiyan — 1 oras bago kumain o 2 oras pagkatapos kumain/uminom ng juice.",
        "Pinapahina ng pagkain at fruit juice ang bisa ng Bilastine.",
        "Huwag isabay sa ibang antihistamine nang walang payo ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if symptoms do not improve after several days or if breathing becomes difficult.",
      "tl": "Magpakonsulta sa doktor kung hindi humuhupa ang allergy o kung hirap huminga."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 34,
        "max": 38,
        "exampleBrand": "Bilaxten 20mg"
      },
      "generic": {
        "min": 34,
        "max": 37
      }
    }
  },
  {
    "id": "chlorphenamine-4",
    "brandImages": [
      {
        "brand": "Antamin",
        "image": "brands/antamin.webp"
      }
    ],
    "genericName": "Chlorphenamine Maleate",
    "brandNames": [
      "Antamin"
    ],
    "strength": "4 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#C026D3",
    "ingredients": [
      "chlorphenamine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "itchy skin",
      "pangangati",
      "hives",
      "pantal",
      "runny nose",
      "sipon",
      "sneezing",
      "bahing"
    ],
    "purpose": {
      "en": "Classic affordable antihistamine for itching, hives, sneezing, and watery runny nose.",
      "tl": "Abot-kayang gamot para sa pangangati, pantal, bahing, at tumutulong sipon dulot ng allergy."
    },
    "description": {
      "en": "A first-generation antihistamine that relieves allergy symptoms effectively at very low cost, though it commonly causes drowsiness.",
      "tl": "Lumang henerasyon ng antihistamine na napakamura at mabisa, ngunit nakakaantok kaya mas bagay sa gabi."
    },
    "howItWorks": {
      "en": "Blocks histamine receptors to dry up runny noses and calm skin itching.",
      "tl": "Pinipigilan ang histamine para matuyo ang sipon at mabawasan ang pangangati."
    },
    "warnings": {
      "en": [
        "Causes significant drowsiness — do NOT drive or operate machinery after taking.",
        "Check cold/flu combos (like Neozep/Bioflu) which already contain Chlorphenamine to avoid doubling up.",
        "Use with caution in older adults, glaucoma, or enlarged prostate."
      ],
      "tl": [
        "Nakakaantok nang husto — HUWAG magmaneho pagkatapos uminom.",
        "Suriin ang ibang gamot sa sipon (tulad ng Neozep/Bioflu) dahil may Chlorphenamine na ang mga ito.",
        "Mag-ingat sa mga nakatatanda o may glaucoma."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if you need daily allergy relief (a non-drowsy option may be safer) or if severe swelling occurs.",
      "tl": "Magpakonsulta sa doktor kung kailangan mo ng pang-araw-araw na gamot sa allergy."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 7,
        "max": 8,
        "exampleBrand": "Antamin 4mg"
      },
      "generic": {
        "min": 1,
        "max": 5
      }
    }
  },
  {
    "id": "hydroxyzine-25",
    "brandImages": [
      {
        "brand": "Sedazine",
        "image": "brands/hydroxyzine-25--sedazine.jpg"
      }
    ],
    "genericName": "Hydroxyzine",
    "brandNames": [
      "Iterax",
      "Sedazine"
    ],
    "strength": "25 mg",
    "form": "tablet",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#9333EA",
    "ingredients": [
      "hydroxyzine",
      "antihistamine"
    ],
    "symptoms": [
      "allergy",
      "severe itching",
      "pangangati",
      "hives",
      "pantal",
      "eczema itch",
      "rashes"
    ],
    "purpose": {
      "en": "Prescription antihistamine for intense skin itching, allergic rashes, and hives.",
      "tl": "Inireresetang gamot para sa matinding pangangati ng balat, pantal, at allergic rash."
    },
    "description": {
      "en": "Often prescribed for nighttime itching from hives or eczema when milder antihistamines are not enough.",
      "tl": "Madalas ireseta sa gabi para sa matinding kati mula sa pantal o eczema na hindi kaya ng karaniwang antihistamine."
    },
    "howItWorks": {
      "en": "Strongly blocks histamine receptors and calms overactive itch signaling.",
      "tl": "Malakas na pinipigilan ang histamine at pinapakalma ang matinding pangangati."
    },
    "warnings": {
      "en": [
        "Strongly sedating — take at bedtime and avoid alcohol or driving.",
        "Prescription required (Rx); avoid combining with other sedatives or antihistamines.",
        "Tell your doctor if you have heart rhythm problems (QT prolongation)."
      ],
      "tl": [
        "Matinding nakakaantok — inumin bago matulog at iwasan ang alak at pagmamaneho.",
        "Kailangan ng reseta (Rx); huwag isabay sa ibang pampatulog o antihistamine.",
        "Ipaalam sa doktor kung may problema sa tibok ng puso."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if skin rashes spread rapidly, blister, or come with fever or breathing trouble.",
      "tl": "Magpatingin agad sa doktor kung mabilis kumalat ang pantal, may paltos, o hirap huminga."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 29,
        "max": 35,
        "exampleBrand": "Iterax / Sedazine 25mg"
      },
      "generic": {
        "min": 15,
        "max": 30
      }
    }
  },
  {
    "id": "cetirizine-syrup",
    "brandImages": [
      {
        "brand": "Alnix",
        "image": "brands/cetirizine-syrup--alnix.webp"
      },
      {
        "brand": "Allerkid",
        "image": "brands/cetirizine-syrup--allerkid.webp"
      }
    ],
    "genericName": "Cetirizine Syrup",
    "brandNames": [
      "Alnix",
      "Allerkid",
      "Virlix"
    ],
    "strength": "5 mg / 5 mL (60 mL)",
    "form": "syrup",
    "category": "allergy",
    "prescriptionType": "OTC",
    "accentColor": "#A21CAF",
    "ingredients": [
      "cetirizine",
      "antihistamine"
    ],
    "symptoms": [
      "kids allergy",
      "allergy ng bata",
      "allergy",
      "hives",
      "pantal",
      "sneezing",
      "bahing",
      "itchy skin"
    ],
    "purpose": {
      "en": "Liquid allergy medicine for children with sneezing, runny nose, itchy skin, or hives.",
      "tl": "Syrup na gamot sa allergy ng mga bata para sa bahing, sipon, pangangati, at pantal."
    },
    "description": {
      "en": "Child-friendly once-daily antihistamine syrup dosed by age and weight according to pediatric guidance.",
      "tl": "Pang-batang antihistamine syrup na iniinom nang isang beses sa isang araw ayon sa edad o payo ng pediatrician."
    },
    "howItWorks": {
      "en": "Blocks histamine to calm allergic sneezing, watery eyes, and itchy hives in children.",
      "tl": "Pinipigilan ang histamine para humupa ang bahing at pangangati ng bata."
    },
    "warnings": {
      "en": [
        "Measure with an oral syringe or dosing cup — never a household spoon.",
        "Check the label: syrup (5 mg/5 mL) is different from oral drops (10 mg/mL).",
        "Do not give alongside adult allergy tablets or other antihistamines."
      ],
      "tl": [
        "Gumamit ng syringe o measuring cup — huwag kutsarita sa kusina.",
        "Suriin ang lakas: iba ang syrup (5 mg/5 mL) sa drops (10 mg/mL).",
        "Huwag sabayan ng ibang gamot sa allergy."
      ]
    },
    "whenToConsult": {
      "en": "Bring a child to the ER immediately if hives come with swollen lips, wheezing, or difficulty breathing.",
      "tl": "Dalhin agad sa ER ang bata kung namamaga ang labi, humuhuni ang paghinga, o hirap huminga."
    },
    "prices": {
      "unit": "per 60 mL bottle",
      "branded": {
        "min": 310,
        "max": 360,
        "exampleBrand": "Alnix / Allerkid 60mL"
      },
      "generic": {
        "min": 60,
        "max": 200
      }
    }
  },
  {
    "id": "fluticasone-nasal",
    "brandImages": [
      {
        "brand": "Avamys",
        "image": "brands/fluticasone-nasal--avamys.webp"
      }
    ],
    "genericName": "Fluticasone Furoate Nasal Spray",
    "brandNames": [
      "Avamys"
    ],
    "strength": "27.5 mcg / spray (120 sprays)",
    "form": "spray",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#0891B2",
    "ingredients": [
      "fluticasone",
      "nasal_steroid"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "clogged nose",
      "baradong ilong",
      "sneezing",
      "bahing",
      "sinus",
      "itchy eyes"
    ],
    "purpose": {
      "en": "Prescription nasal steroid spray for daily control of allergic rhinitis and nasal congestion.",
      "tl": "Inireresetang nasal spray para sa pang-araw-araw na kontrol ng allergic rhinitis at baradong ilong."
    },
    "description": {
      "en": "Targets nasal inflammation directly with a gentle fine mist, relieving congestion, sneezing, and itchy nose/eyes.",
      "tl": "Direktang nagpapahupa ng pamamaga sa loob ng ilong para sa matagalang ginhawa sa allergy."
    },
    "howItWorks": {
      "en": "Delivers a low local dose of corticosteroid to calm allergic swelling inside the nasal passages.",
      "tl": "Pinapahupa ang pamamaga sa daanan ng ilong nang may napakaliit na epekto sa buong katawan."
    },
    "warnings": {
      "en": [
        "Aim the nozzle slightly outward (away from the center wall of the nose) to prevent nosebleeds.",
        "Works best with regular daily use — full effect may take several days.",
        "Do not share the spray bottle and consult a doctor before long-term use in children."
      ],
      "tl": [
        "Itutok ang nozzle nang bahagya palabas (iwasan ang gitnang dingding ng ilong) para hindi magdugo ang ilong.",
        "Pinakamabisa kapag ginagamit araw-araw — maaaring tumagal ng ilang araw bago maramdaman ang buong bisa.",
        "Huwag ipahiram sa iba at magtanong sa doktor kung gagamitin nang matagal sa bata."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if you develop frequent nosebleeds, nasal sores, or vision changes.",
      "tl": "Magpatingin sa doktor kung madalas magdugo ang ilong o may sugat sa loob ng ilong."
    },
    "prices": {
      "unit": "per 120-spray bottle",
      "branded": {
        "min": 1050,
        "max": 1200,
        "exampleBrand": "Avamys 120 sprays"
      },
      "generic": {
        "min": 500,
        "max": 700
      }
    }
  },
  {
    "id": "mometasone-nasal",
    "brandImages": [
      {
        "brand": "Nasonex",
        "image": "brands/mometasone-nasal--nasonex.webp"
      },
      {
        "brand": "Momeclir",
        "image": "brands/mometasone-nasal--momeclir.webp"
      }
    ],
    "genericName": "Mometasone Furoate Nasal Spray",
    "brandNames": [
      "Nasonex",
      "Momeclir"
    ],
    "strength": "50 mcg / spray (140 sprays)",
    "form": "spray",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#0284C7",
    "ingredients": [
      "mometasone",
      "nasal_steroid"
    ],
    "symptoms": [
      "allergy",
      "allergic rhinitis",
      "clogged nose",
      "baradong ilong",
      "sinus",
      "sneezing",
      "bahing",
      "nasal polyps"
    ],
    "purpose": {
      "en": "Once-daily prescription nasal spray for allergic rhinitis, sinus inflammation, and nasal polyps.",
      "tl": "Isang beses sa isang araw na nasal spray para sa allergic rhinitis, sinusitis, at baradong ilong."
    },
    "description": {
      "en": "Reduces chronic nasal stuffiness, sneezing, and post-nasal drip without causing drowsiness or rebound congestion.",
      "tl": "Tumutulong magpaluwag ng baradong ilong at sipon dulot ng allergy nang hindi nakakaantok."
    },
    "howItWorks": {
      "en": "Calms allergic inflammation directly on the nasal lining with minimal systemic absorption.",
      "tl": "Pinapahupa ang pamamaga sa loob ng ilong nang direkta."
    },
    "warnings": {
      "en": [
        "Shake gently before each use and spray away from the nasal septum (middle wall).",
        "Do not stop suddenly or exceed the prescribed number of sprays per day.",
        "Avoid if you have an untreated nasal infection or recent nasal surgery."
      ],
      "tl": [
        "Alugin nang marahan bago gamitin at huwag itutok sa gitnang dingding ng ilong.",
        "Huwag lumampas sa iniresetang dami ng spray bawat araw.",
        "Iwasan kung may bagong opera o impeksyon sa ilong."
      ]
    },
    "whenToConsult": {
      "en": "Consult an ENT or doctor if nasal blockage persists, bleeds often, or only affects one side.",
      "tl": "Magpakonsulta sa doktor kung hindi nawawala ang bara o isang butas lang ng ilong ang laging barado."
    },
    "prices": {
      "unit": "per 140-spray bottle",
      "branded": {
        "min": 1067,
        "max": 1150,
        "exampleBrand": "Nasonex 140 sprays"
      },
      "generic": {
        "min": 495,
        "max": 725
      }
    }
  },
  {
    "id": "olopatadine-eyedrops",
    "brandImages": [
      {
        "brand": "Patanol",
        "image": "brands/olopatadine-eyedrops--patanol.webp"
      }
    ],
    "genericName": "Olopatadine Eye Drops",
    "brandNames": [
      "Patanol"
    ],
    "strength": "0.1% Ophthalmic Solution (5 mL)",
    "form": "drops",
    "category": "allergy",
    "prescriptionType": "Rx",
    "accentColor": "#2563EB",
    "ingredients": [
      "olopatadine",
      "antihistamine_eye"
    ],
    "symptoms": [
      "allergy",
      "itchy eyes",
      "makating mata",
      "allergic conjunctivitis",
      "watery eyes",
      "red eyes",
      "mata"
    ],
    "purpose": {
      "en": "Prescription antihistamine eye drops for itchy, red, watery eyes caused by allergies.",
      "tl": "Inireresetang patak sa mata para sa makati, namumula, at nagluluhang mata dulot ng allergy."
    },
    "description": {
      "en": "Specifically treats ocular allergies (allergic conjunctivitis) rather than bacterial eye infections or simple dryness.",
      "tl": "Sadyang ginawa para sa allergy sa mata, hindi para sa impeksyon o simpleng panunuyo."
    },
    "howItWorks": {
      "en": "Blocks histamine and stabilizes mast cells on the eye surface to stop itching quickly.",
      "tl": "Pinipigilan ang histamine sa mata para mabilis humupa ang pangangati at pamumula."
    },
    "warnings": {
      "en": [
        "Remove contact lenses before applying drops and wait at least 10 minutes before reinserting.",
        "Do not touch the dropper tip to your eye or fingers to avoid contamination.",
        "Discard the open bottle after the period stated on the box (usually 28 days)."
      ],
      "tl": [
        "Alisin ang contact lens bago magpatak at maghintay ng 10 minuto bago isuot muli.",
        "Huwag idikit ang dulo ng dropper sa mata o daliri para manatiling malinis.",
        "Itapon ang bukas na bote pagkatapos ng 28 araw o ayon sa nakalagay sa kahon."
      ]
    },
    "whenToConsult": {
      "en": "See an ophthalmologist immediately for eye pain, thick yellow discharge, or blurred vision.",
      "tl": "Magpatingin agad sa doktor sa mata kung masakit ang mata, may makapal na muta, o lumalabo ang paningin."
    },
    "prices": {
      "unit": "per 5 mL bottle",
      "branded": {
        "min": 956,
        "max": 970,
        "exampleBrand": "Patanol 0.1% 5mL"
      },
      "generic": {
        "min": 956,
        "max": 970
      }
    }
  },
  {
    "id": "telmisartan-40",
    "brandImages": [
      {
        "brand": "Micardis",
        "image": "brands/telmisartan-40--micardis.webp"
      }
    ],
    "genericName": "Telmisartan",
    "brandNames": [
      "Micardis",
      "Misartan"
    ],
    "strength": "40 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#DC2626",
    "ingredients": [
      "telmisartan",
      "arb",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "maintenance",
      "puso"
    ],
    "purpose": {
      "en": "Once-daily maintenance medicine that lowers high blood pressure and protects the heart.",
      "tl": "Pang-araw-araw na maintenance na gamot para mapababa ang high blood at maprotektahan ang puso."
    },
    "description": {
      "en": "A long-acting angiotensin receptor blocker (ARB) taken once a day for steady 24-hour blood pressure control. VAT-exempt in the Philippines.",
      "tl": "Isang ARB maintenance medicine na nagbibigay ng 24-oras na kontrol sa presyon ng dugo. VAT-exempt sa Pilipinas."
    },
    "howItWorks": {
      "en": "Relaxes blood vessels by blocking angiotensin II so the heart pumps more easily.",
      "tl": "Pinapaluwag ang mga ugat upang mas malayang dumaloy ang dugo at bumaba ang presyon."
    },
    "warnings": {
      "en": [
        "Take at the same time every day — do NOT stop abruptly even when you feel fine.",
        "Avoid during pregnancy (can seriously harm an unborn baby).",
        "Avoid decongestants (like Phenylephrine in cold meds) and NSAIDs without doctor approval."
      ],
      "tl": [
        "Inumin sa parehong oras araw-araw — HUWAG basta itigil kahit maganda ang pakiramdam.",
        "BAWAL sa buntis dahil delikado sa sanggol.",
        "Iwasan ang mga decongestant sa sipon at NSAID painkillers nang walang payo ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Seek urgent care if BP exceeds 180/120 mmHg or comes with chest pain, severe headache, or weakness.",
      "tl": "Pumunta agad sa ER kung lampas 180/120 ang BP o may pananakit ng dibdib, matinding sakit ng ulo, o panghihina."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 24.3,
        "max": 26,
        "exampleBrand": "Micardis 40mg"
      },
      "generic": {
        "min": 10,
        "max": 17
      }
    }
  },
  {
    "id": "irbesartan-150",
    "brandImages": [
      {
        "brand": "Aprovel",
        "image": "brands/irbesartan-150--aprovel.webp"
      },
      {
        "brand": "Irbezyd",
        "image": "brands/irbesartan-150--irbezyd.webp"
      }
    ],
    "genericName": "Irbesartan",
    "brandNames": [
      "Aprovel",
      "Irbezyd"
    ],
    "strength": "150 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#E11D48",
    "ingredients": [
      "irbesartan",
      "arb",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "maintenance",
      "kidney protection"
    ],
    "purpose": {
      "en": "Daily blood pressure maintenance medicine that also helps protect kidneys in diabetic hypertension.",
      "tl": "Maintenance na gamot sa high blood na tumutulong ding protektahan ang bato ng mga may diabetes."
    },
    "description": {
      "en": "An ARB antihypertensive commonly prescribed once daily for steady BP control and kidney protection.",
      "tl": "Inireresetang gamot sa altapresyon na iniinom isang beses bawat araw para sa kontrol ng BP at proteksyon sa bato."
    },
    "howItWorks": {
      "en": "Blocks blood-vessel-narrowing hormones so arteries stay relaxed and pressure drops.",
      "tl": "Pinipigilan ang paninikip ng mga ugat upang bumaba ang presyon ng dugo."
    },
    "warnings": {
      "en": [
        "Do NOT take if pregnant or planning pregnancy.",
        "Stand up slowly at first to avoid dizziness when blood pressure drops.",
        "Check potassium and kidney labs periodically as ordered by your doctor."
      ],
      "tl": [
        "BAWAL inumin kung buntis o nagbabalak mabuntis.",
        "Tumayo nang dahan-dahan para maiwasan ang pagkahilo.",
        "Regular na magpa-check ng kidney at potassium ayon sa bilin ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor if you feel persistent dizziness, swelling, or if home BP readings stay elevated.",
      "tl": "Magpakonsulta sa doktor kung laging nahihilo o kung mataas pa rin ang BP sa bahay."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 28,
        "max": 50,
        "exampleBrand": "Aprovel 150mg"
      },
      "generic": {
        "min": 11,
        "max": 26.5
      }
    }
  },
  {
    "id": "olmesartan-20",
    "brandImages": [
      {
        "brand": "Olmetec",
        "image": "brands/olmesartan-20--olmetec.webp"
      },
      {
        "brand": "Alzor",
        "image": "brands/olmesartan-20--alzor.webp"
      }
    ],
    "genericName": "Olmesartan",
    "brandNames": [
      "Olmetec",
      "Alzor"
    ],
    "strength": "20 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#B91C1C",
    "ingredients": [
      "olmesartan",
      "arb",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "maintenance"
    ],
    "purpose": {
      "en": "Once-daily ARB maintenance tablet for controlling high blood pressure.",
      "tl": "Isang beses sa isang araw na gamot para makontrol ang mataas na presyon ng dugo."
    },
    "description": {
      "en": "Provides smooth 24-hour blood pressure lowering and is generally well-tolerated without causing dry cough.",
      "tl": "Nagbibigay ng pantay na 24-oras na kontrol sa BP at karaniwang hindi nagdudulot ng tuyong ubo."
    },
    "howItWorks": {
      "en": "Relaxes and widens blood vessels by blocking angiotensin II receptors.",
      "tl": "Pinapaluwag ang mga ugat upang mabawasan ang bigat sa pagbomba ng puso."
    },
    "warnings": {
      "en": [
        "Strictly contraindicated in pregnancy.",
        "Do not combine with other ARBs or ACE inhibitors (e.g., Losartan, Enalapril).",
        "Report chronic severe diarrhea or unexplained weight loss to your doctor."
      ],
      "tl": [
        "BAWAL sa mga buntis.",
        "Huwag isabay sa ibang katulad na BP med (tulad ng Losartan o Enalapril) maliban kung iniutos.",
        "Ipaalam sa doktor kung magkaroon ng matagalang pagtatae."
      ]
    },
    "whenToConsult": {
      "en": "Seek urgent care for chest pain, sudden weakness, or BP ≥ 180/120 mmHg.",
      "tl": "Pumunta sa ER kung masakit ang dibdib, nanghihina ang isang bahagi ng katawan, o sobrang taas ng BP."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 55,
        "max": 65,
        "exampleBrand": "Olmetec 20mg"
      },
      "generic": {
        "min": 17,
        "max": 25
      }
    }
  },
  {
    "id": "valsartan-80",
    "brandImages": [
      {
        "brand": "Diovan",
        "image": "brands/valsartan-80--diovan.jpg"
      },
      {
        "brand": "Tareg",
        "image": "brands/valsartan-80--tareg.webp"
      }
    ],
    "genericName": "Valsartan",
    "brandNames": [
      "Diovan",
      "Tareg"
    ],
    "strength": "80 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#991B1B",
    "ingredients": [
      "valsartan",
      "arb",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "heart failure",
      "puso",
      "maintenance"
    ],
    "purpose": {
      "en": "Maintenance medicine for high blood pressure and certain heart conditions.",
      "tl": "Maintenance na gamot para sa high blood at suporta sa ilang kondisyon sa puso."
    },
    "description": {
      "en": "A widely prescribed ARB in the Philippines that lowers blood pressure and eases strain on the heart.",
      "tl": "Karaniwang inireresetang gamot sa altapresyon na nagpapagaan sa trabaho ng puso."
    },
    "howItWorks": {
      "en": "Blocks angiotensin II to widen blood vessels and reduce blood pressure.",
      "tl": "Pinapaluwag ang daluyan ng dugo upang bumaba ang presyon."
    },
    "warnings": {
      "en": [
        "Avoid during pregnancy; tell your doctor right away if you become pregnant.",
        "Avoid high-potassium salt substitutes unless approved by your doctor.",
        "Do not stop taking suddenly — high blood pressure often has no symptoms."
      ],
      "tl": [
        "BAWAL sa buntis; sabihin agad sa doktor kung mabuntis.",
        "Iwasan ang mga potassium supplement nang walang payo ng doktor.",
        "Huwag itigil nang biglaan kahit walang nararamdamang sintomas."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor for persistent lightheadedness, swelling, or uncontrolled BP readings.",
      "tl": "Magpakonsulta sa doktor kung madalas mahilo o hindi bumababa ang presyon."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 25,
        "max": 26,
        "exampleBrand": "Diovan / Tareg 80mg"
      },
      "generic": {
        "min": 16,
        "max": 22
      }
    }
  },
  {
    "id": "metoprolol-50",
    "brandImages": [
      {
        "brand": "Betaloc",
        "image": "brands/metoprolol-50--betaloc.jpg"
      },
      {
        "brand": "Neobloc",
        "image": "brands/metoprolol-50--neobloc.webp"
      }
    ],
    "genericName": "Metoprolol Tartrate",
    "brandNames": [
      "Betaloc",
      "Neobloc"
    ],
    "strength": "50 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#BE123C",
    "ingredients": [
      "metoprolol",
      "beta_blocker",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "palpitations",
      "mabilis na tibok ng puso",
      "heart rate",
      "puso",
      "maintenance"
    ],
    "purpose": {
      "en": "Beta-blocker for high blood pressure, fast heartbeat (palpitations), and chest pain (angina).",
      "tl": "Gamot para sa high blood, mabilis na tibok ng puso (palpitations), at pananakit ng dibdib."
    },
    "description": {
      "en": "Slows down an overly fast heart rate and lowers blood pressure so the heart uses less oxygen.",
      "tl": "Pinapabagal ang mabilis na tibok ng puso at pinapababa ang presyon para hindi mapagod ang puso."
    },
    "howItWorks": {
      "en": "Blocks adrenaline signals on beta-1 receptors in the heart.",
      "tl": "Pinipigilan ang sobrang epekto ng adrenaline sa puso para maging kalmado ang tibok nito."
    },
    "warnings": {
      "en": [
        "NEVER stop abruptly — stopping suddenly can trigger rebound high BP or chest pain.",
        "Tell your doctor if you have asthma (beta-blockers can sometimes trigger wheezing).",
        "Best taken with or right after meals; monitor your pulse if you feel very tired or dizzy."
      ],
      "tl": [
        "HUWAG itigil nang biglaan — maaaring biglang tumaas ang BP o sumakit ang dibdib.",
        "Ipaalam sa doktor kung may hika dahil maaaring makasikip ito ng paghinga.",
        "Inumin kasabay o pagkatapos kumain; magpatingin kung sobrang bagal ng pulso o nahihilo."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor right away if your pulse drops below 50 bpm, you feel faint, or wheezing starts.",
      "tl": "Magpatingin agad kung bumaba sa 50 ang tibok ng pulso, nahihimatay, o hinihika."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 5.5,
        "max": 26,
        "exampleBrand": "Neobloc / Betaloc 50mg"
      },
      "generic": {
        "min": 3,
        "max": 8
      }
    }
  },
  {
    "id": "bisoprolol-5",
    "brandImages": [
      {
        "brand": "Concor",
        "image": "brands/bisoprolol-5--concor.webp"
      }
    ],
    "genericName": "Bisoprolol",
    "brandNames": [
      "Concor"
    ],
    "strength": "5 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#9F1239",
    "ingredients": [
      "bisoprolol",
      "beta_blocker",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "heart rate",
      "palpitations",
      "puso",
      "heart failure",
      "maintenance"
    ],
    "purpose": {
      "en": "Once-daily heart-selective beta-blocker for high blood pressure, fast pulse, and heart support.",
      "tl": "Isang beses sa isang araw na gamot para sa high blood, mabilis na tibok ng puso, at suporta sa puso."
    },
    "description": {
      "en": "A highly cardioselective beta-blocker taken once daily to keep blood pressure and heart rate steady.",
      "tl": "Mas nakatuon sa puso na beta-blocker para mapanatiling maayos ang BP at tibok ng puso buong araw."
    },
    "howItWorks": {
      "en": "Selectively calms beta-1 heart receptors so the heart beats steadily with less force.",
      "tl": "Pinapakalma ang tibok ng puso upang bumaba ang presyon nang hindi ito napapagod."
    },
    "warnings": {
      "en": [
        "Do NOT stop taking suddenly without a doctor’s tapering plan.",
        "May mask low blood sugar warning signs (like fast heartbeat) in people with diabetes.",
        "Inform your doctor if you have asthma, COPD, or very slow heart rate."
      ],
      "tl": [
        "HUWAG itigil nang biglaan nang walang gabay ng doktor.",
        "Maaaring itago ang senyales ng mababang asukal (pagkabog ng dibdib) kung may diabetes.",
        "Sabihin sa doktor kung may hika o mabagal na tibok ng puso."
      ]
    },
    "whenToConsult": {
      "en": "Seek medical care for severe dizziness, fainting, shortness of breath, or leg swelling.",
      "tl": "Magpatingin sa doktor kung matindi ang hilo, hinihingal, o namamaga ang paa."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 35,
        "max": 40,
        "exampleBrand": "Concor 5mg"
      },
      "generic": {
        "min": 14.5,
        "max": 26
      }
    }
  },
  {
    "id": "captopril-25",
    "genericName": "Captopril",
    "brandNames": [
      "Capoten",
      "Capomed"
    ],
    "strength": "25 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#E11D48",
    "ingredients": [
      "captopril",
      "ace_inhibitor",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "maintenance",
      "puso"
    ],
    "purpose": {
      "en": "ACE inhibitor for lowering high blood pressure and supporting heart function.",
      "tl": "Gamot na ACE inhibitor para mapababa ang mataas na presyon ng dugo at suportahan ang puso."
    },
    "description": {
      "en": "A shorter-acting ACE inhibitor often prescribed for blood pressure management (typically taken 2–3 times daily as directed).",
      "tl": "Isang mabilis kumilos na gamot sa high blood na karaniwang iniinom 2 hanggang 3 beses sa isang araw ayon sa reseta."
    },
    "howItWorks": {
      "en": "Blocks the ACE enzyme that narrows blood vessels, allowing blood to flow more freely.",
      "tl": "Pinipigilan ang kemikal na nagpapasikip ng ugat para bumaba ang presyon."
    },
    "warnings": {
      "en": [
        "Best taken 1 hour before meals for optimal absorption.",
        "May cause a harmless persistent dry tickly cough — tell your doctor if bothersome.",
        "Strictly avoid during pregnancy; seek ER care immediately for lip or tongue swelling."
      ],
      "tl": [
        "Pinakamabuting inumin 1 oras bago kumain.",
        "Maaaring magdulot ng tuyong ubo — sabihin sa doktor kung nakakaabala ito.",
        "BAWAL sa buntis; pumunta agad sa ER kung mamaga ang labi o dila."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER immediately for facial/lip/tongue swelling, or if BP stays dangerously high.",
      "tl": "Pumunta agad sa ER kung mamaga ang mukha/labi/dila o sobrang taas ng BP."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 25,
        "max": 40,
        "exampleBrand": "Capoten 25mg"
      },
      "generic": {
        "min": 1,
        "max": 13.2
      }
    }
  },
  {
    "id": "enalapril-10",
    "brandImages": [
      {
        "brand": "Hypace",
        "image": "brands/enalapril-10--hypace.webp"
      }
    ],
    "genericName": "Enalapril",
    "brandNames": [
      "Hypace",
      "Renitec"
    ],
    "strength": "10 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#DC2626",
    "ingredients": [
      "enalapril",
      "ace_inhibitor",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "heart failure",
      "puso",
      "maintenance"
    ],
    "purpose": {
      "en": "Longer-acting ACE inhibitor for daily high blood pressure and heart failure care.",
      "tl": "Pang-araw-araw na ACE inhibitor para sa high blood at pangangalaga sa puso."
    },
    "description": {
      "en": "Taken once or twice daily to steadily lower blood pressure and protect the heart and kidneys.",
      "tl": "Iniinom 1–2 beses bawat araw upang mapanatiling normal ang BP at maprotektahan ang puso at bato."
    },
    "howItWorks": {
      "en": "Inhibits ACE to relax blood vessels and reduce fluid workload on the heart.",
      "tl": "Pinapaluwag ang mga ugat at binabawasan ang bigat na binobomba ng puso."
    },
    "warnings": {
      "en": [
        "Strictly avoid during pregnancy.",
        "Can cause a persistent dry cough in some patients (your doctor can switch you to an ARB if needed).",
        "Seek urgent care if lip, face, or throat swelling (angioedema) ever develops."
      ],
      "tl": [
        "BAWAL inumin kung buntis.",
        "Maaaring magdulot ng tuyong ubo sa ilang pasyente (maaaring palitan ng doktor kung kailangan).",
        "Pumunta agad sa ER kung magkaroon ng pamamaga ng labi, mukha, o lalamunan."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor for persistent dry cough, dizziness, or high home BP readings.",
      "tl": "Magpakonsulta sa doktor kung may matagal na tuyong ubo, hilo, o mataas pa rin ang presyon."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 13.5,
        "max": 25,
        "exampleBrand": "Hypace / Renitec 10mg"
      },
      "generic": {
        "min": 6.5,
        "max": 13.5
      }
    }
  },
  {
    "id": "nifedipine-30",
    "brandImages": [
      {
        "brand": "Adalat GITS",
        "image": "brands/nifedipine-30--adalat-gits.webp"
      }
    ],
    "genericName": "Nifedipine ER",
    "brandNames": [
      "Adalat GITS",
      "Calcibloc OD"
    ],
    "strength": "30 mg Extended-Release",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#B91C1C",
    "ingredients": [
      "nifedipine",
      "ccb",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "angina",
      "maintenance"
    ],
    "purpose": {
      "en": "Once-daily extended-release calcium channel blocker for high blood pressure and angina.",
      "tl": "Isang beses sa isang araw na extended-release na gamot para sa high blood at pananakit ng dibdib."
    },
    "description": {
      "en": "Slowly releases nifedipine over 24 hours for smooth blood pressure control without sudden drops.",
      "tl": "Dahan-dahang naglalabas ng gamot sa loob ng 24 oras para hindi biglang bumagsak ang presyon."
    },
    "howItWorks": {
      "en": "Relaxes smooth muscle in artery walls so blood vessels widen and pressure lowers.",
      "tl": "Pinapaluwag ang mga ugat upang mas madaling umikot ang dugo at bumaba ang BP."
    },
    "warnings": {
      "en": [
        "Swallow the tablet WHOLE — NEVER crush, chew, or split extended-release (GITS/OD) tablets.",
        "Do not alarm if you see an empty tablet shell in stool (that is normal for GITS tablets).",
        "May cause mild ankle swelling, facial flushing, or headache initially."
      ],
      "tl": [
        "Lunukin nang BUO — HUWAG durugin, nguyain, o hatiin ang extended-release (GITS/OD) na tableta.",
        "Normal lang kung makita ang walang-lamang balat ng tableta sa dumi (para sa GITS).",
        "Maaaring magdulot ng bahagyang pamamaga ng bukong-bukong o pananakit ng ulo sa simula."
      ]
    },
    "whenToConsult": {
      "en": "See your doctor if ankle swelling worsens, dizziness persists, or chest pain occurs.",
      "tl": "Magpatingin sa doktor kung lumalala ang pamamaga ng paa, nahihilo, o sumasakit ang dibdib."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 35,
        "max": 69,
        "exampleBrand": "Adalat GITS / Calcibloc OD 30mg"
      },
      "generic": {
        "min": 30,
        "max": 45
      }
    }
  },
  {
    "id": "losartan-hctz",
    "brandImages": [
      {
        "brand": "Combizar",
        "image": "brands/losartan-hctz--combizar.webp"
      }
    ],
    "genericName": "Losartan + Hydrochlorothiazide",
    "brandNames": [
      "Hyzaar",
      "Combizar"
    ],
    "strength": "50 mg / 12.5 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#991B1B",
    "ingredients": [
      "losartan",
      "hydrochlorothiazide",
      "arb",
      "diuretic",
      "bp_med"
    ],
    "symptoms": [
      "high blood",
      "altapresyon",
      "hypertension",
      "blood pressure",
      "maintenance"
    ],
    "purpose": {
      "en": "Two-in-one maintenance tablet combining an ARB and a gentle diuretic for stronger BP control.",
      "tl": "Dalawahang gamot sa isang tableta (ARB + pampaihi) para sa mas matatag na kontrol ng high blood."
    },
    "description": {
      "en": "Prescribed when a single BP medicine like plain Losartan is not enough to reach target blood pressure.",
      "tl": "Inirereseta kapag hindi sapat ang simpleng Losartan para maabot ang tamang presyon ng dugo."
    },
    "howItWorks": {
      "en": "Losartan widens blood vessels while Hydrochlorothiazide helps the kidneys flush excess salt and water.",
      "tl": "Pinapaluwag ng Losartan ang ugat habang tinutulungan ng Hydrochlorothiazide na mailabas ang sobrang asin at tubig sa ihi."
    },
    "warnings": {
      "en": [
        "Take in the morning so extra urination does not disturb your sleep at night.",
        "Avoid during pregnancy; do NOT double up with plain Losartan.",
        "Stay hydrated and use sun protection (HCTZ can increase sun sensitivity)."
      ],
      "tl": [
        "Inumin sa umaga para hindi maistorbo ang tulog sa gabi dahil sa pag-ihi.",
        "BAWAL sa buntis; HUWAG sabayan ng hiwalay na Losartan.",
        "Uminom ng sapat na tubig at umiwas sa sobrang bilad sa araw."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor for muscle cramps, severe dizziness, or persistently high BP.",
      "tl": "Magpakonsulta sa doktor kung may pulikat, matinding hilo, o hindi bumababa ang BP."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 23,
        "max": 27,
        "exampleBrand": "Hyzaar / Combizar 50/12.5mg"
      },
      "generic": {
        "min": 8,
        "max": 16
      }
    }
  },
  {
    "id": "salbutamol-nebule",
    "brandImages": [
      {
        "brand": "Ventolin Nebules",
        "image": "brands/salbutamol-nebule--ventolin-nebules.webp"
      },
      {
        "brand": "Asmalin Pulmoneb",
        "image": "brands/salbutamol-nebule--asmalin-pulmoneb.webp"
      }
    ],
    "genericName": "Salbutamol Nebule",
    "brandNames": [
      "Ventolin Nebules",
      "Asmalin Pulmoneb"
    ],
    "strength": "2.5 mg / 2.5 mL",
    "form": "nebule",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0284C7",
    "ingredients": [
      "salbutamol",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "wheezing",
      "hirap huminga",
      "shortness of breath",
      "nebulizer",
      "bronchospasm"
    ],
    "purpose": {
      "en": "Fast-acting nebulizer solution for relieving acute asthma attacks, wheezing, and tight airways.",
      "tl": "Mabilis kumilos na gamot pang-nebulizer para sa atake ng hika, paghuni ng dibdib, at paninikip ng paghinga."
    },
    "description": {
      "en": "Turned into a fine mist using a nebulizer machine so the medicine reaches the lungs quickly — widely used for children and adults.",
      "tl": "Ginagawang usok gamit ang nebulizer para mabilis umabot sa baga — karaniwang gamit ng bata at matanda na may hika."
    },
    "howItWorks": {
      "en": "Rapidly relaxes tight airway muscles within minutes to open breathing passages.",
      "tl": "Mabilis na nagpapaluwag ng masikip na daanan ng hangin sa baga."
    },
    "warnings": {
      "en": [
        "For inhalation via nebulizer ONLY — NEVER drink or inject.",
        "May temporarily cause mild hand shaking (tremors) or faster heartbeat.",
        "Needing frequent nebulizations means your asthma is poorly controlled — see a doctor."
      ],
      "tl": [
        "Para sa nebulizer LAMANG — HUWAG inumin o iturok.",
        "Maaaring magdulot ng bahagyang panginginig ng kamay o mabilis na tibok ng puso.",
        "Kung napapadalas ang nebulize, kailangan nang suriin ng doktor ang iyong hika."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER immediately if breathing does not improve after nebulizing, lips turn bluish, or speaking is hard.",
      "tl": "Pumunta agad sa ER kung hindi gumagaan ang paghinga pagkatapos mag-nebulize o nahihirapang magsalita."
    },
    "prices": {
      "unit": "per nebule",
      "branded": {
        "min": 37.25,
        "max": 47,
        "exampleBrand": "Ventolin / Asmalin Nebule"
      },
      "generic": {
        "min": 11,
        "max": 16.5
      }
    }
  },
  {
    "id": "ipratropium-salbutamol-nebule",
    "brandImages": [
      {
        "brand": "Combivent UDV",
        "image": "brands/ipratropium-salbutamol-nebule--combivent-udv.webp"
      },
      {
        "brand": "Duavent",
        "image": "brands/ipratropium-salbutamol-nebule--duavent.webp"
      }
    ],
    "genericName": "Ipratropium + Salbutamol Nebule",
    "brandNames": [
      "Combivent UDV",
      "Duavent"
    ],
    "strength": "500 mcg / 2.5 mg (2.5 mL)",
    "form": "nebule",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0369A1",
    "ingredients": [
      "ipratropium",
      "salbutamol",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "copd",
      "wheezing",
      "hirap huminga",
      "shortness of breath",
      "nebulizer"
    ],
    "purpose": {
      "en": "Dual-action nebulizer solution for moderate to severe asthma flare-ups and COPD.",
      "tl": "Dalawahang gamot pang-nebulizer para sa mas matinding atake ng hika at COPD."
    },
    "description": {
      "en": "Combines two complementary bronchodilators in one nebule for stronger airway opening than plain Salbutamol alone.",
      "tl": "Pinagsasama ang dalawang pampaluwag ng baga sa isang nebule para sa mas malakas na ginhawa sa paghinga."
    },
    "howItWorks": {
      "en": "Salbutamol relaxes airway muscles quickly while Ipratropium blocks nerve signals that tighten airways.",
      "tl": "Mabilis na niluluwagan ng Salbutamol ang baga habang pinipigilan ng Ipratropium ang muling paninikip nito."
    },
    "warnings": {
      "en": [
        "Keep the mist out of your eyes (use a well-fitting mask or mouthpiece) — can blur vision or worsen glaucoma.",
        "For nebulizer inhalation ONLY; do not exceed the prescribed frequency.",
        "May cause dry mouth, mild tremor, or faster heartbeat."
      ],
      "tl": [
        "Iwasang mapunta ang usok sa mata (ayusin ang mask) dahil maaaring makalabo ng paningin o magpalala ng glaucoma.",
        "Para sa nebulizer LAMANG; huwag lumampas sa iniresetang dalas.",
        "Maaaring magdulot ng panunuyo ng bibig o bahagyang panginginig."
      ]
    },
    "whenToConsult": {
      "en": "Seek emergency care immediately if wheezing worsens, breathing stays labored, or eye pain occurs.",
      "tl": "Pumunta agad sa ER kung lumalala ang hirap sa paghinga o sumasakit ang mata."
    },
    "prices": {
      "unit": "per nebule",
      "branded": {
        "min": 51.75,
        "max": 72,
        "exampleBrand": "Duavent / Combivent UDV"
      },
      "generic": {
        "min": 25,
        "max": 46.5
      }
    }
  },
  {
    "id": "budesonide-formoterol",
    "brandImages": [
      {
        "brand": "Symbicort Turbuhaler",
        "image": "brands/budesonide-formoterol--symbicort-turbuhaler.webp"
      },
      {
        "brand": "Symbicort Rapihaler",
        "image": "brands/budesonide-formoterol--symbicort-rapihaler.webp"
      }
    ],
    "genericName": "Budesonide + Formoterol Inhaler",
    "brandNames": [
      "Symbicort Turbuhaler",
      "Symbicort Rapihaler"
    ],
    "strength": "160 mcg / 4.5 mcg (60–120 doses)",
    "form": "inhaler",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#DC2626",
    "ingredients": [
      "budesonide",
      "formoterol",
      "inhaled_steroid",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "asthma controller",
      "wheezing",
      "hirap huminga",
      "copd",
      "inhaler"
    ],
    "purpose": {
      "en": "Daily controller (and MART reliever) asthma inhaler that prevents attacks and calms airway inflammation.",
      "tl": "Pang-araw-araw na controller inhaler na pumipigil sa atake ng hika at nagpapahupa ng pamamaga ng baga."
    },
    "description": {
      "en": "Combines an anti-inflammatory steroid (Budesonide) with a fast-and-long-acting bronchodilator (Formoterol).",
      "tl": "Pinagsasama ang steroid na pampahupa ng pamamaga at mabilis-at-matagalang pampaluwag ng daanan ng hangin."
    },
    "howItWorks": {
      "en": "Reduces chronic airway swelling while keeping bronchial tubes open for up to 12 hours.",
      "tl": "Pinapahupa ang pamamaga sa baga at pinapanatiling bukas ang daanan ng hangin hanggang 12 oras."
    },
    "warnings": {
      "en": [
        "ALWAYS rinse your mouth with water and spit it out after each use to prevent oral thrush (singaw/fungus).",
        "Use regularly as prescribed — do not stop just because your asthma feels better.",
        "Check the dose counter regularly so you never run out unexpectedly."
      ],
      "tl": [
        "LAGING magmumog ng tubig at iluwa pagkatapos gumamit upang maiwasan ang pamumuti/singaw sa bibig.",
        "Gamitin nang regular ayon sa reseta — huwag itigil kahit maganda ang pakiramdam.",
        "Bantayan ang dose counter para hindi biglang maubusan."
      ]
    },
    "whenToConsult": {
      "en": "See your doctor if you need extra puffs frequently or wake up at night coughing/wheezing.",
      "tl": "Magpatingin sa doktor kung napapadalas ang dagdag na puff o nagigising sa gabi dahil sa ubo o hika."
    },
    "prices": {
      "unit": "per inhaler (60–120 doses)",
      "branded": {
        "min": 1028,
        "max": 1584,
        "exampleBrand": "Symbicort 160/4.5mcg"
      },
      "generic": {
        "min": 630,
        "max": 690
      }
    }
  },
  {
    "id": "fluticasone-salmeterol",
    "brandImages": [
      {
        "brand": "Seretide Evohaler",
        "image": "brands/fluticasone-salmeterol--seretide-evohaler.webp"
      },
      {
        "brand": "Salmeflo",
        "image": "brands/fluticasone-salmeterol--salmeflo.webp"
      },
      {
        "brand": "Saltrol",
        "image": "brands/fluticasone-salmeterol--saltrol.webp"
      }
    ],
    "genericName": "Fluticasone + Salmeterol Inhaler",
    "brandNames": [
      "Seretide Evohaler",
      "Salmeflo",
      "Saltrol"
    ],
    "strength": "250 mcg / 25 mcg (120 actuations)",
    "form": "inhaler",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#7E22CE",
    "ingredients": [
      "fluticasone",
      "salmeterol",
      "inhaled_steroid",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "asthma controller",
      "wheezing",
      "copd",
      "inhaler"
    ],
    "purpose": {
      "en": "Daily controller inhaler to prevent asthma flare-ups and manage COPD.",
      "tl": "Pang-araw-araw na controller inhaler upang maiwasan ang atake ng hika at makontrol ang COPD."
    },
    "description": {
      "en": "A purple maintenance inhaler taken twice daily to keep airways calm and open — NOT for sudden asthma attacks.",
      "tl": "Maintenance inhaler na ginagamit dalawang beses sa isang araw para maiwasan ang hika — HINDI pang-emergency na atake."
    },
    "howItWorks": {
      "en": "Fluticasone calms airway inflammation while Salmeterol keeps breathing tubes relaxed for 12 hours.",
      "tl": "Pinapahupa ng Fluticasone ang pamamaga habang pinapanatiling maluwag ng Salmeterol ang baga sa loob ng 12 oras."
    },
    "warnings": {
      "en": [
        "NOT a rescue inhaler — always keep a separate fast-acting reliever (like Ventolin) for sudden attacks.",
        "Rinse your mouth and spit after every dose to prevent hoarseness and mouth thrush.",
        "Use every day as prescribed even when you have no asthma symptoms."
      ],
      "tl": [
        "HINDI ito rescue inhaler — laging magdala ng hiwalay na Ventolin para sa biglaang atake.",
        "Magmumog at iluwa ang tubig pagkatapos ng bawat gamit upang maiwasan ang paos at singaw.",
        "Gamitin araw-araw ayon sa reseta kahit walang atake ng hika."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor if you rely on your rescue inhaler more than twice a week.",
      "tl": "Magpakonsulta sa doktor kung higit 2 beses sa isang linggo kang gumagamit ng rescue inhaler."
    },
    "prices": {
      "unit": "per inhaler (120 actuations)",
      "branded": {
        "min": 1030,
        "max": 1035,
        "exampleBrand": "Seretide Evohaler 250/25mcg"
      },
      "generic": {
        "min": 598,
        "max": 730
      }
    }
  },
  {
    "id": "budesonide-nebule",
    "brandImages": [
      {
        "brand": "Budecort Respules",
        "image": "brands/budesonide-nebule--budecort-respules.webp"
      }
    ],
    "genericName": "Budesonide Nebule",
    "brandNames": [
      "Budecort Respules",
      "Pulmicort"
    ],
    "strength": "500 mcg / 2 mL",
    "form": "nebule",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0D9488",
    "ingredients": [
      "budesonide",
      "inhaled_steroid"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "croup",
      "wheezing",
      "airway inflammation",
      "nebulizer"
    ],
    "purpose": {
      "en": "Inhaled corticosteroid nebule to calm airway inflammation in asthma and young children.",
      "tl": "Steroid na gamot pang-nebulizer para pahupain ang pamamaga ng baga sa hika, lalo na sa mga bata."
    },
    "description": {
      "en": "A preventive anti-inflammatory nebulizer suspension used regularly to reduce asthma attacks and airway sensitivity.",
      "tl": "Pampahupa ng pamamaga sa baga na ini-nebulize nang regular upang mabawasan ang pag-atake ng hika."
    },
    "howItWorks": {
      "en": "Delivers corticosteroid directly to the lungs to reduce mucus and airway swelling.",
      "tl": "Direktang nagpapahupa ng pamamaga at plema sa loob ng daanan ng hangin."
    },
    "warnings": {
      "en": [
        "NOT for immediate relief of a sudden asthma attack (use Salbutamol for quick relief).",
        "Rinse the mouth and wipe the child’s face after nebulizing to prevent mouth thrush or skin irritation.",
        "Use a jet nebulizer (not ultrasonic) and gently swirl the nebule before opening."
      ],
      "tl": [
        "HINDI ito mabilisang lunas sa biglaang atake ng hika (Salbutamol ang pang-emergency).",
        "Magmumog at punasan ang mukha ng bata pagkatapos mag-nebulize upang maiwasan ang singaw o iritasyon.",
        "Marahang kalugin ang nebule bago buksan at gamitin sa karaniwang nebulizer."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if asthma symptoms worsen or if white patches appear inside the mouth.",
      "tl": "Magpatingin sa doktor kung lumalala ang hika o may maputing pantal sa loob ng bibig."
    },
    "prices": {
      "unit": "per nebule",
      "branded": {
        "min": 182,
        "max": 191,
        "exampleBrand": "Budecort Respules 500mcg/2mL"
      },
      "generic": {
        "min": 55,
        "max": 110
      }
    }
  },
  {
    "id": "salbutamol-tablet",
    "brandImages": [
      {
        "brand": "RiteMED Salbutamol",
        "image": "brands/salbutamol-tablet--ritemed-salbutamol.webp"
      }
    ],
    "genericName": "Salbutamol Tablet",
    "brandNames": [
      "Ventolin",
      "Asmalin",
      "RiteMED Salbutamol"
    ],
    "strength": "2 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0EA5E9",
    "ingredients": [
      "salbutamol",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "wheezing",
      "bronchospasm",
      "hirap huminga"
    ],
    "purpose": {
      "en": "Oral bronchodilator tablet prescribed when inhaled Salbutamol is not feasible.",
      "tl": "Iniinom na tabletang pampaluwag ng paghinga para sa hika kapag hindi makagamit ng inhaler."
    },
    "description": {
      "en": "An oral form of Salbutamol; modern guidelines prefer inhalers/nebules because tablets act slower and cause more shaking/palpitations.",
      "tl": "Iniinom na bersyon ng Salbutamol; mas inirerekomenda ang inhaler/nebulizer dahil mas mabagal ang tableta at mas nakakakabog ng dibdib."
    },
    "howItWorks": {
      "en": "Relaxes bronchial smooth muscles after being absorbed through the stomach.",
      "tl": "Pinapaluwag ang daanan ng hangin sa baga pagkatapos masipsip ng katawan."
    },
    "warnings": {
      "en": [
        "More likely to cause palpitations, hand tremors, and nervousness than an inhaler.",
        "Do NOT combine with inhaled/nebulized Salbutamol without doctor supervision.",
        "Use with caution if you have high blood pressure, heart disease, or hyperthyroidism."
      ],
      "tl": [
        "Mas madalas magdulot ng kabog ng dibdib at panginginig ng kamay kumpara sa inhaler.",
        "HUWAG isabay sa inhaler o nebulizer na Salbutamol nang walang payo ng doktor.",
        "Mag-ingat kung may high blood, sakit sa puso, o problema sa thyroid."
      ]
    },
    "whenToConsult": {
      "en": "Ask your doctor about switching to an inhaler for safer, faster asthma control; go to ER for severe breathlessness.",
      "tl": "Magtanong sa doktor tungkol sa inhaler para sa mas ligtas na kontrol ng hika; pumunta sa ER kung hirap na hirap huminga."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 4,
        "max": 5,
        "exampleBrand": "RiteMED Salbutamol 2mg"
      },
      "generic": {
        "min": 1,
        "max": 5
      }
    }
  },
  {
    "id": "doxofylline-400",
    "brandImages": [
      {
        "brand": "Ansimar",
        "image": "brands/doxofylline-400--ansimar.webp"
      },
      {
        "brand": "Dilatair",
        "image": "brands/doxofylline-400--dilatair.webp"
      },
      {
        "brand": "Doxofix",
        "image": "brands/doxofylline-400--doxofix.webp"
      }
    ],
    "genericName": "Doxofylline",
    "brandNames": [
      "Ansimar",
      "Dilatair",
      "Doxofix"
    ],
    "strength": "400 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#0F766E",
    "ingredients": [
      "doxofylline",
      "bronchodilator"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "copd",
      "bronchitis",
      "wheezing",
      "hirap huminga"
    ],
    "purpose": {
      "en": "Prescription oral bronchodilator for chronic asthma, COPD, and bronchial spasm.",
      "tl": "Inireresetang tabletang pampaluwag ng paghinga para sa hika, COPD, at paninikip ng dibdib."
    },
    "description": {
      "en": "A xanthine bronchodilator related to theophylline, often preferred because it tends to cause fewer heart and stomach side effects.",
      "tl": "Gamot na pampaluwag ng baga na mas magaan sa puso at tiyan kumpara sa lumang theophylline."
    },
    "howItWorks": {
      "en": "Relaxes airway smooth muscles and helps reduce bronchial inflammation.",
      "tl": "Pinapaluwag ang mga kalamnan sa daanan ng hangin upang mas maginhawa ang paghinga."
    },
    "warnings": {
      "en": [
        "Avoid excessive caffeine (coffee, energy drinks, strong tea) which can worsen jitteriness or palpitations.",
        "Not for sudden emergency asthma attacks — keep a fast-acting reliever inhaler ready.",
        "Tell your doctor if you have stomach ulcers, heart disease, or liver disease."
      ],
      "tl": [
        "Iwasan ang sobrang kape o energy drinks dahil maaaring magpalala ng kabog ng dibdib.",
        "Hindi ito pang-emergency na atake ng hika — laging maghanda ng rescue inhaler.",
        "Ipaalam sa doktor kung may ulcer, sakit sa puso, o sakit sa atay."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if you develop persistent nausea, fast heartbeat, or worsening wheezing.",
      "tl": "Magpakonsulta sa doktor kung nahihilo, nasusuka, mabilis ang tibok ng puso, o lumalala ang hika."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 40.25,
        "max": 42,
        "exampleBrand": "Ansimar 400mg"
      },
      "generic": {
        "min": 19,
        "max": 25.75
      }
    }
  },
  {
    "id": "prednisone-20",
    "brandImages": [
      {
        "brand": "Prolix",
        "image": "brands/prednisone-20--prolix.webp"
      },
      {
        "brand": "Pred-20",
        "image": "brands/prednisone-20--pred-20.webp"
      }
    ],
    "genericName": "Prednisone",
    "brandNames": [
      "Prolix",
      "Pred-20"
    ],
    "strength": "20 mg",
    "form": "tablet",
    "category": "maintenance",
    "prescriptionType": "Rx",
    "accentColor": "#D97706",
    "ingredients": [
      "prednisone",
      "oral_steroid"
    ],
    "symptoms": [
      "asthma",
      "hika",
      "asthma flare",
      "severe allergy",
      "inflammation",
      "pamamaga"
    ],
    "purpose": {
      "en": "Short-course oral steroid prescribed for acute asthma flare-ups and severe allergic inflammation.",
      "tl": "Inireresetang oral steroid para sa matinding atake ng hika at malalang pamamaga o allergy."
    },
    "description": {
      "en": "A powerful anti-inflammatory corticosteroid typically prescribed for 3–5 days during an asthma exacerbation under doctor supervision.",
      "tl": "Malakas na pampahupa ng pamamaga na karaniwang inirereseta nang maikling panahon (3–5 araw) kapag umatake nang matindi ang hika."
    },
    "howItWorks": {
      "en": "Rapidly suppresses severe airway swelling and immune inflammation throughout the body.",
      "tl": "Mabilis na pinapahupa ang matinding pamamaga sa baga at katawan."
    },
    "warnings": {
      "en": [
        "Take in the morning WITH FOOD to protect your stomach and avoid insomnia.",
        "NEVER self-medicate or take long-term without a doctor (can raise blood sugar, BP, and infection risk).",
        "If taken for more than 1–2 weeks, never stop suddenly — follow your doctor’s tapering schedule."
      ],
      "tl": [
        "Inumin sa umaga KASABAY NG PAGKAIN para hindi sumakit ang sikmura at hindi mahirapang matulog.",
        "HUWAG uminom nang walang reseta (nakakapagpataas ng blood sugar at BP kung matagal gamitin).",
        "Kung lampas 1–2 linggo ang gamit, huwag biglang itigil — sundin ang unti-unting pagbawas ng doktor."
      ]
    },
    "whenToConsult": {
      "en": "Seek urgent care if asthma worsens despite Prednisone, or if you experience black stools or severe stomach pain.",
      "tl": "Magpatingin agad kung lumalala pa rin ang hika o kung sumasakit nang matindi ang tiyan."
    },
    "prices": {
      "unit": "per tablet",
      "branded": {
        "min": 7.5,
        "max": 10,
        "exampleBrand": "Prolix / Pred-20"
      },
      "generic": {
        "min": 6,
        "max": 9
      }
    }
  },
  {
    "id": "clotrimazole-cream",
    "brandImages": [
      {
        "brand": "Canesten",
        "image": "brands/clotrimazole-cream--canesten.webp"
      }
    ],
    "genericName": "Clotrimazole Cream",
    "brandNames": [
      "Canesten"
    ],
    "strength": "1% Antifungal Cream (10 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#EA580C",
    "ingredients": [
      "clotrimazole",
      "antifungal"
    ],
    "symptoms": [
      "fungal infection",
      "buni",
      "alipunga",
      "hadhad",
      "an-an",
      "ringworm",
      "athletes foot",
      "itchy skin",
      "balat"
    ],
    "purpose": {
      "en": "Over-the-counter antifungal cream for ringworm (buni), athlete’s foot (alipunga), and jock itch (hadhad).",
      "tl": "Over-the-counter na cream para sa buni, alipunga, hadhad, at an-an."
    },
    "description": {
      "en": "A gentle broad-spectrum antifungal cream that clears common skin fungal infections when applied consistently for 2–4 weeks.",
      "tl": "Mabisang antifungal cream para sa mga karaniwang impeksyon sa balat kapag tuloy-tuloy na ipinahid sa loob ng 2–4 na linggo."
    },
    "howItWorks": {
      "en": "Weakens fungal cell membranes so the fungus dies and stops spreading.",
      "tl": "Pinapatay ang fungi sa balat upang hindi na ito kumalat."
    },
    "warnings": {
      "en": [
        "Continue applying for 1–2 weeks AFTER the rash disappears so the fungus does not return.",
        "Wash and dry the affected skin thoroughly before applying a thin layer.",
        "For external skin use only — avoid eyes and deep open wounds."
      ],
      "tl": [
        "Ituloy ang pagpahid nang 1–2 linggo PAGKATAPOS mawala ang pantal para hindi na bumalik ang buni.",
        "Hugasan at patuyuin nang mabuti ang balat bago pahiran ng manipis.",
        "Para sa balat lamang — huwag ipahid sa mata o malalim na sugat."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if the rash does not improve after 2–4 weeks, oozes pus, or spreads widely.",
      "tl": "Magpakonsulta sa doktor kung hindi gumagaling pagkatapos ng 2–4 linggo o may nana."
    },
    "prices": {
      "unit": "per 10 g tube",
      "branded": {
        "min": 384,
        "max": 414,
        "exampleBrand": "Canesten 10g"
      },
      "generic": {
        "min": 120,
        "max": 180
      }
    }
  },
  {
    "id": "terbinafine-cream",
    "brandImages": [
      {
        "brand": "Lamisil",
        "image": "brands/terbinafine-cream--lamisil.webp"
      }
    ],
    "genericName": "Terbinafine Cream",
    "brandNames": [
      "Lamisil",
      "Terbifred"
    ],
    "strength": "1% Antifungal Cream (10 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#D97706",
    "ingredients": [
      "terbinafine",
      "antifungal"
    ],
    "symptoms": [
      "fungal infection",
      "alipunga",
      "athletes foot",
      "buni",
      "hadhad",
      "ringworm",
      "itchy feet",
      "balat"
    ],
    "purpose": {
      "en": "Fast-acting antifungal cream for athlete’s foot (alipunga), jock itch (hadhad), and ringworm (buni).",
      "tl": "Mabilis kumilos na antifungal cream para sa alipunga, hadhad, at buni."
    },
    "description": {
      "en": "Fungicidal cream that often clears athlete’s foot and ringworm in a shorter course (1–2 weeks) than older creams.",
      "tl": "Antifungal cream na mas mabilis makapagpagaling ng alipunga at buni (kadalasan 1–2 linggo)."
    },
    "howItWorks": {
      "en": "Directly kills dermatophyte fungi by blocking an essential step in fungal cell growth.",
      "tl": "Direktang pinapatay ang fungi na sanhi ng alipunga at buni."
    },
    "warnings": {
      "en": [
        "Clean and dry between toes/skin folds thoroughly before applying once or twice daily.",
        "Wash hands after applying and avoid contact with eyes or mouth.",
        "Finish the full 1–2 week course even if itching stops in a few days."
      ],
      "tl": [
        "Linisin at patuyuin nang mabuti ang pagitan ng mga daliri sa paa bago magpahid.",
        "Maghugas ng kamay pagkatapos magpahid at iwasang mapunta sa mata.",
        "Tapusin ang 1–2 linggong gamutan kahit mabilis mawala ang kati."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if redness/swelling worsens, you have diabetes with foot sores, or nails are infected.",
      "tl": "Magpatingin sa doktor kung may diabetes at sugat sa paa, o kung lumalala ang pamamaga."
    },
    "prices": {
      "unit": "per 10 g tube",
      "branded": {
        "min": 470,
        "max": 480,
        "exampleBrand": "Lamisil 10g"
      },
      "generic": {
        "min": 150,
        "max": 260
      }
    }
  },
  {
    "id": "fusidic-acid-cream",
    "brandImages": [
      {
        "brand": "Fucidin",
        "image": "brands/fusidic-acid-cream--fucidin.webp"
      }
    ],
    "genericName": "Fusidic Acid Cream",
    "brandNames": [
      "Fucidin"
    ],
    "strength": "2% Topical Cream (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#059669",
    "ingredients": [
      "fusidic_acid",
      "topical_antibiotic"
    ],
    "symptoms": [
      "wound",
      "sugat",
      "infected wound",
      "impetigo",
      "boils",
      "pigsa",
      "skin infection",
      "balat"
    ],
    "purpose": {
      "en": "Prescription antibiotic cream for bacterial skin infections, infected cuts, impetigo, and small boils.",
      "tl": "Inireresetang antibiotic cream para sa may impeksyong sugat, pigsa, at impeksyon sa balat."
    },
    "description": {
      "en": "Targets Staph bacteria on the skin and absorbs cleanly without greasiness; used strictly for bacterial (not fungal) skin issues.",
      "tl": "Pumupuksa ng bakteryang nagdudulot ng nana sa sugat at balat — para sa bacterial infection lamang."
    },
    "howItWorks": {
      "en": "Stops bacteria from making proteins they need to multiply on the skin.",
      "tl": "Pinipigilan ang pagdami ng bakterya sa sugat o balat."
    },
    "warnings": {
      "en": [
        "Use only for the prescribed duration (usually 7–10 days) to prevent antibiotic resistance.",
        "Do not use on fungal rashes (buni) or viral blisters (herpes/shingles).",
        "Avoid getting the cream near the eyes."
      ],
      "tl": [
        "Gamitin lamang ayon sa iniresetang tagal (karaniwang 7–10 araw) upang maiwasan ang antibiotic resistance.",
        "Hindi ito gamot sa buni (fungal) o viral na paltos.",
        "Iwasang mapunta malapit sa mata."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if redness spreads, pus increases, or fever develops.",
      "tl": "Magpatingin agad sa doktor kung kumakalat ang pamumula, dumadami ang nana, o nagkalagnat."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 420,
        "max": 440,
        "exampleBrand": "Fucidin 5g"
      },
      "generic": {
        "min": 190,
        "max": 280
      }
    }
  },
  {
    "id": "silver-sulfadiazine",
    "brandImages": [
      {
        "brand": "Flammazine",
        "image": "brands/silver-sulfadiazine--flammazine.webp"
      }
    ],
    "genericName": "Silver Sulfadiazine Cream",
    "brandNames": [
      "Flammazine",
      "Burnzine"
    ],
    "strength": "1% Topical Cream (20 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#0284C7",
    "ingredients": [
      "silver_sulfadiazine",
      "sulfonamide",
      "topical_antibiotic"
    ],
    "symptoms": [
      "burn",
      "paso",
      "wound",
      "sugat",
      "scald",
      "napaso",
      "skin"
    ],
    "purpose": {
      "en": "Prescription antibacterial cream used to prevent and treat infection in minor-to-moderate burns.",
      "tl": "Inireresetang cream para maiwasan at magamot ang impeksyon sa paso (burns) at sugat."
    },
    "description": {
      "en": "Standard hospital and clinic burn cream that forms a soothing antimicrobial barrier over burned skin.",
      "tl": "Karaniwang cream sa ospital at klinika na nagbibigay ng proteksyon laban sa impeksyon sa mga paso."
    },
    "howItWorks": {
      "en": "Releases silver ions and sulfadiazine to kill a broad range of bacteria on burn surfaces.",
      "tl": "Pinapatay ang iba’t ibang bakterya sa balat na napaso upang makaiwas sa impeksyon."
    },
    "warnings": {
      "en": [
        "Do NOT use if you have a sulfa allergy, G6PD deficiency, late pregnancy, or in babies under 2 months.",
        "Always cool a fresh burn with running tap water first (15–20 mins) before applying any dressing.",
        "Keep treated skin out of direct sunlight (silver can cause gray skin discoloration)."
      ],
      "tl": [
        "BAWAL kung may sulfa allergy, G6PD deficiency, malapit nang manganak, o sa sanggol na wala pang 2 buwan.",
        "Palamigin muna ang bagong paso gamit ang umaagos na tubig (15–20 minuto) bago lagyan ng gamot.",
        "Iwasang maarawan ang nilagyan ng cream."
      ]
    },
    "whenToConsult": {
      "en": "Go to the ER for deep/charred burns, electrical/chemical burns, or burns on the face, hands, or larger than a palm.",
      "tl": "Pumunta agad sa ER kung malalim ang paso, nasa mukha o kamay, o mas malaki pa sa palad."
    },
    "prices": {
      "unit": "per 20 g tube",
      "branded": {
        "min": 851,
        "max": 880,
        "exampleBrand": "Flammazine 20g"
      },
      "generic": {
        "min": 160,
        "max": 200
      }
    }
  },
  {
    "id": "calamine-lotion",
    "genericName": "Calamine Lotion",
    "brandNames": [
      "ChloRelief",
      "Dermaid",
      "Rhea Calamine"
    ],
    "strength": "8% Soothing Lotion (60 mL)",
    "form": "lotion",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#EC4899",
    "ingredients": [
      "calamine",
      "zinc_oxide"
    ],
    "symptoms": [
      "itchy skin",
      "pangangati",
      "prickly heat",
      "bungang araw",
      "insect bites",
      "kagat ng lamok",
      "rashes",
      "chickenpox",
      "bulutong",
      "balat"
    ],
    "purpose": {
      "en": "Cooling pink lotion that soothes itchy rashes, prickly heat (bungang araw), insect bites, and chickenpox.",
      "tl": "Malamig sa balat na pink lotion para sa makating pantal, bungang araw, kagat ng insekto, at bulutong."
    },
    "description": {
      "en": "A classic household skin protectant that dries oozing rashes and cools mild itching safely for kids and adults.",
      "tl": "Karaniwang gamot sa bahay na nagpapalamig ng pangangati at nagpapatuyo ng maliliit na pantal."
    },
    "howItWorks": {
      "en": "Creates a soothing cooling effect as it evaporates while zinc oxide protects irritated skin.",
      "tl": "Nagbibigay ng malamig na pakiramdam at proteksyon sa nangangating balat."
    },
    "warnings": {
      "en": [
        "Shake the bottle well before every use and dab gently with cotton.",
        "For external use only — keep away from eyes, mouth, and deep open wounds.",
        "Stop use if skin becomes more irritated or rash worsens."
      ],
      "tl": [
        "Alugin nang mabuti ang bote bago gamitin at ipahid nang marahan gamit ang bulak.",
        "Para sa balat lamang — iwasang mapunta sa mata, bibig, o malalim na sugat.",
        "Itigil kung lalong nangati o namula ang balat."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if rashes come with fever, pus, or do not improve after 7 days.",
      "tl": "Magpatingin sa doktor kung may kasamang lagnat, nana, o hindi gumagaling pagkatapos ng 7 araw."
    },
    "prices": {
      "unit": "per 60 mL bottle",
      "branded": {
        "min": 99,
        "max": 211,
        "exampleBrand": "Dermaid / ChloRelief 60mL"
      },
      "generic": {
        "min": 39,
        "max": 75
      }
    }
  },
  {
    "id": "zinc-oxide-ointment",
    "brandImages": [
      {
        "brand": "Calmoseptine",
        "image": "brands/zinc-oxide-ointment--calmoseptine.webp"
      }
    ],
    "genericName": "Zinc Oxide + Calamine Ointment",
    "brandNames": [
      "Calmoseptine"
    ],
    "strength": "Zinc Oxide + Calamine (3.5 g sachet)",
    "form": "ointment",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#DB2777",
    "ingredients": [
      "zinc_oxide",
      "calamine",
      "menthol"
    ],
    "symptoms": [
      "diaper rash",
      "rashes",
      "chafing",
      "minor wounds",
      "sugat",
      "itchy skin",
      "insect bites",
      "bedsores",
      "balat"
    ],
    "purpose": {
      "en": "Protective moisture-barrier ointment for diaper rash, skin chafing, minor scrapes, and itchy irritation.",
      "tl": "Ointment na pananggalang sa diaper rash, pamumula sa singit, maliliit na gasgas, at pangangati."
    },
    "description": {
      "en": "A staple Filipino household ointment that shields irritated skin from moisture while cooling itch and discomfort.",
      "tl": "Sikat na ointment sa Pilipinas na nagpoprotekta sa balat laban sa basa at nagpapaginhawa ng kati."
    },
    "howItWorks": {
      "en": "Zinc oxide forms a breathable moisture barrier while calamine and menthol soothe irritation.",
      "tl": "Gumagawa ng proteksyon ang zinc oxide habang pinapalamig ng calamine at menthol ang iritasyon."
    },
    "warnings": {
      "en": [
        "Cleanse and gently pat dry the skin before applying a thin layer.",
        "For external use only — do not apply to deep puncture wounds or severe burns.",
        "Wash hands after application and avoid eye contact (contains menthol)."
      ],
      "tl": [
        "Linisin at patuyuin nang marahan ang balat bago pahiran ng manipis.",
        "Para sa panlabas lamang — huwag ilagay sa malalim na sugat o matinding paso.",
        "Maghugas ng kamay pagkatapos magpahid (may menthol na mahapdi sa mata)."
      ]
    },
    "whenToConsult": {
      "en": "Consult a doctor if a rash worsens after 7 days or shows signs of infection (pus, spreading redness).",
      "tl": "Magpakonsulta sa doktor kung hindi gumagaling pagkatapos ng 7 araw o may nana."
    },
    "prices": {
      "unit": "per 3.5 g sachet",
      "branded": {
        "min": 42,
        "max": 50,
        "exampleBrand": "Calmoseptine 3.5g sachet"
      },
      "generic": {
        "min": 35,
        "max": 45
      }
    }
  },
  {
    "id": "betamethasone-cream",
    "brandImages": [
      {
        "brand": "Betnovate",
        "image": "brands/betamethasone-cream--betnovate.webp"
      }
    ],
    "genericName": "Betamethasone Valerate Cream",
    "brandNames": [
      "Betnovate",
      "Betnasone"
    ],
    "strength": "0.1% Topical Cream (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#0D9488",
    "ingredients": [
      "betamethasone",
      "topical_steroid"
    ],
    "symptoms": [
      "eczema",
      "dermatitis",
      "psoriasis",
      "itchy skin",
      "pangangati",
      "rashes",
      "inflammation",
      "balat"
    ],
    "purpose": {
      "en": "Prescription potent steroid cream for eczema, allergic dermatitis, and psoriasis flare-ups.",
      "tl": "Inireresetang malakas na steroid cream para sa eczema, dermatitis, at psoriasis."
    },
    "description": {
      "en": "Quickly reduces stubborn redness, swelling, and intense itching in inflammatory skin conditions when prescribed.",
      "tl": "Mabilis magpahupa ng pamumula, pamamaga, at matinding kati sa balat kapag inireseta ng doktor."
    },
    "howItWorks": {
      "en": "Calms overactive inflammatory chemicals inside the skin layers.",
      "tl": "Pinapakalma ang sobrang pamamaga sa ilalim ng balat."
    },
    "warnings": {
      "en": [
        "Apply a THIN layer only to affected areas — avoid the face, groin, and armpits unless prescribed.",
        "Do NOT use on fungal rashes (buni/alipunga) or infected wounds — steroids make infections worse.",
        "Limit use to the short course prescribed to prevent skin thinning."
      ],
      "tl": [
        "Manipis lang ang ipahid sa apektadong balat — iwasan ang mukha at singit maliban kung inireseta.",
        "HUWAG ipahid sa buni, alipunga, o may nanang sugat dahil lalong lalala ang impeksyon.",
        "Huwag gamitin nang matagal dahil maaaring numipis ang balat."
      ]
    },
    "whenToConsult": {
      "en": "See a dermatologist if the rash does not improve within 1–2 weeks or spreads.",
      "tl": "Magpatingin sa dermatologist kung hindi gumagaling sa loob ng 1–2 linggo o kumakalat."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 380,
        "max": 390,
        "exampleBrand": "Betnovate 5g"
      },
      "generic": {
        "min": 95,
        "max": 150
      }
    }
  },
  {
    "id": "clobetasol-cream",
    "brandImages": [
      {
        "brand": "Dermovate",
        "image": "brands/clobetasol-cream--dermovate.webp"
      },
      {
        "brand": "Glevate",
        "image": "brands/clobetasol-cream--glevate.webp"
      }
    ],
    "genericName": "Clobetasol Propionate Cream",
    "brandNames": [
      "Dermovate",
      "Glevate"
    ],
    "strength": "0.05% Topical Cream (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#0F766E",
    "ingredients": [
      "clobetasol",
      "topical_steroid"
    ],
    "symptoms": [
      "severe eczema",
      "psoriasis",
      "dermatitis",
      "itchy skin",
      "thick plaques",
      "balat"
    ],
    "purpose": {
      "en": "Super-potent prescription steroid cream for short-term control of severe eczema or psoriasis.",
      "tl": "Napakalakas na steroid cream (Rx) para sa maikling gamutan ng malubhang eczema o psoriasis."
    },
    "description": {
      "en": "Reserved for stubborn, thick inflammatory skin patches that do not respond to milder steroid creams.",
      "tl": "Inilalaan lamang sa matitinding pamamaga ng balat na hindi gumagaling sa mas banayad na cream."
    },
    "howItWorks": {
      "en": "Strongly suppresses local skin inflammation, redness, and scaling.",
      "tl": "Malakas na pinapahupa ang pamamaga, pamumula, at pangangaliskis ng balat."
    },
    "warnings": {
      "en": [
        "NEVER use on the face, groin, armpits, or in young children without specialist supervision.",
        "Usually limited to 2 consecutive weeks max — overuse causes permanent skin thinning and stretch marks.",
        "Never apply on fungal infections (buni), acne, or open wounds."
      ],
      "tl": [
        "BAWAL ipahid sa mukha, singit, kilikili, o sa maliliit na bata nang walang gabay ng espesyalista.",
        "Karaniwang hanggang 2 linggo lamang — ang sobrang gamit ay nagpapanipis ng balat.",
        "Huwag gamitin sa buni, taghiyawat, o bukas na sugat."
      ]
    },
    "whenToConsult": {
      "en": "Follow up with your dermatologist within 2 weeks so they can step you down to a gentler maintenance cream.",
      "tl": "Bumalik sa dermatologist sa loob ng 2 linggo upang mailipat sa mas banayad na gamot."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 380,
        "max": 410,
        "exampleBrand": "Dermovate 5g"
      },
      "generic": {
        "min": 150,
        "max": 249
      }
    }
  },
  {
    "id": "mometasone-cream",
    "brandImages": [
      {
        "brand": "Elica",
        "image": "brands/mometasone-cream--elica.webp"
      },
      {
        "brand": "Momate",
        "image": "brands/mometasone-cream--momate.webp"
      }
    ],
    "genericName": "Mometasone Furoate Cream",
    "brandNames": [
      "Elica",
      "Momate"
    ],
    "strength": "0.1% Topical Cream (5 g)",
    "form": "cream",
    "category": "skin-eyes",
    "prescriptionType": "Rx",
    "accentColor": "#14B8A6",
    "ingredients": [
      "mometasone",
      "topical_steroid"
    ],
    "symptoms": [
      "eczema",
      "atopic dermatitis",
      "allergic rash",
      "itchy skin",
      "pangangati",
      "psoriasis",
      "balat"
    ],
    "purpose": {
      "en": "Once-daily prescription steroid cream for eczema, allergic skin rashes, and dermatitis.",
      "tl": "Isang beses sa isang araw na steroid cream (Rx) para sa eczema at allergic na pantal sa balat."
    },
    "description": {
      "en": "A dermatologist-favorite once-daily corticosteroid cream that balances strong anti-itch relief with lower systemic absorption.",
      "tl": "Madalas ireseta ng dermatologist dahil isang beses lang sa isang araw ipinapahid para sa eczema at pangangati."
    },
    "howItWorks": {
      "en": "Calms inflammatory skin cells to quickly reduce itching, redness, and swelling.",
      "tl": "Pinapahupa ang pamamaga sa balat para mabilis mawala ang kati at pamumula."
    },
    "warnings": {
      "en": [
        "Apply a thin layer ONCE daily only — applying more often does not heal faster.",
        "Do not use on fungal infections, acne, or broken/infected wounds.",
        "Avoid prolonged use on thin skin areas (face, eyelids, groin) unless specifically directed."
      ],
      "tl": [
        "Ipahid nang manipis ISANG BESES lamang sa isang araw.",
        "Huwag ipahid sa buni, taghiyawat, o may impeksyong sugat.",
        "Iwasan ang matagalang paggamit sa mukha o singit maliban kung inireseta."
      ]
    },
    "whenToConsult": {
      "en": "Consult your doctor if no improvement is seen after 1–2 weeks or if skin oozes pus.",
      "tl": "Magpakonsulta sa doktor kung walang pagbabago pagkatapos ng 1–2 linggo o may nana."
    },
    "prices": {
      "unit": "per 5 g tube",
      "branded": {
        "min": 490,
        "max": 535,
        "exampleBrand": "Elica 5g"
      },
      "generic": {
        "min": 350,
        "max": 466
      }
    }
  },
  {
    "id": "petroleum-jelly",
    "brandImages": [
      {
        "brand": "Vaseline Healing Jelly",
        "image": "brands/petroleum-jelly--vaseline-healing-jelly.webp"
      }
    ],
    "genericName": "Petroleum Jelly",
    "brandNames": [
      "Vaseline Healing Jelly",
      "Apollo"
    ],
    "strength": "100% Pure Petrolatum (50 mL)",
    "form": "ointment",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#2563EB",
    "ingredients": [
      "petrolatum"
    ],
    "symptoms": [
      "minor wounds",
      "sugat",
      "dry skin",
      "chapped lips",
      "scrapes",
      "gasgas",
      "eczema barrier",
      "balat"
    ],
    "purpose": {
      "en": "Dermatologist-recommended moisture barrier for clean minor scrapes, dry skin, and eczema care.",
      "tl": "Pananggalang na pamahid para sa malinis na maliliit na gasgas, tuyong balat, at eczema."
    },
    "description": {
      "en": "Keeps clean minor wounds moist so they heal faster with less scabbing and scarring, without antibiotic-allergy risk.",
      "tl": "Pinapanatiling basa ang malinis na maliit na sugat o gasgas para mas mabilis gumaling at mas kaunti ang peklat."
    },
    "howItWorks": {
      "en": "Seals in natural skin moisture and shields fragile healing tissue from dirt and friction.",
      "tl": "Nagkukulong ng moisture sa balat at nagpoprotekta laban sa dumi at kiskisan."
    },
    "warnings": {
      "en": [
        "Wash the scrape gently with mild soap and water FIRST before applying a clean layer.",
        "Do NOT apply to fresh hot burns (traps heat) or deep/infected wounds with pus.",
        "Use a clean finger or cotton swab so you do not contaminate the jar."
      ],
      "tl": [
        "Hugasan muna nang malinis na tubig at banayad na sabon ang gasgas bago pahiran.",
        "HUWAG ilagay sa bagong mainit na paso o malalim na sugat na may nana.",
        "Gumamit ng malinis na daliri o cotton swab para hindi madumihan ang garapon."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if a wound becomes red, warm, swollen, or starts oozing pus.",
      "tl": "Magpatingin sa doktor kung namumula, mainit, namamaga, o nagnanana ang sugat."
    },
    "prices": {
      "unit": "per 50 mL jar",
      "branded": {
        "min": 69,
        "max": 76,
        "exampleBrand": "Vaseline / Apollo 50mL"
      },
      "generic": {
        "min": 47,
        "max": 53
      }
    }
  },
  {
    "id": "hydrogen-peroxide",
    "brandImages": [
      {
        "brand": "Cleene",
        "image": "brands/hydrogen-peroxide--cleene.webp"
      }
    ],
    "genericName": "Hydrogen Peroxide",
    "brandNames": [
      "Rhea Agua Oxinada",
      "Cleene"
    ],
    "strength": "3% (10 Vol) Solution (120 mL)",
    "form": "topical",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#0284C7",
    "ingredients": [
      "hydrogen_peroxide"
    ],
    "symptoms": [
      "wound",
      "sugat",
      "first aid",
      "antiseptic",
      "scrapes",
      "gasgas"
    ],
    "purpose": {
      "en": "Classic household antiseptic cleanser (Agua Oxinada) for initial flushing of dirty minor scrapes.",
      "tl": "Karaniwang panlinis (Agua Oxinada) para sa unang pagbanlaw ng maruming maliit na gasgas."
    },
    "description": {
      "en": "Fizzes on contact to loosen dried blood and debris, though modern wound-care guidelines prefer plain clean water or saline for repeated cleaning.",
      "tl": "Bumubula upang matanggal ang natuyong dugo at dumi, ngunit tubig o saline ang mas inirerekomenda sa paulit-ulit na paglilinis."
    },
    "howItWorks": {
      "en": "Releases oxygen bubbles that help lift surface debris and reduce surface bacteria.",
      "tl": "Naglalabas ng bula ng oxygen na tumutulong mag-angat ng dumi sa ibabaw ng balat."
    },
    "warnings": {
      "en": [
        "Do NOT use repeatedly on healing wounds — frequent use damages healthy healing cells and slows recovery.",
        "For external use only; never pour into deep puncture wounds, animal bites, or eyes.",
        "Store tightly capped in a cool dark place (light breaks it down into plain water)."
      ],
      "tl": [
        "HUWAG gamitin nang paulit-ulit sa gumagaling na sugat dahil nakakasira ito ng bagong laman at nagpapabagal ng paggaling.",
        "Para sa panlabas lamang; huwag ibuhos sa malalim na sugat, kagat ng hayop, o mata.",
        "Itago sa malamig at madilim na lugar nang nakasara nang mabuti."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor for deep cuts, animal bites (rabies/tetanus risk), or wounds that will not stop bleeding.",
      "tl": "Magpatingin agad sa doktor para sa malalim na hiwa, kagat ng aso/pusa, o sugat na ayaw tumigil sa pagdurugo."
    },
    "prices": {
      "unit": "per 120 mL bottle",
      "branded": {
        "min": 40,
        "max": 45,
        "exampleBrand": "Rhea Agua Oxinada 120mL"
      },
      "generic": {
        "min": 30,
        "max": 38
      }
    }
  },
  {
    "id": "salicylic-acid-solution",
    "genericName": "Salicylic Acid Solution",
    "brandNames": [
      "Rhea Salicylic Acid"
    ],
    "strength": "10% Topical Solution (15 mL)",
    "form": "topical",
    "category": "skin-eyes",
    "prescriptionType": "OTC",
    "accentColor": "#65A30D",
    "ingredients": [
      "salicylic_acid",
      "keratolytic"
    ],
    "symptoms": [
      "warts",
      "kulugo",
      "corns",
      "kalyo",
      "callus",
      "thick skin",
      "fungal peeling",
      "balat"
    ],
    "purpose": {
      "en": "Topical keratolytic solution to gradually soften and peel away warts (kulugo), corns, and calluses (kalyo).",
      "tl": "Pampalambot at pampabalat para sa kulugo, kalyo, at makapal na balat sa paa o kamay."
    },
    "description": {
      "en": "An affordable over-the-counter peeling solution that gently breaks down thickened rough skin over days to weeks.",
      "tl": "Abot-kayang gamot na unti-unting nagpapanipis at nagtatanggal ng kulugo at makapal na kalyo."
    },
    "howItWorks": {
      "en": "Loosens keratin bonds in thickened skin layers so the rough tissue sheds gradually.",
      "tl": "Pinapalambot ang makapal na balat upang unti-unti itong matuklap."
    },
    "warnings": {
      "en": [
        "Apply ONLY on the wart/callus — protect surrounding healthy skin with petroleum jelly.",
        "Do NOT use if you have diabetes or poor circulation (high risk of foot ulcers).",
        "Never apply to the face, moles, birthmarks, genital warts, or open/bleeding skin."
      ],
      "tl": [
        "Ipahid LAMANG sa mismong kulugo o kalyo — lagyan ng petroleum jelly ang katabing malusog na balat.",
        "BAWAL gamitin kung may diabetes o mahina ang daloy ng dugo sa paa.",
        "Huwag ipahid sa mukha, nunal, o bukas at dumudugong sugat."
      ]
    },
    "whenToConsult": {
      "en": "See a doctor if warts/corns bleed, become painful, spread, or do not improve after several weeks.",
      "tl": "Magpatingin sa doktor kung dumudugo, sumasakit, o kumakalat ang kulugo o kalyo."
    },
    "prices": {
      "unit": "per 15 mL bottle",
      "branded": {
        "min": 30,
        "max": 45,
        "exampleBrand": "Rhea Salicylic Acid 15mL"
      },
      "generic": {
        "min": 18,
        "max": 35
      }
    }
  }
];
