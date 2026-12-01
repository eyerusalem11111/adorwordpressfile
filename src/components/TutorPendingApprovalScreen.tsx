import React, { useState, useEffect } from 'react';
import { TutorProfile, CurrentUser, SupportedLanguage } from '../types';
import { AdorLogo } from './AdorLogo';
import { UserAvatar } from './UserAvatar';
import { 
  ShieldAlert, 
  Send, 
  ExternalLink, 
  Clock, 
  FileText, 
  CheckCircle2, 
  RefreshCw, 
  LogOut, 
  HelpCircle,
  AlertTriangle,
  Award,
  Phone,
  Mail,
  GraduationCap
} from 'lucide-react';
import { redirectToAdorTutorsTelegram, buildTelegramCoordinatorUrl } from '../utils/telegramRedirect';
import { getCachedVaultRecord, normalizeServerUploadUrl, resolveVaultDataUrlAsync } from '../utils/documentVaultDb';
import { syncManager } from '../utils/syncManager';

interface TutorPendingApprovalScreenProps {
  tutor?: TutorProfile;
  currentUser: CurrentUser;
  onSignOut: () => void;
  onCheckStatus?: () => void;
  language?: SupportedLanguage;
}

export const TutorPendingApprovalScreen: React.FC<TutorPendingApprovalScreenProps> = ({
  tutor,
  currentUser,
  onSignOut,
  onCheckStatus,
  language = 'en',
}) => {
  const [isChecking, setIsChecking] = useState(false);
  const [cacheBustTs] = useState(() => Date.now());
  const [asyncVaultAvatar, setAsyncVaultAvatar] = useState<string>('');
  const [avatarLoadError, setAvatarLoadError] = useState(false);

  const tutorEmailKey = (tutor?.email || currentUser.email || '').trim().toLowerCase();
  const tutorIdKey = tutor?.id || currentUser.id || '';

  useEffect(() => {
    syncManager.pullUnifiedStateFromServer(true).catch(() => {});
  }, []);

  useEffect(() => {
    setAvatarLoadError(false);
    let cancelled = false;
    resolveVaultDataUrlAsync(undefined, tutorIdKey, 'profilePhotoUrl', tutorEmailKey)
      .then((rec) => {
        if (!cancelled && rec?.dataUrl) {
          setAsyncVaultAvatar(rec.dataUrl);
          return;
        }
        return resolveVaultDataUrlAsync(undefined, tutorIdKey, 'profilePictureUrl', tutorEmailKey).then((rec2) => {
          if (!cancelled && rec2?.dataUrl) {
            setAsyncVaultAvatar(rec2.dataUrl);
          }
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tutorIdKey, tutorEmailKey, (tutor as any)?.profilePhotoUrl, (tutor as any)?.profilePictureUrl, tutor?.avatarUrl]);

  const handleRefresh = () => {
    setIsChecking(true);
    syncManager.pullUnifiedStateFromServer(true).catch(() => {});
    if (onCheckStatus) {
      onCheckStatus();
    }
    setIsChecking(false);
  };

  const tutorName = tutor?.name || currentUser.name || 'Ador Tutor Applicant';
  const tutorEmail = tutor?.email || currentUser.email || '';
  const tutorPhone = tutor?.phone || currentUser.phone || '';
  const tutorEducation = tutor?.education || 'Qualifications Under Evaluation';

  const isDeclined = tutor?.membershipStatus === 'declined' || currentUser.status === 'declined';

  // Multilingual labels for pending approval (English, Amharic, Afaan Oromoo)
  const isAmharic = language === 'am';
  const isOromo = language === 'om';

  const i18n = {
    badgeDeclined: isAmharic ? 'ማመልከቻ ውድቅ ተደርጓል (ታግዷል)' : isOromo ? 'Iyyanni Didameera (Dhorkame)' : 'Application Declined (Blocked)',
    badgePending: isAmharic ? 'ማመልከቻ በግምገማ ላይ ነው' : isOromo ? 'Iyyanni Qoratamaa Jira' : 'Application Under Review',
    titleDeclined: isAmharic
      ? 'የአስተማሪ መተግበሪያ በአስተዳዳሪ ውድቅ ተደርጓል (መዳረሻ ለዘላለም ታግዷል)'
      : isOromo
      ? 'Iyyanni Barsiisaa Didameera: Daashboordiin Dhaabbataadhaan Cufameera'
      : 'Tutor Application Declined: Workspace Blocked Forever',
    titlePending: isAmharic
      ? 'የአስተማሪ መለያ በአስተዳዳሪ ማረጋገጫ በመጠባበቅ ላይ ነው'
      : isOromo
      ? 'Herregni Barsiisaa Mirkaneessa Bulchaa Eegaa Jira'
      : 'Tutor Dashboard Locked: Pending Admin Verification',
    subtitleDeclined: isAmharic
      ? 'የአስተማሪ ማመልከቻዎ በአዶር አስተዳደር ውድቅ ተደርጓል፤ የዳሽቦርድ መዳረሻ በቋሚነት ታግዷል።'
      : isOromo
      ? 'Iyyanni barsiisummaa keessan Bulchiinsa Ador-iin qoratamee didameera. Seensi daashboordii dhaabbataadhaan cufameera.'
      : 'Your tutor accreditation application has been reviewed and declined by Ador Administration. Workspace access is permanently blocked.',
    subtitlePending: isAmharic
      ? 'የአስተማሪ መተግበሪያዎ በአዶር ቱቶሪያል ሴንተር አስተዳዳሪ እስካልጸደቀ ድረስ ዳሽቦርዱን መጠቀም አይቻልም።'
      : isOromo
      ? 'Ragaa barnootaa keessan Bulchiinsa Giddugala Qo’annoo Ador-iin mirkanaa’ee hanga ragga’utti daashboordiin barsiisaa cufaadha.'
      : 'Access to the tutor workspace is restricted until your credentials are verified and approved by the administration in the Admin Dashboard.',
    ruleTitle: isDeclined
      ? (isAmharic ? 'የአስተዳደር ውሳኔ፡ ማመልከቻ ውድቅ ተደርጓል' : isOromo ? 'Murtii Bulchiinsaa: Iyyanni Didameera' : 'Administrative Decision: Accreditation Declined')
      : (isAmharic ? 'ለዳሽቦርድ መዳረሻ የአስተዳዳሪ ማረጋገጫ ያስፈልጋል (የአዶር ጥራት ማረጋገጫ ሂደት)' : isOromo ? 'Seensa Daashboordiif Eeyyama Bulchaa Barbaachisa' : 'Administrative Approval Required for Dashboard Access'),
    ruleDesc: isDeclined
      ? (isAmharic
          ? 'የአዶር አካዳሚክ አስተዳደር ይህንን የአስተማሪነት ማመልከቻ ውድቅ አድርጎታል። በድርጅቱ የደህንነት ደንብ መሰረት የዳሽቦርድ መዳረሻ በቋሚነት ተዘግቷል።'
          : isOromo
          ? 'Bulchiinsi Barnootaa Ador iyyata barsiisummaa kana dideera. Seensi daashboordii dhaabbataadhaan cufamee tura.'
          : 'Ador Academic Administration has declined this tutor accreditation application. Under organizational security rules, workspace access remains permanently blocked.')
      : (isAmharic
          ? 'በአዶር አካዳሚክ የጥራት ማረጋገጫ ፖሊሲ መሰረት አዲስ አመልካች መምህራን የትምህርት ማስረጃዎቻቸው (ዲግሪ/ዲፕሎማ፣ ቴምፖ፣ ትራንስክሪፕት፣ ሲቪ እና መታወቂያ) በአ드ሚን ዳሽቦርድ ተገምግመው እስኪጸድቁ ድረስ የስራ ማስታወቂያዎችን እና የየአገልግሎት ክፍያ አገልግሎቶችን ማግኘት አይችሉም።'
          : isOromo
          ? 'Imaammata Mirkaneessa Qulqullina Barnootaa Ador jalatti, barsiisonni haaraan hanga ragaan barnootaa isaanii (Digirii/Waraqaa Ragaa, Tempo, Transcript, CV fi Waraqaa Eenyummaa) Bulchaadhaan mirkanaa’utti hojiiwwan barsiisummaa fi tajaajila daashboordii argachuu hin danda’an.'
          : 'Per Ador Academic Accreditation policy, new tutor applicants cannot access job listings, student matching, or service fee management until an administrator reviews your submitted credentials (degree/diploma, tempo, CV, and national ID) in the Admin Dashboard and grants verified status.'),
    expeditedBadge: isAmharic ? 'ቀጥታ የአስተዳደር ድጋፍ' : isOromo ? 'Deeggarsa Ariifachiisaa Bulchiinsaa' : 'Direct Administrative Expedited Support',
    confirmTelegramTitle: isAmharic ? 'ማመልከቻዎን በቴሌግራም ያረጋግጡ' : isOromo ? 'Iyyata Keessan Telegram Irratti Mirkaneessaa' : 'Confirm Your Application on Telegram',
    confirmTelegramDesc: isAmharic
      ? 'የትምህርት ማስረጃዎትን ለማረጋገጥ እና የዳሽቦርድ ማፅደቂያዎን ለማፋጠን በቀጥታ ከአዶር አስተዳደር ድጋፍ (@adortutors) ጋር በቴሌግራም ይገናኙ።'
      : isOromo
      ? 'Ragaa keessan mirkaneessuu fi eeyyama daashboordii ariifachiisuuf kallattiin Deeggarsa Bulchiinsa Ador (@adortutors) Telegram irratti quunnamaa.'
      : 'Connect directly with Ador Admin Support on Telegram (@adortutors) to verify your credentials and speed up your dashboard approval.',
    openTelegramBtn: isAmharic
      ? 'የአዶር አስተባባሪ ቴሌግራም ይክፈቱ: @adortutors'
      : isOromo
      ? 'Telegram Qindeessaa Ador Bani: @adortutors'
      : "Open Ador's Coordinator Telegram: @adortutors",
    statusDeclined: isAmharic ? 'ውድቅ ተደርጓል (ታግዷል)' : isOromo ? 'Didameera (Dhorkame)' : 'Declined (Blocked)',
    statusPending: isAmharic ? 'ማረጋገጫ በመጠባበቅ ላይ (Pending Approval)' : isOromo ? 'Mirkaneessa Eegaa Jira (Pending Approval)' : 'Pending Approval',
    qualLabel: isAmharic ? 'የትምህርት ደረጃ' : isOromo ? 'Sadarkaa Barnootaa' : 'Academic Qualifications',
    assignedStatusLabel: isAmharic ? 'የአሁኑ ሁኔታ' : isOromo ? 'Haala Yeroo Ammaa' : 'Assigned Status',
    awaitingText: isAmharic
      ? 'በአድሚን ፖርታል የአስተዳዳሪ ማረጋገጫ በመጠባበቅ ላይ'
      : isOromo
      ? 'Daashboordii Bulchaa Keessatti Mirkaneessa Eegaa Jira'
      : 'Awaiting Admin Verification in Admin Portal',
    checkingStatus: isAmharic ? 'የአድሚን ማረጋገጫ በመፈተሽ ላይ...' : isOromo ? 'Mirkaneessa Bulchaa Ilaalamaa Jira...' : 'Checking Admin Approval...',
    checkStatusBtn: isAmharic ? 'የማረጋገጫ ሁኔታን ያረጋግጡ' : isOromo ? 'Haala Mirkaneessaa Ilaali' : 'Check Approval Status',
    signOutBtn: isAmharic ? 'ውጣ / ወደ መነሻ ተመለስ' : isOromo ? 'Ba’i / Gara Fuula Jalqabaatti Deebi’i' : 'Sign Out / Return to Home',
  };

  return (
    <div className="min-h-[85vh] bg-white py-10 px-4 sm:px-6 flex items-center justify-center text-[#004AAD]">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-[#004AAD] overflow-hidden text-[#004AAD]">
        
        {/* Top Header Banner — Strictly #004AAD & Solid White */}
        <div className="p-6 sm:p-8 text-center relative text-white bg-[#004AAD] border-b-2 border-white">
          <div className="flex justify-center mb-4">
            <AdorLogo variant="badge" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 border-[#004AAD] mb-3 bg-white text-[#004AAD] shadow-xs">
            {isDeclined ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5 text-[#004AAD]" />
                <span>{i18n.badgeDeclined}</span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5 animate-pulse text-[#004AAD]" />
                <span>{i18n.badgePending}</span>
              </>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
            {isDeclined ? i18n.titleDeclined : i18n.titlePending}
          </h1>
          <p className="text-xs sm:text-sm text-white font-medium max-w-lg mx-auto leading-relaxed">
            {isDeclined ? i18n.subtitleDeclined : i18n.subtitlePending}
          </p>
        </div>

        {/* Core Body Content — Pure Solid White with Crisp #004AAD Borders & Text (Zero Grey) */}
        <div className="p-6 sm:p-8 space-y-6 bg-white text-[#004AAD]">
          
          {/* Official Rule Notice Box — Pure White Card with #004AAD Border & Text */}
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-[#004AAD] bg-white text-[#004AAD] text-xs space-y-2 shadow-xs">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#004AAD]" />
              <div className="space-y-1">
                <strong className="text-sm font-black text-[#004AAD] block">
                  {i18n.ruleTitle}
                </strong>
                <p className="leading-relaxed font-medium text-[#004AAD]">
                  {i18n.ruleDesc}
                </p>
              </div>
            </div>
          </div>

          {/* HIGH-PRIORITY ACTION: Direct link to Telegram Admin Support */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#004AAD] text-white border-2 border-white shadow-lg text-center space-y-4">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] text-[10px] font-black uppercase tracking-wider inline-block">
                {i18n.expeditedBadge}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white pt-1">
                {i18n.confirmTelegramTitle}
              </h3>
              <p className="text-xs text-white font-medium max-w-md mx-auto leading-relaxed">
                {i18n.confirmTelegramDesc}
              </p>
            </div>

            <div className="pt-1">
              {(() => {
                const cleanTutorName = (tutorName || 'Tutor Applicant').trim();
                const greetingText = `Greeting Ador Tutorial Center Coordinator, I am ${cleanTutorName}. I would like to discuss the Terms and Conditions.`;
                const telegramHref = `https://t.me/adortutors?text=${encodeURIComponent(greetingText)}`;
                const handleOpenCoordinatorTelegram = (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.stopPropagation();
                  (window as any).__adorExternalHandoffAt = Date.now();
                  try {
                    const win = window.open(telegramHref, '_blank');
                    if (win) {
                      try {
                        win.opener = null;
                      } catch {}
                      e.preventDefault();
                    }
                  } catch {
                    // Fallback to native <a target="_blank"> navigation
                  }
                };
                return (
                  <>
                    <a
                      id="ador-confirm-telegram-btn"
                      href={telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleOpenCoordinatorTelegram}
                      className="ador-white-cta-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#004AAD] font-bold border border-[#004AAD] text-xs sm:text-sm shadow-md transition-all cursor-pointer no-underline"
                    >
                      <Send className="w-4 h-4 text-[#004AAD] shrink-0" />
                      <span className="text-[#004AAD] font-bold">{i18n.openTelegramBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                    </a>
                    <p className="text-[11px] text-white font-mono mt-2">
                      Official Coordinator:{' '}
                      <a
                        href={telegramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleOpenCoordinatorTelegram}
                        className="underline text-white hover:opacity-90 cursor-pointer"
                      >
                        https://t.me/adortutors
                      </a>
                    </p>
                  </>
                );
              })()}
            </div>
          </div>

          {/* Applicant Profile Information Card — Profile Photo Only (No Uploaded Documents Exposed Here) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-[#004AAD] text-[#004AAD] space-y-5 shadow-xs">
            <div className="flex flex-col items-center justify-center text-center gap-3">
              {/* 1. Top: Tutor Profile Image (Falls back to initials only if no photo was uploaded) */}
              {(() => {
                const vaultPhotoRec =
                  getCachedVaultRecord(tutorIdKey, 'profilePhotoUrl', tutorEmailKey) ||
                  getCachedVaultRecord(tutorIdKey, 'profilePictureUrl', tutorEmailKey);
                const rawCandidates = [
                  (tutor as any)?.profilePhotoUrl,
                  (tutor as any)?.profilePictureUrl,
                  tutor?.avatarUrl,
                  (currentUser as any)?.profilePhotoUrl,
                  (currentUser as any)?.profilePictureUrl,
                  currentUser.avatarUrl,
                  vaultPhotoRec?.dataUrl,
                  asyncVaultAvatar,
                  tutorIdKey ? localStorage.getItem(`ador_tutor_avatar_${tutorIdKey}`) : null,
                  tutorEmailKey ? localStorage.getItem(`ador_tutor_avatar_${tutorEmailKey}`) : null,
                ];
                const validAvatarRaw = !avatarLoadError
                  ? rawCandidates.find(
                      (c) =>
                        typeof c === 'string' &&
                        c.trim().length > 0 &&
                        !c.includes('unsplash.com') &&
                        !c.startsWith('vault://') &&
                        !c.startsWith('/uploads/') &&
                        !c.startsWith('data:image/svg+xml')
                    )
                  : undefined;
                if (validAvatarRaw) {
                  const normalizedUrl = normalizeServerUploadUrl(validAvatarRaw.trim());
                  const finalAvatarSrc =
                    normalizedUrl.startsWith('data:') || normalizedUrl.startsWith('blob:')
                      ? normalizedUrl
                      : `${normalizedUrl.split('?')[0]}?v=${(tutor as any)?.updatedAt || cacheBustTs}`;
                  return (
                    <img
                      src={finalAvatarSrc}
                      alt={`Profile photo of ${tutorName}`}
                      onError={() => setAvatarLoadError(true)}
                      className="w-24 h-24 rounded-2xl border-2 border-[#004AAD] ring-2 ring-[#004AAD] object-contain bg-white shadow-lg shrink-0"
                    />
                  );
                }
                return (
                  <div className="w-20 h-20 rounded-full border-2 border-white ring-2 ring-[#004AAD] bg-[#004AAD] text-white flex items-center justify-center text-xl font-black shadow-lg shrink-0">
                    {tutorName
                      .trim()
                      .split(/\s+/)
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase() || 'AT'}
                  </div>
                );
              })()}

              {/* 2. Middle: Pending Approval Status Badge Directly Below Profile Photo */}
              <span
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#004AAD] shadow-sm ${
                  isDeclined ? 'bg-white text-[#004AAD]' : 'bg-[#004AAD] text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{isDeclined ? i18n.statusDeclined : i18n.statusPending}</span>
              </span>

              {/* 3. Bottom: Tutor Name, Phone, Email & Registration ID with Comfortable Line Spacing */}
              <div className="w-full space-y-1.5 pt-1">
                <h4 className="text-base sm:text-lg font-black text-[#004AAD] leading-snug break-words">
                  {tutorName}
                </h4>
                <div className="flex flex-col items-center justify-center gap-1.5 text-xs text-[#004AAD] font-semibold leading-relaxed">
                  {tutorPhone && (
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                      <span>Phone: {tutorPhone}</span>
                    </span>
                  )}
                  {tutorEmail && (
                    <span className="inline-flex items-center justify-center gap-1.5 break-all">
                      <Mail className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                      <span>{tutorEmail}</span>
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[#004AAD]">
                    Registration ID: {tutor?.id || currentUser.id || 'TUT-PENDING'}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-t-2 border-[#004AAD] pt-4 text-center sm:text-left">
              <div>
                <span className="text-[#004AAD] font-bold block text-[11px] uppercase tracking-wider">{i18n.qualLabel}</span>
                <strong className="text-[#004AAD] font-black">{tutorEducation}</strong>
              </div>
              <div>
                <span className="text-[#004AAD] font-bold block text-[11px] uppercase tracking-wider">{i18n.assignedStatusLabel}</span>
                <strong className="text-[#004AAD] font-black">
                  {i18n.awaitingText}
                </strong>
              </div>
            </div>
          </div>

          {/* Action Footer Buttons — Pure White & #004AAD */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={handleRefresh}
              disabled={isChecking}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 border-white bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] text-xs font-extrabold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
              <span>{isChecking ? i18n.checkingStatus : i18n.checkStatusBtn}</span>
            </button>

            <button
              onClick={onSignOut}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border-2 border-[#004AAD] text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{i18n.signOutBtn}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
