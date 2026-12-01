import React, { useState, useMemo, useEffect, useRef } from 'react';
import { TutoringJob, JobApplication, EducationalLevelItem, SupportedLanguage, CurrentUser } from '../types';
import { TranslationDictionary } from '../data/translations';
import { 
  EDUCATIONAL_LEVELS, 
  OFFICIAL_FAQS, 
  TESTIMONIALS, 
  OFFICIAL_SOCIAL_LINKS 
} from '../data/educationalData';
import { getLocalizedEducationalLevels } from '../data/localizedEducationalLevels';
import { getLocalizedTestimonials, LocalizedTestimonial } from '../data/localizedTestimonials';
import { getSectionTranslations, getActivePlacementsLabel } from '../data/multilingualSections';
import { getLocalizedJob, getJobCardTranslations, getPerCompanyScale } from '../data/localizedJobs';
import {
  getLocalizedProgramChips,
  getLocalizedOurJourney,
  getLocalizedHowWeDoIt,
  getLocalizedPersonName,
  getLocalizedSubject,
  getLocalizedLocation,
  getLocalizedGrade,
  getLocalizedCurriculum,
} from '../data/dashboardLocalization';
import { getDashboardCardTranslations } from '../data/dashboardCardTranslations';
import { getJobCanonicalPath } from '../utils/seoAndRouting';
import { formatShortJobId } from '../utils/idGenerator';
import { AdorLogo } from './AdorLogo';
import { EducationalLevelModal } from './EducationalLevelModal';
import { ScrollAnimation } from './ScrollAnimation';
import { TelegramIcon, WhatsAppIcon, SocialMediaIcon, GoldenStar, GoldenStarGroup } from './BrandIcons';
import { 
  Lock, 
  Laptop, 
  Languages, 
  BookOpen, 
  HeartHandshake, 
  CheckCircle2, 
  Code2,
  UserPlus,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  Phone
} from 'lucide-react';

interface PublicWebsiteProps {
  jobs: TutoringJob[];
  applications?: JobApplication[];
  t: TranslationDictionary;
  language?: SupportedLanguage;
  currentUser?: CurrentUser;
  showToast?: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
  onNavigateToPortal: (role: 'parent' | 'tutor' | 'admin') => void;
  onApplyJob: (job: TutoringJob) => void;
  onOpenParentRegistration: () => void;
  onOpenTutorRegistration: () => void;
  onOpenSignUp?: () => void;
  onOpenAdminSignIn?: () => void;
  onOpenAdminSignUp?: () => void;
}

interface BentoEducationalLevelCardProps {
  level: EducationalLevelItem;
  idx: number;
  readMoreLabel: string;
  requestTutorLabel: string;
  onReadMore: (level: EducationalLevelItem) => void;
  onRequestTutor: () => void;
}

