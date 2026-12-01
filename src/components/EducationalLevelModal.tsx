import React from 'react';
import { X } from 'lucide-react';
import { EducationalLevelItem, SupportedLanguage } from '../types';
import { GoldenStar } from './BrandIcons';
import { TranslationDictionary } from '../data/translations';
import { getSectionTranslations } from '../data/multilingualSections';

interface EducationalLevelModalProps {
  level: EducationalLevelItem | null;
  onClose: () => void;
  onRequestTutor: (level: EducationalLevelItem) => void;
  t?: TranslationDictionary;
  language?: SupportedLanguage;
}

export const EducationalLevelModal: React.FC<EducationalLevelModalProps> = ({
  level,
  onClose,
  onRequestTutor,
  t,
  language = 'en',
}) => {
  if (!level) return null;

  const sec = getSectionTranslations(language);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden overscroll-contain bg-[#004AAD]/80 dark:bg-[#004AAD]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-xl max-h-[90vh] h-fit flex flex-col bg-white dark:bg-[#004AAD] rounded-2xl shadow-2xl border-2 border-[#004AAD] dark:border-white overflow-hidden my-auto text-[#004AAD] dark:text-white transition-colors">

        {/* Cover Image & Header */}
        <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-[#004AAD] shrink-0 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Educational Level modal"
            className="monthly-report-exit-btn absolute top-3.5 right-3.5 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <img
            src={level.image || `/educational-levels/${level.id}.jpg`}
            alt={level.imageAlt || level.title}
            data-prompt={level.dataPrompt || level.title}
            className="w-full h-full object-cover [object-position:center_20%]"
            style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            onError={(e) => {
              e.currentTarget.src = `/educational-levels/${level.id}.jpg`;
            }}
          />

          <div className="absolute bottom-2.5 left-4 right-4 bg-[#004AAD] p-2.5 rounded-xl border border-white text-white space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#004AAD] border border-white text-white text-[11px] font-bold uppercase tracking-wider">
                {level.badge}
              </span>
              <span className="ador-white-pill text-xs font-bold bg-white px-2 py-0.5 rounded-md text-[#004AAD] border border-[#004AAD] flex items-center gap-1 shadow-xs">
                <GoldenStar className="w-3.5 h-3.5" />
                <span>{level.rating.toFixed(1)} / 5.00 {sec.eduModalRatingText}</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight text-white">
              {level.title}
            </h2>
            <p className="text-xs text-white font-bold">
              {level.grades}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="app-modal-body p-5 space-y-4 overflow-y-auto">
          
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
              {sec.eduModalOverviewTitle}
            </h4>
            <p className="text-xs sm:text-sm text-[#004AAD] dark:text-white font-medium leading-relaxed">
              {level.description} {sec.eduModalCurriculumText}
            </p>
          </div>

          {/* Highlights & Curriculum Focus */}
          <div className="p-3.5 rounded-xl bg-[#004AAD] text-white border-2 border-white space-y-1.5">
            <span className="text-xs font-extrabold text-white block">
              {sec.eduModalHighlightTitle}: {level.highlight}
            </span>
            <p className="text-xs text-white leading-relaxed font-medium">
              {sec.eduModalTutorGuarantee}
            </p>
          </div>

          {/* Specialized Subject Tracks */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#004AAD] dark:text-white mb-2">
              {sec.eduModalSubjectsTitle}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {level.subjects.map(s => (
                <span
                  key={s}
                  className="ador-white-pill px-2.5 py-1 rounded-lg bg-white border border-[#004AAD] text-[#004AAD] text-xs font-extrabold"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-3 border-t border-[#004AAD] dark:border-white flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={onClose}
              className="ador-white-btn w-full sm:w-auto px-4 py-2 rounded-xl border-2 border-[#004AAD] dark:border dark:border-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white text-xs font-extrabold transition-colors cursor-pointer"
            >
              {t?.close || sec.eduModalClose}
            </button>

            <button
              onClick={() => {
                onClose();
                onRequestTutor(level);
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] hover:bg-[#004AAD] text-white border-2 border-white dark:border dark:border-white font-extrabold text-xs transition-colors shadow-xs cursor-pointer"
            >
              {t?.requestTutorLevelBtn || sec.eduModalRequestBtn}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
