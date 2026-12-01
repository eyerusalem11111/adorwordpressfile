import React, { useState } from 'react';
import { CurrentUser, SupportedLanguage } from '../types';
import { AdorLogo } from './AdorLogo';
import { buildTelegramCoordinatorUrl } from '../utils/telegramRedirect';
import { 
  ShieldAlert, 
  Send, 
  Clock, 
  RefreshCw, 
  LogOut, 
  Phone, 
  CheckCircle2,
  BookOpen,
  MapPin
} from 'lucide-react';

interface ParentPendingApprovalScreenProps {
  currentUser: CurrentUser;
  parentRegistration?: any;
  onSignOut: () => void;
  onCheckStatus?: () => void;
  language?: SupportedLanguage;
}

export const ParentPendingApprovalScreen: React.FC<ParentPendingApprovalScreenProps> = ({
  currentUser,
  parentRegistration,
  onSignOut,
  onCheckStatus,
  language = 'en',
}) => {
  const [isChecking, setIsChecking] = useState(false);

  const handleRefresh = () => {
    setIsChecking(true);
    if (onCheckStatus) {
      onCheckStatus();
    }
    setIsChecking(false);
  };

  const parentName = parentRegistration?.parentFullName || currentUser.name || 'Ador Parent';
  const studentName = parentRegistration?.studentFullName || 'Student';
  const gradeLevel = Array.isArray(parentRegistration?.studentGradeLevel) 
    ? parentRegistration.studentGradeLevel.join(', ') 
    : (parentRegistration?.studentGradeLevel || 'KG - Secondary');
  const location = parentRegistration?.subcity 
    ? `${parentRegistration.subcity}${parentRegistration.specificArea ? ', ' + parentRegistration.specificArea : ''}`
    : 'Ethiopia';

  const isDeclined = parentRegistration?.status === 'declined' || currentUser.status === 'declined';

  const isAmharic = language === 'am';
  const isOromo = language === 'om';

  const i18n = {
    badgeDeclined: isAmharic ? 'ምዝገባ ውድቅ ተደርጓል (ታግዷል)' : isOromo ? 'Galmeen Didameera (Dhorkame)' : 'Registration Declined (Blocked)',
    badgePending: isAmharic ? 'የተማሪ ምዝገባ በግምገማ ላይ ነው' : isOromo ? 'Galmeen Barataa Qoratamaa Jira' : 'Intake Registration Under Review',
    titleDeclined: isAmharic
      ? 'የወላጅ መለያ በአስተዳዳሪ ውድቅ ተደርጓል (መዳረሻ ለዘላለም ታግዷል)'
      : isOromo
      ? 'Galmeen Maatii Didameera: Seensi Daashboordii Dhorkameera'
      : 'Registration Declined: Dashboard Access Blocked Forever',
    titlePending: isAmharic
      ? 'የወላጅና ተማሪ መለያ በአስተዳዳሪ ማረጋገጫ በመጠባበቅ ላይ ነው'
      : isOromo
      ? 'Herregni Maatii Mirkaneessa Bulchaa Eegaa Jira'
      : 'Parent Account Locked: Pending Admin Verification',
    subtitleDeclined: isAmharic
      ? 'የምዝገባ ጥያቄዎ በአስተዳዳሪ ውድቅ ተደርጓል፤ ዳሽቦርዱን የመጠቀም መብት በቋሚነት ታግዷል።'
      : isOromo
      ? 'Gaaffiin galmee keessan Bulchiinsa Ador-iin qoratamee didameera. Seensi daashboordii dhaabbataadhaan cufameera.'
      : 'Your registration has been reviewed and declined by Ador Administration. Dashboard access is blocked permanently.',
    subtitlePending: isAmharic
      ? 'የተማሪ ምዝገባዎ በአዶር ቱቶሪያል ሴንተር አስተዳደር ተገምግሞ እስካልጸደቀ ድረስ የወላጅ ፖርታልን መጠቀም አይቻልም።'
      : isOromo
      ? 'Galmeen barataa keessan Bulchiinsa Giddugala Qo’annoo Ador-iin mirkanaa’aa jira. Erga mirkanaa’ee booda daashboordiin guutuun ni banama.'
      : 'Your student intake is being verified by Ador Tutorial Center administration. Once verified, full dashboard access and tutor dispatch will be unlocked.',
    protocolHeading: isDeclined
      ? (isAmharic ? 'የአስተዳደር ውሳኔ፡ መዳረሻ ውድቅ ተደርጓል' : isOromo ? 'Murtii Bulchiinsaa: Seensi Didameera' : 'Administrative Decision: Access Declined')
      : (isAmharic ? 'የአዶር ጥራት ማረጋገጫ ሂደት' : isOromo ? 'Adeemsa Mirkaneessa Qulqullinaa Ador' : 'Ador Quality Verification Protocol'),
    protocolBody: isDeclined
      ? (isAmharic
          ? 'የአዶር አካዳሚክ አስተዳደር ይህንን ማመልከቻ ገምግሞ ውድቅ አድርጎታል። በድርጅቱ ደንብ መሰረት የዳሽቦርድ መዳረሻ በቋሚነት ተዘግቷል።'
          : isOromo
          ? 'Bulchiinsi Barnootaa Ador iyyata kana qoratee dideera. Seensi daashboordii dhaabbataadhaan cufamee tura.'
          : 'Ador Academic Administration has reviewed this application and decided not to proceed. In accordance with organizational governance, dashboard access remains permanently locked.')
      : (isAmharic
          ? 'ሁሉም የወላጆች ምዝገባ እና የቤት አስተማሪ ጥያቄዎች ከመስተናገዳቸው በፊት በአካዳሚክ አስተባባሪ ተረጋግጠው ይጸድቃሉ።'
          : isOromo
          ? 'Galmeen maatii fi gaaffiin barsiisaa dhuunfaa hundi osoo barsiisaan hin ramadamin dura Garee Qindeessituu Barnootaa keenyaan ni mirkanaa’u.'
          : 'All parent registrations and student profiles are verified by our Academic Coordination team prior to active tutor placement and dispatch.'),
    registeredParentLabel: isAmharic ? 'የተመዘገበ ወላጅ' : isOromo ? 'Maatii Galmaa’e' : 'Registered Parent',
    statusDeclined: isAmharic ? 'ውድቅ ተደርጓል (ታግዷል)' : isOromo ? 'Didameera (Dhorkame)' : 'Declined (Blocked)',
    statusPending: isAmharic ? 'ማረጋገጫ በመጠባበቅ ላይ (Pending Approval)' : isOromo ? 'Mirkaneessa Eegaa Jira (Pending Approval)' : 'Pending Approval',
    studentLabel: isAmharic ? 'ተማሪ' : isOromo ? 'Barataa' : 'Student',
    locationLabel: isAmharic ? 'አድራሻ' : isOromo ? 'Teessoo' : 'Location',
    dispatchContactTitle: isAmharic ? 'የማረጋገጫ ሁኔታን ይፈትሹ' : isOromo ? 'Haala Mirkaneessaa & Quunnamtii' : 'Approval & Dispatch Contact',
    checkingSystem: isAmharic ? 'በመፈተሽ ላይ...' : isOromo ? 'Qoratamaa Jira...' : 'Checking System...',
    checkStatusBtn: isAmharic ? 'የማረጋገጫ ሁኔታን ያረጋግጡ' : isOromo ? 'Haala Mirkaneessaa Ilaali' : 'Check Approval Status',
    telegramBtn: isAmharic ? 'የቴሌግራም አስተባባሪ (@adortutors)' : isOromo ? 'Qindeessaa Telegram (@adortutors)' : 'Telegram Coordinator (@adortutors)',
    signOutBtn: isAmharic ? 'ውጣ / ወደ መነሻ ተመለስ' : isOromo ? 'Ba’i / Gara Fuula Jalqabaatti Deebi’i' : 'Sign Out & Return Home',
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
              <div>
                <p className="font-black text-sm text-[#004AAD]">
                  {i18n.protocolHeading}
                </p>
                <p className="text-xs font-medium text-[#004AAD] leading-relaxed mt-1">
                  {i18n.protocolBody}
                </p>
              </div>
            </div>
          </div>

          {/* Student & Parent Profile Card — Centered Vertical Stack (Zero Horizontal Collision) */}
          <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#004AAD] bg-white text-[#004AAD] space-y-4 shadow-xs">
            <div className="flex flex-col items-center justify-center text-center gap-3 border-b-2 border-[#004AAD] pb-4">
              {/* 1. Top: Circular Profile Image */}
              {(() => {
                const parentEmailKey = (parentRegistration?.email || currentUser.email || '').trim().toLowerCase();
                const parentIdKey = parentRegistration?.id || currentUser.id || '';
                const rawCandidates = [
                  parentRegistration?.profilePictureUrl,
                  (parentRegistration as any)?.avatarUrl,
                  currentUser.avatarUrl,
                  (currentUser as any)?.profilePictureUrl,
                  parentIdKey ? localStorage.getItem(`ador_parent_avatar_${parentIdKey}`) : null,
                  parentEmailKey ? localStorage.getItem(`ador_parent_avatar_${parentEmailKey}`) : null,
                ];
                const validAvatar = rawCandidates.find(
                  (c) => typeof c === 'string' && c.trim().length > 0 && !c.includes('unsplash.com') && !c.startsWith('vault://')
                );
                if (validAvatar) {
                  return (
                    <img
                      src={validAvatar}
                      alt={`Profile photo of ${parentName}`}
                      className="w-24 h-24 rounded-2xl border-2 border-[#004AAD] ring-2 ring-[#004AAD] object-contain bg-white shadow-lg shrink-0"
                    />
                  );
                }
                return (
                  <div className="w-20 h-20 rounded-full border-2 border-white ring-2 ring-[#004AAD] bg-[#004AAD] text-white flex items-center justify-center text-xl font-black shadow-lg shrink-0">
                    {parentName
                      .trim()
                      .split(/\s+/)
                      .map((part: string) => part[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase() || 'AP'}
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

              {/* 3. Bottom: Parent Name, Phone & Registration ID */}
              <div className="w-full space-y-1.5 pt-1">
                <p className="text-[11px] font-extrabold text-[#004AAD] uppercase tracking-wider">
                  {i18n.registeredParentLabel}
                </p>
                <p className="text-base sm:text-lg font-black text-[#004AAD] leading-snug break-words">
                  {parentName}
                </p>
                <div className="flex flex-col items-center justify-center gap-1 text-xs font-semibold text-[#004AAD] leading-relaxed">
                  {(parentRegistration?.phoneNumber1 || currentUser.phone) && (
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                      <span>Phone: {parentRegistration?.phoneNumber1 || currentUser.phone}</span>
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[#004AAD]">
                    Registration ID: {parentRegistration?.id || currentUser.id || 'PAR-PENDING'}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="flex items-center gap-2 text-[#004AAD] font-semibold">
                <BookOpen className="w-4 h-4 text-[#004AAD] shrink-0" />
                <span>{i18n.studentLabel}: <strong className="font-black">{studentName}</strong> ({gradeLevel})</span>
              </div>
              <div className="flex items-center gap-2 text-[#004AAD] font-semibold">
                <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                <span>{i18n.locationLabel}: <strong className="font-black">{location}</strong></span>
              </div>
            </div>
          </div>

          {/* Fast-Track Admin Dispatch Actions */}
          <div className="space-y-3 pt-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#004AAD] text-center">
              {i18n.dispatchContactTitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={isChecking}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl font-extrabold text-xs bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] border-2 border-white shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
                <span>{isChecking ? i18n.checkingSystem : i18n.checkStatusBtn}</span>
              </button>

              {(() => {
                const cleanParentName = (parentName || 'Ador Parent').trim();
                const parentGreeting = `Greeting Ador Tutorial Center Coordinator, I am ${cleanParentName}. I would like to discuss the Terms and Conditions.`;
                const parentTelegramHref = `https://t.me/adortutors?text=${encodeURIComponent(parentGreeting)}`;
                return (
                  <a
                    href={parentTelegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      (window as any).__adorExternalHandoffAt = Date.now();
                      try {
                        const win = window.open(parentTelegramHref, '_blank');
                        if (win) {
                          try {
                            win.opener = null;
                          } catch {}
                          e.preventDefault();
                        }
                      } catch {}
                    }}
                    className="ador-white-cta-btn w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs bg-white text-[#004AAD] border-2 border-[#004AAD] shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer no-underline"
                  >
                    <Send className="w-4 h-4 text-[#004AAD] shrink-0" />
                    <span className="text-[#004AAD] font-bold">{i18n.telegramBtn}</span>
                  </a>
                );
              })()}
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-[#004AAD] font-bold pt-1">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#004AAD]" />
                <span>Call Hotline: +251 912 629 431 • Call: +251 961 173 718</span>
              </span>
            </div>
          </div>

          {/* Sign Out Button */}
          <div className="pt-4 border-t-2 border-[#004AAD] flex justify-center">
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border-2 border-[#004AAD] transition-colors py-2.5 px-5 rounded-xl cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{i18n.signOutBtn}</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
