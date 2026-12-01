import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ActiveView, SupportedLanguage, CurrentUser } from '../types';
import { TranslationDictionary } from '../data/translations';
import { AdorLogo } from './AdorLogo';
import { Sun, Moon, KeyRound, Menu, X } from 'lucide-react';
import { getLocalizedRoleName, getLocalizedPersonName } from '../data/dashboardLocalization';

interface NavbarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  language: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  pendingCounts: {
    parent: number;
    tutor: number;
    admin: number;
  };
  currentUser: CurrentUser;
  onOpenSignIn: (role?: 'parent' | 'tutor' | 'admin') => void;
  onOpenSignUp: (role?: 'parent' | 'tutor') => void;
  onSignOut: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  hasPendingReset?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onSelectView,
  language,
  onSelectLanguage,
  t,
  pendingCounts,
  currentUser,
  onOpenSignIn,
  onOpenSignUp,
  onSignOut,
  theme,
  onToggleTheme,
  hasPendingReset,
}) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setLangDropdownOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const languageOptions: { code: SupportedLanguage; label: string; flag: string }[] = [
    { code: 'en', label: t.langEnglish, flag: '🇺🇸' },
    { code: 'am', label: t.langAmharic, flag: '🇪🇹' },
    { code: 'om', label: t.langOromo, flag: '🇪🇹' },
    { code: 'ti', label: t.langTigrinya, flag: '🇪🇹' },
    { code: 'so', label: t.langSomali, flag: '🇸🇴' },
    { code: 'ar', label: t.langArabic, flag: '🇸🇦' },
    { code: 'fr', label: t.langFrench, flag: '🇫🇷' },
    { code: 'es', label: t.langSpanish, flag: '🇪🇸' },
    { code: 'de', label: t.langGerman, flag: '🇩🇪' },
    { code: 'zh', label: t.langChinese, flag: '🇨🇳' },
    { code: 'sw', label: t.langSwahili, flag: '🇹🇿' },
  ];

  const currentLangOption = languageOptions.find(l => l.code === language) || languageOptions[0];

  const handleMobileNavAnchor = (sectionHash?: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'website') {
      onSelectView('website');
    }
    if (!sectionHash && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="ador-navbar-header sticky top-0 z-40 pt-[env(safe-area-inset-top)] bg-white dark:bg-[#004AAD] border-b-2 border-[#004AAD] dark:border-white shadow-xs transition-colors w-full max-w-full text-[#004AAD] dark:text-white"
    >
      {/* Responsive Header Bar:
          Left: Stacked Two-Line Brand Logo ("Ador Tutorial" / "Center")
          Right: Role/Sign-In pill, Theme toggle, Language selector dropdown, and Hamburger drawer button — all safely contained within viewport margins. */}
      <div className="w-full max-w-full bg-white dark:bg-[#004AAD] transition-colors text-[#004AAD] dark:text-white">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2.5 min-h-14 md:min-h-16 py-2 px-2.5 sm:px-4">
          {/* Brand Logo & Stacked Two-Line Wordmark — Anchored Left with shrink-0 */}
          <div
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectView('website');
              if (typeof window !== 'undefined') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center cursor-pointer group shrink-0 relative z-10 active:opacity-75 transition-opacity"
            title="Ador Tutorial Center Home"
          >
            <AdorLogo size="md" variant="horizontal" />
          </div>

          {/* Right Utility Controls (Visible on Mobile & Desktop within safe margins) */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0 min-w-0 relative z-10">
            {currentUser.role === 'guest' ? (
              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <button
                  id="unified-nav-signin-btn"
                  type="button"
                  onClick={() => onOpenSignIn()}
                  className="px-2 sm:px-3.5 h-8 sm:h-9 rounded-xl bg-[#004AAD] dark:bg-white hover:bg-[#003882] dark:hover:bg-slate-100 text-white dark:text-[#004AAD] font-bold text-[11px] sm:text-xs transition-colors border-2 border-[#004AAD] dark:border-white cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap active:opacity-75 shadow-xs shrink-0"
                  title={t.signIn || 'Sign In'}
                  aria-label={t.signIn || 'Sign In'}
                >
                  <span>{t.signIn || 'Sign In'}</span>
                </button>

                {hasPendingReset && (
                  <button
                    id="nav-resume-reset-btn"
                    type="button"
                    onClick={() => onOpenSignIn()}
                    className="hidden sm:flex ador-white-btn px-2.5 h-9 rounded-xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-black text-xs transition-colors shadow-xs cursor-pointer items-center gap-1 border-2 border-[#004AAD] dark:border-white active:opacity-75 shrink-0"
                    title="Resume Password Reset • Enter Code"
                  >
                    <span className="inline-flex items-center"><KeyRound className="w-3.5 h-3.5 text-current" /></span>
                    <span className="hidden lg:inline">Resume Reset</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 sm:gap-2 shrink-0 w-fit rounded-full">
                <button
                  type="button"
                  onClick={() =>
                    onSelectView(
                      currentUser.role === 'admin'
                        ? 'admin'
                        : currentUser.role === 'tutor'
                        ? 'tutor'
                        : 'parent'
                    )
                  }
                  className="inline-flex items-center justify-center px-2.5 sm:px-3.5 h-8 sm:h-9 rounded-full text-[11px] sm:text-xs font-bold bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-2 border-[#004AAD] dark:border-white cursor-pointer whitespace-nowrap active:opacity-75 shrink-0 max-w-[96px] sm:max-w-none truncate"
                >
                  <span>{getLocalizedRoleName(currentUser.role, language)}</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="hidden md:inline-flex items-center justify-center px-3 h-9 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white cursor-pointer whitespace-nowrap active:opacity-75 shrink-0"
                  title="Switch or Sign Out"
                >
                  <span>{t.switchOrSignOut}</span>
                </button>
              </div>
            )}

            {/* Theme Switch Toggle (Visible on Mobile & Desktop) */}
            <button
              id="theme-toggle-btn"
              type="button"
              onClick={onToggleTheme}
              className="ador-nav-control-btn w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-white text-[#004AAD] dark:text-white hover:text-white dark:hover:text-[#004AAD] border-2 border-[#004AAD] dark:border-white transition-colors shadow-2xs flex items-center justify-center cursor-pointer active:opacity-75 shrink-0"
              title={theme === 'dark' ? 'Dark Mode (Active)' : 'Light Mode (Active)'}
              aria-label="Toggle theme mode"
            >
              <span className={theme === 'dark' ? 'inline-flex items-center justify-center' : 'hidden'}>
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-current transition-transform duration-200 hover:-rotate-12" />
              </span>
              <span className={theme !== 'dark' ? 'inline-flex items-center justify-center' : 'hidden'}>
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-current transition-transform duration-200 hover:rotate-45" />
              </span>
            </button>

            {/* Language Selector Dropdown (Visible on Mobile & Desktop) */}
            <div className="relative shrink-0 z-20" ref={dropdownRef}>
              <button
                id="language-select-btn"
                type="button"
                onClick={() => setLangDropdownOpen(prev => !prev)}
                className="ador-nav-control-btn px-1.5 sm:px-3 h-8 sm:h-9 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white hover:bg-[#004AAD] dark:hover:bg-white hover:text-white dark:hover:text-[#004AAD] text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-2xs cursor-pointer active:opacity-75 shrink-0"
                title="Select Platform Language"
                aria-expanded={langDropdownOpen}
              >
                <span>{currentLangOption.flag}</span>
                <span className="inline sm:hidden uppercase">{currentLangOption.code}</span>
                <span className="hidden sm:inline-block truncate max-w-[100px]">{currentLangOption.label}</span>
                <span className="text-[9px] sm:text-[10px]">▼</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-60 sm:w-64 max-h-96 overflow-y-auto rounded-2xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white shadow-xl py-1.5 z-50 animate-fade-in text-[#004AAD] dark:text-white">
                  <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#004AAD] dark:text-white border-b border-[#004AAD] dark:border-white mb-1 flex items-center justify-between">
                    <span>{t.activeLanguageLabel} (11 Languages)</span>
                    <span className="text-[10px] lowercase font-semibold text-[#004AAD] dark:text-white">global</span>
                  </div>
                  {languageOptions.map(opt => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        onSelectLanguage(opt.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer active:opacity-75 ${
                        language === opt.code
                          ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] shadow-xs'
                          : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{opt.flag}</span>
                        <span className="font-bold">{opt.label}</span>
                      </div>
                      <span className={language === opt.code ? 'font-extrabold inline' : 'hidden'}>✓</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Unified Hamburger Menu Button (☰ / X) — Safely Contained Within Mobile & Desktop Margins */}
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              onClick={() => {
                setLangDropdownOpen(false);
                setMobileMenuOpen(prev => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="ador-mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-white text-[#004AAD] dark:text-white hover:text-white dark:hover:text-[#004AAD] border-2 border-[#004AAD] dark:border-white transition-colors shadow-2xs flex items-center justify-center cursor-pointer active:opacity-75 shrink-0 relative z-10"
            >
              <span className={mobileMenuOpen ? 'inline-flex items-center justify-center' : 'hidden'}>
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-current stroke-[2.5]" />
              </span>
              <span className={!mobileMenuOpen ? 'inline-flex items-center justify-center' : 'hidden'}>
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-current stroke-[2.5]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Unified Collapsible Slide-Over / Accordion Navigation Drawer (Desktop & Mobile)
          Strictly adheres to #004AAD and solid #FFFFFF in both Light and Dark modes.
          Persistently mounted in DOM to guarantee zero React DOM removeChild unmounting collisions. */}
      <div
        id="ador-mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } w-full bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-t-2 border-[#004AAD] dark:border-white shadow-xl overflow-x-hidden`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
          {/* Mobile Utility Row (Visible only on < md screens): Theme Switch & Quick Language Selector */}
          <div className="flex md:hidden items-center justify-between gap-2 p-2.5 rounded-2xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#004AAD] dark:text-white uppercase tracking-wider">
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Mobile Drawer Theme Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                className="w-8 h-8 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-white text-[#004AAD] dark:text-white hover:text-white dark:hover:text-[#004AAD] border-2 border-[#004AAD] dark:border-white transition-colors flex items-center justify-center cursor-pointer active:opacity-75"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme mode"
              >
                {theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-current" />
                ) : (
                  <Sun className="w-4 h-4 text-current" />
                )}
              </button>

              {/* Mobile Drawer Language Picker Select */}
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => onSelectLanguage(e.target.value as SupportedLanguage)}
                  className="px-2.5 py-1 text-xs font-bold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white cursor-pointer focus:outline-none"
                  aria-label="Select Platform Language"
                >
                  {languageOptions.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.flag} {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Vertical Navigation Links List */}
          <nav
            aria-label="Mobile Primary Navigation"
            className="flex flex-col rounded-2xl border-2 border-[#004AAD] dark:border-white divide-y-2 divide-[#004AAD] dark:divide-white overflow-hidden bg-white dark:bg-[#004AAD]"
          >
            <button
              type="button"
              onClick={() => handleMobileNavAnchor()}
              className={`w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 ${
                activeView === 'website'
                  ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD]'
                  : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
              }`}
            >
              <span>{t.navOfficialWebsite}</span>
              <span className="text-xs font-extrabold">→</span>
            </button>

            <a
              href="#services"
              onClick={() => handleMobileNavAnchor('#services')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.servicesSectionHeading}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#educational-levels"
              onClick={() => handleMobileNavAnchor('#educational-levels')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.educationalLevelsHeading}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#mission-vision"
              onClick={() => handleMobileNavAnchor('#mission-vision')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{language === 'am' ? 'ተልዕኳችን እና ራዕያችን' : `${t.missionTitle || 'Our Mission'} & ${t.visionTitle || 'Our Vision'}`}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#about-us"
              onClick={() => handleMobileNavAnchor('#about-us')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.navAboutUs}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#jobs"
              onClick={() => handleMobileNavAnchor('#jobs')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.jobBoardHeading}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#register"
              onClick={() => handleMobileNavAnchor('#register')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.registerNowHeading}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#faq"
              onClick={() => handleMobileNavAnchor('#faq')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.faqSectionHeading}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            <a
              href="#contact"
              onClick={() => handleMobileNavAnchor('#contact')}
              className="w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]"
            >
              <span>{t.colContactUs}</span>
              <span className="text-xs font-extrabold">→</span>
            </a>

            {currentUser.role === 'parent' && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectView('parent');
                }}
                className={`w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 ${
                  activeView === 'parent'
                    ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD]'
                    : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
                }`}
              >
                <span>{t.navParentPortal}</span>
                <span className="text-xs font-extrabold">{pendingCounts.parent > 0 ? `(${pendingCounts.parent})` : '→'}</span>
              </button>
            )}

            {currentUser.role === 'tutor' && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectView('tutor');
                }}
                className={`w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 ${
                  activeView === 'tutor'
                    ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD]'
                    : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
                }`}
              >
                <span>{t.navTutorPortal}</span>
                <span className="text-xs font-extrabold">{pendingCounts.tutor > 0 ? `(${pendingCounts.tutor})` : '→'}</span>
              </button>
            )}

            {currentUser.role === 'admin' && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectView('admin');
                }}
                className={`w-full py-3 px-4 text-left text-[15px] font-bold flex items-center justify-between transition-colors cursor-pointer active:opacity-75 ${
                  activeView === 'admin'
                    ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD]'
                    : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
                }`}
              >
                <span>{t.navAdminHub}</span>
                <span className="text-xs font-extrabold">{pendingCounts.admin > 0 ? `(${pendingCounts.admin})` : '→'}</span>
              </button>
            )}
          </nav>

          {/* Full-Width Mobile Authentication Action Buttons */}
          {currentUser.role === 'guest' ? (
            <div className="flex flex-col gap-2.5 pt-1">
              {hasPendingReset && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSignIn();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer active:opacity-75"
                >
                  <span className="inline-flex items-center"><KeyRound className="w-4 h-4 text-current" /></span>
                  <span>Resume Password Reset</span>
                </button>
              )}

              <button
                id="mobile-drawer-signin-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="w-full py-3 px-4 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-white text-[#004AAD] dark:text-white hover:text-white dark:hover:text-[#004AAD] border-2 border-[#004AAD] dark:border-white font-bold text-[15px] text-center transition-colors cursor-pointer active:opacity-75"
              >
                <span>{t.signIn || 'Sign In'}</span>
              </button>

              <button
                id="mobile-drawer-signup-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignUp();
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-2 border-[#004AAD] dark:border-white font-bold text-[15px] text-center transition-colors cursor-pointer active:opacity-75"
              >
                <span>{t.signUp || 'Sign Up'}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5 pt-1">
              <div className="w-full py-2.5 px-4 rounded-full bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white font-bold text-xs uppercase tracking-wider text-center">
                <span>{getLocalizedRoleName(currentUser.role, language)}: {getLocalizedPersonName(currentUser.name, language)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignOut();
                }}
                className="w-full py-3 px-4 rounded-full bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-2 border-[#004AAD] dark:border-white font-bold text-[15px] text-center transition-colors cursor-pointer active:opacity-75"
              >
                <span>{t.switchOrSignOut}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Centered Floating Role & Sign-Out Action Bar — Full-width fixed bottom flex container across desktop, tablet, and mobile */}
      {currentUser.role !== 'guest' && (() => {
        const floatingSwitchBar = (
          <div
            id="sticky-account-pill-wrapper"
            className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none px-3"
          >
            <div
              id="sticky-account-pill-toolbar"
              className="pointer-events-auto inline-flex items-center justify-center rounded-full gap-1.5 sm:gap-2 max-w-full px-3 py-1.5 bg-[#004AAD] text-white border-2 border-white shadow-2xl overflow-hidden"
            >
              <span className="text-[11px] sm:text-xs px-2.5 py-1 whitespace-nowrap rounded-full font-bold uppercase tracking-wider bg-white text-[#004AAD] border border-white shrink-0 inline-flex items-center justify-center">
                {getLocalizedRoleName(currentUser.role, language)}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-bold text-white max-w-[140px] truncate shrink-0">
                {getLocalizedPersonName(currentUser.name, language)}
              </span>
              {activeView !== 'website' ? (
                <button
                  type="button"
                  onClick={() => onSelectView('website')}
                  className="text-[11px] sm:text-xs px-2.5 py-1 whitespace-nowrap rounded-full font-bold bg-white text-[#004AAD] border border-white transition-colors cursor-pointer active:opacity-75 inline-flex items-center justify-center shrink-0"
                >
                  <span className="text-[#004AAD] font-bold">{t.navOfficialWebsite || 'Website'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectView(currentUser.role === 'admin' ? 'admin' : currentUser.role === 'tutor' ? 'tutor' : 'parent')}
                  className="text-[11px] sm:text-xs px-2.5 py-1 whitespace-nowrap rounded-full font-bold bg-white text-[#004AAD] border border-white transition-colors cursor-pointer active:opacity-75 inline-flex items-center justify-center shrink-0"
                >
                  <span className="text-[#004AAD] font-bold">{t.navDashboard || 'Dashboard'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onSignOut}
                className="text-[11px] sm:text-xs px-2.5 py-1 whitespace-nowrap rounded-full font-bold bg-white text-[#004AAD] border-2 border-white transition-colors cursor-pointer active:opacity-75 inline-flex items-center justify-center shrink-0 shadow-xs"
                title={t.switchOrSignOut || 'Switch Profile / Sign Out'}
              >
                <span className="text-[#004AAD] font-bold">{t.switchOrSignOut || 'Sign Out'}</span>
              </button>
            </div>
          </div>
        );
        return typeof document !== 'undefined' && document.body
          ? createPortal(floatingSwitchBar, document.body)
          : floatingSwitchBar;
      })()}
    </header>
  );
};
