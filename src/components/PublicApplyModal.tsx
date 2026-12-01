import React, { useEffect } from 'react';
import { TutoringJob, SupportedLanguage } from '../types';
import { TranslationDictionary } from '../data/translations';
import { getLocalizedJob, getPerCompanyScale, getJobCardTranslations } from '../data/localizedJobs';
import { X, GraduationCap, UserPlus } from 'lucide-react';
import { getJobCanonicalPath } from '../utils/seoAndRouting';
import { formatShortJobId, sanitizeJobTitle } from '../utils/idGenerator';

interface PublicApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: TutoringJob | null;
  t: TranslationDictionary;
  language?: SupportedLanguage;
  currentUserRole?: string;
  currentUserName?: string;
  currentUserEmail?: string;
  currentUserPhone?: string;
  onOpenSignIn?: () => void;
  onOpenRegistration?: (jobId?: string) => void;
  onDirectRegisteredApply?: (job: TutoringJob) => void;
  onSubmitApplication: (jobId: string, applicantData: { name: string; phone: string; email: string; note: string }) => void;
}

export const PublicApplyModal: React.FC<PublicApplyModalProps> = ({
  isOpen,
  onClose,
  job,
  language = 'en',
  currentUserRole,
  onOpenSignIn,
  onOpenRegistration,
  onDirectRegisteredApply,
}) => {
  // Sync unique job URL in browser address bar when modal opens
  useEffect(() => {
    if (isOpen && job) {
      const canonicalPath = getJobCanonicalPath(job);
      if (typeof window !== 'undefined' && window.location.pathname !== canonicalPath) {
        window.history.pushState(null, '', canonicalPath);
      }
    }
  }, [isOpen, job]);

  if (!isOpen || !job) return null;

  const locJob = getLocalizedJob(job, language);
  const jobTr = getJobCardTranslations(language);
  const isAm = language === 'am';
  const shortJobId = formatShortJobId(job.id);
  const cleanTitle = sanitizeJobTitle(locJob.title);
  const genderReq = job.genderPreference || 'Both / No Preference';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#004AAD] overflow-hidden overscroll-contain animate-fade-in">
      <div className="app-modal-container bg-white dark:bg-[#004AAD] w-full max-w-lg h-fit rounded-2xl shadow-2xl border-2 border-white overflow-hidden flex flex-col text-[#004AAD] dark:text-white">
        {/* Modal Header (#004AAD Primary Theme with Only Circular Exit 'X' Button — Zero Share Button) */}
        <div className="w-full px-4 sm:px-5 py-3.5 bg-[#004AAD] text-white flex items-center justify-between border-b-2 border-white shrink-0 relative">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white text-[#004AAD] text-[10px] font-black uppercase tracking-wider">
                {shortJobId}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                {isAm ? 'የመምህርነት ማመልከቻ' : 'Apply for Placement'}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-white mt-1 truncate">
              {cleanTitle}
            </h3>
          </div>
          <div className="flex items-center ml-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] border-2 border-white flex items-center justify-center transition shrink-0 ml-1 cursor-pointer active:opacity-75"
            >
              <X className="w-4 h-4 text-current" />
            </button>
          </div>
        </div>

        {/* Streamlined Dual-Option Modal Body (Hugs the Two Option Cards with Zero Guest Form & Zero Dead Vertical Space) */}
        <div className="app-modal-body p-4 sm:p-5 space-y-4">
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Job ID:</span>
              <span className="font-black uppercase">{shortJobId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">{jobTr.location}:</span>
              <span className="font-bold">{locJob.location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Preferred Gender:</span>
              <span className="font-black">{genderReq}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">{jobTr.rate}:</span>
              <span className="font-bold">{getPerCompanyScale(language)}</span>
            </div>
          </div>

          {/* Dual-Option Educator Routing Cards Only */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-3.5">
            <div className="text-center">
              <p className="text-sm sm:text-base font-black text-[#004AAD] dark:text-white">
                Are you an existing approved educator?
              </p>
              <p className="text-xs font-semibold text-[#004AAD] dark:text-white mt-0.5">
                Select your pathway below to proceed with placement for <span className="font-black uppercase">{shortJobId}</span>:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Option 1: Registered Tutor */}
              <div className="p-4 rounded-xl bg-[#004AAD] text-white border-2 border-white flex flex-col justify-between space-y-3 shadow-xs">
                <div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-white shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-white">Option 1</span>
                  </div>
                  <p className="text-sm font-black text-white mt-1">Registered Educator</p>
                  <p className="text-xs text-white leading-relaxed mt-1">
                    {currentUserRole === 'tutor'
                      ? 'Go straight to your Tutor Dashboard for one-click placement application.'
                      : 'Approved tutors: authenticate to apply with one click directly from your Tutor Dashboard.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem('ador_pending_apply_job_id', job.id);
                      localStorage.setItem('ador_pending_apply_job_title', cleanTitle);
                    } catch {}
                    if (currentUserRole === 'tutor' && onDirectRegisteredApply) {
                      onDirectRegisteredApply(job);
                    } else if (onOpenSignIn) {
                      onOpenSignIn();
                    }
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-white text-[#004AAD] border-2 border-white text-xs font-black transition-opacity cursor-pointer active:opacity-75 shadow-xs"
                >
                  {currentUserRole === 'tutor' ? 'Registered Tutor — Apply Now' : 'Registered Tutor — Sign In'}
                </button>
              </div>

              {/* Option 2: New Applicant */}
              <div className="p-4 rounded-xl bg-white text-[#004AAD] border-2 border-[#004AAD] flex flex-col justify-between space-y-3 shadow-xs">
                <div>
                  <div className="flex items-center gap-1.5">
                    <UserPlus className="w-4 h-4 text-[#004AAD] shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#004AAD]">Option 2</span>
                  </div>
                  <p className="text-sm font-black text-[#004AAD] mt-1">New Applicant</p>
                  <p className="text-xs text-[#004AAD] leading-relaxed mt-1">
                    Unregistered educators: proceed directly to the Tutor Registration &amp; Onboarding form with this job pre-attached.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem('ador_pending_apply_job_id', job.id);
                      localStorage.setItem('ador_pending_apply_job_title', cleanTitle);
                      if (typeof window !== 'undefined') {
                        window.history.pushState(null, '', '/tutor-portal#signup');
                      }
                    } catch {}
                    if (onOpenRegistration) {
                      onOpenRegistration(job.id);
                    }
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#004AAD] text-white border-2 border-[#004AAD] text-xs font-black transition-opacity cursor-pointer active:opacity-75 shadow-xs"
                >
                  New Applicant — Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
