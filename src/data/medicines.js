// Curated educational sample dataset of 35 common Philippine medicines for Gamot Ko.
// Every medicine has one clean, recognizable title and its own unique real photograph in public/medicines/<id>.jpg.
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
        "min": 4.5,
        "max": 6.5,
        "exampleBrand": "Biogesic 500mg"
      },
      "generic": {
        "min": 1,
        "max": 2.5
      }
    }
  },
  {
    "id": "paracetamol-syrup",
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
        "min": 115,
        "max": 165,
        "exampleBrand": "Tempra / Calpol 60mL"
      },
      "generic": {
        "min": 45,
        "max": 75
      }
    }
  },
  {
    "id": "ibuprofen-200",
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
        "min": 9,
        "max": 14,
        "exampleBrand": "Advil / Medicol 200mg"
      },
      "generic": {
        "min": 2.5,
        "max": 5
      }
    }
  },
  {
    "id": "mefenamic-500",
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
        "min": 22,
        "max": 35,
        "exampleBrand": "Ponstan / Dolfenal 500mg"
      },
      "generic": {
        "min": 3,
        "max": 7
      }
    }
  },
  {
    "id": "naproxen-550",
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
        "min": 22,
        "max": 32,
        "exampleBrand": "Flanax Forte 550mg"
      },
      "generic": {
        "min": 6,
        "max": 12
      }
    }
  },
  {
    "id": "aspirin-80",
    "genericName": "Aspirin",
    "brandNames": [
      "Aspilets",
      "Cor-30",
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
        "min": 3.5,
        "max": 6,
        "exampleBrand": "Aspilets 80mg"
      },
      "generic": {
        "min": 1,
        "max": 2.5
      }
    }
  },
  {
    "id": "ambroxol-30",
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
        "min": 12,
        "max": 18,
        "exampleBrand": "Mucosolvan 30mg"
      },
      "generic": {
        "min": 2.5,
        "max": 5.5
      }
    }
  },
  {
    "id": "guaifenesin-syrup",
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
        "min": 120,
        "max": 165,
        "exampleBrand": "Robitussin 60mL"
      },
      "generic": {
        "min": 45,
        "max": 75
      }
    }
  },
  {
    "id": "saline-nasal",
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
        "min": 135,
        "max": 185,
        "exampleBrand": "Salinase 30mL"
      },
      "generic": {
        "min": 65,
        "max": 95
      }
    }
  },
  {
    "id": "cetirizine-10",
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
        "min": 15,
        "max": 28,
        "exampleBrand": "Alnix / Virlix 10mg"
      },
      "generic": {
        "min": 2,
        "max": 5.5
      }
    }
  },
  {
    "id": "loratadine-10",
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
        "min": 20,
        "max": 35,
        "exampleBrand": "Claritin / Allerta 10mg"
      },
      "generic": {
        "min": 3,
        "max": 6.5
      }
    }
  },
  {
    "id": "diphenhydramine-25",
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
        "min": 14,
        "max": 22,
        "exampleBrand": "Benadryl AH 25mg"
      },
      "generic": {
        "min": 2.5,
        "max": 5
      }
    }
  },
  {
    "id": "montelukast-10",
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
        "min": 45,
        "max": 72,
        "exampleBrand": "Singulair / Montiget 10mg"
      },
      "generic": {
        "min": 8,
        "max": 18
      }
    }
  },
  {
    "id": "loperamide-2",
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
        "min": 8.5,
        "max": 13,
        "exampleBrand": "Diatabs 2mg"
      },
      "generic": {
        "min": 1.5,
        "max": 3.5
      }
    }
  },
  {
    "id": "ors-hydrite",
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
        "min": 15,
        "max": 22,
        "exampleBrand": "Hydrite Sachet"
      },
      "generic": {
        "min": 6,
        "max": 11
      }
    }
  },
  {
    "id": "omeprazole-20",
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
        "min": 25,
        "max": 45,
        "exampleBrand": "Omepron / Risek 20mg"
      },
      "generic": {
        "min": 4,
        "max": 9
      }
    }
  },
  {
    "id": "amlodipine-5",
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
        "min": 18,
        "max": 32,
        "exampleBrand": "Norvasc 5mg"
      },
      "generic": {
        "min": 1.5,
        "max": 4.5
      }
    }
  },
  {
    "id": "losartan-50",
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
        "min": 22,
        "max": 38,
        "exampleBrand": "Lifezar / Cozaar 50mg"
      },
      "generic": {
        "min": 2,
        "max": 5.5
      }
    }
  },
  {
    "id": "atorvastatin-20",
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
        "min": 28,
        "max": 48,
        "exampleBrand": "Lipitor 20mg"
      },
      "generic": {
        "min": 4,
        "max": 10
      }
    }
  },
  {
    "id": "salbutamol-inhaler",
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
        "min": 320,
        "max": 460,
        "exampleBrand": "Ventolin Inhaler"
      },
      "generic": {
        "min": 160,
        "max": 250
      }
    }
  },
  {
    "id": "amoxicillin-500",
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
        "min": 14,
        "max": 24,
        "exampleBrand": "Himox / Amoxil 500mg"
      },
      "generic": {
        "min": 3,
        "max": 7
      }
    }
  },
  {
    "id": "co-amoxiclav-625",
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
        "min": 65,
        "max": 98,
        "exampleBrand": "Augmentin 625mg"
      },
      "generic": {
        "min": 18,
        "max": 35
      }
    }
  },
  {
    "id": "azithromycin-500",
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
        "min": 85,
        "max": 135,
        "exampleBrand": "Zithromax 500mg"
      },
      "generic": {
        "min": 25,
        "max": 45
      }
    }
  },
  {
    "id": "cefalexin-500",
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
        "min": 20,
        "max": 32,
        "exampleBrand": "Keflex / Ceporex 500mg"
      },
      "generic": {
        "min": 4,
        "max": 9
      }
    }
  },
  {
    "id": "povidone-iodine",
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
        "min": 65,
        "max": 95,
        "exampleBrand": "Betadine 15mL"
      },
      "generic": {
        "min": 28,
        "max": 45
      }
    }
  },
  {
    "id": "mupirocin-ointment",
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
        "min": 210,
        "max": 295,
        "exampleBrand": "Bactroban 5g"
      },
      "generic": {
        "min": 85,
        "max": 140
      }
    }
  },
  {
    "id": "hydrocortisone-cream",
    "genericName": "Hydrocortisone",
    "brandNames": [
      "Cortaid",
      "Hydrocort"
    ],
    "strength": "1% Cream (5–10 g)",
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
      "unit": "per 5–10 g tube",
      "branded": {
        "min": 130,
        "max": 190,
        "exampleBrand": "Hydrocortisone 1%"
      },
      "generic": {
        "min": 55,
        "max": 95
      }
    }
  },
  {
    "id": "ketoconazole-cream",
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
        "min": 145,
        "max": 210,
        "exampleBrand": "Nizoral Cream 5g"
      },
      "generic": {
        "min": 60,
        "max": 105
      }
    }
  },
  {
    "id": "eyedrops-mo",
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
        "min": 105,
        "max": 145,
        "exampleBrand": "Eye Mo 7.5mL"
      },
      "generic": {
        "min": 55,
        "max": 85
      }
    }
  },
  {
    "id": "vitamin-c-500",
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
        "min": 7,
        "max": 12,
        "exampleBrand": "Poten-Cee / Immunpro"
      },
      "generic": {
        "min": 1.5,
        "max": 4
      }
    }
  },
  {
    "id": "vitamin-b-complex",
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
        "min": 16,
        "max": 24,
        "exampleBrand": "Neurobion"
      },
      "generic": {
        "min": 3,
        "max": 6.5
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
        "min": 9,
        "max": 13,
        "exampleBrand": "Alaxan FR"
      },
      "generic": {
        "min": 3.5,
        "max": 6
      }
    }
  },
  {
    "id": "neozep-combo",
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
        "min": 6.5,
        "max": 9.5,
        "exampleBrand": "Neozep Forte / Bioflu"
      },
      "generic": {
        "min": 2.5,
        "max": 4.5
      }
    }
  },
  {
    "id": "dextromethorphan-combo",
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
        "min": 10,
        "max": 14.5,
        "exampleBrand": "Tuseran Forte"
      },
      "generic": {
        "min": 4,
        "max": 7
      }
    }
  },
  {
    "id": "kremil-s",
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
        "min": 5.5,
        "max": 8.5,
        "exampleBrand": "Kremil-S"
      },
      "generic": {
        "min": 2,
        "max": 4
      }
    }
  }
];
