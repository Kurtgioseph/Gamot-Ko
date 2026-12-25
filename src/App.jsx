import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  WifiOff,
  Languages,
  Bookmark,
  ShieldAlert,
  CheckCircle2,
  Home,
  Download,
  Smartphone,
  HelpCircle,
} from 'lucide-react';
import { MEDICINES, CATEGORIES, QUICK_SYMPTOMS } from './data/medicines';
import { checkCabinetSafety } from './data/safetyRules';
import MedicineCard from './components/MedicineCard';
import MedicineModal from './components/MedicineModal';
import CabinetSummary from './components/CabinetSummary';
import OnboardingModal from './components/OnboardingModal';
import SplashScreen from './components/SplashScreen';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'OTC' | 'Rx' | 'saved'
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('gamotko_lang') || 'en';
    } catch {
      return 'en';
    }
  });
  const [showGuide, setShowGuide] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('gamotko_saved');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const searchInputRef = useRef(null);

  // Live online/offline listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Capture native Android/Chrome "Install App" prompt
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () =>
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('gamotko_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('gamotko_saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const handleInstallClick = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
    } else {
      setShowInstallHelp(true);
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'tl' : 'en'));

  const handleQuickSymptomSelect = (query) => {
    const isSame = searchQuery.trim().toLowerCase() === query.toLowerCase();
    setSearchQuery(isSame ? '' : query);
    if (activeTab === 'saved') setActiveTab('all');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveTab('all');
  };

  const savedMedicines = useMemo(
    () => MEDICINES.filter((m) => savedIds.includes(m.id)),
    [savedIds]
  );

  // Run offline safety & duplicate-ingredient check across saved Cabinet
  const cabinetAlerts = useMemo(
    () => checkCabinetSafety(savedMedicines),
    [savedMedicines]
  );

  // Check if the currently opened medicine would conflict with already-saved Cabinet meds
  const selectedMedAlerts = useMemo(() => {
    if (!selectedMedicine || savedMedicines.length === 0) return [];
    const testGroup = savedMedicines.some((m) => m.id === selectedMedicine.id)
      ? savedMedicines
      : [...savedMedicines, selectedMedicine];
    return checkCabinetSafety(testGroup).filter((alert) =>
      alert.medIds.includes(selectedMedicine.id)
    );
  }, [selectedMedicine, savedMedicines]);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return MEDICINES.filter((med) => {
      if (
        activeTab !== 'saved' &&
        selectedCategory !== 'all' &&
        med.category !== selectedCategory
      ) {
        return false;
      }
      if (activeTab === 'OTC' && med.prescriptionType !== 'OTC') return false;
      if (activeTab === 'Rx' && med.prescriptionType !== 'Rx') return false;
      if (activeTab === 'saved' && !savedIds.includes(med.id)) return false;

      if (!q) return true;

      const haystack = [
        med.genericName,
        ...med.brandNames,
        ...med.symptoms,
        med.purpose.en,
        med.purpose.tl,
        med.description.en,
        med.description.tl,
        med.prescriptionType,
      ]
        .join(' ')
        .toLowerCase();

      const tokens = q.split(/\s+/).filter(Boolean);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [searchQuery, selectedCategory, activeTab, savedIds]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    (activeTab !== 'saved' && selectedCategory !== 'all');

  const navItems = [
    {
      id: 'all',
      label: lang === 'tl' ? 'Lahat' : 'Home',
      icon: Home,
      mobileActive: 'text-[#0F5C52] bg-[#E6F4F1] font-semibold',
      desktopActive: 'bg-[#E6F4F1] text-[#0F5C52] font-semibold',
    },
    {
      id: 'OTC',
      label: lang === 'tl' ? 'OTC' : 'OTC',
      icon: CheckCircle2,
      mobileActive: 'text-[#0F5C52] bg-[#E6F4F1] font-semibold',
      desktopActive: 'bg-[#E6F4F1] text-[#0F5C52] font-semibold',
    },
    {
      id: 'Rx',
      label: lang === 'tl' ? 'Rx Reseta' : 'Rx Only',
      icon: ShieldAlert,
      mobileActive: 'text-rose-700 bg-rose-50 font-semibold',
      desktopActive: 'bg-rose-50 text-rose-700 font-semibold',
    },
    {
      id: 'saved',
      label: 'Cabinet',
      icon: Bookmark,
      mobileActive: 'text-[#0F5C52] bg-[#E6F4F1] font-semibold',
      desktopActive: 'bg-[#E6F4F1] text-[#0F5C52] font-semibold',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1C1917] flex flex-col">
      {/* Opening Splash Animation */}
      {showSplash && (
        <SplashScreen lang={lang} onComplete={() => setShowSplash(false)} />
      )}
      {/* Slim, Calm Sticky Header with Emphasized Search Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E7E5E0] shadow-[0_2px_10px_rgba(28,25,23,0.03)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Primary Top Bar */}
          <div className="h-14 flex items-center justify-between gap-3">
            {/* Brand + Desktop Nav */}
            <div className="flex items-center gap-5 min-w-0">
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none shrink-0"
              >
                <img
                  src="./icon.svg"
                  alt="Gamot Ko"
                  className="w-8 h-8 rounded-lg border border-[#E7E5E0] shrink-0"
                />
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#1C1917]">
                    Gamot Ko
                  </span>
                  {!isOnline && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4F1] text-[#0F5C52] text-xs font-medium">
                      <WifiOff className="w-3.5 h-3.5" />
                      <span>Offline</span>
                    </span>
                  )}
                </div>
              </button>

              {/* Desktop Primary Navigation (hidden on mobile where bottom nav is shown) */}
              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-1"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  const isCabinet = item.id === 'saved';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? item.desktopActive
                          : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          active && isCabinet ? 'fill-current' : ''
                        }`}
                      />
                      <span>{item.label}</span>
                      {isCabinet && savedIds.length > 0 && (
                        <span
                          className={`min-w-[20px] h-5 px-1.5 rounded-full text-xs font-semibold tabular-nums inline-flex items-center justify-center ${
                            cabinetAlerts.length > 0
                              ? 'bg-rose-600 text-white'
                              : 'bg-[#0F5C52] text-white'
                          }`}
                        >
                          {cabinetAlerts.length > 0 ? '!' : savedIds.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowGuide(true)}
                aria-label={lang === 'tl' ? 'Buksan ang Gabay' : 'Open Guide'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{lang === 'tl' ? 'Gabay' : 'Guide'}</span>
              </button>

              <button
                type="button"
                onClick={toggleLang}
                aria-label={
                  lang === 'en' ? 'Switch to Taglish' : 'Switch to English'
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#F7F6F2] hover:bg-[#ECEAE4] text-[#1C1917] border border-[#E7E5E0] transition-colors cursor-pointer"
              >
                <Languages className="w-4 h-4 text-[#0F5C52]" />
                <span>{lang === 'en' ? 'Taglish' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={handleInstallClick}
                aria-label={
                  lang === 'tl' ? 'I-install sa phone' : 'Install app on phone'
                }
                title={
                  lang === 'tl' ? 'I-install sa Phone' : 'Install on Phone'
                }
                className="inline-flex items-center justify-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg bg-[#0F5C52] hover:bg-[#0B463E] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {lang === 'tl' ? 'I-install' : 'Install'}
                </span>
              </button>
            </div>
          </div>

          {/* Emphasized Hero Search Bar */}
          <div className="pb-3.5 pt-0.5">
            <div className="relative group">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#E6F4F1] text-[#0F5C52] flex items-center justify-center pointer-events-none transition-colors group-focus-within:bg-[#0F5C52] group-focus-within:text-white">
                <Search className="w-4 h-4" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'tl'
                    ? 'Maghanap ng gamot, brand, o sintomas (hal. Biogesic, lagnat, ubo)...'
                    : 'Search medicine, brand, or symptom (e.g. Biogesic, fever, cough)...'
                }
                className="w-full pl-13 pr-11 py-3.5 rounded-2xl bg-white border-2 border-[#0F5C52]/30 shadow-[0_4px_14px_rgba(15,92,82,0.08)] text-[#1C1917] placeholder:text-[#78716C] text-[15px] font-medium transition-all hover:border-[#0F5C52]/55 focus:border-[#0F5C52] focus:outline-none focus:ring-4 focus:ring-[#0F5C52]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={
                    lang === 'tl' ? 'Burahin ang hinahanap' : 'Clear search'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12 space-y-5">
        {/* Cabinet Summary (Safety Checker + Budget Calculator) */}
        {activeTab === 'saved' && (
          <CabinetSummary
            savedMedicines={savedMedicines}
            alerts={cabinetAlerts}
            lang={lang}
          />
        )}

        {/* Symptoms Horizontal Scroll Bar + Category Filter (on non-Cabinet tabs) */}
        {activeTab !== 'saved' && (
          <section aria-label="Symptoms and categories" className="space-y-4">
            {/* Visible Horizontal Scrollable Symptoms Strip */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  {lang === 'tl' ? 'Hanap sa Sintomas' : 'Quick Symptoms'}
                </span>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-medium text-[#0F5C52] hover:text-[#0B463E] cursor-pointer"
                  >
                    {lang === 'tl' ? 'Alisin ang sintomas' : 'Clear symptom'}
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto symptom-scrollbar pb-2.5">
                {QUICK_SYMPTOMS.map((chip) => {
                  const active =
                    searchQuery.trim().toLowerCase() ===
                    chip.query.toLowerCase();
                  return (
                    <button
                      key={chip.query}
                      type="button"
                      onClick={() => handleQuickSymptomSelect(chip.query)}
                      className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#0F5C52] text-white border-[#0F5C52]'
                          : 'bg-white text-[#1C1917] border-[#E7E5E0] hover:border-[#0F5C52]/40 hover:bg-[#E6F4F1]/60'
                      }`}
                    >
                      {chip[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Filter Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#ECEAE4]/65 text-[#57534E] border-transparent hover:border-[#E7E5E0] hover:bg-white hover:text-[#1C1917]'
                    }`}
                  >
                    {cat[lang]}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Section Heading & Count */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h2 className="text-base font-semibold text-[#1C1917]">
            {activeTab === 'all' &&
              (lang === 'tl' ? 'Lahat ng Gamot' : 'All Medicines')}
            {activeTab === 'OTC' &&
              (lang === 'tl'
                ? 'OTC • Walang Reseta'
                : 'OTC • Over the Counter')}
            {activeTab === 'Rx' &&
              (lang === 'tl'
                ? 'Rx • Kailangan ng Reseta'
                : 'Rx • Prescription Only')}
            {activeTab === 'saved' &&
              (lang === 'tl' ? 'Mga Naka-save na Gamot' : 'Saved Medicines')}
          </h2>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#57534E]">
            <span className="tabular-nums font-medium">
              {filteredMedicines.length}{' '}
              {lang === 'tl' ? 'gamot' : 'medicines'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs sm:text-sm font-medium text-[#0F5C52] hover:text-[#0B463E] underline underline-offset-2 cursor-pointer"
              >
                {lang === 'tl' ? 'I-reset' : 'Reset'}
              </button>
            )}
          </div>
        </div>

        {/* Medicine Cards Grid */}
        {filteredMedicines.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedicines.map((medicine) => (
              <MedicineCard
                key={medicine.id}
                medicine={medicine}
                lang={lang}
                isSaved={savedIds.includes(medicine.id)}
                onToggleSave={toggleSave}
                onSelect={setSelectedMedicine}
              />
            ))}
          </div>
        ) : activeTab === 'saved' && savedIds.length === 0 ? (
          /* Empty Cabinet State */
          <div className="bg-white rounded-2xl border border-[#E7E5E0] p-8 sm:p-10 text-center max-w-md mx-auto my-6">
            <div className="w-12 h-12 rounded-xl bg-[#E6F4F1] text-[#0F5C52] flex items-center justify-center mx-auto mb-3.5">
              <Bookmark className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-[#1C1917]">
              {lang === 'tl'
                ? 'Walang laman ang iyong Cabinet'
                : 'Your Cabinet is empty'}
            </h3>
            <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
              {lang === 'tl'
                ? 'I-bookmark ang mga gamot para ma-check nang offline ang posibleng dobleng sangkap at matantiya ang budget sa botika.'
                : 'Bookmark medicines to check offline for duplicate ingredients and estimate your pharmacy budget.'}
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#0F5C52] hover:bg-[#0B463E] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {lang === 'tl' ? 'Maghanap ng Gamot' : 'Browse Medicines'}
            </button>
          </div>
        ) : (
          /* Empty Search / Filter State */
          <div className="bg-white rounded-2xl border border-[#E7E5E0] p-8 text-center max-w-lg mx-auto my-6">
            <div className="w-12 h-12 rounded-xl bg-[#F7F6F2] text-[#57534E] flex items-center justify-center mx-auto mb-3.5">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1C1917]">
              {lang === 'tl' ? 'Walang nahanap na gamot' : 'No medicines found'}
            </h3>
            <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
              {lang === 'tl'
                ? 'Subukan ang ibang brand, generic name, o sintomas sa itaas.'
                : 'Try another brand, generic name, or symptom above.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#0F5C52] hover:bg-[#0B463E] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {lang === 'tl' ? 'Ipakita Lahat ng Gamot' : 'Show All Medicines'}
            </button>
          </div>
        )}

        {/* Calm, Understated Footer Medical Reference Note */}
        <footer className="pt-6 pb-2 border-t border-[#E7E5E0] text-center">
          <p className="text-xs text-[#57534E] leading-relaxed max-w-xl mx-auto">
            {lang === 'tl'
              ? 'Gabay lamang — hindi kapalit ng payo ng doktor o parmasyutiko.'
              : 'For reference only — not medical advice. Always consult a doctor or pharmacist.'}
          </p>
        </footer>
      </main>

      {/* Mobile Bottom Navigation Bar (Home, OTC, Rx Only, Cabinet — hidden on md+) */}
      <nav
        aria-label="Primary mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-safe shadow-[0_-2px_10px_rgba(28,25,23,0.04)]"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const isCabinet = item.id === 'saved';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? item.mobileActive
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-5 h-5 mb-0.5 ${
                      active && isCabinet ? 'fill-current' : ''
                    }`}
                  />
                  {isCabinet && savedIds.length > 0 && (
                    <span
                      className={`absolute -top-1 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full text-white text-xs font-semibold tabular-nums flex items-center justify-center ring-2 ring-white ${
                        cabinetAlerts.length > 0 ? 'bg-rose-600' : 'bg-[#0F5C52]'
                      }`}
                    >
                      {cabinetAlerts.length > 0 ? '!' : savedIds.length}
                    </span>
                  )}
                </div>
                <span className="leading-tight truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Medicine Detail Sheet / Modal */}
      <MedicineModal
        medicine={selectedMedicine}
        lang={lang}
        onToggleLang={toggleLang}
        isSaved={
          selectedMedicine ? savedIds.includes(selectedMedicine.id) : false
        }
        onToggleSave={toggleSave}
        cabinetAlerts={selectedMedAlerts}
        onClose={() => setSelectedMedicine(null)}
      />

      {/* On-Demand Guide Modal */}
      {showGuide && (
        <OnboardingModal
          lang={lang}
          onToggleLang={toggleLang}
          onFinish={() => setShowGuide(false)}
        />
      )}

      {/* Install on Phone Guide Sheet (Fully Bilingual) */}
      {showInstallHelp && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1917]/50 backdrop-blur-xs p-0 sm:p-4 animate-backdrop"
          onClick={() => setShowInstallHelp(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border border-[#E7E5E0] space-y-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-[#E7E5E0] mx-auto sm:hidden -mt-1" />
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#1C1917] flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#E6F4F1] text-[#0F5C52] flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </span>
                <span>
                  {lang === 'tl'
                    ? 'I-install ang Gamot Ko sa Phone'
                    : 'Install Gamot Ko on Your Phone'}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setShowInstallHelp(false)}
                aria-label={lang === 'tl' ? 'Isara' : 'Close'}
                className="p-2 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#57534E] leading-relaxed">
              {lang === 'tl'
                ? 'Gumagana ang Gamot Ko bilang mobile app sa Android at iPhone—kahit walang internet:'
                : 'Gamot Ko installs directly onto Android and iPhone home screens and works 100% offline:'}
            </p>

            <div className="space-y-3 text-sm text-[#1C1917] bg-[#F7F6F2] rounded-xl p-4 border border-[#E7E5E0]">
              {lang === 'tl' ? (
                <>
                  <p className="leading-relaxed">
                    <strong className="font-semibold">Android (Chrome):</strong>{' '}
                    Pindutin ang <strong className="font-semibold">⋮ menu</strong>{' '}
                    →{' '}
                    <strong className="font-semibold">
                      Add to Home screen / Install app
                    </strong>
                    .
                  </p>
                  <div className="h-px bg-[#E7E5E0]" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold">iPhone (Safari):</strong>{' '}
                    Pindutin ang{' '}
                    <strong className="font-semibold">Share</strong> button →{' '}
                    <strong className="font-semibold">
                      Add to Home Screen
                    </strong>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p className="leading-relaxed">
                    <strong className="font-semibold">Android (Chrome):</strong>{' '}
                    Tap the <strong className="font-semibold">⋮ menu</strong> →{' '}
                    <strong className="font-semibold">
                      Add to Home screen / Install app
                    </strong>
                    .
                  </p>
                  <div className="h-px bg-[#E7E5E0]" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold">iPhone (Safari):</strong>{' '}
                    Tap the <strong className="font-semibold">Share</strong>{' '}
                    button →{' '}
                    <strong className="font-semibold">
                      Add to Home Screen
                    </strong>
                    .
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowInstallHelp(false)}
              className="w-full py-2.5 rounded-xl bg-[#0F5C52] hover:bg-[#0B463E] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {lang === 'tl' ? 'Nakuha ko' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
