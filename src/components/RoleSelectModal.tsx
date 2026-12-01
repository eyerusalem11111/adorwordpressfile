import React from 'react';
import { X } from 'lucide-react';
import { AdorLogo } from './AdorLogo';
import { TranslationDictionary } from '../data/translations';
import { SupportedLanguage } from '../types';
import { getSectionTranslations } from '../data/multilingualSections';
import { getAuthTranslations } from '../data/authTranslations';

interface RoleSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectParent: () => void;
  onSelectTutor: () => void;
  onOpenSignIn: () => void;
  t?: TranslationDictionary;
  language?: SupportedLanguage;
}

export const RoleSelectModal: React.FC<RoleSelectModalProps> = ({
  isOpen,
  onClose,
  onSelectParent,
  onSelectTutor,
  onOpenSignIn,
  t,
  language = 'en',
}) => {
  if (!isOpen) return null;

  const sec = getSectionTranslations(language);
  const authTr = getAuthTranslations(language);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden overscroll-contain bg-[#004AAD]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-lg max-h-[90vh] h-fit flex flex-col bg-white rounded-2xl shadow-2xl border-2 border-[#004AAD] overflow-hidden text-[#004AAD] my-auto">
        
        {/* Header - Strictly #004AAD Brand Blue and Solid White with Far Top-Right Snapped 'X' */}
        <div className="bg-[#004AAD] text-white px-5 py-3.5 text-center relative shrink-0 border-b-2 border-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Role Selection modal"
            className="monthly-report-exit-btn absolute top-3 right-3 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="flex flex-col items-center justify-center gap-1.5 mb-1.5">
            <AdorLogo variant="badge" textColor="text-[#004AAD]" />
          </div>

          <h2 className="text-lg sm:text-xl font-black tracking-tight text-white">
            {t?.registerNowHeading || sec.roleSelectTitle}
          </h2>
          <p className="text-xs text-white font-medium mt-0.5 max-w-sm mx-auto leading-snug">
            {t?.registerNowSubtitle || sec.roleSelectSubtitle}
          </p>
        </div>

        {/* Pathway Selection - Crisp White Background in Light Mode; Dark Navy in Dark Mode */}
        <div className="app-modal-body p-4 sm:p-5 space-y-3.5 bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white custom-scrollbar">
          
          {/* Option 1: Student / Parent */}
          <div 
            onClick={() => {
              onClose();
              onSelectParent();
            }}
            className="p-5 rounded-2xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white transition-all cursor-pointer group shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#004AAD] dark:text-white group-hover:text-white transition-colors">
                {t?.parentCardTitle || sec.roleSelectParentTitle}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#004AAD] text-white text-[10px] font-bold uppercase border border-white">
                {sec.roleSelectParentBadge}
              </span>
            </div>
            <p className="text-xs text-[#004AAD] dark:text-white group-hover:text-white font-medium leading-relaxed">
              {t?.parentCardDesc || sec.roleSelectParentDesc}
            </p>
            <div className="pt-2">
              <span className="w-full py-2.5 px-4 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] text-white text-xs font-extrabold flex items-center justify-center border border-white group-hover:border-white transition-colors">
                {t?.parentStartBtn || sec.roleSelectParentBtn}
              </span>
            </div>
          </div>

          {/* Option 2: Professional Tutor */}
          <div 
            onClick={() => {
              onClose();
              onSelectTutor();
            }}
            className="p-5 rounded-2xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] dark:hover:bg-[#004AAD] text-[#004AAD] dark:text-white hover:text-white transition-all cursor-pointer group shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#004AAD] dark:text-white group-hover:text-white transition-colors">
                {t?.tutorCardTitle || sec.roleSelectTutorTitle}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#004AAD] text-white text-[10px] font-bold uppercase border border-white">
                {sec.roleSelectTutorBadge}
              </span>
            </div>
            <p className="text-xs text-[#004AAD] dark:text-white group-hover:text-white font-medium leading-relaxed">
              {t?.tutorCardDesc || sec.roleSelectTutorDesc}
            </p>
            <div className="pt-2">
              <span className="w-full py-2.5 px-4 rounded-xl bg-[#004AAD] dark:bg-[#004AAD] text-white text-xs font-extrabold flex items-center justify-center border border-white group-hover:border-white transition-colors">
                {t?.tutorStartBtn || sec.roleSelectTutorBtn}
              </span>
            </div>
          </div>

          {/* Footer with sign in switch */}
          <div className="pt-3 text-center text-xs text-[#004AAD] dark:text-white font-semibold border-t border-[#004AAD] dark:border-white">
            <span>{sec.roleSelectAlreadyHaveAccount} </span>
            <button
              onClick={() => {
                onClose();
                onOpenSignIn();
              }}
              className="px-3 py-1 ml-1 rounded-lg bg-[#004AAD] text-white border border-white font-extrabold cursor-pointer"
            >
              {sec.roleSelectSignInLink}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