const BentoEducationalLevelCard: React.FC<BentoEducationalLevelCardProps> = ({
  level,
  idx,
  readMoreLabel,
  requestTutorLabel,
  onReadMore,
  onRequestTutor,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<{
    rotateX: number;
    rotateY: number;
    glareX: number;
    glareY: number;
    isHovered: boolean;
  }>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  // Bento Grid span pattern: first 2 cards span 6 cols on 12-col desktop grid; next 3 span 4 cols; remaining alternate 6/6
  const totalPatternIdx = idx % 5;
  const bentoSpanClass =
    totalPatternIdx === 0 || totalPatternIdx === 1
      ? 'md:col-span-3 lg:col-span-6'
      : 'md:col-span-3 lg:col-span-4';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((offsetY - centerY) / centerY) * -7.5;
    const rotateY = ((offsetX - centerX) / centerX) * 7.5;
    const glareX = (offsetX / rect.width) * 100;
    const glareY = (offsetY / rect.height) * 100;

    setTiltStyle({
      rotateX,
      rotateY,
      glareX,
      glareY,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      isHovered: false,
    });
  };

  return (
    <ScrollAnimation
      animation={idx % 3 === 0 ? 'flip-3d' : idx % 3 === 1 ? 'split-y' : 'multi-up'}
      delay={idx * 65}
      className={`${bentoSpanClass} h-full flex flex-col min-w-0 w-full max-w-full overflow-x-hidden`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tiltStyle.isHovered
            ? `perspective(1100px) rotateX(${tiltStyle.rotateX.toFixed(2)}deg) rotateY(${tiltStyle.rotateY.toFixed(2)}deg) translateY(-6px) scale(1.01)`
            : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
          transition: tiltStyle.isHovered
            ? 'transform 0.12s ease-out, box-shadow 0.25s ease-out'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease-out',
          transformStyle: 'preserve-3d',
        }}
        className="educational-level-card relative rounded-3xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] overflow-hidden shadow-xs hover:shadow-2xl flex flex-col group flex-1 will-change-transform text-[#004AAD] dark:text-white min-w-0 w-full max-w-full"
      >
        {/* Dynamic Cursor Glare Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tiltStyle.isHovered ? 0.16 : 0,
            background: `radial-gradient(circle at ${tiltStyle.glareX}% ${tiltStyle.glareY}%, rgba(56, 189, 248, 0.55), transparent 60%)`,
          }}
        />

        {/* Card Image */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-white dark:bg-[#004AAD] text-white">
          <img
            src={level.image || `/educational-levels/${level.id}.jpg`}
            alt={level.imageAlt || level.title}
            data-prompt={level.dataPrompt || level.title}
            width={400}
            height={256}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover [object-position:center_20%] group-hover:scale-105 transition-transform duration-500"
            style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            onError={(e) => {
              e.currentTarget.src = `/educational-levels/${level.id}.jpg`;
            }}
          />

          <div className="absolute top-3.5 left-3.5 max-w-[60%] flex items-center gap-2 min-w-0">
            <span className="px-3 py-1 rounded-full bg-[#004AAD] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-white shadow-sm break-words [overflow-wrap:anywhere] max-w-full">
              {level.badge}
            </span>
          </div>

          <div className="ador-white-pill absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white text-xs font-bold text-[#004AAD] border border-[#004AAD] shadow-sm flex items-center gap-1 shrink-0">
            <GoldenStar className="w-3.5 h-3.5" />
            <span>{level.rating.toFixed(1)} / 5.00</span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white min-w-0 w-full max-w-full overflow-x-hidden">
          <div className="space-y-2 min-w-0 w-full max-w-full">
            <div className="flex flex-wrap items-center justify-between gap-1.5 min-w-0 max-w-full">
              <span className="text-xs sm:text-sm font-extrabold text-[#004AAD] dark:text-white uppercase tracking-wider break-words [overflow-wrap:anywhere] min-w-0 max-w-full">
                {level.badge}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#004AAD] text-white border border-white text-[10px] sm:text-xs font-extrabold shrink-0">
                1-on-1 Mastery
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#004AAD] dark:text-white leading-snug transition-colors break-words [overflow-wrap:anywhere] max-w-full">
              {level.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#004AAD] dark:text-white font-medium leading-relaxed line-clamp-2 break-words [overflow-wrap:anywhere] max-w-full">
              {level.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-1.5 min-w-0 max-w-full">
              {(level.subjects || []).slice(0, 4).map((s) => (
                <span
                  key={s}
                  className="ador-white-pill px-2.5 py-0.5 rounded-lg bg-white text-[#004AAD] border border-[#004AAD] text-xs font-extrabold break-words [overflow-wrap:anywhere] max-w-full min-w-0"
                >
                  {s}
                </span>
              ))}
              {(level.subjects || []).length > 4 && (
                <span className="px-2 py-0.5 rounded-lg bg-[#004AAD] text-white border border-white text-xs font-bold shrink-0">
                  +{(level.subjects || []).length - 4}
                </span>
              )}
            </div>
          </div>

          <div className="pt-3.5 border-t border-[#004AAD] dark:border-white flex items-center justify-between gap-2 min-w-0 max-w-full">
            <button
              type="button"
              onClick={() => onReadMore(level)}
              className="ador-white-btn px-3 py-1.5 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white font-extrabold text-xs sm:text-sm transition-all flex items-center gap-1 cursor-pointer max-w-full min-w-0"
            >
              <span className="break-words [overflow-wrap:anywhere]">{readMoreLabel}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#004AAD] dark:text-white shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </ScrollAnimation>
  );
};

const HeroSlideRightHeadline: React.FC<{ text: string }> = ({ text }) => {
  return (
    <h1
      className="hero-main-title hero-slide-in-right text-xl sm:text-3xl lg:text-5xl font-black tracking-tight leading-[1.15] text-[#004AAD] text-left text-balance dark:text-white break-words [overflow-wrap:anywhere] max-w-full"
      style={{
        fontFamily: "'Poppins', sans-serif",
        color: '#FFFFFF',
      }}
    >
      {text}
    </h1>
  );
};

const SplitMissionVisionCanvas: React.FC<{
  principlesLabel: string;
  longTermGoalLabel: string;
  missionTitle: string;
  missionBody: string;
  visionTitle: string;
  visionBody: string;
}> = ({
  principlesLabel,
  longTermGoalLabel,
  missionTitle,
  missionBody,
  visionTitle,
  visionBody,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 relative w-full max-w-full overflow-x-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Left Page: Our Mission unfolding outward from center spine */}
      <div
        className={`mission-book-left ${
          isOpen ? 'is-open' : 'is-closed'
        } p-6 sm:p-8 rounded-3xl bg-[#004AAD] text-white space-y-3 border-2 border-[#004AAD] dark:border-white relative overflow-hidden min-w-0 w-full max-w-full`}
      >
        <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block break-words [overflow-wrap:anywhere]">
          {principlesLabel}
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-white break-words [overflow-wrap:anywhere]">{missionTitle}</h3>
        <p className="text-xs sm:text-sm text-white leading-relaxed break-words [overflow-wrap:anywhere]">{missionBody}</p>
      </div>

      {/* Right Page: Our Vision unfolding outward from center spine */}
      <div
        className={`vision-book-right ${
          isOpen ? 'is-open' : 'is-closed'
        } p-6 sm:p-8 rounded-3xl bg-[#004AAD] text-white space-y-3 border-2 border-[#004AAD] dark:border-white relative overflow-hidden min-w-0 w-full max-w-full`}
        style={{ transitionDelay: '75ms' }}
      >
        <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block break-words [overflow-wrap:anywhere]">
          {longTermGoalLabel}
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-white break-words [overflow-wrap:anywhere]">{visionTitle}</h3>
        <p className="text-xs sm:text-sm text-white leading-relaxed break-words [overflow-wrap:anywhere]">{visionBody}</p>
      </div>
    </div>
  );
};

const OperationalStandardSunburstRays: React.FC<{
  howWeDoIt: ReturnType<typeof getLocalizedHowWeDoIt>;
}> = ({ howWeDoIt }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sunburstTriggered, setSunburstTriggered] = useState(false);

  // Sunburst Radial Ray Emergence when section enters viewport (one-shot to prevent scroll oscillation)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSunburstTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Center-out radial trajectory offsets so all 5 cards originate from the shared central focal point (x: 0, y: 0, scale: 0.3, opacity: 0)
  // and burst outward along radial rays to settle into their final grid coordinates (scale: 1, opacity: 1)
  const radialCenterOrigins = [
    { offsetX: '105%', offsetY: '52%' },   // Card 01 (Top-Left -> bursts from center to top-left)
    { offsetX: '0%', offsetY: '52%' },     // Card 02 (Top-Center -> bursts from center upward)
    { offsetX: '-105%', offsetY: '52%' },  // Card 03 (Top-Right -> bursts from center to top-right)
    { offsetX: '52%', offsetY: '-52%' },   // Card 04 (Bottom-Left -> bursts from center to bottom-left)
    { offsetX: '-52%', offsetY: '-52%' },  // Card 05 (Bottom-Right -> bursts from center to bottom-right)
  ];

  const pillarsToRender = howWeDoIt.pillars.slice(0, 5);

  return (
    <div
      ref={sectionRef}
      className="relative p-5 sm:p-10 rounded-3xl bg-white text-[#004AAD] border-2 border-[#004AAD] space-y-8 overflow-hidden overflow-x-hidden w-full max-w-full"
    >
      {/* Subtle Sunburst Radial Ray Rings Originating from Center Focal Point */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-15"
      >
        <div
          className={`w-[540px] h-[540px] rounded-full border border-dashed border-[#004AAD] transition-transform duration-700 ${
            sunburstTriggered ? 'scale-100 opacity-100' : 'scale-25 opacity-0'
          }`}
        />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2 min-w-0">
        <span className="px-3 py-1 rounded-full bg-[#004AAD] text-white text-xs sm:text-sm font-black uppercase tracking-wider inline-block break-words [overflow-wrap:anywhere] max-w-full">
          {howWeDoIt.tag}
        </span>
        <h3 className="text-xl sm:text-3xl font-black text-[#004AAD] break-words [overflow-wrap:anywhere]">
          {howWeDoIt.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#004AAD] font-medium leading-relaxed break-words [overflow-wrap:anywhere]">
          {howWeDoIt.desc}
        </p>
      </div>

      {/* Cards 01–05: Sun's Ray Center-Out Radial Emergence (scale: 0.3, x: 0, y: 0, opacity: 0 -> scale: 1, opacity: 1 with energetic spring curve) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 w-full max-w-full">
        {pillarsToRender.map((pillar, idx) => {
          const isSelected = idx === activeIndex;
          const origin = radialCenterOrigins[idx % radialCenterOrigins.length];
          return (
            <div
              key={pillar.num}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              style={{
                transformOrigin: 'center center',
                transform: sunburstTriggered
                  ? isSelected
                    ? 'translate3d(0px, -3px, 0px) scale(1.01)'
                    : 'translate3d(0px, 0px, 0px) scale(1)'
                  : `translate3d(${origin.offsetX}, ${origin.offsetY}, 0px) scale(0.3)`,
                opacity: sunburstTriggered ? 1 : 0,
                transition: `transform 0.76s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 65}ms, opacity 0.45s ease-out ${idx * 65}ms`,
              }}
              className={`p-5 rounded-2xl cursor-pointer space-y-2.5 bg-white text-[#004AAD] will-change-transform min-w-0 w-full max-w-full overflow-x-hidden ${
                isSelected
                  ? 'border-2 border-[#004AAD]'
                  : 'border border-[#004AAD]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 min-w-0 max-w-full">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs border border-[#004AAD] transition-colors duration-200 shrink-0 ${
                    isSelected
                      ? 'bg-[#004AAD] text-white'
                      : 'bg-white text-[#004AAD]'
                  }`}
                >
                  {pillar.num}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider border border-[#004AAD] transition-colors duration-200 text-right break-words [overflow-wrap:anywhere] max-w-full ${
                    isSelected
                      ? 'bg-[#004AAD] text-white'
                      : 'bg-white text-[#004AAD]'
                  }`}
                >
                  {pillar.badge}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-black text-[#004AAD] break-words [overflow-wrap:anywhere]">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#004AAD] leading-relaxed font-medium break-words [overflow-wrap:anywhere]">
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface CoreValuePrismItem {
  num: string;
  title: string;
  desc: string;
}

const CORE_PILLAR_LABELS: Record<SupportedLanguage, string> = {
  en: 'Core Pillar',
  am: 'መሰረታዊ ምሰሶ',
  om: 'Utubaa Bu’uuraa',
  ti: 'መሰረታዊ ዓንድ',
  so: 'Tiirka Aasaasiga',
  ar: 'ركيزة أساسية',
  fr: 'Pilier Fondamental',
  es: 'Pilar Fundamental',
  de: 'Grundpfeiler',
  zh: '核心支柱',
  sw: 'Nguzo Kuu',
};

const stripDuplicateLeadingNumber = (rawTitle: string): string => {
  return String(rawTitle || '').replace(/^\s*0?[1-6][\s.\-–—:·•]*/u, '').trim();
};

const CoreValuesBentoPrismGrid: React.FC<{
  badgeLabel: string;
  heading: string;
  subheading: string;
  values: CoreValuePrismItem[];
  language?: SupportedLanguage;
}> = ({ badgeLabel, heading, subheading, values, language = 'en' }) => {
  const corePillarBadgeText = CORE_PILLAR_LABELS[language] || CORE_PILLAR_LABELS.en;
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [cardTilts, setCardTilts] = useState<
    Record<string, { rx: number; ry: number; gx: number; gy: number; active: boolean }>
  >({});
  const gridRafRef = useRef<number | null>(null);
  const cardRafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (gridRafRef.current !== null) cancelAnimationFrame(gridRafRef.current);
      if (cardRafRef.current !== null) cancelAnimationFrame(cardRafRef.current);
    };
  }, []);

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gridRef.current || gridRafRef.current !== null) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    gridRafRef.current = requestAnimationFrame(() => {
      gridRafRef.current = null;
      if (!gridRef.current) return;
      const rect = gridRef.current.getBoundingClientRect();
      setSpotlight({
        x: clientX - rect.left,
        y: clientY - rect.top,
        active: true,
      });
    });
  };

  const handleGridMouseLeave = () => {
    if (gridRafRef.current !== null) {
      cancelAnimationFrame(gridRafRef.current);
      gridRafRef.current = null;
    }
    setSpotlight((prev) => (prev.active ? { ...prev, active: false } : prev));
  };

  const handleCardMouseMove = (num: string, e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRafRef.current !== null) return;
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    cardRafRef.current = requestAnimationFrame(() => {
      cardRafRef.current = null;
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ox = clientX - rect.left;
      const oy = clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((oy - cy) / cy) * -8;
      const ry = ((ox - cx) / cx) * 8;
      setCardTilts((prev) => ({
        ...prev,
        [num]: {
          rx,
          ry,
          gx: (ox / rect.width) * 100,
          gy: (oy / rect.height) * 100,
          active: true,
        },
      }));
    });
  };

  const handleCardMouseLeave = (num: string) => {
    if (cardRafRef.current !== null) {
      cancelAnimationFrame(cardRafRef.current);
      cardRafRef.current = null;
    }
    setCardTilts((prev) => ({
      ...prev,
      [num]: { rx: 0, ry: 0, gx: 50, gy: 50, active: false },
    }));
  };

  return (
    <div className="space-y-6 w-full max-w-full overflow-x-hidden">
      <div className="text-center max-w-xl mx-auto space-y-1 min-w-0">
        <span className="text-xs sm:text-sm font-bold text-[#004AAD] uppercase tracking-wider block dark:text-white break-words [overflow-wrap:anywhere]">
          {badgeLabel}
        </span>
        <h3 className="text-xl sm:text-3xl font-black text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere]">
          {heading}
        </h3>
        <p className="text-xs sm:text-sm text-[#004AAD] font-medium dark:text-white break-words [overflow-wrap:anywhere]">{subheading}</p>
      </div>

      {/* Strict 2 x 3 Core Values Grid (2 Cards per Row across 3 Equal Rows on Tablet & Desktop) */}
      <div
        ref={gridRef}
        onMouseMove={handleGridMouseMove}
        onMouseLeave={handleGridMouseLeave}
        className="relative grid grid-cols-1 md:grid-cols-2 gap-6 p-1 sm:p-2 rounded-3xl items-stretch w-full max-w-full overflow-x-hidden"
      >
        {/* Ambient #004AAD Radiant Gradient Spotlight Following Mouse Across Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 z-0"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 74, 173, 0.24), transparent 75%)`,
          }}
        />

        {values.slice(0, 6).map((v, idx) => {
          const tilt = cardTilts[v.num] || { rx: 0, ry: 0, gx: 50, gy: 50, active: false };

          return (
            <div
              key={v.num}
              onMouseMove={(e) => handleCardMouseMove(v.num, e)}
              onMouseLeave={() => handleCardMouseLeave(v.num)}
              style={{
                animationDelay: `${idx * 80}ms`,
                transform: tilt.active
                  ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
                      2
                    )}deg) translate3d(0, -4px, 6px)`
                  : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
                transition: tilt.active
                  ? 'transform 0.1s ease-out, box-shadow 0.25s ease, border-color 0.25s ease'
                  : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease, border-color 0.45s ease',
                boxShadow: tilt.active
                  ? '0 16px 36px rgba(0, 74, 173, 0.22), 0 0 20px rgba(0, 74, 173, 0.28)'
                  : undefined,
              }}
              className={`${
                inView ? 'bento-prism-card-enter' : 'opacity-0'
              } relative z-10 h-full flex flex-col justify-between p-5 sm:p-7 rounded-3xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white shadow-xs group overflow-hidden overflow-x-hidden will-change-transform min-w-0 w-full max-w-full`}
            >
              <div className="space-y-3 min-w-0 max-w-full">
                <div className="relative z-10 flex items-center justify-between gap-2 min-w-0 max-w-full">
                  <span className="text-xs font-black text-white dark:text-[#004AAD] px-3 py-1 rounded-lg bg-[#004AAD] dark:bg-white shadow-xs shrink-0">
                    {v.num}
                  </span>
                  <span className="text-xs font-black text-[#004AAD] dark:text-white uppercase tracking-wider break-words [overflow-wrap:anywhere] max-w-[75%] text-right min-w-0">
                    {corePillarBadgeText}
                  </span>
                </div>
                <h4 className="relative z-10 font-extrabold text-[#004AAD] dark:text-white text-base sm:text-lg leading-snug break-words [overflow-wrap:anywhere]">
                  {stripDuplicateLeadingNumber(v.title)}
                </h4>
              </div>
              <p className="relative z-10 text-xs sm:text-sm text-[#004AAD] dark:text-white font-medium leading-relaxed pt-3 break-words [overflow-wrap:anywhere]">
                {v.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface ScrollDrivenJourneyTimelineProps {
  journey: ReturnType<typeof getLocalizedOurJourney>;
}

const ScrollDrivenJourneyTimeline: React.FC<ScrollDrivenJourneyTimelineProps> = ({ journey }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const defaultFallbackCopy: Record<
    string,
    { title: string; subtitle: string; desc: string; metrics: string[] }
  > = {
    '2020': {
      title: 'Initiation & Institutional Inception',
      subtitle: 'Phase 01 • Founding Charter & Pedagogical Architecture',
      desc: 'Founded Ador Tutorial Center in Addis Ababa with a rigorous 5-stage educator vetting protocol, diagnostic baseline testing, and individualized 1-on-1 home tutoring syllabi for KG through Grade 12 learners.',
      metrics: ['100% Vetted Tutors', '1-on-1 Home Model', 'Diagnostic Intake'],
    },
    '2021': {
      title: 'Metropolitan & Sub-City Expansion',
      subtitle: 'Phase 02 • City-Wide Residential Coverage',
      desc: 'Extended personalized 1-on-1 home tutoring across all Addis Ababa sub-cities and metropolitan neighborhoods (Bole, CMC, Old Airport, Kazanchis, and Ayat) with dedicated zone academic coordinators.',
      metrics: ['All 11 Sub-Cities', 'Zone Coordinators', 'Rapid 24h Matching'],
    },
    '2022': {
      title: 'Mandated Digital & Hardware Standard',
      subtitle: 'Phase 03 • High-Spec Online Tutoring Infrastructure',
      desc: 'Introduced mandatory hardware and connectivity specifications for all virtual educators—including Core-i series workstations, digital stylus math tablets, noise-isolating HD headsets, and high-speed fiber links.',
      metrics: ['Stylus Whiteboard', 'HD Audio/Video', 'Zero-Latency Lab'],
    },
    '2023': {
      title: 'Consistent Pedagogical Evaluation',
      subtitle: 'Phase 04 • Weekly Audits & 7-Page Monthly Reports',
      desc: 'Implemented structured weekly academic milestone tracking, time-stamped daily attendance verification, and comprehensive 7-page monthly parent evaluation dossiers with direct coordinator follow-up calls.',
      metrics: ['7-Page Dossiers', 'Weekly Audits', 'Parent Sign-Off'],
    },
    '2024': {
      title: 'International & National Curricula Mastery',
      subtitle: 'Phase 05 • Cambridge IGCSE, IB Diploma & Ministry Prep',
      desc: 'Integrated comprehensive Ethiopian National Ministry (Grades 6, 8, and 12 ESSLCE) exam preparation with specialized international curricula coaching for British Cambridge IGCSE, AS/A-Level, IB Diploma, and AP courses.',
      metrics: ['Cambridge IGCSE/IB', 'Grade 12 ESSLCE', 'Past-Paper Drills'],
    },
    '2025': {
      title: 'Regional Academic Coordination Hubs',
      subtitle: 'Phase 06 • Multi-City Academic Operations',
      desc: 'Established dedicated regional academic coordination hubs and vetted educator networks in Hawasa, Bishoftu, Bahir Dar, and Adama to serve families across Ethiopia with uniform institutional quality.',
      metrics: ['5 Major Cities', 'Regional Desks', 'Unified Standards'],
    },
    '2026': {
      title: 'Unbroken Operational Excellence',
      subtitle: 'Phase 07 • Role-Isolated Portals & Full Accountability',
      desc: 'Maintained 5+ consecutive years of unbroken academic leadership powered by 100% verified BSc, MSc, and PhD educators, real-time parent-tutor-admin portals, and our 100% complimentary tutor replacement guarantee.',
      metrics: ['5+ Years Excellence', 'Real-Time Portals', '100% Guarantee'],
    },
  };

  useEffect(() => {
    let rafId: number | null = null;
    const updateScrollFill = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!containerRef.current || !lineFillRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight || 800;
        const startTrigger = viewportHeight * 0.82;
        const totalDistance = rect.height + viewportHeight * 0.35;
        const traveled = startTrigger - rect.top;
        const rawPct = (traveled / Math.max(totalDistance, 1)) * 100;
        const clamped = Math.round(Math.max(8, Math.min(100, rawPct)));
        lineFillRef.current.style.height = `${clamped}%`;
      });
    };

    updateScrollFill();
    window.addEventListener('scroll', updateScrollFill, { passive: true });
    window.addEventListener('resize', updateScrollFill, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollFill);
      window.removeEventListener('resize', updateScrollFill);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let changed = false;
        const updates: Record<string, boolean> = {};
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const year = entry.target.getAttribute('data-year');
            if (year) {
              updates[year] = true;
              changed = true;
              observer.unobserve(entry.target);
            }
          }
        });
        if (changed) {
          setVisibleCards((prev) => ({ ...prev, ...updates }));
        }
      },
      { threshold: 0.12, rootMargin: '20px 0px 20px 0px' }
    );

    Object.values(cardRefs.current).forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [journey.milestones]);

  return (
    <div
      ref={containerRef}
      className="p-5 sm:p-9 rounded-3xl bg-white text-[#004AAD] border-2 border-[#004AAD] shadow-xl space-y-8 relative overflow-hidden overflow-x-hidden w-full max-w-full"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#004AAD] pb-5 relative z-10 min-w-0 max-w-full">
        <div className="min-w-0 max-w-full">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#004AAD] text-white text-xs sm:text-sm font-bold border border-white uppercase tracking-wider mb-2 max-w-full break-words [overflow-wrap:anywhere]">
            <span className="break-words [overflow-wrap:anywhere]">{journey.badge}</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black tracking-tight text-[#004AAD] break-words [overflow-wrap:anywhere]">
            {journey.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#004AAD] max-w-2xl mt-1 leading-relaxed font-medium break-words [overflow-wrap:anywhere]">
            {journey.desc}
          </p>
        </div>
        <div className="shrink-0 text-center p-4 rounded-2xl bg-[#004AAD] text-white border-2 border-white shadow-md max-w-full">
          <span className="text-2xl sm:text-4xl font-black text-white block">2020</span>
          <span className="text-xs font-bold text-white uppercase tracking-wider break-words [overflow-wrap:anywhere]">{journey.yearLabel}</span>
        </div>
      </div>

      {/* Central Vertical Timeline & Alternating Milestone Cards (Strictly #004AAD & White with Harmonized Visual Density) */}
      <div className="relative py-4 w-full max-w-full overflow-x-hidden">
        <div
          aria-hidden="true"
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-white rounded-full text-[#004AAD]"
        />

        <div
          ref={lineFillRef}
          aria-hidden="true"
          className="absolute left-4 md:left-1/2 top-0 w-1.5 -translate-x-1/2 rounded-full bg-[#004AAD] transition-all duration-150 ease-out text-white"
          style={{
            height: '18%',
            backgroundColor: '#004AAD',
            boxShadow: '0 0 16px rgba(0, 74, 173, 0.85)',
          }}
        />

        <div className="space-y-6 relative z-10 w-full max-w-full">
          {journey.milestones.map((milestone, idx) => {
            const yearKey = milestone.year.replace(/\D/g, '').slice(0, 4) || '2020';
            const fallback = defaultFallbackCopy[yearKey] || defaultFallbackCopy['2020'];
            const cardTitle = milestone.title && milestone.title.trim() ? milestone.title : fallback.title;
            const cardSubtitle =
              milestone.subtitle && milestone.subtitle.trim() ? milestone.subtitle : fallback.subtitle;
            const cardDesc =
              milestone.desc && milestone.desc.trim() ? milestone.desc : fallback.desc;
            const cardMetrics =
              milestone.metrics && milestone.metrics.length > 0 ? milestone.metrics : fallback.metrics;
            const isLeft = idx % 2 === 0;
            const isInFocus = !!visibleCards[milestone.year];

            return (
              <div
                key={milestone.year}
                ref={(el) => {
                  cardRefs.current[milestone.year] = el;
                }}
                data-year={milestone.year}
                className={`relative flex flex-col md:flex-row items-start ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } pl-8 sm:pl-10 md:pl-0 w-full max-w-full min-w-0`}
              >
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: '#004AAD',
                    boxShadow: isInFocus
                      ? '0 0 0 4px rgba(0, 74, 173, 0.25), 0 0 16px rgba(0, 74, 173, 0.9)'
                      : '0 0 6px rgba(0, 74, 173, 0.4)',
                  }}
                  className={`absolute left-4 md:left-1/2 top-6 w-4 h-4 -translate-x-1/2 rounded-full border-2 border-[#004AAD] transition-all duration-500 ${
                    isInFocus ? 'scale-125' : 'scale-100 opacity-80'
                  }`}
                />

                <div className={`w-full max-w-full min-w-0 md:w-[46%] ${isLeft ? 'md:pr-8' : 'md:pl-8'} text-left`}>
                  <div
                    className={`timeline-milestone-card ${
                      isInFocus ? 'in-focus' : isLeft ? 'hidden-left' : 'hidden-right'
                    } p-4 sm:p-6 rounded-2xl bg-[#004AAD] text-white border-2 border-white shadow-lg transition-all space-y-3 min-w-0 w-full max-w-full overflow-x-hidden`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white pb-2.5 min-w-0 max-w-full">
                      <div className="flex items-center gap-2.5 min-w-0 max-w-full">
                        <span className="px-3 py-0.5 rounded-full bg-white text-[#004AAD] text-xs sm:text-sm font-black tracking-wide shrink-0">
                          {milestone.year}
                        </span>
                        <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug break-words [overflow-wrap:anywhere] min-w-0">
                          {cardTitle}
                        </h4>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-md bg-[#004AAD] text-white text-xs font-bold uppercase tracking-wider border border-white break-words [overflow-wrap:anywhere] max-w-full">
                        {cardSubtitle}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-white leading-relaxed font-medium break-words [overflow-wrap:anywhere]">
                      {cardDesc}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1 min-w-0 max-w-full">
                      {cardMetrics.map((metricBadge) => (
                        <span
                          key={metricBadge}
                          className="px-2.5 py-0.5 rounded-lg bg-white text-[#004AAD] text-xs font-extrabold tracking-wide break-words [overflow-wrap:anywhere] max-w-full"
                        >
                          ✓ {metricBadge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({
  jobs,
  applications = [],
  t,
  language = 'en',
  currentUser,
  showToast,
  onNavigateToPortal,
  onApplyJob,
  onOpenParentRegistration,
  onOpenTutorRegistration,
  onOpenSignUp,
  onOpenAdminSignIn,
  onOpenAdminSignUp,
}) => {
  const handleStartParentRegistration = () => {
    if (currentUser && currentUser.role === 'tutor') {
      if (showToast) {
        showToast('error', 'You are currently signed in as a Tutor. Tutors cannot register as parents or access parent registration. Please sign out first.', 'Registration Restricted');
      }
      return;
    }
    if (currentUser && currentUser.role === 'parent') {
      if (showToast) {
        showToast('info', 'You already have an active Parent account. Please sign out first if you wish to register a separate account.', 'Already Signed In');
      }
      return;
    }
    if (currentUser && currentUser.role === 'admin') {
      if (showToast) {
        showToast('info', 'You are currently signed in as Administrator. Please sign out first to register.', 'Administrator Session');
      }
      return;
    }
    onOpenParentRegistration();
  };

  const handleStartTutorRegistration = () => {
    if (currentUser && currentUser.role === 'parent') {
      if (showToast) {
        showToast('error', 'You are currently signed in with a Parent account. Parents cannot register as tutors. Please sign out first if you wish to apply as a tutor.', 'Registration Restricted');
      }
      return;
    }
    if (currentUser && currentUser.role === 'tutor') {
      if (showToast) {
        showToast('info', 'You are already registered and signed in as a Tutor. Please sign out first if you wish to submit a new application.', 'Already Signed In');
      }
      return;
    }
    if (currentUser && currentUser.role === 'admin') {
      if (showToast) {
        showToast('info', 'You are currently signed in as Administrator. Please sign out first to register.', 'Administrator Session');
      }
      return;
    }
    onOpenTutorRegistration();
  };
  const sec = getSectionTranslations(language);
  const cardTr = useMemo(() => getDashboardCardTranslations(language), [language]);
  const jobLabels = useMemo(() => getJobCardTranslations(language), [language]);
  const educationalLevels = useMemo(() => getLocalizedEducationalLevels(language), [language]);
  const localizedTestimonials = useMemo(() => getLocalizedTestimonials(language), [language]);
  const journey = useMemo(() => getLocalizedOurJourney(language), [language]);
  const howWeDoIt = useMemo(() => getLocalizedHowWeDoIt(language), [language]);
  // Job Board Search and Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>('all');

  // FAQ Accordion State
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Educational Levels Category Filter & Modal State
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('all');
  const [selectedLevelForModal, setSelectedLevelForModal] = useState<EducationalLevelItem | null>(null);

  // Newsletter Email State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const registerSectionRef = useRef<HTMLElement | null>(null);
  const [registerInView, setRegisterInView] = useState(false);
  const [gridPhase, setGridPhase] = useState<'scattered' | 'gathering' | 'settled'>('scattered');

  useEffect(() => {
    const regEl = registerSectionRef.current;
    if (!regEl) return;
    if (typeof IntersectionObserver === 'undefined') {
      setRegisterInView(true);
      setGridPhase('settled');
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            setRegisterInView(true);
            setGridPhase('gathering');
            const timer = setTimeout(() => {
              setGridPhase('settled');
            }, 1400);
            return () => clearTimeout(timer);
          });
        } else {
          setRegisterInView(false);
          setGridPhase('scattered');
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -20px 0px' }
    );
    obs.observe(regEl);
    return () => obs.disconnect();
  }, []);

  // Auto-scrolling horizontal track for Specialized Services (scrolls automatically when user arrives)
  const servicesScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = servicesScrollRef.current;
    if (!el) return;

    let animationFrameId: number | null = null;
    let scrollDirection = 1;
    let isUserHovering = false;
    let autoScrollActive = false;

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const step = () => {
      animationFrameId = null;
      if (!autoScrollActive || isUserHovering || !el) {
        return;
      }
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 10) {
        el.scrollLeft += scrollDirection * 0.85;
        if (el.scrollLeft >= maxScroll - 2) {
          scrollDirection = -1;
        } else if (el.scrollLeft <= 2) {
          scrollDirection = 1;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    const startLoopIfEligible = () => {
      if (autoScrollActive && !isUserHovering && animationFrameId === null) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    const onMouseEnter = () => {
      isUserHovering = true;
      stopLoop();
    };
    const onMouseLeave = () => {
      isUserHovering = false;
      startLoopIfEligible();
    };
    const onTouchStart = () => {
      isUserHovering = true;
      stopLoop();
    };
    const onTouchEnd = () => {
      isUserHovering = false;
      startLoopIfEligible();
    };

    el.addEventListener('mouseenter', onMouseEnter, { passive: true });
    el.addEventListener('mouseleave', onMouseLeave, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          autoScrollActive = entry.isIntersecting;
          if (autoScrollActive) {
            startLoopIfEligible();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      stopLoop();
      el.removeEventListener('mouseenter', onMouseEnter);
      el.removeEventListener('mouseleave', onMouseLeave);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  const scrollServices = (direction: 'left' | 'right') => {
    if (servicesScrollRef.current) {
      const scrollAmount = servicesScrollRef.current.clientWidth * 0.75;
      servicesScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Extract unique subjects, locations, grades & curriculums for filter dropdowns
  const availableSubjects = useMemo(() => {
    const set = new Set<string>();
    jobs.forEach(j => {
      (j.subject || '').split(/[,&/]/).forEach(s => {
        const trimmed = s.trim();
        if (trimmed) set.add(trimmed);
      });
    });
    return Array.from(set);
  }, [jobs]);

  const availableLocations = useMemo(() => {
    const set = new Set<string>();
    jobs.forEach(j => {
      const locJob = getLocalizedJob(j, language);
      const loc = (locJob.location || j.location || '').split(',')[0].trim();
      if (loc) set.add(loc);
    });
    return Array.from(set);
  }, [jobs, language]);

  const availableGrades = useMemo(() => {
    const set = new Set<string>();
    jobs.forEach(j => {
      const g = (j.grade || '').trim();
      if (g) set.add(g);
    });
    return Array.from(set);
  }, [jobs]);

  const availableCurriculums = useMemo(() => {
    return [
      'Ethiopian National Curriculum',
      'Cambridge IGCSE',
      'International Baccalaureate (IB)',
      'American Curriculum / AP / SAT',
    ];
  }, []);

  // Filtered Jobs (Only display active 'open' jobs on the live public job board; assigned/closed jobs are archived immediately)
  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const seenIds = new Set<string>();
    return jobs.filter(j => {
      if (!j || !j.id || seenIds.has(String(j.id))) return false;
      seenIds.add(String(j.id));
      if (j.isClosed === true || (j.status && j.status !== 'open')) return false;
      const locJob = getLocalizedJob(j, language);
      const combinedText = [
        j.title,
        j.subject,
        j.grade,
        j.location,
        j.description,
        j.requirements,
        j.schedule,
        j.curriculum,
        locJob.title,
        locJob.subject,
        locJob.grade,
        locJob.location,
        locJob.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch = !q || combinedText.includes(q);

      const matchesSubject =
        selectedSubject === 'all' ||
        (j.subject || '').toLowerCase().includes(selectedSubject.toLowerCase()) ||
        (locJob.subject || '').toLowerCase().includes(selectedSubject.toLowerCase()) ||
        combinedText.includes(selectedSubject.toLowerCase());

      const matchesLocation =
        selectedLocation === 'all' ||
        (j.location || '').toLowerCase().includes(selectedLocation.toLowerCase()) ||
        (locJob.location || '').toLowerCase().includes(selectedLocation.toLowerCase());

      const matchesGrade =
        selectedGrade === 'all' ||
        (j.grade || '').toLowerCase().includes(selectedGrade.toLowerCase()) ||
        (locJob.grade || '').toLowerCase().includes(selectedGrade.toLowerCase());

      const inferredCurr = (
        j.curriculum ||
        (combinedText.includes('igcse') || combinedText.includes('cambridge') || combinedText.includes('british')
          ? 'Cambridge IGCSE'
          : combinedText.includes('ib ') || combinedText.includes('baccalaureate')
          ? 'International Baccalaureate (IB)'
          : combinedText.includes('american') || combinedText.includes('sat') || combinedText.includes('ap ')
          ? 'American Curriculum / AP / SAT'
          : 'Ethiopian National Curriculum')
      ).toLowerCase();

      const matchesCurriculum =
        selectedCurriculum === 'all' ||
        (() => {
          const cLower = selectedCurriculum.toLowerCase();
          if (cLower.includes('cambridge') || cLower.includes('igcse')) {
            return inferredCurr.includes('cambridge') || inferredCurr.includes('igcse') || combinedText.includes('cambridge') || combinedText.includes('igcse');
          }
          if (cLower.includes('ib') || cLower.includes('baccalaureate')) {
            return inferredCurr.includes('ib') || inferredCurr.includes('baccalaureate') || combinedText.includes('baccalaureate');
          }
          if (cLower.includes('american') || cLower.includes('sat')) {
            return inferredCurr.includes('american') || combinedText.includes('american') || combinedText.includes('sat') || combinedText.includes('ap ');
          }
          if (cLower.includes('ethiopian') || cLower.includes('national')) {
            return (
              inferredCurr.includes('ethiopian') ||
              inferredCurr.includes('national') ||
              combinedText.includes('ethiopian') ||
              combinedText.includes('national') ||
              combinedText.includes('ministry') ||
              (/grade\s*([1-9]|1[0-2])\b/i.test(combinedText) &&
                !inferredCurr.includes('cambridge') &&
                !inferredCurr.includes('igcse') &&
                !inferredCurr.includes('baccalaureate'))
            );
          }
          return inferredCurr.includes(cLower) || combinedText.includes(cLower);
        })();

      return matchesSearch && matchesSubject && matchesLocation && matchesGrade && matchesCurriculum;
    });
  }, [jobs, applications, searchQuery, selectedSubject, selectedLocation, selectedGrade, selectedCurriculum, language]);

  // Filtered Educational Levels
  const filteredLevels = useMemo(() => {
    if (selectedLevelFilter === 'all') return educationalLevels;
    const filter = selectedLevelFilter.toLowerCase();
    return educationalLevels.filter(l => {
      if (filter === 'foundations') return l.id === 'early-years';
      if (filter === 'ministry') return l.id === 'grade-6-prep' || l.id === 'grade-7-8-prep';
      if (filter === 'secondary') return l.id === 'secondary-9-10';
      if (filter === 'university') return l.id === 'university-prep-11-12';
      if (filter === 'international') return l.id === 'international-curricula';
      return l.badge.toLowerCase().includes(filter);
    });
  }, [educationalLevels, selectedLevelFilter]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  // Helper to retrieve translated FAQ item
  const getFaqQ = (faq: typeof OFFICIAL_FAQS[0]) => {
    const key = faq.questionKey as keyof TranslationDictionary;
    return (t[key] as string) || faq.question;
  };

  const getFaqA = (faq: typeof OFFICIAL_FAQS[0]) => {
    const key = faq.answerKey as keyof TranslationDictionary;
    return (t[key] as string) || faq.answer;
  };

  // Helper to retrieve translated testimonial text
  const getTestimonialText = (item: LocalizedTestimonial | typeof TESTIMONIALS[0]) => {
    if ('quote' in item && item.quote) {
      return item.quote;
    }
    const key = item.textKey as keyof TranslationDictionary;
    return (t[key] as string) || ('text' in item ? (item as any).text : '');
  };

  return (
    <div className="space-y-16 pb-12 w-full max-w-full overflow-x-hidden">
      {/* 1. HERO SECTION: Photographic Subject on the Left & Clean Non-Overlapping Text, Pill Badges & CTA Container */}
      <section 
        id="home"
        ref={heroSectionRef}
        className="hero-fullbleed-banner relative rounded-3xl scroll-mt-24 bg-[#004AAD] text-white flex flex-col md:flex-row md:items-stretch md:min-h-[540px] lg:min-h-[580px] overflow-hidden overflow-x-hidden border-2 border-white dark:border-white gpu-accelerated w-full max-w-full"
      >
        {/* 1. Left Photographic Subject Container (Top on Mobile, Left on Desktop — Zero Text Overlap on Tutor's Face) */}
        <div className="relative w-full h-[270px] sm:h-[330px] md:w-5/12 lg:w-5/12 md:h-auto overflow-hidden shrink-0 z-0 bg-[#004AAD] text-white min-w-0">
          <img
            src="https://images.pexels.com/photos/12902926/pexels-photo-12902926.jpeg?auto=compress&cs=tinysrgb&w=1280&fm=webp"
            srcSet="https://images.pexels.com/photos/12902926/pexels-photo-12902926.jpeg?auto=compress&cs=tinysrgb&w=640&fm=webp 640w, https://images.pexels.com/photos/12902926/pexels-photo-12902926.jpeg?auto=compress&cs=tinysrgb&w=960&fm=webp 960w, https://images.pexels.com/photos/12902926/pexels-photo-12902926.jpeg?auto=compress&cs=tinysrgb&w=1280&fm=webp 1280w"
            sizes="(max-width: 768px) 100vw, 45vw"
            alt="Ador Tutorial Center Certified Educator"
            width={1280}
            height={960}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[center_14%] md:object-[center_18%] block"
          />
          {/* Subtle Bottom Seam Feather on Mobile Only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#004AAD] to-transparent md:hidden"
          />
          {/* Subtle Right Seam Feather on Desktop Only */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#004AAD] to-transparent"
          />
        </div>

        {/* 2. Content, Pill Badges & CTA Container (Below Photo on Mobile, Right Column on Desktop — Never Overlaps Tutor's Face) */}
        <div className="hero-overlay-content relative z-10 w-full max-w-full md:w-7/12 lg:w-7/12 bg-[#004AAD] px-4 sm:px-8 pb-7 pt-4 sm:pb-9 md:py-10 md:px-8 lg:py-12 lg:px-10 flex flex-col justify-center items-start gap-y-3.5 sm:gap-y-4 text-white min-w-0 overflow-x-hidden">
          {/* Pill Badge */}
          <div className="ador-white-pill hero-slide-in-right inline-flex items-center max-w-full min-w-0 px-3 sm:px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white text-xs sm:text-sm font-extrabold border-2 border-white dark:border dark:border-white tracking-wide self-start text-balance break-words [overflow-wrap:anywhere]">
            <span className="break-words [overflow-wrap:anywhere] min-w-0">{t.heroBadge}</span>
          </div>

          {/* Hero Typography Sliding In From the Right */}
          <div className="hero-title-group space-y-2 sm:space-y-2.5 text-left w-full max-w-full min-w-0">
            <HeroSlideRightHeadline text={t.heroMainTitle} />
            <div className="border-t-2 border-white pt-2 min-w-0 max-w-full">
              <h2 
                className="hero-sub-title hero-slide-in-right-delay-1 text-sm sm:text-lg lg:text-xl font-extrabold text-white leading-snug tracking-normal text-left break-words [overflow-wrap:anywhere] max-w-full"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Poppins', sans-serif", color: '#FFFFFF' }}
              >
                {t.heroSecondaryTitle}
              </h2>
            </div>
          </div>

          {/* Hero Tagline / Description */}
          <p 
            className="hero-desc-text hero-slide-in-right-delay-2 text-xs sm:text-sm font-semibold leading-relaxed text-left text-white break-words [overflow-wrap:anywhere] max-w-full"
            style={{ color: '#FFFFFF' }}
          >
            {t.heroSubtitle}
          </p>

          {/* Call-to-Action Buttons */}
          <div className="hero-btn-group hero-slide-in-right-delay-2 flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 pt-1 w-full max-w-full min-w-0">
            <button
              id="hero-request-tutor-btn"
              onClick={handleStartParentRegistration}
              className="hero-action-btn group px-4 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white font-extrabold text-xs sm:text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 border-2 border-white dark:border dark:border-white max-w-full min-w-0"
              title={t.requestTutorBtn || 'Request a Tutor'}
              aria-label={t.requestTutorBtn || 'Request a Tutor'}
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              <span className="break-words [overflow-wrap:anywhere]">{t.requestTutorBtn || 'Request a Tutor'}</span>
            </button>

            <button
              id="hero-apply-educator-btn"
              onClick={handleStartTutorRegistration}
              className="hero-action-btn group px-4 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white font-extrabold text-xs sm:text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 border-2 border-white dark:border dark:border-white max-w-full min-w-0"
              title={t.applyTutorBtn || 'Apply as an Educator'}
              aria-label={t.applyTutorBtn || 'Apply as an Educator'}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span className="break-words [overflow-wrap:anywhere]">{t.applyTutorBtn || 'Apply as an Educator'}</span>
            </button>

            <a
              id="hero-specialized-services-btn"
              href="#services"
              className="hero-action-btn group px-4 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white font-extrabold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 border-2 border-white dark:border dark:border-white max-w-full min-w-0"
              aria-label={t.servicesSectionHeading}
            >
              <span className="break-words [overflow-wrap:anywhere]">{t.servicesSectionHeading}</span>
            </a>
          </div>

          {/* 4 Statistics Metrics (100%, KG - University, 98.4%, 1-on-1) */}
          <div className="hero-stats-bar hero-slide-in-right-delay-3 pt-3.5 border-t-2 border-white grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-xs !text-white w-full max-w-full text-left min-w-0">
            <div className="p-2 sm:p-2.5 rounded-xl border border-white/80 bg-[#004AAD] !text-white min-w-0 max-w-full overflow-hidden">
              <p className="hero-stat-num text-xs sm:text-base lg:text-lg font-black !text-white leading-tight break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>100%</p>
              <p className="hero-stat-desc text-xs sm:text-sm font-bold !text-white mt-0.5 leading-snug break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>{t.statVetted}</p>
            </div>

            <div className="p-2 sm:p-2.5 rounded-xl border border-white/80 bg-[#004AAD] !text-white min-w-0 max-w-full overflow-hidden">
              <p className="hero-stat-num text-xs sm:text-base lg:text-lg font-black !text-white leading-tight break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>KG - University</p>
              <p className="hero-stat-desc text-xs sm:text-sm font-bold !text-white mt-0.5 leading-snug break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>{t.statLevels}</p>
            </div>

            <div className="p-2 sm:p-2.5 rounded-xl border border-white/80 bg-[#004AAD] !text-white min-w-0 max-w-full overflow-hidden">
              <p className="hero-stat-num text-xs sm:text-base lg:text-lg font-black !text-white leading-tight break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>98.4%</p>
              <p className="hero-stat-desc text-xs sm:text-sm font-bold !text-white mt-0.5 leading-snug break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>{t.statRetention || t.statPassRate}</p>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl border-2 border-white bg-[#004AAD] dark:bg-[#004AAD] !text-white shadow-xs min-w-0 max-w-full overflow-hidden">
              <p className="hero-stat-num text-xs sm:text-base lg:text-lg font-black !text-white leading-tight break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>1-on-1</p>
              <p className="hero-stat-desc text-xs sm:text-sm font-bold !text-white mt-0.5 leading-snug break-words [overflow-wrap:anywhere]" style={{ color: '#FFFFFF' }}>{t.statMethod || t.statReports}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIALIZED SERVICES (Automatic Continuous Horizontal Auto-Scroll Marquee & High-Contrast Two-Tone Legibility) */}
      <section id="services" className="space-y-6 scroll-mt-28 animate-multi-up w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#004AAD] dark:border-white pb-5 min-w-0 max-w-full">
          <div className="space-y-1 min-w-0 max-w-full">
            <h2 className="text-xl sm:text-3xl font-black text-[#004AAD] dark:text-white tracking-tight break-words [overflow-wrap:anywhere]">
              {t.servicesSectionHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#004AAD] dark:text-white font-medium max-w-2xl leading-relaxed break-words [overflow-wrap:anywhere]">
              {t.servicesSectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 min-w-0 max-w-full">
            <button
              type="button"
              onClick={() => scrollServices('left')}
              aria-label="Scroll Specialized Services Left"
              className="ador-white-btn w-10 h-10 rounded-xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollServices('right')}
              aria-label="Scroll Specialized Services Right"
              className="ador-white-btn w-10 h-10 rounded-xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={handleStartParentRegistration}
              className="px-4 py-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white font-bold text-xs sm:text-sm transition-colors shadow-xs shrink-0 cursor-pointer border-2 border-white dark:border dark:border-white dark:hover:border-white break-words [overflow-wrap:anywhere]"
            >
              {t.serviceEnrollBtn}
            </button>
          </div>
        </div>

        {/* Continuous Horizontal Auto-Scrolling Marquee Track */}
        <div
          ref={servicesScrollRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-4 pt-1 no-scrollbar select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {[0, 1].map((passIdx) => {
            const techData = getLocalizedProgramChips('tech', language || 'en');
            const langData = getLocalizedProgramChips('lang', language || 'en');
            const ethicsData = getLocalizedProgramChips('ethics', language || 'en');
            return (
              <React.Fragment key={passIdx}>
                {/* Service 1: Computer & Digital Literacy Training */}
                <div className="service-card min-w-[300px] sm:min-w-[360px] md:min-w-[390px] max-w-[390px] shrink-0 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-[#004AAD] border-2 border-white dark:border-white flex items-center justify-center text-white">
                      <img 
                        src="https://www.learning.com/wp-content/uploads/2023/09/Digital-Literacy-Curriculum-blog-1.png" 
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/service-computer.png'; }}
                        alt="Computer & Digital Literacy Training"
                        width={390}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#004AAD] border border-white flex items-center justify-center text-white shrink-0">
                        <Laptop className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#004AAD] text-white border border-white text-[10px] font-bold uppercase tracking-wider inline-block">
                          {t.serviceTagComputer}
                        </span>
                        <h3 className="text-base sm:text-lg font-black text-[#004AAD] dark:text-white mt-1 leading-snug">
                          {t.serviceComputerTitle}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-[#004AAD] dark:text-white font-medium leading-relaxed">
                      {t.serviceComputerDesc}
                    </p>

                    <div className="pt-2 border-t border-[#004AAD] dark:border-white flex flex-wrap gap-1.5">
                      {techData.chips.map(chip => (
                        <span key={chip} className="ador-white-pill px-2.5 py-0.5 rounded bg-white text-[#004AAD] text-[10px] font-extrabold border border-[#004AAD]">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#004AAD] dark:border-white flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[11px] font-bold text-[#004AAD] dark:text-white flex items-center gap-1.5 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD] dark:text-white" />
                      <span>{techData.badge}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleStartParentRegistration}
                      className="ador-white-btn px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white text-xs font-extrabold transition-colors shrink-0 cursor-pointer"
                    >
                      <span>{t.serviceEnrollBtn || techData.enrollBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Service 2: Global Language & Fluency Training */}
                <div className="service-card min-w-[300px] sm:min-w-[360px] md:min-w-[390px] max-w-[390px] shrink-0 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-[#004AAD] border-2 border-white dark:border-white flex items-center justify-center text-white">
                      <img 
                        src="https://languageadvantage.ca/wp-content/uploads/2025/06/Specific-Language-Qualification-%CE%93Co-Code-P.png" 
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/hero-tutor.jpg'; }}
                        alt="Global Language Learning Qualification"
                        width={390}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#004AAD] border border-white flex items-center justify-center text-white shrink-0">
                        <Languages className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#004AAD] text-white border border-white text-[10px] font-bold uppercase tracking-wider inline-block">
                          {t.serviceTagLanguage}
                        </span>
                        <h3 className="text-base sm:text-lg font-black text-[#004AAD] dark:text-white mt-1 leading-snug">
                          {t.serviceLanguageTitle}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-[#004AAD] dark:text-white font-medium leading-relaxed">
                      {t.serviceLanguageDesc}
                    </p>

                    <div className="pt-2 border-t border-[#004AAD] dark:border-white flex flex-wrap gap-1.5">
                      {langData.chips.map(chip => (
                        <span key={chip} className="ador-white-pill px-2.5 py-0.5 rounded bg-white text-[#004AAD] text-[10px] font-extrabold border border-[#004AAD]">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#004AAD] dark:border-white flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[11px] font-bold text-[#004AAD] dark:text-white flex items-center gap-1.5 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD] dark:text-white" />
                      <span>{langData.badge}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleStartParentRegistration}
                      className="ador-white-btn px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white text-xs font-extrabold transition-colors shrink-0 cursor-pointer"
                    >
                      <span>{t.serviceEnrollBtn || langData.enrollBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Service 3: Ethics & Character Building Training */}
                <div className="service-card min-w-[300px] sm:min-w-[360px] md:min-w-[390px] max-w-[390px] shrink-0 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-[#004AAD] border-2 border-white dark:border-white flex items-center justify-center text-white">
                      <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWUZLUE0B9olRW5_cK84ELiP-68Yap3U9tqp73ADPJ2A&s=10" 
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/service-ethics.png'; }}
                        alt="Ethics & Moral Character Development"
                        width={390}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#004AAD] border border-white flex items-center justify-center text-white shrink-0">
                        <HeartHandshake className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#004AAD] text-white border border-white text-[10px] font-bold uppercase tracking-wider inline-block">
                          {t.serviceTagEthics}
                        </span>
                        <h3 className="text-base sm:text-lg font-black text-[#004AAD] dark:text-white mt-1 leading-snug">
                          {t.serviceEthicsTitle}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-[#004AAD] dark:text-white font-medium leading-relaxed">
                      {t.serviceEthicsDesc}
                    </p>

                    <div className="pt-2 border-t border-[#004AAD] dark:border-white flex flex-wrap gap-1.5">
                      {ethicsData.chips.map(chip => (
                        <span key={chip} className="ador-white-pill px-2.5 py-0.5 rounded bg-white text-[#004AAD] text-[10px] font-extrabold border border-[#004AAD]">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#004AAD] dark:border-white flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[11px] font-bold text-[#004AAD] dark:text-white flex items-center gap-1.5 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD] dark:text-white" />
                      <span>{ethicsData.badge}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleStartParentRegistration}
                      className="ador-white-btn px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white text-xs font-extrabold transition-colors shrink-0 cursor-pointer"
                    >
                      <span>{t.serviceEnrollBtn || ethicsData.enrollBtn}</span>
                    </button>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* 3. EDUCATIONAL LEVELS SECTION */}
      <section id="educational-levels" className="space-y-8 scroll-mt-28 w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#004AAD] dark:border-white pb-5 min-w-0 max-w-full">
          <div className="space-y-1 min-w-0 max-w-full">
            <span className="text-xs sm:text-sm font-bold text-[#004AAD] dark:text-white tracking-wider uppercase block break-words [overflow-wrap:anywhere]">
              {t.curriculumPathwaysLabel}
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-[#004AAD] dark:text-white tracking-tight break-words [overflow-wrap:anywhere]">
              {t.educationalLevelsHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#004AAD] dark:text-white font-medium max-w-xl break-words [overflow-wrap:anywhere]">
              {t.educationalLevelsSubtitle}
            </p>
          </div>

          {/* Level Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-xs sm:text-sm text-[#004AAD] dark:text-white max-w-full min-w-0">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'Foundations', label: t.filterEarly },
              { id: 'Ministry', label: t.filterMinistry },
              { id: 'Secondary', label: t.filterSecondary },
              { id: 'University', label: t.filterUniversity },
              { id: 'International', label: t.filterInternational },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedLevelFilter(tab.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer break-words [overflow-wrap:anywhere] max-w-full min-w-0 ${
                  selectedLevelFilter === tab.id
                    ? 'bg-[#004AAD] dark:bg-[#004AAD] text-white dark:text-white border border-white shadow-xs'
                    : 'ador-white-btn bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white hover:bg-[#004AAD] dark:hover:bg-[#004AAD] hover:text-white dark:hover:border-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Bento Matrix with 3D Cursor Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 sm:gap-6 w-full max-w-full overflow-x-hidden">
          {filteredLevels.map((level, idx) => (
            <BentoEducationalLevelCard
              key={`${selectedLevelFilter}-${level.id}`}
              level={level}
              idx={idx}
              readMoreLabel={t.readMoreBtn}
              requestTutorLabel={t.requestTutorLevelBtn}
              onReadMore={(lvl) => setSelectedLevelForModal(lvl)}
              onRequestTutor={handleStartParentRegistration}
            />
          ))}
        </div>
      </section>

      {/* 4. OUR MISSION AND OUR VISION (Split Cinematic Canvas Reveal + Horizontal Shutter Snap + Core Values) */}
      <section id="mission-vision" className="space-y-12 scroll-mt-28 w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#004AAD] pb-5 dark:border-white min-w-0 max-w-full">
          <div className="space-y-1 min-w-0 max-w-full">
            <span className="text-xs sm:text-sm font-bold text-[#004AAD] uppercase tracking-wider block dark:text-white break-words [overflow-wrap:anywhere]">
              {sec.adorPrinciplesLabel || 'Ador Principles & Purpose'}
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-[#004AAD] tracking-tight dark:text-white break-words [overflow-wrap:anywhere]">
              {language === 'am' ? 'ተልዕኳችን እና ራዕያችን' : `${t.missionTitle || 'Our Mission'} & ${t.visionTitle || 'Our Vision'}`}
            </h2>
          </div>
        </div>

        {/* Split Cinematic Canvas Reveal (Book Unfolding Outward from Center with Elastic Spring Physics) */}
        <SplitMissionVisionCanvas
          principlesLabel={sec.adorPrinciplesLabel || 'Ador Principles'}
          longTermGoalLabel={sec.longTermGoalLabel || 'Long-Term Goal'}
          missionTitle={t.missionTitle}
          missionBody={t.missionBody}
          visionTitle={t.visionTitle}
          visionBody={t.visionBody}
        />

        {/* "HOW WE DO IT: THE ADOR OPERATIONAL STANDARD" - Sunburst Radial Ray Emergence */}
        <OperationalStandardSunburstRays howWeDoIt={howWeDoIt} />

        {/* OUR 6 CORE VALUES - Interactive Glowing Bento Prism Grid */}
        <CoreValuesBentoPrismGrid
          badgeLabel={
            sec.ethicalFoundationLabel ||
            (language === 'am'
              ? 'የስነ-ምግባር መሰረት'
              : language === 'om'
              ? "Bu'uura Naamusaa"
              : language === 'ti'
              ? 'መሰረት ስነ-ምግባር'
              : 'Ethical Foundation')
          }
          heading={t.coreValuesHeading}
          subheading={t.coreValuesSubheading}
          language={language}
          values={[
            { num: '01', title: t.val1Title, desc: t.val1Desc },
            { num: '02', title: t.val2Title, desc: t.val2Desc },
            { num: '03', title: t.val3Title, desc: t.val3Desc },
            { num: '04', title: t.val4Title, desc: t.val4Desc },
            { num: '05', title: t.val5Title, desc: t.val5Desc },
            { num: '06', title: t.val6Title, desc: t.val6Desc },
          ]}
        />
      </section>

      {/* 5. ABOUT US / OUR JOURNEY & LEGACY SECTION (#004AAD Brand Background) */}
      <section id="about-us" className="space-y-12 scroll-mt-28 p-6 sm:p-10 lg:p-12 rounded-3xl bg-[#004AAD] text-white shadow-2xl border border-white">

        {/* Scroll-Driven Glowing Timeline (2020 - 2026) with Alternating Blur-to-Sharp Focus Cards */}
        <ScrollDrivenJourneyTimeline journey={journey} />

        {/* Direct Academic Consultation Section - Stacked Call Hotline + Direct Line (100% width) with Telegram & WhatsApp Sub-Row */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#004AAD] text-white border-2 border-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 max-w-full overflow-hidden">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              {t.colContactUs || 'CONTACT US'} &bull; {sec.directConsultationTag || 'DIRECT ACADEMIC CONSULTATION'}
            </span>
            <h4 className="text-base sm:text-lg font-black text-white">
              {t.faqOrCall || 'Speak Directly With Our Academic Coordination Team'}
            </h4>
            <p className="text-xs text-white">
              {sec.directConsultationSubtitle || 'Call directly or connect instantly via your preferred channel.'}
            </p>
          </div>
          <div className="w-full lg:w-[420px] max-w-full overflow-hidden flex flex-col gap-2.5 shrink-0">
            {/* Primary Top Row: Call Hotline Button Spanning Full Width (#004AAD background fill + solid white text & icon) */}
            <a
              href="tel:+251912629431"
              className="w-full px-5 py-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white transition-all border border-white dark:border-white hover:border-white flex items-center justify-center gap-2 font-extrabold text-xs sm:text-sm cursor-pointer shadow-sm"
              title="Call Hotline +251 912 629 431"
              aria-label="Call Hotline +251 912 629 431"
            >
              <Phone className="w-4 h-4 text-white shrink-0" />
              <span className="truncate text-white">
                {language === 'am' ? 'ቀጥታ የስልክ መስመር፡ +251 912 629 431' : 'Call Hotline: +251 912 629 431'}
              </span>
            </a>

            {/* Direct Line: Call +251 961 173 718 Spanning Full Width */}
            <a
              href="tel:+251961173718"
              className="w-full px-5 py-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white transition-all border border-white dark:border-white hover:border-white flex items-center justify-center gap-2 font-extrabold text-xs sm:text-sm cursor-pointer shadow-sm"
              title="Call +251 961 173 718"
              aria-label="Call +251 961 173 718"
            >
              <Phone className="w-4 h-4 text-white shrink-0" />
              <span className="truncate text-white">
                {language === 'am' ? 'ይደውሉ፡ +251 961 173 718' : 'Call: +251 961 173 718'}
              </span>
            </a>

            {/* Sub-Row: Telegram & WhatsApp neatly arranged in a 2-column grid without overflowing */}
            <div className="grid grid-cols-2 gap-2.5 w-full px-2 min-w-0 overflow-hidden mt-0.5">
              <a
                href="https://t.me/adortutors"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 h-11 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white transition-all border border-white hover:border-white font-semibold text-xs truncate cursor-pointer shadow-sm"
                title="Telegram @adortutors"
                aria-label="Telegram @adortutors"
              >
                <TelegramIcon className="w-4 h-4 text-white shrink-0" />
                <span className="truncate text-xs font-semibold text-white">
                  {language === 'am' ? 'ቴሌግራም (Telegram)' : 'Telegram'}
                </span>
              </a>

              <a
                href="https://wa.me/251912629431"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 h-11 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white transition-all border border-white hover:border-white font-semibold text-xs truncate cursor-pointer shadow-sm"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span className="truncate text-xs font-semibold text-white">
                  {language === 'am' ? 'ዋትስአፕ (WhatsApp)' : 'WhatsApp'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LIVE TUTORING JOB BOARD (#004AAD Primary Theme/Background Color) */}
      <section id="jobs" className="p-5 sm:p-10 rounded-3xl bg-[#004AAD] text-white space-y-6 shadow-2xl border border-white scroll-mt-28 w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white pb-4 transition-colors min-w-0 max-w-full">
          <div className="min-w-0 max-w-full">
            <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block mb-1 break-words [overflow-wrap:anywhere]">
              {getActivePlacementsLabel(language)}
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-white break-words [overflow-wrap:anywhere]">{t.jobBoardHeading}</h2>
            <p className="text-xs sm:text-sm text-white break-words [overflow-wrap:anywhere]">{t.jobBoardSubheading}</p>
          </div>

          <button
            onClick={handleStartTutorRegistration}
            className="px-4 py-2 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white border border-white dark:border-white hover:border-white font-bold text-xs sm:text-sm shadow-md shrink-0 cursor-pointer transition-all max-w-full break-words [overflow-wrap:anywhere]"
          >
            {t.applyTutorBtn}
          </button>
        </div>

        {/* Search & Filters (Keyword, Subject, Location, Grade Level, Curriculum) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-3 rounded-2xl bg-[#004AAD] border border-white transition-colors text-white w-full max-w-full overflow-x-hidden">
          <div className="min-w-0 max-w-full">
            <input
              type="text"
              aria-label={jobLabels.searchPlaceholder || t.jobSearchPlaceholder || 'Search tutoring jobs by subject, grade, or location'}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={jobLabels.searchPlaceholder || t.jobSearchPlaceholder}
              className="w-full max-w-full min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-[#004AAD] text-[#004AAD] placeholder:text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div className="min-w-0 max-w-full">
            <select
              aria-label={jobLabels.allSubjects || t.jobFilterAllSubjects || 'Filter jobs by subject'}
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              className="w-full max-w-full min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-[#004AAD] text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white truncate break-words [overflow-wrap:anywhere]"
            >
              <option value="all">{jobLabels.allSubjects || t.jobFilterAllSubjects}</option>
              {availableSubjects.map(s => (
                <option key={s} value={s}>
                  {getLocalizedSubject(s, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 max-w-full">
            <select
              aria-label={jobLabels.allLocations || t.jobFilterAllLocations || 'Filter jobs by location'}
              value={selectedLocation}
              onChange={e => setSelectedLocation(e.target.value)}
              className="w-full max-w-full min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-[#004AAD] text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white truncate break-words [overflow-wrap:anywhere]"
            >
              <option value="all">{jobLabels.allLocations || t.jobFilterAllLocations}</option>
              {availableLocations.map(l => (
                <option key={l} value={l}>
                  {getLocalizedLocation(l, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 max-w-full">
            <select
              aria-label={jobLabels.allGrades || 'Filter jobs by grade level'}
              value={selectedGrade}
              onChange={e => setSelectedGrade(e.target.value)}
              className="w-full max-w-full min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-[#004AAD] text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white truncate break-words [overflow-wrap:anywhere]"
            >
              <option value="all">{jobLabels.allGrades}</option>
              {availableGrades.map(g => (
                <option key={g} value={g}>
                  {getLocalizedGrade(g, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 max-w-full">
            <select
              aria-label={jobLabels.allCurriculums || 'Filter jobs by curriculum'}
              value={selectedCurriculum}
              onChange={e => setSelectedCurriculum(e.target.value)}
              className="w-full max-w-full min-w-0 px-3 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-[#004AAD] text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white truncate break-words [overflow-wrap:anywhere]"
            >
              <option value="all">{jobLabels.allCurriculums}</option>
              {availableCurriculums.map(c => (
                <option key={c} value={c}>
                  {getLocalizedCurriculum(c, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white text-center space-y-3 min-w-0 max-w-full overflow-x-hidden">
            <p className="text-sm font-extrabold break-words [overflow-wrap:anywhere]">{jobLabels.emptyStateText}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('all');
                setSelectedLocation('all');
                setSelectedGrade('all');
                setSelectedCurriculum('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#004AAD] text-white border border-white text-xs sm:text-sm font-bold cursor-pointer break-words [overflow-wrap:anywhere]"
            >
              {jobLabels.resetFiltersBtn}
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-full overflow-x-hidden">
          {filteredJobs.map((job, idx) => {
            const locJob = getLocalizedJob(job, language);
            const canonicalJobPath = getJobCanonicalPath(job);
            const shortJobId = formatShortJobId(job.id, idx);
            const genderRequirement = job.genderPreference || 'Both / No Preference';
            const inferredCurriculum =
              job.curriculum ||
              (job.grade?.toLowerCase().includes('igcse') || job.title?.toLowerCase().includes('cambridge')
                ? 'Cambridge IGCSE'
                : job.title?.toLowerCase().includes('ib')
                  ? 'International Baccalaureate (IB)'
                  : 'Ethiopian National Curriculum');
            const localizedCurriculumBadge = getLocalizedCurriculum(inferredCurriculum, language);

            return (
              <ScrollAnimation
                key={job.id}
                animation={idx % 3 === 0 ? 'flip-3d' : idx % 3 === 1 ? 'split-y' : 'multi-right'}
                delay={idx * 80}
                className="h-full flex flex-col min-w-0 w-full max-w-full overflow-x-hidden"
              >
                <div className="job-board-card p-5 rounded-2xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white shadow-lg space-y-3 transition-all flex flex-col justify-between flex-1 h-full gpu-accelerated min-w-0 w-full max-w-full overflow-x-hidden">
                  <div className="space-y-2.5 min-w-0 max-w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2.5 min-w-0 max-w-full">
                      <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                        <span className="job-card-badge px-2.5 py-0.5 rounded-md bg-[#004AAD] text-white text-xs font-black uppercase border border-white break-words [overflow-wrap:anywhere] max-w-full">
                          {shortJobId}
                        </span>
                        <span className="job-card-badge px-2.5 py-0.5 rounded-md bg-white text-[#004AAD] text-xs font-bold border border-[#004AAD] break-words [overflow-wrap:anywhere] max-w-full">
                          {locJob.grade}
                        </span>
                        <span className="job-card-badge px-2.5 py-0.5 rounded-md bg-white text-[#004AAD] text-xs font-bold border border-[#004AAD] break-words [overflow-wrap:anywhere] max-w-full">
                          {localizedCurriculumBadge}
                        </span>
                        <span className="job-card-badge px-2.5 py-0.5 rounded-full bg-[#004AAD] text-white text-xs font-bold uppercase shrink-0 border border-white">
                          {jobLabels.statusOpen || t.jobStatusOpen}
                        </span>
                      </div>
                      <span className="job-card-badge px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] text-xs font-extrabold border border-[#004AAD] break-words [overflow-wrap:anywhere] max-w-full">
                        {locJob.rate || getPerCompanyScale(language)}
                      </span>
                    </div>
                    <h4 className="job-card-title font-extrabold text-[#004AAD] dark:text-white text-sm sm:text-base leading-snug break-words [overflow-wrap:anywhere] max-w-full">
                      <a
                        href={canonicalJobPath}
                        onClick={(e) => {
                          e.preventDefault();
                          if (typeof window !== 'undefined') {
                            window.history.pushState({ jobId: job.id }, '', canonicalJobPath);
                          }
                          onApplyJob(locJob);
                        }}
                        className="hover:underline break-words [overflow-wrap:anywhere]"
                      >
                        {locJob.title}
                      </a>
                    </h4>

                    <div className="grid grid-cols-2 gap-2 text-xs text-[#004AAD] dark:text-white pt-1 min-w-0 max-w-full">
                      <div className="min-w-0 max-w-full">
                        <span className="text-[10px] text-[#004AAD] dark:text-white block uppercase font-bold opacity-80 break-words [overflow-wrap:anywhere]">{jobLabels.location}</span>
                        <span className="font-bold text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere] block">{locJob.location}</span>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-[10px] text-[#004AAD] dark:text-white block uppercase font-bold opacity-80 break-words [overflow-wrap:anywhere]">{jobLabels.rate}</span>
                        <span className="font-bold text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere] block">{locJob.rate || getPerCompanyScale(language)}</span>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-[10px] text-[#004AAD] dark:text-white block uppercase font-bold opacity-80 break-words [overflow-wrap:anywhere]">Preferred Gender</span>
                        <span className="font-black text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere] block">{genderRequirement}</span>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-[10px] text-[#004AAD] dark:text-white block uppercase font-bold opacity-80 break-words [overflow-wrap:anywhere]">Tutors Needed</span>
                        <span className="font-black text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere] block">{job.tutorsNeeded || job.capacity || 1}</span>
                      </div>
                      <div className="col-span-2 min-w-0 max-w-full">
                        <span className="text-[10px] text-[#004AAD] dark:text-white block uppercase font-bold opacity-80 break-words [overflow-wrap:anywhere]">{jobLabels.schedule}</span>
                        <span className="font-bold text-[#004AAD] dark:text-white break-words [overflow-wrap:anywhere] block">{locJob.schedule}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#004AAD] dark:text-white leading-relaxed line-clamp-2 break-words [overflow-wrap:anywhere] max-w-full">
                      {locJob.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#004AAD] dark:border-white flex flex-wrap items-center justify-between gap-2 min-w-0 max-w-full">
                    <span className="text-xs text-[#004AAD] dark:text-white font-semibold break-words [overflow-wrap:anywhere]">{jobLabels.posted}: {locJob.postedDate}</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.history.pushState({ jobId: job.id }, '', canonicalJobPath);
                        }
                        onApplyJob(locJob);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs cursor-pointer border border-white break-words [overflow-wrap:anywhere]"
                    >
                      {jobLabels.applyNow || t.jobApplyButton}
                    </button>
                  </div>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
        )}
      </section>

      {/* 6. REGISTER NOW SECTION (#004AAD Brand Background with Scroll-Triggered Dispersed Rectangular Grid Gathering Animation) */}
      <section
        id="register"
        ref={registerSectionRef}
        style={{
          transform: registerInView ? 'translateY(0px) scale(1)' : 'translateY(28px) scale(0.98)',
          opacity: registerInView ? 1 : 0,
          transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1), opacity 900ms ease-out',
        }}
        className="p-6 sm:p-10 rounded-3xl bg-[#004AAD] text-white space-y-6 shadow-2xl border-2 border-white scroll-mt-28 relative overflow-hidden overflow-x-hidden w-full max-w-full"
      >
        {/* 8x8 (64 Tiles) White Rectangular Grid in Front of Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          {Array.from({ length: 256 }).map((_, idx) => {
            const row = Math.floor(idx / 16);
            const col = idx % 16;
            const angle = (idx / 256) * Math.PI * 2;
            const dist = 320 + (idx % 16) * 20;
            const scatterX = Math.cos(angle) * dist;
            const scatterY = Math.sin(angle) * dist;
            const rot = (idx * 13 - 45);

            let transform = `translate(${scatterX}px, ${scatterY}px) rotate(${rot}deg) scale(0.2)`;
            let opacity = 0;

            if (gridPhase === 'gathering') {
              transform = 'translate(0px, 0px) rotate(0deg) scale(1)';
              opacity = 0.38;
            } else if (gridPhase === 'settled') {
              transform = 'translate(0px, 0px) rotate(0deg) scale(1)';
              opacity = 0;
            }

            return (
              <div
                key={idx}
                style={{
                  top: `${(row / 16) * 100}%`,
                  left: `${(col / 16) * 100}%`,
                  transform,
                  opacity,
                  transition: 'transform 1200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 800ms ease-out',
                  transitionDelay: `${(idx % 16) * 22}ms`,
                }}
                className="absolute w-[6.25%] h-[6.25%] rounded-xs bg-white/40 backdrop-blur-[1px] shadow-2xs border border-white/60"
              />
            );
          })}
        </div>

        <div
          className={`text-center max-w-xl mx-auto space-y-1 relative z-10 min-w-0 transition-[transform,opacity] duration-700 ease-out ${
            registerInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <span className="px-3 py-0.5 rounded-full bg-white text-[#004AAD] text-xs sm:text-sm font-bold uppercase tracking-wider inline-block break-words [overflow-wrap:anywhere] max-w-full">
            {t.brandTitle}
          </span>
          <h2 className="text-xl sm:text-3xl font-black tracking-tight text-white break-words [overflow-wrap:anywhere]">
            {t.registerNowHeading}
          </h2>
          <p className="text-xs sm:text-sm text-white font-medium leading-relaxed break-words [overflow-wrap:anywhere]">
            {t.registerNowSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 relative z-10 w-full max-w-full overflow-x-hidden">
          {/* Parent Registration Card */}
          <div
            style={{
              transform: registerInView ? 'translate(0px, 0px) scale(1)' : 'translate(-35px, -25px) scale(0.95)',
              opacity: registerInView ? 1 : 0,
              transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, opacity 900ms ease-out 100ms',
            }}
            className="h-full flex flex-col relative overflow-hidden rounded-2xl min-w-0 w-full max-w-full will-change-[transform,opacity]"
          >
            <div
              className={`p-5 sm:p-6 rounded-2xl bg-[#004AAD] text-white border-2 border-white space-y-4 flex flex-col justify-between transition-all h-full flex-1 min-w-0 w-full max-w-full overflow-x-hidden`}
            >
              <div className="space-y-2.5 min-w-0 max-w-full">
                <span className="px-2.5 py-0.5 rounded bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-white text-xs sm:text-sm font-bold uppercase tracking-wide inline-block shadow-xs break-words [overflow-wrap:anywhere] max-w-full">
                  {sec.roleSelectParentBadge}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white break-words [overflow-wrap:anywhere]">
                  {t.parentCardTitle}
                </h3>
                <p className="text-xs sm:text-sm text-white leading-relaxed font-medium break-words [overflow-wrap:anywhere]">
                  {t.parentCardDesc}
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-white font-medium pt-1 min-w-0 max-w-full">
                  <li className="leading-snug break-words [overflow-wrap:anywhere]">• {t.parentBullet1}</li>
                  <li className="leading-snug break-words [overflow-wrap:anywhere]">• {t.parentBullet2}</li>
                </ul>
              </div>

              <button
                onClick={handleStartParentRegistration}
                className="w-full max-w-full px-3 py-3 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white font-extrabold text-xs sm:text-sm transition-all shadow-md uppercase tracking-wide cursor-pointer border-2 border-white dark:border dark:border-white dark:hover:border-white break-words [overflow-wrap:anywhere]"
                title={t.parentStartBtn}
                aria-label={t.parentStartBtn}
              >
                <span className="break-words [overflow-wrap:anywhere]">{t.parentStartBtn}</span>
              </button>
            </div>
          </div>

          {/* Tutor Application Card */}
          <div
            style={{
              transform: registerInView ? 'translate(0px, 0px) scale(1)' : 'translate(35px, 25px) scale(0.95)',
              opacity: registerInView ? 1 : 0,
              transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1) 200ms, opacity 900ms ease-out 200ms',
            }}
            className="h-full flex flex-col relative overflow-hidden rounded-2xl min-w-0 w-full max-w-full will-change-[transform,opacity]"
          >
            <div
              className={`p-5 sm:p-6 rounded-2xl bg-[#004AAD] text-white border-2 border-white space-y-4 flex flex-col justify-between transition-all h-full flex-1 min-w-0 w-full max-w-full overflow-x-hidden`}
            >
              <div className="space-y-2.5 min-w-0 max-w-full">
                <span className="px-2.5 py-0.5 rounded bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-white text-xs sm:text-sm font-bold uppercase tracking-wide inline-block shadow-xs break-words [overflow-wrap:anywhere] max-w-full">
                  {sec.roleSelectTutorBadge}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white break-words [overflow-wrap:anywhere]">
                  {t.tutorCardTitle}
                </h3>
                <p className="text-xs sm:text-sm text-white leading-relaxed font-medium break-words [overflow-wrap:anywhere]">
                  {t.tutorCardDesc}
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-white font-medium pt-1 min-w-0 max-w-full">
                  <li className="leading-snug break-words [overflow-wrap:anywhere]">• {t.tutorBullet1}</li>
                  <li className="leading-snug break-words [overflow-wrap:anywhere]">• {t.tutorBullet2}</li>
                </ul>
              </div>

              <button
                onClick={handleStartTutorRegistration}
                className="w-full max-w-full px-3 py-3 rounded-xl bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white font-extrabold text-xs sm:text-sm transition-all shadow-md uppercase tracking-wide cursor-pointer border-2 border-white dark:border dark:border-white dark:hover:border-white break-words [overflow-wrap:anywhere]"
                title={t.tutorStartBtn}
                aria-label={t.tutorStartBtn}
              >
                <span className="break-words [overflow-wrap:anywhere]">{t.tutorStartBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION (High-Contrast #004AAD on #FFFFFF) */}
      <section id="faq" className="p-6 sm:p-12 rounded-3xl bg-white text-[#004AAD] border-2 border-[#004AAD] space-y-8 scroll-mt-28 w-full max-w-full overflow-x-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full max-w-full">
          
          {/* Left: Branding & Introductory Info with African Educators Image */}
          <div className="lg:col-span-5 space-y-4 min-w-0 max-w-full">
            <span className="text-xs sm:text-sm font-bold text-[#004AAD] uppercase tracking-wider block break-words [overflow-wrap:anywhere]">
              {cardTr.inquiriesAndGuidance || (language === 'am' ? 'ጥያቄዎች እና መመሪያዎች' : 'Inquiries & Guidance')}
            </span>

            <h2 className="text-xl sm:text-3xl font-black text-[#004AAD] tracking-tight leading-tight break-words [overflow-wrap:anywhere]">
              {t.faqSectionHeading}
            </h2>

            <p className="text-xs sm:text-sm text-[#004AAD] font-medium leading-relaxed break-words [overflow-wrap:anywhere]">
              {t.faqSectionSubtitle}
            </p>

            {/* African Educators & Tutoring Team */}
            <div className="relative rounded-2xl overflow-hidden shadow-sm border-2 border-[#004AAD] mt-4 max-w-full">
              <img
                src="https://i.pinimg.com/originals/19/97/a2/1997a25f6d58edf9580029d4f96e57d8.jpg"
                alt="Ador Tutorial Center Academic Advisory & Coordination Team of experienced Black educators (ተደጋግመው የሚጠየቁ ጥያቄዎች)"
                data-prompt="Ador Tutorial Center Academic Advisory and Coordination Team of experienced Black educators in a bright study setting, warm natural light, Pinterest editorial aesthetic"
                width={600}
                height={208}
                loading="lazy"
                decoding="async"
                className="w-full h-52 object-cover [object-position:center_20%]"
                style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                onError={(e) => {
                  e.currentTarget.src = '/team-advisor.jpg';
                }}
              />
              <div className="p-3 bg-[#004AAD] text-white border-t-2 border-white min-w-0 max-w-full">
                <p className="text-xs sm:text-sm font-bold text-white break-words [overflow-wrap:anywhere]">{t.faqTeamBanner}</p>
                <p className="text-xs text-white break-words [overflow-wrap:anywhere]">{t.faqTeamSubtitle}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs min-w-0 max-w-full">
              <a
                href="https://t.me/adortutors"
                target="_blank"
                rel="noreferrer"
                aria-label="Contact Telegram Coordinator @adortutors"
                title="Telegram Coordinator @adortutors"
                className="px-4 py-2 rounded-xl bg-[#004AAD] text-white font-bold transition-colors flex items-center gap-2 shadow-xs border-2 border-white cursor-pointer max-w-full min-w-0"
              >
                <TelegramIcon className="w-4 h-4 text-white shrink-0" />
                <span className="break-words [overflow-wrap:anywhere]">{t.faqTelegramBtn}</span>
              </a>
              <a
                href="https://wa.me/251912629431"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#004AAD] text-white font-bold transition-colors flex items-center gap-2 shadow-xs border-2 border-white cursor-pointer max-w-full min-w-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span className="break-words [overflow-wrap:anywhere]">WhatsApp</span>
              </a>
              <a
                href="tel:+251961173718"
                className="px-4 py-2 rounded-xl bg-[#004AAD] text-white font-bold text-xs transition-colors flex items-center gap-2 shadow-md border-2 border-white cursor-pointer max-w-full min-w-0"
                title="Call +251 961 173 718"
                aria-label="Call +251 961 173 718"
              >
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span className="break-words [overflow-wrap:anywhere]">Call: +251 961 173 718</span>
              </a>
              <a
                href="tel:+251912629431"
                className="px-4 py-2 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] text-white dark:text-white border border-white font-bold text-xs transition-colors flex items-center gap-2 shadow-md cursor-pointer max-w-full min-w-0"
                title="Call Hotline +251 912 629 431"
                aria-label="Call Hotline +251 912 629 431"
              >
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span className="break-words [overflow-wrap:anywhere]">Call Hotline: +251 912 629 431</span>
              </a>
            </div>
          </div>

          {/* Right: Accordion Items with Unified Rounded-2xl Curvature & Overflow-Hidden Clipping */}
          <div className="lg:col-span-7 space-y-3 min-w-0 w-full max-w-full">
            {OFFICIAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              const question = getFaqQ(faq);
              const answer = getFaqA(faq);

              return (
                <ScrollAnimation
                  key={faq.id}
                  animation={idx % 2 === 0 ? 'multi-up' : 'split-y'}
                  delay={idx * 45}
                >
                  <div
                    className={`faq-item-card rounded-2xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] overflow-hidden mb-3 transition-all duration-300 text-[#004AAD] dark:text-white min-w-0 w-full max-w-full ${
                      isOpen ? 'shadow-md' : 'shadow-2xs'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="faq-trigger-btn w-full max-w-full min-w-0 flex items-center justify-between gap-3 p-4 sm:p-5 text-left font-semibold text-[#004AAD] dark:text-white cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-extrabold text-[#004AAD] dark:text-white leading-snug break-words [overflow-wrap:anywhere] min-w-0">
                        {question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`faq-icon-morph w-7 h-7 p-1 rounded-full flex items-center justify-center shrink-0 select-none border border-[#004AAD] dark:border-white ${
                          isOpen
                            ? 'is-open bg-[#004AAD] dark:bg-[#004AAD] text-white shadow-xs'
                            : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white'
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="w-3.5 h-3.5 stroke-current"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        >
                          <line x1="3" y1="8" x2="13" y2="8" />
                          <line
                            x1="8"
                            y1="3"
                            x2="8"
                            y2="13"
                            className="origin-center transition-transform duration-300"
                            style={{
                              transform: isOpen ? 'scaleY(0)' : 'scaleY(1)',
                            }}
                          />
                        </svg>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-answer-body p-4 sm:px-5 sm:pb-5 pt-3.5 text-[#004AAD] dark:text-white text-xs sm:text-sm font-medium leading-relaxed border-t border-[#004AAD] dark:border-white break-words [overflow-wrap:anywhere]">
                        {answer}
                      </div>
                    )}
                  </div>
                </ScrollAnimation>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION (High-Contrast #004AAD on #FFFFFF) */}
      <section id="testimonials" className="space-y-8 scroll-mt-28 w-full max-w-full overflow-x-hidden">
        <div className="text-center max-w-xl mx-auto space-y-1 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-[#004AAD] tracking-tight dark:text-white break-words [overflow-wrap:anywhere]">
            {t.testimonialsHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[#004AAD] font-medium dark:text-white break-words [overflow-wrap:anywhere]">
            {t.testimonialsSubtitle}
          </p>
        </div>

        {/* Dynamic & Adaptable Testimonial Grid with Solid #004AAD on #FFFFFF */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-full overflow-x-hidden">
          {localizedTestimonials.map((item, index) => (
            <ScrollAnimation
              key={item.id}
              animation={index % 3 === 0 ? 'flip-3d' : index % 3 === 1 ? 'split-y' : 'multi-left'}
              delay={index * 90}
              className="h-full flex flex-col min-w-0 w-full max-w-full overflow-x-hidden"
            >
              <div className="p-5 sm:p-6 rounded-3xl bg-white text-[#004AAD] border-2 border-[#004AAD] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-4 flex flex-col justify-between group h-full flex-1 min-w-0 w-full max-w-full overflow-x-hidden">
                <div className="space-y-3 min-w-0 max-w-full">
                  <div className="flex items-center justify-between gap-2 min-w-0 max-w-full">
                    <div className="flex items-center gap-1 shrink-0">
                      <GoldenStarGroup count={item.rating || 5} />
                    </div>
                    <span className="text-xs font-bold text-white bg-[#004AAD] px-2 py-0.5 rounded-md border border-white flex items-center gap-1 shrink-0">
                      <span>★</span>
                      <span>{(item.rating || 5).toFixed(1)} / 5.0</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#004AAD] font-medium leading-relaxed italic pt-1 break-words [overflow-wrap:anywhere]">
                    "{getTestimonialText(item)}"
                  </p>
                </div>

                {/* Profile Card with Ethiopian Parent Photo & Location */}
                <div className="pt-3 border-t border-[#004AAD] flex flex-wrap items-center justify-between gap-3 min-w-0 max-w-full">
                  <div className="flex items-center gap-3 min-w-0 max-w-full">
                    <img
                      src={item.avatarUrl || '/parents/addis.jpg'}
                      alt={`Parent ${item.name || ''} testimonial for Ador Tutorial Center`}
                      data-prompt="Warm, candid portrait of Ethiopian Black parent with natural warm smile, stylish modern casual clothes, Pinterest editorial aesthetic"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-full object-cover [object-position:center_20%] border-2 border-[#004AAD] shadow-xs group-hover:scale-105 transition-transform shrink-0"
                      style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                      onError={(e) => {
                        e.currentTarget.src = '/parents/addis.jpg';
                      }}
                    />
                    <div className="min-w-0 max-w-full">
                      <h4 className="text-xs sm:text-sm font-black text-[#004AAD] break-words [overflow-wrap:anywhere]">
                        {item.name || getLocalizedPersonName(item.name, language)}
                      </h4>
                      <p className="text-xs font-semibold text-[#004AAD] break-words [overflow-wrap:anywhere]">{item.role}</p>
                    </div>
                  </div>

                  {/* Location Badge */}
                  <div className="shrink-0 text-right max-w-full">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#004AAD] text-xs font-bold text-white border border-white break-words [overflow-wrap:anywhere]">
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* 9. FOOTER WITH OFFICIAL SOCIAL LINKS & NEWSLETTER (#004AAD Background, White Logo Container & Exact Slogan) */}
      <footer id="contact" className="rounded-3xl bg-[#004AAD] text-white p-6 sm:p-12 space-y-10 border border-white shadow-2xl scroll-mt-28 w-full max-w-full overflow-x-hidden">
        
        {/* Newsletter Callout (Strict #004AAD & White) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#004AAD] backdrop-blur-xs border border-white flex flex-col md:flex-row items-center justify-between gap-6 text-white min-w-0 w-full max-w-full overflow-x-hidden">
          <div className="space-y-1 max-w-md min-w-0">
            <h3 className="text-base sm:text-lg font-black text-white break-words [overflow-wrap:anywhere]">
              {t.newsletterHeading}
            </h3>
            <p className="text-xs sm:text-sm text-white break-words [overflow-wrap:anywhere]">
              {t.newsletterSubtitle}
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="w-full md:w-auto flex flex-wrap sm:flex-nowrap items-center gap-2 min-w-0 max-w-full">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={e => setNewsletterEmail(e.target.value)}
              placeholder={t.newsletterPlaceholder}
              className="w-full md:w-64 min-w-0 max-w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-white text-[#004AAD] font-semibold placeholder:text-[#004AAD] border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-white shadow-inner"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-white dark:text-white font-bold text-xs sm:text-sm transition-colors shrink-0 shadow-sm border border-white hover:border-white cursor-pointer break-words [overflow-wrap:anywhere]"
            >
              {newsletterSubscribed ? t.newsletterSuccess : t.newsletterSubscribeBtn}
            </button>
          </form>
        </div>

        {/* 4 Footer Columns (Strict #004AAD & White Palette) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs sm:text-sm text-white min-w-0 w-full max-w-full">
          
          {/* Column 1: Talk To Us */}
          <div className="space-y-3 min-w-0 max-w-full">
            <h4 className="font-extrabold text-white text-sm tracking-wide break-words [overflow-wrap:anywhere]">
              {t.colTalkToUs}
            </h4>
            <ul className="space-y-2 min-w-0 max-w-full">
              <li><button onClick={handleStartParentRegistration} className="footer-inline-link hover:text-white transition-colors cursor-pointer text-left break-words [overflow-wrap:anywhere]">{t.parentStartBtn}</button></li>
              <li><button onClick={handleStartTutorRegistration} className="footer-inline-link hover:text-white transition-colors cursor-pointer text-left break-words [overflow-wrap:anywhere]">{t.tutorStartBtn}</button></li>
              <li><a href="#educational-levels" className="hover:text-white transition-colors break-words [overflow-wrap:anywhere]">{t.educationalLevelsHeading}</a></li>
              <li><a href="https://t.me/adortutorialacademy" target="_blank" rel="noreferrer" className="hover:text-white transition-colors break-words [overflow-wrap:anywhere]">{sec.contactTelegramChannel}</a></li>
            </ul>
          </div>

          {/* Column 2: Information */}
          <div className="space-y-3 min-w-0 max-w-full">
            <h4 className="font-extrabold text-white text-sm tracking-wide break-words [overflow-wrap:anywhere]">
              {t.colInformation}
            </h4>
            <ul className="space-y-2 min-w-0 max-w-full">
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.infoMembershipPlans}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.infoTutoringRates}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.infoTutorVetting}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.infoPrivacySecurity}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.infoTermsOfService}</span></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="space-y-3 min-w-0 max-w-full">
            <h4 className="font-extrabold text-white text-sm tracking-wide break-words [overflow-wrap:anywhere]">
              {t.colSupport}
            </h4>
            <ul className="space-y-2 min-w-0 max-w-full">
              <li><a href="#educational-levels" className="hover:text-white transition-colors break-words [overflow-wrap:anywhere]">{t.faqSectionHeading}</a></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.supportDisputeResolution}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.supportCbeAccount}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.supportCodeOfConduct}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer break-words [overflow-wrap:anywhere]">{sec.supportReleaseStatus}</span></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-3 min-w-0 max-w-full">
            <h4 className="font-extrabold text-white text-sm tracking-wide break-words [overflow-wrap:anywhere]">
              {t.colContactUs}
            </h4>
            <ul className="space-y-2 min-w-0 max-w-full">
              <li className="flex items-center gap-2 pt-0.5 flex-wrap">
                <a 
                  href="tel:+251912629431" 
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] text-white dark:text-white hover:bg-[#004AAD] border border-white hover:border-white transition-all shadow-sm cursor-pointer hover:scale-105 active:scale-95"
                  title="Call Hotline: +251 912 629 431"
                  aria-label="Call Hotline +251 912 629 431"
                >
                  <Phone className="w-4 h-4 text-white" />
                </a>
                <a 
                  href="tel:+251961173718" 
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] text-white dark:text-white hover:bg-[#004AAD] border border-white hover:border-white transition-all shadow-sm cursor-pointer hover:scale-105 active:scale-95"
                  title="Call: +251 961 173 718"
                  aria-label="Call +251 961 173 718"
                >
                  <Phone className="w-4 h-4 text-white" />
                </a>
              </li>
              <li className="min-w-0 max-w-full">
                <a href="mailto:info@adortutorial.com" className="hover:text-white transition-colors text-xs sm:text-sm break-words [overflow-wrap:anywhere] block">
                  {sec.contactEmailLabel}: <span className="break-all sm:break-words [overflow-wrap:anywhere]">info@adortutorial.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Brand Bottom Bar with Official Social Media Links & Logo/Slogan Container */}
        <div className="pt-8 border-t border-white flex flex-col md:flex-row items-center justify-between gap-6 min-w-0 max-w-full">
          
          {/* Logo & Slogan Container */}
          <div className="ador-logo-pill bg-white dark:bg-[#004AAD] dark:backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border-2 border-[#004AAD] dark:border dark:border-white flex flex-col gap-2 max-w-md w-full md:w-auto text-[#004AAD] dark:text-white min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="ador-logo-icon-wrap w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 text-[#004AAD]">
                <img
                  src="./ador-logo-mark.png"
                  alt="Ador Logo Emblem"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain shrink-0 block"
                  loading="lazy"
                />
              </span>
              <div className="flex flex-col text-left justify-center min-w-0">
                <span className="ador-logo-wordmark font-extrabold text-lg sm:text-xl tracking-tight text-[#004AAD] dark:text-white leading-none break-words [overflow-wrap:anywhere]">
                  Ador
                </span>
                <span className="ador-logo-wordmark font-extrabold text-xs sm:text-sm tracking-tight text-[#004AAD] dark:text-white mt-0.5 break-words [overflow-wrap:anywhere]">
                  Tutorial Center
                </span>
              </div>
            </div>
            <p className="ador-logo-wordmark text-xs sm:text-sm font-black text-[#004AAD] dark:text-white tracking-wide mt-0.5 break-words [overflow-wrap:anywhere]">
              Seniority Tutors for all — From Kg to University
            </p>
          </div>

          {/* Official Social Media Accounts (Strict #004AAD & White Palette) */}
          <div className="flex flex-wrap items-center gap-2.5 min-w-0 max-w-full">
            {OFFICIAL_SOCIAL_LINKS.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="group px-3 py-1.5 rounded-xl border border-white bg-[#004AAD] dark:bg-[#004AAD] text-white hover:bg-[#004AAD] hover:border-white transition-all text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                title={`${s.name} (${s.handle})`}
              >
                <span className="text-white transition-transform group-hover:scale-110">
                  <SocialMediaIcon name={s.name} className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">{s.name}</span>
              </a>
            ))}
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white pt-3 border-t border-white min-w-0 max-w-full">
          <div className="break-words [overflow-wrap:anywhere] text-center sm:text-left">
            {t.footerCopyright}
          </div>
          <div>
            <button
              onClick={() => onNavigateToPortal('admin')}
              className="inline-flex items-center gap-1.5 text-white hover:text-white transition-colors py-1 px-2.5 rounded-md hover:bg-[#004AAD] text-xs font-medium cursor-pointer"
              title="Secure Staff & Executive Administration Access"
            >
              <Lock className="w-3 h-3 text-white shrink-0" />
              <span className="break-words [overflow-wrap:anywhere]">{sec.signInTagAdmin}</span>
            </button>
          </div>
        </div>

      </footer>

      {/* Educational Level Detail Modal */}
      <EducationalLevelModal
        level={selectedLevelForModal}
        onClose={() => setSelectedLevelForModal(null)}
        onRequestTutor={(lvl) => {
          setSelectedLevelForModal(null);
          handleStartParentRegistration();
        }}
        t={t}
        language={language}
      />

    </div>
  );
};
