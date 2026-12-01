import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { 
  ActiveView, 
  SupportedLanguage, 
  PaymentRecord, 
  TutorProfile, 
  TutoringJob, 
  JobApplication, 
  MonthlyReport,
  CurrentUser,
  ParentRegistration19,
  TutorRegistration21,
  SubAdminUser,
  AdminDesignation,
  TutorMonthlyPayout
} from './types';
import { 
  INITIAL_PAYMENTS, 
  INITIAL_TUTORS, 
  INITIAL_JOBS, 
  INITIAL_APPLICATIONS, 
  INITIAL_REPORTS,
  INITIAL_SUBADMINS,
  INITIAL_TUTOR_PAYOUTS
} from './data/initialData';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { PublicWebsite } from './components/PublicWebsite';
import { ToastContainer, ToastMessage } from './components/Toast';
import { ErrorBoundary } from './components/ErrorBoundary';
import { UserUniquenessCheckItem } from './utils/ethiopianValidation';
const ReceiptModal = React.lazy(() => import('./components/ReceiptModal').then(m => ({ default: m.ReceiptModal })));
const NewJobModal = React.lazy(() => import('./components/NewJobModal').then(m => ({ default: m.NewJobModal })));
const PublicApplyModal = React.lazy(() => import('./components/PublicApplyModal').then(m => ({ default: m.PublicApplyModal })));
const SignInModal = React.lazy(() => import('./components/SignInModal').then(m => ({ default: m.SignInModal })));
const RoleSelectModal = React.lazy(() => import('./components/RoleSelectModal').then(m => ({ default: m.RoleSelectModal })));
const ParentRegistrationModal = React.lazy(() => import('./components/ParentRegistrationModal').then(m => ({ default: m.ParentRegistrationModal })));
const TutorRegistrationModal = React.lazy(() => import('./components/TutorRegistrationModal').then(m => ({ default: m.TutorRegistrationModal })));
const AdminRegistrationModal = React.lazy(() => import('./components/AdminRegistrationModal').then(m => ({ default: m.AdminRegistrationModal })));
import { TutorPendingApprovalScreen } from './components/TutorPendingApprovalScreen';
import { ParentPendingApprovalScreen } from './components/ParentPendingApprovalScreen';
const AccessDeniedModal = React.lazy(() => import('./components/AccessDeniedModal').then(m => ({ default: m.AccessDeniedModal })));
const ParentPortal = React.lazy(() => import('./components/ParentPortal').then(m => ({ default: m.ParentPortal })));
const TutorPortal = React.lazy(() => import('./components/TutorPortal').then(m => ({ default: m.TutorPortal })));
const AdminPortal = React.lazy(() => import('./components/AdminPortal').then(m => ({ default: m.AdminPortal })));
const FirebasePasswordResetModal = React.lazy(() => import('./components/FirebasePasswordResetModal').then(m => ({ default: m.FirebasePasswordResetModal })));
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
import { syncManager, syncSessionToServer, clearSessionOnServer } from './utils/syncManager';
import {
  safeStorage,
  PENDING_REGISTRATIONS_KEY,
  getStoredRegistrations,
  saveRegistration,
  updateStoredRegistrationStatus,
  removeStoredRegistration,
} from './utils/safeStorage';
import { redirectToAdorTutorsTelegram } from './utils/telegramRedirect';
import { recordAuditMutation } from './utils/auditVersionControl';
import {
  parseDeepRoute,
  findJobByRouteParam,
  getJobCanonicalPath,
  syncDocumentSeoAndSchema,
  sanitizeSafeDocumentUrl,
  resolveSitePath,
} from './utils/seoAndRouting';
import { KeyRound } from 'lucide-react';
import {
  getNextJobId,
  formatShortJobId,
  formatShortTutorId,
  formatShortParentId,
  buildEmailBoundTutorId,
  buildEmailBoundParentId,
} from './utils/idGenerator';

// Strict identity resolver: When an authenticated user has an email address,
// we MUST resolve strictly by email so a colliding or stale userId never loads
// another tutor's or parent's profile (e.g., tutor03@gmail.com).
function findEntityByEmailOrSafeId<T extends { id?: string; email?: string }>(
  list: T[],
  userId?: string,
  userEmail?: string
): T | undefined {
  if (!Array.isArray(list) || list.length === 0) return undefined;
  const cleanEmail = (userEmail || '').trim().toLowerCase();
  if (cleanEmail) {
    if (MOCK_EMAILS_SET.has(cleanEmail)) {
      return undefined;
    }
    return list.find(item => (item.email || '').trim().toLowerCase() === cleanEmail);
  }
  const cleanId = (userId || '').trim();
  if (cleanId) {
    if (MOCK_IDS_SET.has(cleanId) || cleanId.toLowerCase() === 'tutor03') return undefined;
    return list.find(item => {
      if ((item.id || '').trim() !== cleanId) return false;
      return !isLegacyMockRecord(item);
    });
  }
  return undefined;
}

const ADOR_APP_RELEASE_VERSION = '8.5.0';
const MOCK_EMAILS_SET = new Set([
  'tutor03@gmail.com',
  'tutor0@gmail.com',
  'almaz.m@gmail.com',
  'dawit.y@gmail.com',
  'daniel.k@gmail.com',
  'kassahun.b@gmail.com',
  'bethlehem.t@gmail.com',
  'dawit.b@gmail.com',
  'henok.t@adortutorial.com',
  'ruhamahailu@gmail.com',
]);
const MOCK_STUDENT_NAMES_SET = new Set([
  'samuel kassahun',
  'liya daniel',
  'yafet dawit',
  'katriel frezer',
  'bezawit zerihun',
  'samuel kassahun (grade 11)',
  'samuel kassahun (grade 12)',
  'samuel kassahun (grade 11 physics)',
  'samuel kassahun (grade 12 physics)',
  'liya daniel (grade 10 igcse)',
  'yafet dawit (grade 8)',
  'yafet dawit (grade 10 igcse)',
]);
const MOCK_IDS_SET = new Set([
  'pay-001',
  'pay-002',
  'pay-003',
  'pay-004',
  'app-501',
  'app-502',
  'rep-901',
  'rep-902',
  'rep-903',
  'payout-101',
  'payout-102',
  'payout-103',
  'att-1',
  'att-2',
  'inq-101',
  'inq-102',
  'rev-init-101',
  'rev-init-102',
  'rev-init-103',
]);

function isLegacyMockRecord(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  if (item.id && MOCK_IDS_SET.has(String(item.id).trim())) return true;
  const ref = String(item.reference || '').trim();
  const stName = String(item.studentName || '').trim().toLowerCase();
  if (ref.startsWith('INTAKE-') || stName === 'student0001') return true;
  const emailCandidates = [
    item.email,
    item.parentEmail,
    item.tutorEmail,
  ];
  for (const em of emailCandidates) {
    if (em && MOCK_EMAILS_SET.has(String(em).trim().toLowerCase())) return true;
  }
  const studentCandidates = [item.studentName, item.studentFullName];
  for (const st of studentCandidates) {
    if (st && MOCK_STUDENT_NAMES_SET.has(String(st).trim().toLowerCase())) return true;
  }
  const nameCandidates = [item.name, item.fullName, item.tutorName, item.parentName];
  for (const nm of nameCandidates) {
    const cleanName = String(nm || '').trim().toLowerCase();
    if (
      cleanName === 'kassahun bekele' ||
      cleanName === 'bethlehem tadesse' ||
      cleanName === 'almaz mengistu' ||
      cleanName === 'dawit yohannes' ||
      cleanName === 'daniel kebede' ||
      cleanName === 'henok tadesse' ||
      cleanName === 'dawit bekele' ||
      cleanName === 'katriel frezer' ||
      cleanName === 'bezawit zerihun' ||
      cleanName === 'w/ro ruhama hailu' ||
      cleanName === 'ruhama hailu'
    ) {
      return true;
    }
  }
  return false;
}

if (typeof window !== 'undefined') {
  try {
    const prevVersion = safeStorage.getItem('ador_app_release_version');
    if (prevVersion !== ADOR_APP_RELEASE_VERSION) {
      safeStorage.setItem('ador_app_release_version', ADOR_APP_RELEASE_VERSION);
      // Preserve valid authenticated user sessions across app updates; only clear legacy mock accounts
      try {
        const existingUserRaw = safeStorage.getItem('ador_current_user');
        if (existingUserRaw) {
          const parsedExisting = JSON.parse(existingUserRaw);
          if (isLegacyMockRecord(parsedExisting)) {
            safeStorage.removeItem('ador_current_user');
            safeStorage.removeItem('ador_active_view');
          }
        }
      } catch {}
    }

    // One-time clean storage migration to purge any cached legacy mock/demo records
    if (safeStorage.getItem('ador_mock_purge_v7') !== 'done') {
      safeStorage.setItem('ador_mock_purge_v7', 'done');
      const legacyDemoKeys = [
        'mock_records',
        'dummy_students',
        'ador_demo_mode',
        'ador_demo_users',
        'ador_demo_students',
        'ador_demo_payments',
        'ador_password_tutor03@gmail.com',
        'ador_password_tutor0@gmail.com',
        'ador_user_role_tutor03@gmail.com',
        'ador_user_role_tutor0@gmail.com',
      ];
      legacyDemoKeys.forEach((k) => {
        safeStorage.removeItem(k);
        try {
          window.localStorage.removeItem(k);
        } catch {}
      });
      try {
        for (let i = window.localStorage.length - 1; i >= 0; i--) {
          const key = window.localStorage.key(i);
          if (key && key.startsWith('ador_demo_')) {
            window.localStorage.removeItem(key);
          }
        }
      } catch {}

      const collectionKeys = [
        'ador_payments',
        'ador_tutors',
        'ador_applications',
        'ador_reports',
        'ador_tutor_payouts',
        'ador_daily_attendance_logs',
        'ador_parent_inquiries',
        'ador_parent_tutoring_requests',
        'ador_parent_registrations',
        'ador_tutor_registrations',
        'ador_pending_registrations_v1',
      ];
      collectionKeys.forEach((colKey) => {
        try {
          const raw = safeStorage.getItem(colKey) || window.localStorage.getItem(colKey);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              const filtered = parsed.filter((entry) => !isLegacyMockRecord(entry));
              safeStorage.setItem(colKey, JSON.stringify(filtered));
            }
          }
        } catch {}
      });

      // Reset current user if it was logged into a purged mock demo account
      try {
        const rawUser = safeStorage.getItem('ador_current_user');
        if (rawUser) {
          const parsedUser = JSON.parse(rawUser);
          if (isLegacyMockRecord(parsedUser)) {
            safeStorage.removeItem('ador_current_user');
          }
        }
      } catch {}

      safeStorage.setItem('ador_mock_purge_v6', 'done');
    }

    if (safeStorage.getItem('ador_mock_purge_v8') !== 'done') {
      safeStorage.setItem('ador_mock_purge_v8', 'done');
      try {
        for (let i = 0; i < window.localStorage.length; i++) {
          const key = window.localStorage.key(i);
          if (key) {
            const val = window.localStorage.getItem(key);
            if (val && (val.includes('doc-558851') || val.includes('558851366812f2347d31'))) {
              try {
                const parsed = JSON.parse(val);
                const cleanObj = (function sanitize(o: any): any {
                  if (typeof o === 'string') {
                    if (o.includes('doc-558851') || o.includes('558851366812f2347d31')) return '';
                    return o;
                  } else if (Array.isArray(o)) {
                    return o.map(sanitize);
                  } else if (o && typeof o === 'object') {
                    const res: any = {};
                    for (const [k, v] of Object.entries(o)) {
                      res[k] = sanitize(v);
                    }
                    return res;
                  }
                  return o;
                })(parsed);
                safeStorage.setItem(key, JSON.stringify(cleanObj));
              } catch {
                safeStorage.removeItem(key);
              }
            }
          }
        }
      } catch {}
    }
  } catch {}
}

function deduplicateJobs(list: any[]): TutoringJob[] {
  if (!Array.isArray(list)) return [];
  const seenIds = new Set<string>();
  const seenFingerprints = new Set<string>();
  const result: TutoringJob[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const rawId = String(item.id || '').trim();
    if (!rawId) continue;
    const normalizedId = formatShortJobId(rawId, result.length);
    if (seenIds.has(normalizedId)) continue;
    const sanitizedTitle = String(item.title || '')
      .trim()
      .replace(/tutorin+g/gi, (m) => (m[0] === 'T' ? 'Tutoring' : 'tutoring'));
    const fp = `${sanitizedTitle.toLowerCase()}|${String(item.location || '').trim().toLowerCase()}|${String(item.grade || '').trim().toLowerCase()}|${String(item.postedDate || '').trim()}`;
    if (seenFingerprints.has(fp)) continue;
    seenIds.add(normalizedId);
    seenFingerprints.add(fp);

    const combinedText = `${sanitizedTitle} ${item.grade || ''} ${(item.subjects || []).join(' ')} ${item.requirements || ''} ${item.curriculum || ''}`.toLowerCase();
    const isIntl = /igcse|cambridge|ib\b|baccalaureate|a-level|edexcel|oxfordaqa|american/.test(combinedText);
    const inferredCurriculum = item.curriculum || (isIntl ? 'Cambridge IGCSE' : 'Ethiopian National Curriculum');
    const isBaselineId = ['job001', 'job002', 'job003', 'job004'].includes(normalizedId);
    const normalizedStatus = isBaselineId && item.isClosed !== true ? 'open' : (item.status || 'open');

    result.push({
      ...(item as TutoringJob),
      id: normalizedId,
      title: sanitizedTitle || item.title,
      curriculum: inferredCurriculum,
      status: normalizedStatus,
    });
  }
  return result;
}

function deduplicateById<T extends { id: string }>(list: any[]): T[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object' || !item.id) continue;
    const id = String(item.id).trim();
    if (seen.has(id)) continue;
    seen.add(id);
    result.push(item as T);
  }
  return result;
}

export default function App() {
  // Current Authenticated User & RBAC state — synchronized across desktop & mobile
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    try {
      const saved = safeStorage.getItem('ador_current_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.role && parsed.role !== 'guest' && parsed.email && !isLegacyMockRecord(parsed)) {
          try {
            window.sessionStorage?.setItem('ador_session_authenticated', 'true');
          } catch {}
          return parsed;
        }
        safeStorage.removeItem('ador_current_user');
      }
    } catch (e) {
      // fallback
    }
    // Default to guest
    return {
      id: 'guest',
      role: 'guest',
      name: 'Guest Visitor',
      email: '',
    };
  });

  // Active View State: preserve authenticated or pending-verification portal view when stored or linked
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    if (typeof window !== 'undefined' && currentUser.role !== 'guest') {
      const savedView = safeStorage.getItem('ador_active_view');
      if (savedView === currentUser.role) {
        return currentUser.role as ActiveView;
      }
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const rawPath = window.location.pathname.toLowerCase();
      if (
        rawHash === currentUser.role ||
        rawHash === `dashboard/${currentUser.role}` ||
        rawPath.includes(`/dashboard/${currentUser.role}`) ||
        rawPath.includes(`/${currentUser.role}-portal`) ||
        savedView !== 'website'
      ) {
        return currentUser.role as ActiveView;
      }
    }
    return 'website';
  });

  // Multilingual State (Supported: en, am, om, ti, so, ar, fr, es, de, zh, sw)
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    const saved = safeStorage.getItem('ador_lang');
    return (saved as SupportedLanguage) || 'en';
  });

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Dark / Light Mode Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = safeStorage.getItem('ador_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      if (document.body) document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.removeAttribute('data-theme');
      if (document.body) document.body.classList.remove('dark');
    }
    safeStorage.setItem('ador_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Core Data Collections with non-destructive localStorage & ador_pending_registrations_v1 hydration
  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    try {
      const saved = safeStorage.getItem('ador_payments');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const savedPayments = parsed;
          return savedPayments
            .filter(p => p.month !== 'Initial Placement' && !String(p.month || '').includes('Initial Placement'))
            .filter((p: PaymentRecord) => {
              if (!p || isLegacyMockRecord(p)) return false;
              if (!p.parentId && !p.parentEmail) return false;
              return true;
            })
            .map((p: PaymentRecord, idx: number) => ({
              ...p,
              parentId: formatShortParentId(p.parentId, idx),
            }));
        }
      }
    } catch {}
    return INITIAL_PAYMENTS;
  });

  // Registrations submitted through 19 & 21 flows (merged with ador_pending_registrations_v1 and keyed by email first so no two accounts collide)
  const [parentRegistrations, setParentRegistrations] = useState<ParentRegistration19[]>(() => {
    const map = new Map<string, ParentRegistration19>();
    const usedIds = new Set<string>();
    const addParentEntry = (item: any, idx: number) => {
      if (!item || !item.id || isLegacyMockRecord(item)) return;
      const emailKey = String(item.email || '').trim().toLowerCase();
      const mapKey = emailKey || String(item.id).trim();
      if (map.has(mapKey)) return;
      const normId = emailKey ? buildEmailBoundParentId(emailKey) : formatShortParentId(item.id, idx);
      usedIds.add(normId);
      map.set(mapKey, { ...(item as ParentRegistration19), id: normId });
    };
    try {
      const saved = safeStorage.getItem('ador_parent_registrations');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          parsed.forEach((item, idx) => addParentEntry(item, idx));
        }
      }
    } catch {}
    getStoredRegistrations().forEach((entry, idx) => {
      if (entry && entry.id && (entry.role === 'parent' || entry.parentFullName)) {
        addParentEntry(entry, map.size + idx);
      }
    });
    return Array.from(map.values());
  });

  const [tutorRegistrations, setTutorRegistrations] = useState<TutorRegistration21[]>(() => {
    const map = new Map<string, TutorRegistration21>();
    const usedIds = new Set<string>();
    const addTutorRegEntry = (item: any, idx: number) => {
      if (!item || !item.id || isLegacyMockRecord(item)) return;
      const emailKey = String(item.email || '').trim().toLowerCase();
      const mapKey = emailKey || String(item.id).trim();
      if (map.has(mapKey)) return;
      const normId = emailKey ? buildEmailBoundTutorId(emailKey) : formatShortTutorId(item.id, idx);
      usedIds.add(normId);
      map.set(mapKey, { ...(item as TutorRegistration21), id: normId });
    };
    try {
      const saved = safeStorage.getItem('ador_tutor_registrations');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          parsed.forEach((item, idx) => addTutorRegEntry(item, idx));
        }
      }
    } catch {}
    getStoredRegistrations().forEach((entry, idx) => {
      if (entry && entry.id && (entry.role === 'tutor' || entry.fullName)) {
        addTutorRegEntry(entry, map.size + idx);
      }
    });
    return Array.from(map.values());
  });

  const [tutors, setTutors] = useState<TutorProfile[]>(() => {
    let baseList: TutorProfile[] = INITIAL_TUTORS;
    const usedIds = new Set<string>();
    try {
      const saved = safeStorage.getItem('ador_tutors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          baseList = parsed
            .filter((t: TutorProfile) => !isLegacyMockRecord(t))
            .map((t: TutorProfile, idx: number) => {
              const emailKey = String(t.email || '').trim().toLowerCase();
              const normId = emailKey ? buildEmailBoundTutorId(emailKey) : formatShortTutorId(t.id, idx);
              usedIds.add(normId);
              return {
                ...t,
                id: normId,
              };
            });
        }
      }
    } catch {}
    // Merge any stored tutor registrations so newly registered tutors never vanish on refresh
    const merged = [...baseList];
    const extraRegs: any[] = [...getStoredRegistrations()];
    try {
      const savedTutorRegs = safeStorage.getItem('ador_tutor_registrations');
      if (savedTutorRegs) {
        const parsedRegs = JSON.parse(savedTutorRegs);
        if (Array.isArray(parsedRegs)) extraRegs.push(...parsedRegs);
      }
    } catch {}
    for (const reg of extraRegs) {
      if (reg && reg.id && !isLegacyMockRecord(reg) && (reg.role === 'tutor' || reg.fullName)) {
        const regEmail = String(reg.email || '').trim().toLowerCase();
        const exists = merged.some(t => {
          const tEmail = String(t.email || '').trim().toLowerCase();
          if (tEmail && regEmail) return tEmail === regEmail;
          return !tEmail && !regEmail && t.id === reg.id;
        });
        if (!exists) {
          const resolvedId = regEmail
            ? buildEmailBoundTutorId(regEmail)
            : formatShortTutorId(reg.id, merged.length);
          usedIds.add(resolvedId);
          const isDeclined =
            reg.profileStatus === 'DECLINED' ||
            reg.accreditationStatus === 'declined' ||
            reg.status === 'declined' ||
            reg.status === 'rejected' ||
            reg.membershipStatus === 'declined';
          const isFeeVerified =
            !isDeclined && (reg.membership500Status === 'VERIFIED' || reg.membershipStatus === 'verified');
          const isReceiptSubmitted =
            !isDeclined &&
            !isFeeVerified &&
            (reg.membership500Status === 'RECEIPT_SUBMITTED' || reg.membershipStatus === 'pending_verification');
          const isProfileApproved =
            !isDeclined &&
            (isFeeVerified ||
              isReceiptSubmitted ||
              reg.profileStatus === 'PROFILE_APPROVED' ||
              reg.accreditationStatus === 'approved' ||
              reg.status === 'approved');
          merged.unshift({
            id: resolvedId,
            name: reg.fullName || reg.name || 'Registered Tutor',
            email: reg.email || '',
            phone: reg.phoneNumber || reg.phone || '',
            avatarUrl: reg.profilePictureUrl || reg.avatarUrl || '',
            specialties: reg.tutorTeachingPreferences || ['General Tutoring'],
            education: `${reg.qualificationTier || 'Degree'} in ${reg.fieldOfStudy || 'Education'}`,
            profileStatus: isDeclined ? 'DECLINED' : isProfileApproved ? 'PROFILE_APPROVED' : 'PENDING_VERIFICATION',
            membership500Status: isDeclined
              ? 'DECLINED'
              : isFeeVerified
              ? 'VERIFIED'
              : isReceiptSubmitted
              ? 'RECEIPT_SUBMITTED'
              : 'UNPAID',
            accreditationStatus: (isDeclined ? 'declined' : isProfileApproved ? 'approved' : 'pending') as any,
            membershipStatus: (isDeclined
              ? 'declined'
              : isFeeVerified
              ? 'verified'
              : isReceiptSubmitted
              ? 'pending_verification'
              : 'unpaid') as any,
            membershipMethod: reg.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
            membershipReference: reg.membershipReference || `REG-${String(reg.id).slice(-6)}`,
            membershipReceiptUrl: reg.membershipReceiptUrl,
            membershipDate: reg.registrationDate || new Date().toISOString().split('T')[0],
            highestTierDocUrl: reg.highestTierDocUrl,
            tempoUrl: reg.tempoUrl,
            transcriptUrl: reg.transcriptUrl,
            entranceExamUrl: reg.entranceExamUrl,
            cvResumeUrl: reg.cvResumeUrl,
            nationalIdUrl: reg.nationalIdUrl,
            universityStudentIdUrl: reg.universityStudentIdUrl,
            coverLetterText: reg.coverLetterText,
            documentMeta: reg.documentMeta,
          });
        }
      }
    }
    return merged;
  });

  const [jobs, setJobs] = useState<TutoringJob[]>(() => {
    try {
      const saved = safeStorage.getItem('ador_jobs');
      if (saved) {
        const parsed = JSON.parse(saved);
        const cleaned = deduplicateJobs(parsed);
        if (Array.isArray(parsed) && cleaned.length !== parsed.length) {
          safeStorage.setItem('ador_jobs', JSON.stringify(cleaned));
        }
        return cleaned.length > 0 ? cleaned : deduplicateJobs(INITIAL_JOBS);
      }
    } catch {}
    return deduplicateJobs(INITIAL_JOBS);
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = safeStorage.getItem('ador_applications');
      if (saved) {
        const parsed = JSON.parse(saved);
        return deduplicateById<JobApplication>(parsed);
      }
    } catch {}
    return deduplicateById<JobApplication>(INITIAL_APPLICATIONS);
  });

  // Immediately sanitize any pre-existing duplicate job keys in state or localStorage on mount
  useEffect(() => {
    setJobs(prev => {
      const cleaned = deduplicateJobs(prev);
      if (cleaned.length !== prev.length) {
        safeStorage.setItem('ador_jobs', JSON.stringify(cleaned));
        return cleaned;
      }
      return prev;
    });
  }, []);

  // Requirement 6: Do NOT automatically unpublish or archive jobs when an educator applies or gets assigned.
  // Jobs remain active ('open') until an administrator explicitly clicks "Delete Job" or toggles "Mark Filled / Archived".

  const [reports, setReports] = useState<MonthlyReport[]>(() => {
    const saved = safeStorage.getItem('ador_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  // Sub-Administrators & Role Assignments State
  const [subAdmins, setSubAdmins] = useState<SubAdminUser[]>(() => {
    const saved = safeStorage.getItem('ador_subadmins');
    return saved ? JSON.parse(saved) : INITIAL_SUBADMINS;
  });

  // Tutor Monthly Payout Receipts State (Admin to Tutor)
  const [payouts, setPayouts] = useState<TutorMonthlyPayout[]>(() => {
    const saved = safeStorage.getItem('ador_tutor_payouts');
    return saved ? JSON.parse(saved) : INITIAL_TUTOR_PAYOUTS;
  });

  useEffect(() => {
    persistAndBroadcast('ador_tutor_payouts', payouts);
  }, [payouts]);

  // Modals & Notifications State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isNewJobModalOpen, setIsNewJobModalOpen] = useState(false);
  const [selectedJobForApply, setSelectedJobForApply] = useState<TutoringJob | null>(null);

  // Auth & RBAC Modals — never auto-open Sign-In when visiting the root Hero page unless explicitly in #reset-password
  const [isSignInOpen, setIsSignInOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash.toLowerCase();
    if (hash === '#reset-password' || hash === '#forgot-password') return true;
    return false;
  });
  const [signInTargetRole, setSignInTargetRole] = useState<'parent' | 'tutor' | 'admin'>('parent');
  const [isRoleSelectOpen, setIsRoleSelectOpen] = useState(false);
  const [isParentRegOpen, setIsParentRegOpen] = useState(false);
  const [isTutorRegOpen, setIsTutorRegOpen] = useState(false);
  const [isAdminRegOpen, setIsAdminRegOpen] = useState(false);
  const [accessDeniedView, setAccessDeniedView] = useState<ActiveView | null>(null);
  const [isFirebaseResetModalOpen, setIsFirebaseResetModalOpen] = useState(false);
  const [firebaseResetOobCode, setFirebaseResetOobCode] = useState('');
  const [hasPendingReset, setHasPendingReset] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const raw = localStorage.getItem('ador_password_reset_state');
      if (raw) {
        const parsed = JSON.parse(raw);
        return Boolean(parsed && parsed.isForgotMode && Date.now() - (parsed.lastUpdated || 0) < 3 * 3600 * 1000);
      }
    } catch (e) {}
    return false;
  });

  // Receipt Modal State
  const [receiptModal, setReceiptModal] = useState<{
    isOpen: boolean;
    title: string;
    url: string;
    details?: any;
  }>({
    isOpen: false,
    title: 'Payment Receipt Verification',
    url: '',
  });

  // Aggregate all registered accounts across roles to enforce strict uniqueness on email, telegram, and full name
  const allExistingUsers: UserUniquenessCheckItem[] = useMemo(() => {
    const list: UserUniquenessCheckItem[] = [];
    tutors.forEach(t => list.push({ id: t.id, email: t.email, name: t.name, phone: t.phone, role: 'tutor' }));
    tutorRegistrations.forEach(t => list.push({ id: t.id, email: t.email, telegramUsername: t.telegramUsername, name: t.fullName, phone: t.phoneNumber, role: 'tutor' }));
    parentRegistrations.forEach(p => list.push({ id: p.id, email: p.email, telegramUsername: p.telegramUsername, name: p.parentFullName, phone: p.phoneNumber1, role: 'parent' }));
    subAdmins.forEach(s => list.push({ id: s.id, email: s.email, telegramUsername: s.telegramUsername, name: s.name, phone: s.phone, role: 'admin' }));
    // Baseline institutional admin accounts only (zero mock parents or tutors)
    list.push(
      { email: 'admin@adortutorial.com', name: 'Super Admin', role: 'admin' },
      { email: 'academic@adortutorial.com', name: 'Academic Coordinator', role: 'admin' },
      { email: 'finance@adortutorial.com', name: 'Finance Officer', role: 'admin' },
      { email: 'counselor@adortutorial.com', name: 'Student Counselor', role: 'admin' },
      { email: 'eyerusalemmelaku1@gmail.com', name: 'Eyerusalem Melaku', role: 'admin' }
    );
    return list;
  }, [tutors, tutorRegistrations, parentRegistrations, subAdmins]);

  // Resolve current tutor profile when user is a tutor (strictly email-first to prevent ID collision across accounts)
  const currentTutorProfile: TutorProfile = useMemo(() => {
    const cleanEmail = (currentUser.email || '').trim().toLowerCase();
    let found = findEntityByEmailOrSafeId(tutors, currentUser.id, cleanEmail);
    let regFound = findEntityByEmailOrSafeId(tutorRegistrations, currentUser.id, cleanEmail);
    if (!found || !regFound) {
      try {
        if (!found) {
          const rawTutors = safeStorage.getItem('ador_tutors');
          if (rawTutors) {
            found = findEntityByEmailOrSafeId(JSON.parse(rawTutors), currentUser.id, cleanEmail);
          }
        }
        if (!regFound) {
          const rawRegs = safeStorage.getItem('ador_tutor_registrations');
          if (rawRegs) {
            regFound = findEntityByEmailOrSafeId(JSON.parse(rawRegs), currentUser.id, cleanEmail);
          }
        }
      } catch {}
    }
    const fTime = Number((found as any)?.updatedAt || 0);
    const rTime = Number((regFound as any)?.updatedAt || 0);
    const primarySource: any = fTime >= rTime ? (found || regFound) : (regFound || found);
    const secondarySource: any = fTime >= rTime ? regFound : found;

    const isDeclined =
      primarySource?.profileStatus === 'DECLINED' ||
      primarySource?.accreditationStatus === 'declined' ||
      primarySource?.status === 'declined' ||
      primarySource?.status === 'rejected' ||
      primarySource?.membershipStatus === 'declined' ||
      currentUser.status === 'declined' ||
      currentUser.profileStatus === 'DECLINED';

    const isMembership500Verified =
      !isDeclined &&
      (primarySource?.membership500Status === 'VERIFIED' ||
        (!primarySource?.membership500Status &&
          primarySource?.membershipStatus === 'verified' &&
          Boolean(primarySource?.membershipReceiptUrl)) ||
        (primarySource?.membership500Status !== 'UNPAID' &&
          primarySource?.membershipStatus !== 'unpaid' &&
          (secondarySource?.membership500Status === 'VERIFIED' ||
            (!secondarySource?.membership500Status &&
              secondarySource?.membershipStatus === 'verified' &&
              Boolean(secondarySource?.membershipReceiptUrl)))) ||
        (!found && !regFound && currentUser.membership500Status === 'VERIFIED'));

    const isReceiptSubmitted =
      !isDeclined &&
      !isMembership500Verified &&
      (primarySource?.membership500Status === 'RECEIPT_SUBMITTED' ||
        (!primarySource?.membership500Status && primarySource?.membershipStatus === 'pending_verification') ||
        (primarySource?.membership500Status !== 'UNPAID' &&
          primarySource?.membershipStatus !== 'unpaid' &&
          (secondarySource?.membership500Status === 'RECEIPT_SUBMITTED' ||
            (!secondarySource?.membership500Status &&
              secondarySource?.membershipStatus === 'pending_verification'))) ||
        (!found && !regFound && currentUser.membership500Status === 'RECEIPT_SUBMITTED'));

    const isProfileApproved =
      !isDeclined &&
      (isMembership500Verified ||
        isReceiptSubmitted ||
        found?.profileStatus === 'PROFILE_APPROVED' ||
        found?.accreditationStatus === 'approved' ||
        (regFound as any)?.profileStatus === 'PROFILE_APPROVED' ||
        (regFound as any)?.accreditationStatus === 'approved' ||
        regFound?.status === 'approved' ||
        currentUser.profileStatus === 'PROFILE_APPROVED');

    const resolvedProfileStatus = isDeclined
      ? ('DECLINED' as const)
      : isProfileApproved
      ? ('PROFILE_APPROVED' as const)
      : ('PENDING_VERIFICATION' as const);

    const resolvedMembership500Status = isDeclined
      ? ('DECLINED' as const)
      : isMembership500Verified
      ? ('VERIFIED' as const)
      : isReceiptSubmitted
      ? ('RECEIPT_SUBMITTED' as const)
      : ('UNPAID' as const);

    const resolvedAccreditationStatus = isDeclined
      ? ('declined' as const)
      : isProfileApproved
      ? ('approved' as const)
      : ('pending' as const);

    const resolvedMembershipStatus = isDeclined
      ? ('declined' as const)
      : isMembership500Verified
      ? ('verified' as const)
      : isReceiptSubmitted
      ? ('pending_verification' as const)
      : ('unpaid' as const);

    const pickBestTutorPhoto = (...cands: Array<string | undefined | null>): string => {
      for (const c of cands) {
        if (typeof c === 'string' && c.trim() !== '' && !c.startsWith('data:image/svg+xml') && !c.startsWith('/uploads/')) {
          return c.trim();
        }
      }
      return '';
    };

    if (found) {
      const latestAvatar =
        fTime >= rTime
          ? pickBestTutorPhoto(
              (found as any).profilePhotoUrl,
              (found as any).profilePictureUrl,
              found.avatarUrl,
              (regFound as any)?.profilePhotoUrl,
              regFound?.profilePictureUrl,
              (regFound as any)?.avatarUrl,
              (currentUser as any).profilePhotoUrl,
              currentUser.avatarUrl
            )
          : pickBestTutorPhoto(
              (regFound as any)?.profilePhotoUrl,
              regFound?.profilePictureUrl,
              (regFound as any)?.avatarUrl,
              (found as any).profilePhotoUrl,
              (found as any).profilePictureUrl,
              found.avatarUrl,
              (currentUser as any).profilePhotoUrl,
              currentUser.avatarUrl
            );
      return {
        ...found,
        id: regFound?.id && regFound.email?.toLowerCase() === cleanEmail ? regFound.id : found.id,
        name: found.name && found.name !== 'asdfgyhj' ? found.name : (regFound?.fullName || currentUser.name || found.name),
        email: cleanEmail || found.email,
        avatarUrl: latestAvatar,
        profilePictureUrl: latestAvatar,
        profilePhotoUrl: latestAvatar,
        profileStatus: resolvedProfileStatus,
        membership500Status: resolvedMembership500Status,
        accreditationStatus: resolvedAccreditationStatus,
        membershipStatus: resolvedMembershipStatus,
        membershipMethod: found.membershipMethod || (regFound as any)?.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
        membershipReference: found.membershipReference || (regFound as any)?.membershipReference || '',
        membershipReceiptUrl: found.membershipReceiptUrl || (regFound as any)?.membershipReceiptUrl,
      } as any;
    }
    const resolvedId = regFound?.id || currentUser.id || buildEmailBoundTutorId(cleanEmail);
    const fallbackAvatar = pickBestTutorPhoto(
      (regFound as any)?.profilePhotoUrl,
      regFound?.profilePictureUrl,
      (regFound as any)?.avatarUrl,
      (currentUser as any).profilePhotoUrl,
      currentUser.avatarUrl
    );
    return {
      id: resolvedId,
      name: regFound?.fullName || currentUser.name || (cleanEmail ? cleanEmail.split('@')[0] : 'Ador Tutor'),
      phone: regFound?.phoneNumber || currentUser.phone || '',
      email: currentUser.email || regFound?.email || '',
      avatarUrl: fallbackAvatar,
      profilePictureUrl: fallbackAvatar,
      profilePhotoUrl: fallbackAvatar,
      education: regFound ? `${regFound.qualificationTier} in ${regFound.fieldOfStudy}` : 'Registered Tutor Applicant',
      specialties: regFound?.tutorTeachingPreferences || ['Mathematics', 'Science'],
      rating: 5.0,
      studentsCount: 0,
      totalHours: 0,
      hourlyRate: 350,
      status: 'active',
      bio: 'Ador Tutorial Center accredited educator.',
      profileStatus: resolvedProfileStatus,
      membership500Status: resolvedMembership500Status,
      accreditationStatus: resolvedAccreditationStatus as any,
      membershipStatus: resolvedMembershipStatus as any,
      membershipMethod: (regFound as any)?.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
      membershipReference: (regFound as any)?.membershipReference || '',
      membershipReceiptUrl: (regFound as any)?.membershipReceiptUrl,
      verifiedBadges: isMembership500Verified ? ['ID Verified', 'Academic Degree Certified'] : [],
    };
  }, [tutors, tutorRegistrations, currentUser]);

  // Dynamic Role Redirection Post-Approval: automatically promote session state when admin approves tutor or parent
  useEffect(() => {
    if (currentUser.role === 'tutor') {
      const cleanEmail = (currentUser.email || '').trim().toLowerCase();
      const matchedTutor = findEntityByEmailOrSafeId(tutors, currentUser.id, cleanEmail);
      const matchedReg = findEntityByEmailOrSafeId(tutorRegistrations, currentUser.id, cleanEmail);
      const canonicalId = matchedTutor?.id || matchedReg?.id;
      const tTime = Number((matchedTutor as any)?.updatedAt || 0);
      const rTime = Number((matchedReg as any)?.updatedAt || 0);
      const primary: any = tTime >= rTime ? (matchedTutor || matchedReg) : (matchedReg || matchedTutor);
      const secondary: any = tTime >= rTime ? matchedReg : matchedTutor;

      const isDeclined =
        primary?.profileStatus === 'DECLINED' ||
        primary?.accreditationStatus === 'declined' ||
        primary?.status === 'declined' ||
        primary?.membershipStatus === 'declined';
      const isFeeVerified =
        !isDeclined &&
        (primary?.membership500Status === 'VERIFIED' ||
          primary?.membershipStatus === 'verified' ||
          (primary?.membership500Status !== 'UNPAID' &&
            primary?.membershipStatus !== 'unpaid' &&
            (secondary?.membership500Status === 'VERIFIED' || secondary?.membershipStatus === 'verified')));
      const isReceiptSubmitted =
        !isDeclined &&
        !isFeeVerified &&
        (primary?.membership500Status === 'RECEIPT_SUBMITTED' ||
          primary?.membershipStatus === 'pending_verification' ||
          (primary?.membership500Status !== 'UNPAID' &&
            primary?.membershipStatus !== 'unpaid' &&
            (secondary?.membership500Status === 'RECEIPT_SUBMITTED' ||
              secondary?.membershipStatus === 'pending_verification')));
      const isProfileApproved =
        !isDeclined &&
        (isFeeVerified ||
          isReceiptSubmitted ||
          matchedTutor?.profileStatus === 'PROFILE_APPROVED' ||
          matchedTutor?.accreditationStatus === 'approved' ||
          matchedReg?.profileStatus === 'PROFILE_APPROVED' ||
          matchedReg?.accreditationStatus === 'approved' ||
          matchedReg?.status === 'approved');

      const nextProfileStatus = isDeclined
        ? ('DECLINED' as const)
        : isProfileApproved
        ? ('PROFILE_APPROVED' as const)
        : (currentUser.profileStatus || ('PENDING_VERIFICATION' as const));
      const nextMembership500Status = isDeclined
        ? ('DECLINED' as const)
        : isFeeVerified
        ? ('VERIFIED' as const)
        : isReceiptSubmitted
        ? ('RECEIPT_SUBMITTED' as const)
        : (matchedTutor || matchedReg ? ('UNPAID' as const) : (currentUser.membership500Status || ('UNPAID' as const)));
      const nextIsVerified = isFeeVerified;

      const nextTutorAvatar =
        tTime >= rTime
          ? matchedTutor?.avatarUrl || (matchedTutor as any)?.profilePictureUrl || matchedReg?.profilePictureUrl || currentUser.avatarUrl
          : matchedReg?.profilePictureUrl || (matchedReg as any)?.avatarUrl || matchedTutor?.avatarUrl || currentUser.avatarUrl;

      if (
        nextProfileStatus !== currentUser.profileStatus ||
        nextMembership500Status !== currentUser.membership500Status ||
        nextIsVerified !== Boolean(currentUser.isVerified) ||
        (canonicalId && canonicalId !== currentUser.id) ||
        (nextTutorAvatar && nextTutorAvatar !== currentUser.avatarUrl)
      ) {
        setCurrentUser(prev => ({
          ...prev,
          id: canonicalId || prev.id,
          name: matchedTutor?.name || matchedReg?.fullName || prev.name,
          avatarUrl: nextTutorAvatar || prev.avatarUrl,
          profileStatus: nextProfileStatus,
          membership500Status: nextMembership500Status,
          isVerified: nextIsVerified,
        }));
      }
    } else if (currentUser.role === 'parent') {
      const cleanEmail = (currentUser.email || '').trim().toLowerCase();
      const matchedParent = findEntityByEmailOrSafeId(parentRegistrations, currentUser.id, cleanEmail);
      const canonicalId = matchedParent?.id;
      const matchedPayment = payments.find(
        p => (p.parentId === currentUser.id || (canonicalId && p.parentId === canonicalId)) && p.status === 'approved'
      );
      const isNowVerified = matchedParent?.status === 'verified' || Boolean(matchedPayment);
      const nextAvatar = matchedParent?.profilePictureUrl || (matchedParent as any)?.avatarUrl || currentUser.avatarUrl;
      if ((isNowVerified && currentUser.isVerified === false) || (canonicalId && canonicalId !== currentUser.id) || (nextAvatar && nextAvatar !== currentUser.avatarUrl)) {
        setCurrentUser(prev => ({
          ...prev,
          id: canonicalId || prev.id,
          name: matchedParent?.parentFullName || prev.name,
          avatarUrl: nextAvatar || prev.avatarUrl,
          isVerified: isNowVerified ? true : prev.isVerified,
        }));
      }
    } else if (currentUser.role === 'admin') {
      const cleanEmail = (currentUser.email || '').trim().toLowerCase();
      const matchedAdmin =
        findEntityByEmailOrSafeId(subAdmins, currentUser.id, cleanEmail) ||
        ((!currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin')
          ? subAdmins.find((s) => s.id === 'admin-super-1' || s.designation === 'super_admin')
          : undefined);
      if (matchedAdmin?.avatarUrl && matchedAdmin.avatarUrl !== currentUser.avatarUrl) {
        setCurrentUser(prev => ({
          ...prev,
          avatarUrl: matchedAdmin.avatarUrl,
        }));
      }
    }
  }, [tutors, tutorRegistrations, parentRegistrations, payments, subAdmins, currentUser]);

  // Guard protected views: Unregistered / guest users must land cleanly on the public website.
  // Explicitly authorize pending-verification tutors (role === 'tutor', isVerified === false) and parents on their portal views.
  useEffect(() => {
    if (currentUser.role === 'guest' && activeView !== 'website') {
      setActiveView('website');
      safeStorage.setItem('ador_active_view', 'website');
    }
  }, [currentUser.role, activeView]);

  // Sync window.location.hash with activeView
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handleHashChange = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (rawHash === 'pending') {
        if (currentUser.role === 'guest') {
          window.history.replaceState(null, '', window.location.pathname || '/');
          setActiveView('website');
        } else if (currentUser.role === 'tutor' || currentUser.role === 'parent') {
          setActiveView(currentUser.role);
        }
        return;
      }
      const normalizedView =
        rawHash === 'dashboard/tutor'
          ? 'tutor'
          : rawHash === 'dashboard/parent'
            ? 'parent'
            : rawHash === 'dashboard/admin'
              ? 'admin'
              : rawHash;
      if (
        normalizedView === 'parent' ||
        normalizedView === 'tutor' ||
        normalizedView === 'admin' ||
        normalizedView === 'website' ||
        normalizedView === 'home'
      ) {
        const targetView: ActiveView =
          normalizedView === 'home' || normalizedView === 'website' ? 'website' : (normalizedView as ActiveView);
        if (targetView === 'website') {
          setActiveView('website');
        } else if (currentUser.role === 'guest') {
          window.history.replaceState(null, '', window.location.pathname || '/');
          setActiveView('website');
        } else if (currentUser.role === 'admin') {
          if (targetView === 'admin') {
            setActiveView('admin');
          }
        } else if (currentUser.role === targetView) {
          setActiveView(targetView);
        }
      } else if (rawHash === 'reset-password' || rawHash === 'forgot-password') {
        setIsSignInOpen(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentUser]);

  // Deep Dynamic Routing & State Hydration on initial mount and browser Back/Forward (popstate) only.
  // Never re-run on activeView transitions so registration modals (/register/tutor) cannot fight with portal views.
  useEffect(() => {
    const applyDeepRouteFromLocation = () => {
      if (typeof window === 'undefined') return;
      const parsed = parseDeepRoute(window.location.pathname, window.location.hash);

      // If an authenticated or pending-verification tutor/parent is still on /register/tutor or /register/parent,
      // lock them stably onto their Pending Verification / Portal view instead of resetting to 'website'.
      if (parsed.modal === 'register-tutor') {
        if (currentUser.role === 'tutor') {
          setIsTutorRegOpen(false);
          window.history.replaceState({ view: 'tutor' }, '', `${resolveSitePath('/dashboard/tutor')}#tutor`);
          setActiveView('tutor');
          return;
        }
        if (currentUser.role === 'guest') {
          setActiveView('website');
          setIsTutorRegOpen(true);
        }
        return;
      }

      if (parsed.modal === 'register-parent') {
        if (currentUser.role === 'parent') {
          setIsParentRegOpen(false);
          window.history.replaceState({ view: 'parent' }, '', `${resolveSitePath('/dashboard/parent')}#parent`);
          setActiveView('parent');
          return;
        }
        if (currentUser.role === 'guest') {
          setActiveView('website');
          setIsParentRegOpen(true);
        }
        return;
      }

      // Multi-Tenant URL Tampering Guard
      if (currentUser.role === 'tutor' || currentUser.role === 'parent') {
        const searchParams = new URLSearchParams(window.location.search);
        const requestedId = (searchParams.get('id') || searchParams.get('tutorId') || searchParams.get('parentId') || '').trim();
        const requestedEmail = (searchParams.get('email') || '').trim().toLowerCase();
        const ownId = (currentUser.id || '').trim().toLowerCase();
        const ownEmail = (currentUser.email || '').trim().toLowerCase();

        const isIdTampered = Boolean(requestedId && requestedId.toLowerCase() !== ownId && requestedId.toLowerCase() !== ownEmail);
        const isEmailTampered = Boolean(requestedEmail && requestedEmail !== ownEmail);

        if (isIdTampered || isEmailTampered) {
          const safeRoute = currentUser.role === 'tutor' ? '/dashboard/tutor' : '/dashboard/parent';
          window.history.replaceState({ view: currentUser.role }, '', `${resolveSitePath(safeRoute)}#${currentUser.role}`);
          setActiveView(currentUser.role);
          showToast(
            'error',
            '403 Forbidden: You are only authorized to access your own authenticated dashboard.',
            'Unauthorized Route Blocked'
          );
          return;
        }
      }

      if (parsed.view !== 'website') {
        if (currentUser.role !== 'guest' && currentUser.role === parsed.view) {
          setActiveView(parsed.view);
        } else if (currentUser.role === 'admin' && parsed.view === 'admin') {
          setActiveView('admin');
        } else if (currentUser.role === 'guest') {
          setActiveView('website');
          if (parsed.view === 'parent') {
            setIsParentRegOpen(true);
          } else if (parsed.view === 'tutor') {
            setIsTutorRegOpen(true);
          } else if (parsed.view === 'admin') {
            setSignInTargetRole('admin');
            setIsSignInOpen(true);
          }
        }
        return;
      }

      // If user is already in their authenticated/pending portal view, do not let root path checks override it
      if (currentUser.role !== 'guest' && safeStorage.getItem('ador_active_view') === currentUser.role) {
        return;
      }

      if (parsed.jobSlugOrId) {
        const matchedJob = findJobByRouteParam(jobs, parsed.jobSlugOrId);
        if (matchedJob) {
          setActiveView('website');
          setSelectedJobForApply(matchedJob);
          return;
        }
      }

      if (parsed.sectionId && parsed.view === 'website') {
        setActiveView('website');
        setTimeout(() => {
          const sectionEl = document.getElementById(parsed.sectionId!);
          if (sectionEl) {
            sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
        return;
      }

      if (
        (window.location.pathname === '/' || window.location.pathname === '') &&
        !parsed.sectionId &&
        !parsed.jobSlugOrId &&
        !parsed.modal &&
        parsed.view === 'website'
      ) {
        if (window.location.hash === '#about-us') {
          window.history.replaceState(null, '', '/');
        }
        const hashLower = window.location.hash.toLowerCase();
        if (hashLower !== '#reset-password' && hashLower !== '#forgot-password') {
          setIsSignInOpen(false);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    applyDeepRouteFromLocation();
    window.addEventListener('popstate', applyDeepRouteFromLocation);
    return () => window.removeEventListener('popstate', applyDeepRouteFromLocation);
  }, [currentUser.role]);

  // Synchronize Document SEO Metadata, Canonical Link & Rich JSON-LD Schema (EducationalOrganization + JobPosting)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let canonicalPath = '/';
    if (selectedJobForApply) {
      canonicalPath = getJobCanonicalPath(selectedJobForApply);
    } else if (isParentRegOpen && activeView === 'website') {
      canonicalPath = '/register/parent';
    } else if (isTutorRegOpen && activeView === 'website') {
      canonicalPath = '/register/tutor';
    } else if (activeView === 'parent') {
      canonicalPath = '/dashboard/parent';
    } else if (activeView === 'tutor') {
      canonicalPath = '/dashboard/tutor';
    } else if (activeView === 'admin') {
      canonicalPath = '/dashboard/admin';
    } else {
      const parsed = parseDeepRoute(window.location.pathname, window.location.hash);
      canonicalPath = parsed.canonicalPath;
    }

    syncDocumentSeoAndSchema({
      canonicalPath,
      jobs,
      activeJob: selectedJobForApply,
    });
  }, [activeView, jobs, selectedJobForApply, isParentRegOpen, isTutorRegOpen]);

  // Sync state to localStorage & canonical URL path/hash so portal views never leave stale /register/* paths
  useEffect(() => {
    if (safeStorage.getItem('ador_active_view') !== activeView) {
      safeStorage.setItem('ador_active_view', activeView);
    }
    if (typeof window !== 'undefined') {
      const currentHash = window.location.hash.replace('#', '').toLowerCase();
      if (!currentHash.includes('reset-password') && !currentHash.includes('oobcode')) {
        if (activeView !== 'website') {
          const targetUrl = `${resolveSitePath(`/dashboard/${activeView}`)}#${activeView}`;
          if (window.location.pathname + window.location.hash !== targetUrl) {
            window.history.replaceState({ view: activeView }, '', targetUrl);
          }
        } else if (
          activeView === 'website' &&
          (currentHash === 'admin' ||
            currentHash === 'tutor' ||
            currentHash === 'parent' ||
            currentHash.startsWith('dashboard/') ||
            window.location.pathname.includes('/dashboard/'))
        ) {
          window.history.replaceState({ view: 'website' }, '', resolveSitePath('/'));
        }
      }
    }
  }, [activeView]);

  // Restore Session & Password Reset state on initial mount or explicit reset clear (without visibilitychange/focus re-entry loops)
  useEffect(() => {
    const rehydrateSessionAndState = () => {
      if (typeof window === 'undefined') return;
      try {
        // 1. Rehydrate active user session if stored (comparing id, role, and email)
        const savedUser = safeStorage.getItem('ador_current_user');
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          const uEmail = String(parsedUser?.email || '').trim().toLowerCase();
          if (
            isLegacyMockRecord(parsedUser) ||
            ((parsedUser?.role === 'tutor' || parsedUser?.role === 'parent') && !uEmail)
          ) {
            safeStorage.removeItem('ador_current_user');
          } else if (parsedUser && parsedUser.role && parsedUser.role !== 'guest') {
            setCurrentUser(prev =>
              prev.id === parsedUser.id &&
              prev.role === parsedUser.role &&
              (prev.email || '').trim().toLowerCase() === uEmail &&
              prev.name === parsedUser.name &&
              prev.avatarUrl === parsedUser.avatarUrl
                ? prev
                : parsedUser
            );
          }
        } else {
          // Fallback: check server session store via long-lived token or cookie if localStorage was evicted
          const savedToken = safeStorage.getItem('ador_auth_session_token') || '';
          const sessionEndpoint = savedToken
            ? `/api/auth/session?token=${encodeURIComponent(savedToken)}`
            : '/api/auth/session';
          fetch(sessionEndpoint, { method: 'GET', cache: 'no-store' })
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
              const srvUser = data?.session?.user;
              if (srvUser && srvUser.role && srvUser.role !== 'guest' && !isLegacyMockRecord(srvUser)) {
                safeStorage.setItem('ador_current_user', JSON.stringify(srvUser));
                if (data?.session?.token) {
                  safeStorage.setItem('ador_auth_session_token', data.session.token);
                }
                setCurrentUser(prev => (prev.role === 'guest' ? srvUser : prev));
                const srvView = data?.session?.activeView || srvUser.role;
                if (srvView === 'tutor' || srvView === 'parent' || srvView === 'admin') {
                  safeStorage.setItem('ador_active_view', srvView);
                  setActiveView(prev => (prev === 'website' ? srvView : prev));
                }
              }
            })
            .catch(() => {});
        }
        // 2. Rehydrate language if changed
        const savedLang = safeStorage.getItem('ador_lang') as SupportedLanguage | null;
        if (savedLang) {
          setLanguage(prev => (prev === savedLang ? prev : savedLang));
        }
        // 3. Rehydrate password reset / verification state
        const hash = window.location.hash.toLowerCase();
        const raw = localStorage.getItem('ador_password_reset_state');
        if (raw) {
          const parsed = JSON.parse(raw);
          const isValid = Boolean(parsed && parsed.isForgotMode && Date.now() - (parsed.lastUpdated || 0) < 3 * 3600 * 1000);
          setHasPendingReset(prev => (prev === isValid ? prev : isValid));
        } else {
          setHasPendingReset(prev => (prev === false ? prev : false));
        }
        if (hash === '#reset-password' || hash === '#forgot-password') {
          setIsSignInOpen(prev => (prev === true ? prev : true));
        }
      } catch {
        setHasPendingReset(prev => (prev === false ? prev : false));
      }
    };

    rehydrateSessionAndState();

    window.addEventListener('ador_reset_cleared', rehydrateSessionAndState);
    return () => {
      window.removeEventListener('ador_reset_cleared', rehydrateSessionAndState);
    };
  }, []);

  const persistAndBroadcast = (key: string, data: any) => {
    const serialized = JSON.stringify(data);
    const prevSerialized = safeStorage.getItem(key);
    if (prevSerialized === serialized) {
      return;
    }
    safeStorage.setItem(key, serialized);
    if (syncManager.isHydrated()) {
      syncManager.broadcast(key, data, false);
    }
  };

  // Hydrate unified cross-device state from backend (/api/state or WordPress /wp-json/adortutorial/v1/state) on mount + fast lightweight delta check
  useEffect(() => {
    if (typeof window === 'undefined') return;
    syncManager.pullUnifiedStateFromServer(true);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        const handoffAt = (window as any).__adorExternalHandoffAt || 0;
        if (Date.now() - handoffAt >= 4000) {
          syncManager.pullUnifiedStateFromServer();
        }
      }
    }, 2500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  // Always fetch fresh uncached records directly from the database whenever switching into Admin, Parent, or Tutor desks
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeView === 'admin' || activeView === 'parent' || activeView === 'tutor') {
      syncManager.pullUnifiedStateFromServer(true);
    }
  }, [activeView]);

  useEffect(() => {
    const serialized = JSON.stringify(currentUser);
    if (safeStorage.getItem('ador_current_user') !== serialized) {
      safeStorage.setItem('ador_current_user', serialized);
    }
    if (currentUser && currentUser.role && currentUser.role !== 'guest') {
      syncSessionToServer(currentUser, activeView).catch(() => {});
    }
  }, [currentUser, activeView]);

  useEffect(() => {
    persistAndBroadcast('ador_subadmins', subAdmins);
  }, [subAdmins]);

  useEffect(() => {
    if (safeStorage.getItem('ador_lang') !== language) {
      safeStorage.setItem('ador_lang', language);
    }
  }, [language]);

  useEffect(() => {
    persistAndBroadcast('ador_payments', payments);
  }, [payments]);

  useEffect(() => {
    persistAndBroadcast('ador_tutors', tutors);
  }, [tutors]);

  useEffect(() => {
    persistAndBroadcast('ador_jobs', jobs);
  }, [jobs]);

  useEffect(() => {
    persistAndBroadcast('ador_applications', applications);
  }, [applications]);

  useEffect(() => {
    persistAndBroadcast('ador_reports', reports);
  }, [reports]);

  useEffect(() => {
    persistAndBroadcast('ador_parent_registrations', parentRegistrations);
  }, [parentRegistrations]);

  useEffect(() => {
    persistAndBroadcast('ador_tutor_registrations', tutorRegistrations);
  }, [tutorRegistrations]);

  // Synchronize incoming events from other windows, portals, tabs, or devices with deep equality guards
  useEffect(() => {
    const unsubscribe = syncManager.subscribe(({ key, value }) => {
      if (value === undefined || value === null) return;
      try {
        const valueJson = JSON.stringify(value);
        if (key === 'ador_parent_registrations') {
          setParentRegistrations(prev => JSON.stringify(prev) === valueJson ? prev : value);
          if (Array.isArray(value)) {
            setCurrentUser(prev => {
              if (!prev || prev.role !== 'parent') return prev;
              const prevEmail = String(prev.email || '').trim().toLowerCase();
              const matched = value.find((p: any) =>
                p && (p.id === prev.id || (prevEmail && String(p.email || '').trim().toLowerCase() === prevEmail))
              );
              if (!matched) return prev;
              const nextAvatar = matched.profilePictureUrl || matched.avatarUrl || prev.avatarUrl;
              const nextName = matched.parentFullName || matched.name || prev.name;
              const nextVerified = matched.status === 'verified' || matched.status === 'approved' ? true : prev.isVerified;
              if (nextAvatar === prev.avatarUrl && nextName === prev.name && nextVerified === prev.isVerified) {
                return prev;
              }
              return { ...prev, avatarUrl: nextAvatar, name: nextName, isVerified: nextVerified };
            });
          }
        } else if (key === 'ador_tutor_registrations') {
          setTutorRegistrations(prev => JSON.stringify(prev) === valueJson ? prev : value);
          if (Array.isArray(value)) {
            setTutors(prev => {
              const merged = [...prev];
              let changed = false;
              for (const reg of value) {
                if (reg && reg.id && (reg.role === 'tutor' || reg.fullName)) {
                  const regEmail = String(reg.email || '').trim().toLowerCase();
                  const existingIdx = merged.findIndex(t => {
                    const tEmail = String(t.email || '').trim().toLowerCase();
                    if (tEmail && regEmail) return tEmail === regEmail;
                    return t.id === reg.id;
                  });
                  const isDeclined =
                    reg.profileStatus === 'DECLINED' ||
                    reg.accreditationStatus === 'declined' ||
                    reg.status === 'declined' ||
                    reg.status === 'rejected' ||
                    reg.membershipStatus === 'declined';
                  const isFeeVerified =
                    !isDeclined && (reg.membership500Status === 'VERIFIED' || reg.membershipStatus === 'verified');
                  const isReceiptSubmitted =
                    !isDeclined &&
                    !isFeeVerified &&
                    (reg.membership500Status === 'RECEIPT_SUBMITTED' || reg.membershipStatus === 'pending_verification');
                  const isProfileApproved =
                    !isDeclined &&
                    (isFeeVerified ||
                      isReceiptSubmitted ||
                      reg.profileStatus === 'PROFILE_APPROVED' ||
                      reg.accreditationStatus === 'approved' ||
                      reg.status === 'approved');
                  if (existingIdx === -1) {
                    changed = true;
                    merged.unshift({
                      id: reg.id,
                      name: reg.fullName || reg.name || 'Registered Tutor',
                      email: reg.email || '',
                      phone: reg.phoneNumber || reg.phone || '',
                      avatarUrl: reg.profilePictureUrl || reg.avatarUrl || '',
                      specialties: reg.tutorTeachingPreferences || ['General Tutoring'],
                      education: `${reg.qualificationTier || 'Degree'} in ${reg.fieldOfStudy || 'Education'}`,
                      profileStatus: isDeclined ? 'DECLINED' : isProfileApproved ? 'PROFILE_APPROVED' : 'PENDING_VERIFICATION',
                      membership500Status: isDeclined
                        ? 'DECLINED'
                        : isFeeVerified
                        ? 'VERIFIED'
                        : isReceiptSubmitted
                        ? 'RECEIPT_SUBMITTED'
                        : 'UNPAID',
                      accreditationStatus: (isDeclined ? 'declined' : isProfileApproved ? 'approved' : 'pending') as any,
                      membershipStatus: (isDeclined
                        ? 'declined'
                        : isFeeVerified
                        ? 'verified'
                        : isReceiptSubmitted
                        ? 'pending_verification'
                        : 'unpaid') as any,
                      membershipMethod: reg.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
                      membershipReference: reg.membershipReference || `REG-${String(reg.id).slice(-6)}`,
                      membershipReceiptUrl: reg.membershipReceiptUrl,
                      membershipDate: reg.registrationDate || new Date().toISOString().split('T')[0],
                      highestTierDocUrl: reg.highestTierDocUrl,
                      tempoUrl: reg.tempoUrl,
                      transcriptUrl: reg.transcriptUrl,
                      entranceExamUrl: reg.entranceExamUrl,
                      cvResumeUrl: reg.cvResumeUrl,
                      nationalIdUrl: reg.nationalIdUrl,
                      universityStudentIdUrl: reg.universityStudentIdUrl,
                      coverLetterText: reg.coverLetterText,
                      documentMeta: reg.documentMeta,
                      ...(reg.deletedDocFields ? { deletedDocFields: reg.deletedDocFields } : {}),
                      updatedAt: reg.updatedAt || Date.now(),
                    } as any);
                  } else {
                    const existingTutor = merged[existingIdx] as any;
                    const regTime = Number(reg.updatedAt || 0);
                    const tTime = Number(existingTutor.updatedAt || 0);
                    if (regTime >= tTime) {
                      const latestAvatar = reg.profilePictureUrl || (reg as any).avatarUrl || existingTutor.avatarUrl;
                      const nextProfileStatus = isDeclined
                        ? 'DECLINED'
                        : isProfileApproved || existingTutor.profileStatus === 'PROFILE_APPROVED' || existingTutor.accreditationStatus === 'approved'
                        ? 'PROFILE_APPROVED'
                        : 'PENDING_VERIFICATION';
                      const nextMembership500Status = isDeclined
                        ? 'DECLINED'
                        : isFeeVerified || (reg.membership500Status !== 'UNPAID' && existingTutor.membership500Status === 'VERIFIED')
                        ? 'VERIFIED'
                        : isReceiptSubmitted || (reg.membership500Status !== 'UNPAID' && existingTutor.membership500Status === 'RECEIPT_SUBMITTED')
                        ? 'RECEIPT_SUBMITTED'
                        : 'UNPAID';
                      const nextTutor = {
                        ...existingTutor,
                        avatarUrl: latestAvatar,
                        profilePictureUrl: latestAvatar,
                        profileStatus: nextProfileStatus,
                        membership500Status: nextMembership500Status,
                        accreditationStatus: nextProfileStatus === 'DECLINED' ? 'declined' : nextProfileStatus === 'PROFILE_APPROVED' ? 'approved' : 'pending',
                        membershipStatus:
                          nextMembership500Status === 'DECLINED'
                            ? 'declined'
                            : nextMembership500Status === 'VERIFIED'
                            ? 'verified'
                            : nextMembership500Status === 'RECEIPT_SUBMITTED'
                            ? 'pending_verification'
                            : 'unpaid',
                        membershipMethod: reg.membershipMethod || existingTutor.membershipMethod,
                        membershipReference: reg.membershipReference || existingTutor.membershipReference,
                        membershipReceiptUrl: reg.membershipReceiptUrl ?? existingTutor.membershipReceiptUrl,
                        highestTierDocUrl: reg.highestTierDocUrl ?? existingTutor.highestTierDocUrl,
                        tempoUrl: reg.tempoUrl ?? existingTutor.tempoUrl,
                        transcriptUrl: reg.transcriptUrl ?? existingTutor.transcriptUrl,
                        entranceExamUrl: reg.entranceExamUrl ?? existingTutor.entranceExamUrl,
                        cvResumeUrl: reg.cvResumeUrl ?? existingTutor.cvResumeUrl,
                        nationalIdUrl: reg.nationalIdUrl ?? existingTutor.nationalIdUrl,
                        universityStudentIdUrl: reg.universityStudentIdUrl ?? existingTutor.universityStudentIdUrl,
                        documentMeta: { ...(existingTutor.documentMeta || {}), ...(reg.documentMeta || {}) },
                        deletedDocFields: { ...(existingTutor.deletedDocFields || {}), ...(reg.deletedDocFields || {}) },
                        updatedAt: Math.max(regTime, tTime),
                      };
                      if (JSON.stringify(nextTutor) !== JSON.stringify(existingTutor)) {
                        merged[existingIdx] = nextTutor;
                        changed = true;
                      }
                    }
                  }
                }
              }
              return changed ? merged : prev;
            });
            setCurrentUser(prev => {
              if (!prev || prev.role !== 'tutor') return prev;
              const prevEmail = String(prev.email || '').trim().toLowerCase();
              const matched = value.find((r: any) =>
                r && (r.id === prev.id || (prevEmail && String(r.email || '').trim().toLowerCase() === prevEmail))
              );
              if (!matched) return prev;
              const nextAvatar = matched.profilePictureUrl || matched.avatarUrl || prev.avatarUrl;
              const nextName = matched.fullName || matched.name || prev.name;
              const nextProfileStatus =
                matched.profileStatus === 'DECLINED' || matched.status === 'declined'
                  ? ('DECLINED' as const)
                  : matched.profileStatus === 'PROFILE_APPROVED' || matched.status === 'approved' || matched.accreditationStatus === 'approved'
                  ? ('PROFILE_APPROVED' as const)
                  : ('PENDING_VERIFICATION' as const);
              const nextMembership500Status =
                matched.membership500Status === 'VERIFIED' || matched.membershipStatus === 'verified'
                  ? ('VERIFIED' as const)
                  : matched.membership500Status === 'RECEIPT_SUBMITTED' || matched.membershipStatus === 'pending_verification'
                  ? ('RECEIPT_SUBMITTED' as const)
                  : ('UNPAID' as const);
              const nextVerified = nextMembership500Status === 'VERIFIED';
              if (
                nextAvatar === prev.avatarUrl &&
                nextName === prev.name &&
                nextVerified === prev.isVerified &&
                nextProfileStatus === prev.profileStatus &&
                nextMembership500Status === prev.membership500Status
              ) {
                return prev;
              }
              return {
                ...prev,
                avatarUrl: nextAvatar,
                name: nextName,
                profileStatus: nextProfileStatus,
                membership500Status: nextMembership500Status,
                isVerified: nextVerified,
              };
            });
          }
        } else if (key === 'ador_payments') {
          setPayments(prev => JSON.stringify(prev) === valueJson ? prev : value);
        } else if (key === 'ador_tutors') {
          setTutors(prev => JSON.stringify(prev) === valueJson ? prev : value);
          if (Array.isArray(value)) {
            setCurrentUser(prev => {
              if (!prev || prev.role !== 'tutor') return prev;
              const prevEmail = String(prev.email || '').trim().toLowerCase();
              const matched = value.find((t: any) =>
                t && (t.id === prev.id || (prevEmail && String(t.email || '').trim().toLowerCase() === prevEmail))
              );
              if (!matched) return prev;
              const nextAvatar = matched.avatarUrl || matched.profilePictureUrl || prev.avatarUrl;
              const nextName = matched.name || matched.fullName || prev.name;
              const nextProfileStatus =
                matched.profileStatus === 'DECLINED' || matched.accreditationStatus === 'declined'
                  ? ('DECLINED' as const)
                  : matched.profileStatus === 'PROFILE_APPROVED' || matched.accreditationStatus === 'approved' || matched.membershipStatus === 'verified'
                  ? ('PROFILE_APPROVED' as const)
                  : ('PENDING_VERIFICATION' as const);
              const nextMembership500Status =
                matched.membership500Status === 'VERIFIED' || matched.membershipStatus === 'verified'
                  ? ('VERIFIED' as const)
                  : matched.membership500Status === 'RECEIPT_SUBMITTED' || matched.membershipStatus === 'pending_verification'
                  ? ('RECEIPT_SUBMITTED' as const)
                  : ('UNPAID' as const);
              const nextVerified = nextProfileStatus === 'PROFILE_APPROVED' && nextMembership500Status === 'VERIFIED';
              if (
                nextAvatar === prev.avatarUrl &&
                nextName === prev.name &&
                nextVerified === prev.isVerified &&
                nextProfileStatus === prev.profileStatus &&
                nextMembership500Status === prev.membership500Status
              ) {
                return prev;
              }
              return {
                ...prev,
                avatarUrl: nextAvatar,
                name: nextName,
                profileStatus: nextProfileStatus,
                membership500Status: nextMembership500Status,
                isVerified: nextVerified,
              };
            });
          }
        } else if (key === 'ador_jobs') {
          const cleaned = deduplicateJobs(value);
          const cleanedJson = JSON.stringify(cleaned);
          setJobs(prev => JSON.stringify(prev) === cleanedJson ? prev : cleaned);
        } else if (key === 'ador_applications') {
          const cleaned = deduplicateById<JobApplication>(value);
          const cleanedJson = JSON.stringify(cleaned);
          setApplications(prev => JSON.stringify(prev) === cleanedJson ? prev : cleaned);
        } else if (key === 'ador_reports') {
          setReports(prev => JSON.stringify(prev) === valueJson ? prev : value);
        } else if (key === 'ador_subadmins') {
          setSubAdmins(prev => JSON.stringify(prev) === valueJson ? prev : value);
          if (Array.isArray(value)) {
            setCurrentUser(prev => {
              if (!prev || prev.role !== 'admin') return prev;
              const prevEmail = String(prev.email || '').trim().toLowerCase();
              const isSuper = !prev.adminDesignation || prev.adminDesignation === 'super_admin';
              const matched = value.find((sa: any) =>
                sa &&
                (sa.id === prev.id ||
                  (prevEmail && String(sa.email || '').trim().toLowerCase() === prevEmail) ||
                  (isSuper && (sa.id === 'admin-super-1' || sa.designation === 'super_admin' || sa.role === 'super_admin')))
              );
              if (!matched || !matched.avatarUrl || matched.avatarUrl === prev.avatarUrl) {
                return prev;
              }
              return { ...prev, avatarUrl: matched.avatarUrl };
            });
          }
        } else if (key === 'ador_tutor_payouts' || key === 'ador_payouts') {
          setPayouts(prev => JSON.stringify(prev) === valueJson ? prev : value);
        } else if (
          key === 'ador_parent_tutoring_requests' ||
          key === 'ador_daily_attendance_logs' ||
          key === 'ador_parent_inquiries' ||
          key === 'ador_tutor_resignations'
        ) {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('ador_storage_updated'));
          }
        }
      } catch (err) {
        console.warn('Error handling synchronized event payload', err);
      }
    });

    const handleCustomJobsEvent = (e: Event) => {
      const customEvt = e as CustomEvent;
      if (Array.isArray(customEvt.detail)) {
        const cleaned = deduplicateJobs(customEvt.detail);
        const nextJson = JSON.stringify(cleaned);
        setJobs(prev => (JSON.stringify(prev) === nextJson ? prev : cleaned));
      } else if (customEvt.detail && typeof customEvt.detail === 'object' && customEvt.detail.id) {
        const jobItem = customEvt.detail as TutoringJob;
        setJobs(prev => deduplicateJobs(prev.some(j => j.id === jobItem.id) ? prev : [jobItem, ...prev]));
      }
    };

    let storageUpdateRafId: number | null = null;
    const handleStorageUpdated = () => {
      if (storageUpdateRafId !== null) return;
      storageUpdateRafId = requestAnimationFrame(() => {
        storageUpdateRafId = null;
        try {
          const savedTutors = safeStorage.getItem('ador_tutors');
          if (savedTutors) {
            const parsed = JSON.parse(savedTutors);
            if (Array.isArray(parsed)) {
              setTutors(prev => (JSON.stringify(prev) === savedTutors ? prev : parsed));
            }
          }
          const savedTutorRegs = safeStorage.getItem('ador_tutor_registrations');
          if (savedTutorRegs) {
            const parsed = JSON.parse(savedTutorRegs);
            if (Array.isArray(parsed)) {
              setTutorRegistrations(prev => (JSON.stringify(prev) === savedTutorRegs ? prev : parsed));
            }
          }
          const savedParentRegs = safeStorage.getItem('ador_parent_registrations');
          if (savedParentRegs) {
            const parsed = JSON.parse(savedParentRegs);
            if (Array.isArray(parsed)) {
              setParentRegistrations(prev => (JSON.stringify(prev) === savedParentRegs ? prev : parsed));
            }
          }
          const savedApps = safeStorage.getItem('ador_applications');
          if (savedApps) {
            const parsed = deduplicateById<JobApplication>(JSON.parse(savedApps));
            const cleanedJson = JSON.stringify(parsed);
            setApplications(prev => (JSON.stringify(prev) === cleanedJson ? prev : parsed));
          }
          const savedPayments = safeStorage.getItem('ador_payments');
          if (savedPayments) {
            const parsed = JSON.parse(savedPayments);
            if (Array.isArray(parsed)) {
              setPayments(prev => (JSON.stringify(prev) === savedPayments ? prev : parsed));
            }
          }
          const savedReports = safeStorage.getItem('ador_reports');
          if (savedReports) {
            const parsed = JSON.parse(savedReports);
            if (Array.isArray(parsed)) {
              setReports(prev => (JSON.stringify(prev) === savedReports ? prev : parsed));
            }
          }
          const savedSubAdmins = safeStorage.getItem('ador_subadmins');
          if (savedSubAdmins) {
            const parsed = JSON.parse(savedSubAdmins);
            if (Array.isArray(parsed)) {
              setSubAdmins(prev => (JSON.stringify(prev) === savedSubAdmins ? prev : parsed));
            }
          }
        } catch {
          // Ignore storage read errors
        }
      });
    };

    const handleDailyAttendanceVerified = (e: Event) => {
      const customEvt = e as CustomEvent;
      const log = customEvt.detail;
      if (!log) return;
      const addedHours = parseFloat(String(log.hours || '0')) || 1.5;
      setTutors(prev => {
        const next = prev.map(t => {
          const matchesTutor =
            (log.tutorId && t.id === log.tutorId) ||
            (log.tutorName && t.name.toLowerCase() === String(log.tutorName).toLowerCase());
          if (matchesTutor) {
            return {
              ...t,
              totalHours: Number(((t.totalHours || 0) + addedHours).toFixed(1)),
            };
          }
          return t;
        });
        safeStorage.setItem('ador_tutors', JSON.stringify(next));
        syncManager.broadcast('ador_tutors', next);
        return next;
      });
    };

    window.addEventListener('ador_jobs_updated', handleCustomJobsEvent);
    window.addEventListener('storage', handleStorageUpdated);
    window.addEventListener('ador_storage_updated', handleStorageUpdated);
    window.addEventListener('ador_daily_attendance_verified', handleDailyAttendanceVerified);

    return () => {
      unsubscribe();
      if (storageUpdateRafId !== null) {
        cancelAnimationFrame(storageUpdateRafId);
      }
      window.removeEventListener('ador_jobs_updated', handleCustomJobsEvent);
      window.removeEventListener('storage', handleStorageUpdated);
      window.removeEventListener('ador_storage_updated', handleStorageUpdated);
      window.removeEventListener('ador_daily_attendance_verified', handleDailyAttendanceVerified);
    };
  }, []);

  // Toast Helper
  const showToast = (type: 'success' | 'error' | 'info', message: string, title?: string) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts(prev => [...prev, { id, type, message, title }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Clean / Wipe Demo Cache Trigger (?clean=true or #clean)
  useEffect(() => {
    const handleCleanCacheParam = () => {
      if (typeof window === 'undefined') return;
      const search = window.location.search.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (search.includes('clean=true') || hash === '#clean') {
        const preserveLang = safeStorage.getItem('ador_lang');
        localStorage.clear();
        if (preserveLang) safeStorage.setItem('ador_lang', preserveLang);
        showToast('info', 'Website demo cache and test session data wiped clean.', 'Demo State Cleaned');
      }
    };
    handleCleanCacheParam();
    window.addEventListener('hashchange', handleCleanCacheParam);
    return () => window.removeEventListener('hashchange', handleCleanCacheParam);
  }, []);

  // Direct user to their appropriate registration status after password reset
  // If approved -> full dashboard; if pending -> pending approval portal
  const handleDirectUserByRegistrationStatus = (targetEmail: string) => {
    const cleanEmail = targetEmail.trim().toLowerCase();

    // 1. Check if user is an Administrator / Staff
    const adminMatch = subAdmins.find(s => s.email.toLowerCase() === cleanEmail);
    if (adminMatch || cleanEmail.includes('admin@') || cleanEmail.includes('academic@') || cleanEmail.includes('finance@') || cleanEmail === 'eyerusalemmelaku1@gmail.com') {
      const designation: AdminDesignation = adminMatch?.designation || 'super_admin';
      const adminUser: CurrentUser = {
        id: adminMatch?.id || 'admin-' + Date.now(),
        role: 'admin',
        name: adminMatch?.name || 'Administrator',
        email: cleanEmail,
        adminDesignation: designation,
        isVerified: true,
        permissions: adminMatch?.permissions || {
          canVerifyPayments: true,
          canVerifyTutors: true,
          canPostJobs: true,
          canApproveReports: true,
          canManageApplications: true,
          canAssignRoles: designation === 'super_admin',
        }
      };
      setCurrentUser(adminUser);
      setActiveView('admin');
      if (typeof window !== 'undefined') window.location.hash = '#admin';
      showToast('success', `Password successfully reset! Welcome to your Admin Dashboard, ${adminUser.name}.`, 'Dashboard Access Granted');
      return;
    }

    // 2. Check if user is a Tutor
    const tutorMatch = findEntityByEmailOrSafeId(tutors, undefined, cleanEmail);
    const tutorRegMatch = findEntityByEmailOrSafeId(tutorRegistrations, undefined, cleanEmail);
    if (tutorMatch || tutorRegMatch) {
      const isApproved =
        tutorMatch?.membershipStatus === 'verified' ||
        tutorMatch?.accreditationStatus === 'approved' ||
        tutorRegMatch?.status === 'approved' ||
        (tutorRegMatch as any)?.status === 'verified' ||
        (tutorRegMatch as any)?.membershipStatus === 'verified';
      const tutorName = tutorMatch?.name || tutorRegMatch?.fullName || cleanEmail.split('@')[0];
      const tutorUser: CurrentUser = {
        id: tutorMatch?.id || tutorRegMatch?.id || buildEmailBoundTutorId(cleanEmail),
        role: 'tutor',
        name: tutorName,
        email: cleanEmail,
        phone: tutorMatch?.phone || tutorRegMatch?.phoneNumber || '',
        avatarUrl: tutorMatch?.avatarUrl || tutorRegMatch?.profilePictureUrl || '',
        isVerified: isApproved,
      };
      setCurrentUser(tutorUser);
      setActiveView('tutor');
      if (typeof window !== 'undefined') window.location.hash = '#tutor';

      if (isApproved) {
        showToast('success', `Password successfully reset! Welcome to your Tutor Dashboard, ${tutorName}.`, 'Dashboard Access Granted');
      } else {
        showToast('info', `Password successfully reset! Directing to your Tutor Pending Approval Portal, ${tutorName}.`, 'Pending Approval Portal');
      }
      return;
    }

    // 3. Parent: Check if registered parent account is approved or pending
    const parentMatch = findEntityByEmailOrSafeId(parentRegistrations, undefined, cleanEmail);
    const isApproved = parentMatch?.status === 'verified';
    const parentName = parentMatch?.parentFullName || cleanEmail.split('@')[0];
    const parentUser: CurrentUser = {
      id: parentMatch?.id || buildEmailBoundParentId(cleanEmail),
      role: 'parent',
      name: parentName,
      email: cleanEmail,
      phone: parentMatch?.phoneNumber1 || '',
      isVerified: isApproved,
    };
    setCurrentUser(parentUser);
    setActiveView('parent');
    if (typeof window !== 'undefined') window.location.hash = '#parent';

    if (isApproved) {
      showToast('success', `Password successfully reset! Welcome to your Parent Dashboard, ${parentName}.`, 'Dashboard Access Granted');
    } else {
      showToast('info', `Password successfully reset! Directing to your Parent Pending Approval Portal, ${parentName}.`, 'Pending Approval Portal');
    }
  };

  // Listen for Firebase official password reset URL action codes (?mode=resetPassword&oobCode=XYZ or #oobCode=XYZ)
  useEffect(() => {
    const handleCheckResetUrl = () => {
      if (typeof window === 'undefined') return;
      try {
        const search = window.location.search;
        const hash = window.location.hash;
        let oobCode = '';
        let mode = '';

        if (search) {
          const params = new URLSearchParams(search);
          mode = params.get('mode') || '';
          oobCode = params.get('oobCode') || '';
        }

        if (!oobCode && hash) {
          if (hash.includes('?')) {
            const hashQuery = hash.split('?')[1];
            const hashParams = new URLSearchParams(hashQuery);
            mode = mode || hashParams.get('mode') || '';
            oobCode = hashParams.get('oobCode') || '';
          } else if (hash.includes('oobCode=')) {
            const match = hash.match(/oobCode=([^&#\s]+)/);
            if (match && match[1]) {
              oobCode = decodeURIComponent(match[1]);
              mode = 'resetPassword';
            }
          }
        }

        if (oobCode && (mode === 'resetPassword' || !mode)) {
          setFirebaseResetOobCode(oobCode);
          setIsFirebaseResetModalOpen(true);
        }
      } catch (e) {
        console.warn('URL check for reset code error:', e);
      }
    };

    handleCheckResetUrl();
    window.addEventListener('popstate', handleCheckResetUrl);
    window.addEventListener('hashchange', handleCheckResetUrl);
    return () => {
      window.removeEventListener('popstate', handleCheckResetUrl);
      window.removeEventListener('hashchange', handleCheckResetUrl);
    };
  }, []);

  const handleDismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Role-Specific Auth Triggers (Bypasses generic "Select Your Official Account Role")
  const handleOpenRoleSignIn = (role?: 'parent' | 'tutor' | 'admin') => {
    const target = role || (activeView === 'tutor' ? 'tutor' : activeView === 'admin' ? 'admin' : 'parent');
    setSignInTargetRole(target);
    setIsSignInOpen(true);
  };

  // Strict Guardianship: Prevent signed-in tutors and parents from accessing registration fields or cross-registering
  const handleRequestOpenParentRegistration = () => {
    if (currentUser.role === 'tutor') {
      showToast('error', 'You are currently signed in as a Tutor. Tutors cannot register as parents or access parent registration. Please sign out first.', 'Registration Restricted');
      return;
    }
    if (currentUser.role === 'parent') {
      showToast('info', 'You are already registered and signed in with a Parent account. Please sign out first if you wish to create a separate account.', 'Already Signed In');
      return;
    }
    if (currentUser.role === 'admin') {
      showToast('info', 'You are currently signed in as Administrator. Please sign out first to access the registration form.', 'Administrator Session');
      return;
    }
    if (typeof window !== 'undefined') {
      window.history.pushState({ modal: 'register-parent' }, '', resolveSitePath('/register/parent'));
    }
    setIsParentRegOpen(true);
  };

  const handleRequestOpenTutorRegistration = () => {
    if (currentUser.role === 'parent') {
      showToast('error', 'You are currently signed in with a Parent account. Parents cannot register as tutors. Please sign out first.', 'Registration Restricted');
      return;
    }
    if (currentUser.role === 'tutor') {
      showToast('info', 'You are already registered and signed in as a Tutor. Please sign out first if you wish to submit a new application.', 'Already Signed In');
      return;
    }
    if (currentUser.role === 'admin') {
      showToast('info', 'You are currently signed in as Administrator. Please sign out first to access the registration form.', 'Administrator Session');
      return;
    }
    if (typeof window !== 'undefined') {
      window.history.pushState({ modal: 'register-tutor' }, '', resolveSitePath('/register/tutor'));
    }
    setIsTutorRegOpen(true);
  };

  const handleOpenRoleSignUp = (role?: 'parent' | 'tutor' | 'admin') => {
    if (!role) {
      // User pressed the general "Sign Up" button: show choice page with buttons for Sign Up as Parent and Sign Up as Tutor
      setIsRoleSelectOpen(true);
      return;
    }
    const target = role;
    if (target === 'tutor') {
      handleRequestOpenTutorRegistration();
    } else if (target === 'admin') {
      if (currentUser.role !== 'guest') {
        showToast('info', 'Please sign out first before registering a new staff account.', 'Already Signed In');
        return;
      }
      setIsAdminRegOpen(true);
    } else {
      handleRequestOpenParentRegistration();
    }
  };

  // --- Strict Role-Based Access Control (RBAC) Navigation Handler ---
  // Directive: "don't let tutors access parents and admins dashboard and vice versa"
  const handleSelectView = (targetView: ActiveView) => {
    // 1. Website view is always accessible and immediately closes any auth modal
    if (targetView === 'website') {
      setIsSignInOpen(false);
      setActiveView('website');
      if (typeof window !== 'undefined') {
        if ((window as any).ADOR_WP_CONFIG?.initialView) {
          (window as any).ADOR_WP_CONFIG.initialView = 'website';
        }
        window.history.replaceState({ view: 'website' }, '', resolveSitePath('/'));
      }
      return;
    }

    // 2. If Unregistered / Guest user tries to access a protected route, redirect immediately to Registration/Signup (or Admin Sign-In)
    if (currentUser.role === 'guest') {
      setActiveView('website');
      if (targetView === 'parent') {
        showToast('info', 'Please complete Parent Registration to access the Parent Portal.');
        handleRequestOpenParentRegistration();
        return;
      }
      if (targetView === 'tutor') {
        showToast('info', 'Please complete Tutor Registration to access the Tutor Workspace.');
        handleRequestOpenTutorRegistration();
        return;
      }
      if (targetView === 'admin') {
        showToast('info', 'Authorized Staff & Executive Administrator credentials required.');
        handleOpenRoleSignIn('admin');
        return;
      }
    }

    // 3. Strict Tutor Isolation: Tutors cannot access parent or admin dashboards
    if (currentUser.role === 'tutor') {
      if (targetView === 'parent' || targetView === 'admin') {
        setAccessDeniedView(targetView);
        return;
      }
    }

    // 4. Strict Parent Isolation: Parents cannot access tutor or admin dashboards
    if (currentUser.role === 'parent') {
      if (targetView === 'tutor' || targetView === 'admin') {
        setAccessDeniedView(targetView);
        return;
      }
    }

    // 4.5. Strict Admin Isolation: Admins stay locked in the Admin Console unless viewing the public website
    if (currentUser.role === 'admin' && (targetView === 'tutor' || targetView === 'parent')) {
      showToast('info', 'Administrators remain inside the Executive Admin Console. Sign out first if you wish to log in with a Tutor or Parent account.', 'Admin Console Locked');
      setActiveView('admin');
      return;
    }

    // 5. Authorized transition
    setActiveView(targetView);
    if (typeof window !== 'undefined') {
      const targetPath =
        targetView === 'parent'
          ? '/dashboard/parent'
          : targetView === 'tutor'
            ? '/dashboard/tutor'
            : targetView === 'admin'
              ? '/dashboard/admin'
              : '/';
      window.history.pushState({ view: targetView }, '', `${resolveSitePath(targetPath)}#dashboard/${targetView}`);
    }
  };

  // Auth Handlers
  const handleSignIn = (user: CurrentUser) => {
    try {
      window.sessionStorage?.setItem('ador_session_authenticated', 'true');
      safeStorage.removeItem('ador_tutor_avatar');
      safeStorage.removeItem('ador_parent_avatar');
    } catch {
      // Ignore sessionStorage errors
    }
    let finalizedUser = { ...user };
    const emailKey = (user.email || '').trim().toLowerCase();
    if (finalizedUser.role === 'tutor') {
      let match = findEntityByEmailOrSafeId(tutors, user.id, emailKey);
      let regMatch = findEntityByEmailOrSafeId(tutorRegistrations, user.id, emailKey);
      if (!match || !regMatch) {
        try {
          if (!match) {
            const rawTutors = safeStorage.getItem('ador_tutors');
            if (rawTutors) {
              match = findEntityByEmailOrSafeId(JSON.parse(rawTutors), user.id, emailKey);
            }
          }
          if (!regMatch) {
            const rawRegs = safeStorage.getItem('ador_tutor_registrations');
            if (rawRegs) {
              regMatch = findEntityByEmailOrSafeId(JSON.parse(rawRegs), user.id, emailKey);
            }
          }
        } catch {}
      }
      const resolvedTutorId = regMatch?.id || match?.id || user.id || buildEmailBoundTutorId(emailKey);
      finalizedUser.id = resolvedTutorId;
      finalizedUser.email = emailKey || user.email;
      if (match || regMatch) {
        const isFeeVerified =
          match?.membership500Status === 'VERIFIED' ||
          match?.membershipStatus === 'verified' ||
          regMatch?.membership500Status === 'VERIFIED' ||
          (regMatch as any)?.membershipStatus === 'verified';
        const isReceiptSubmitted =
          !isFeeVerified &&
          (match?.membership500Status === 'RECEIPT_SUBMITTED' ||
            match?.membershipStatus === 'pending_verification' ||
            regMatch?.membership500Status === 'RECEIPT_SUBMITTED' ||
            (regMatch as any)?.membershipStatus === 'pending_verification');
        const isProfileApproved =
          isFeeVerified ||
          isReceiptSubmitted ||
          match?.profileStatus === 'PROFILE_APPROVED' ||
          match?.accreditationStatus === 'approved' ||
          regMatch?.profileStatus === 'PROFILE_APPROVED' ||
          regMatch?.accreditationStatus === 'approved' ||
          regMatch?.status === 'approved';
        finalizedUser.profileStatus = isProfileApproved ? 'PROFILE_APPROVED' : 'PENDING_VERIFICATION';
        finalizedUser.membership500Status = isFeeVerified
          ? 'VERIFIED'
          : isReceiptSubmitted
          ? 'RECEIPT_SUBMITTED'
          : 'UNPAID';
        finalizedUser.isVerified = isFeeVerified;
        finalizedUser.name =
          (match?.name && match.name !== 'asdfgyhj' ? match.name : '') ||
          regMatch?.fullName ||
          match?.name ||
          finalizedUser.name;
        finalizedUser.phone = match?.phone || regMatch?.phoneNumber || finalizedUser.phone;
      }
      finalizedUser.avatarUrl =
        match?.avatarUrl ||
        regMatch?.profilePictureUrl ||
        user.avatarUrl ||
        (resolvedTutorId ? safeStorage.getItem(`ador_tutor_avatar_${resolvedTutorId}`) || '' : '') ||
        (emailKey ? safeStorage.getItem(`ador_tutor_avatar_${emailKey}`) || '' : '') ||
        '';
    } else if (finalizedUser.role === 'parent') {
      let match = findEntityByEmailOrSafeId(parentRegistrations, user.id, emailKey);
      if (!match) {
        try {
          const rawParents = safeStorage.getItem('ador_parent_registrations');
          if (rawParents) {
            match = findEntityByEmailOrSafeId(JSON.parse(rawParents), user.id, emailKey);
          }
        } catch {}
      }
      const resolvedParentId = match?.id || user.id || buildEmailBoundParentId(emailKey);
      finalizedUser.id = resolvedParentId;
      finalizedUser.email = emailKey || user.email;
      if (match) {
        finalizedUser.isVerified = match.status === 'verified';
        finalizedUser.name = match.parentFullName;
        finalizedUser.phone = match.phoneNumber1;
      }
      finalizedUser.avatarUrl =
        match?.profilePictureUrl ||
        (match as any)?.avatarUrl ||
        user.avatarUrl ||
        (resolvedParentId ? safeStorage.getItem(`ador_parent_avatar_${resolvedParentId}`) || '' : '') ||
        (emailKey ? safeStorage.getItem(`ador_parent_avatar_${emailKey}`) || '' : '') ||
        '';
    } else if (finalizedUser.role === 'admin') {
      const matchedAdmin =
        findEntityByEmailOrSafeId(subAdmins, user.id, emailKey) ||
        ((!finalizedUser.adminDesignation || finalizedUser.adminDesignation === 'super_admin')
          ? subAdmins.find((s) => s.id === 'admin-super-1' || s.designation === 'super_admin')
          : undefined);
      if (matchedAdmin?.id) {
        finalizedUser.id = matchedAdmin.id;
      }
      finalizedUser.avatarUrl =
        matchedAdmin?.avatarUrl ||
        user.avatarUrl ||
        (emailKey ? safeStorage.getItem(`ador_admin_avatar_${emailKey}`) || '' : '') ||
        (finalizedUser.id ? safeStorage.getItem(`ador_admin_avatar_${finalizedUser.id}`) || '' : '') ||
        '';
    }
    safeStorage.setItem('ador_current_user', JSON.stringify(finalizedUser));
    setCurrentUser(finalizedUser);
    showToast('success', `Signed in as ${finalizedUser.name} (${finalizedUser.role.toUpperCase()})`, 'Authentication Success');
    
    // Immediately upon login, verify the user's role and redirect exclusively to their scoped route:
    // Admin: /dashboard/admin | Parent: /dashboard/parent | Tutor: /dashboard/tutor
    if (finalizedUser.role === 'parent') {
      setActiveView('parent');
      if (typeof window !== 'undefined') window.history.pushState({ view: 'parent' }, '', `${resolveSitePath('/dashboard/parent')}#dashboard/parent`);
    } else if (finalizedUser.role === 'tutor') {
      setActiveView('tutor');
      if (typeof window !== 'undefined') window.history.pushState({ view: 'tutor' }, '', `${resolveSitePath('/dashboard/tutor')}#dashboard/tutor`);
    } else if (finalizedUser.role === 'admin') {
      setActiveView('admin');
      if (typeof window !== 'undefined') window.history.pushState({ view: 'admin' }, '', `${resolveSitePath('/dashboard/admin')}#dashboard/admin`);
    }
  };

  const handleSignOut = () => {
    try {
      window.sessionStorage?.removeItem('ador_session_authenticated');
      window.sessionStorage?.clear();
      localStorage.removeItem('ador_password_reset_state');
      localStorage.removeItem('ador_current_user');
      localStorage.removeItem('ador_tutor_avatar');
      localStorage.removeItem('ador_parent_avatar');
      localStorage.removeItem('ador_admin_avatar');
      localStorage.removeItem('ador_pending_apply_job_id');
      localStorage.removeItem('ador_pending_apply_job_title');
      localStorage.setItem('ador_active_view', 'website');
    } catch {
      // Ignore storage errors
    }
    clearSessionOnServer().catch(() => {});
    safeStorage.removeItem('ador_current_user');
    safeStorage.removeItem('ador_tutor_avatar');
    safeStorage.removeItem('ador_parent_avatar');
    safeStorage.removeItem('ador_admin_avatar');
    safeStorage.removeItem('ador_pending_apply_job_id');
    safeStorage.removeItem('ador_pending_apply_job_title');
    safeStorage.setItem('ador_active_view', 'website');
    if (typeof window !== 'undefined') {
      if ((window as any).ADOR_WP_CONFIG?.initialView) {
        (window as any).ADOR_WP_CONFIG.initialView = 'website';
      }
      window.history.replaceState({ view: 'website' }, '', resolveSitePath('/'));
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
    setHasPendingReset(false);
    setSignInTargetRole('parent');
    setIsSignInOpen(false);
    setIsRoleSelectOpen(false);
    setIsParentRegOpen(false);
    setIsTutorRegOpen(false);
    setIsAdminRegOpen(false);
    setAccessDeniedView(null);
    setCurrentUser({
      id: 'guest',
      role: 'guest',
      name: 'Guest Visitor',
      email: '',
    });
    setActiveView('website');
    showToast('info', 'You have been signed out. Welcome to the official website.', 'Signed Out');
  };

  // --- 19 Requests Parent Registration Submission (Strict Server-Confirmed Persistence) ---
  const handleParentRegistrationSubmit = async (data: ParentRegistration19): Promise<void> => {
    const nowTs = Date.now();
    const parentWithStatus: ParentRegistration19 = {
      ...data,
      status: 'PENDING_VERIFICATION' as any,
      createdAt: (data as any).createdAt || nowTs,
      updatedAt: nowTs,
    } as any;
    const nextParents = [parentWithStatus, ...parentRegistrations.filter(p => p.id !== parentWithStatus.id)];

    const newPay: PaymentRecord = {
      id: 'pay-' + nowTs,
      parentId: data.id,
      parentName: data.parentFullName,
      parentEmail: data.email || 'parent@adortutorial.com',
      studentName: data.studentFullName,
      month: 'Initial Placement',
      method: 'Commercial Bank of Ethiopia (CBE)',
      reference: data.transactionReference || `INTAKE-${nowTs.toString().slice(-6)}`,
      amount: 2500,
      screenshotUrl: data.receiptScreenshotUrl || '',
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      adminNotes: `19-Point Intake for ${data.studentGradeLevel?.join(', ')} in ${data.subcity}`,
      createdAt: nowTs,
      updatedAt: nowTs,
    } as any;
    const nextPayments = [newPay, ...payments];

    const gradesJoined = Array.isArray(data.studentGradeLevel)
      ? data.studentGradeLevel.join(', ')
      : String(data.studentGradeLevel || 'Grade 8');
    const curriculumJoined = Array.isArray(data.tutorProgramSubscription)
      ? data.tutorProgramSubscription.join(', ')
      : String((data as any).curriculumTrack || 'National School');
    const scheduleJoined = `${(data.tutorDaysPerWeek || ['Monday', 'Wednesday', 'Friday']).join(', ')} (${(
      data.tutorPreferredTimeBlock || ['Afternoon']
    ).join(', ')})`;

    const newParentRequest = {
      id: `req-${data.id}`,
      parentId: data.id,
      parentName: data.parentFullName,
      parentEmail: data.email || 'parent@adortutorial.com',
      parentPhone: data.phoneNumber1 || '',
      studentName: data.studentFullName,
      grade: gradesJoined,
      gradeLevel: gradesJoined,
      subjects: data.requestedSubjects || 'Core Academic Subjects',
      curriculum: curriculumJoined,
      location: `${data.subcity || 'Addis Ababa'}${data.specificArea ? `, ${data.specificArea}` : ''}`,
      landmark: data.landmark || '',
      schedule: scheduleJoined,
      preferredSchedule: scheduleJoined,
      notes: data.additionalNotes || '',
      status: 'PENDING_VERIFICATION',
      submittedAt: data.submittedAt || new Date(nowTs).toISOString(),
      createdAt: nowTs,
      updatedAt: nowTs,
    };

    let existingRequests: any[] = [];
    try {
      const rawReqs = safeStorage.getItem('ador_parent_tutoring_requests');
      if (rawReqs) {
        const parsedReqs = JSON.parse(rawReqs);
        if (Array.isArray(parsedReqs)) existingRequests = parsedReqs;
      }
    } catch {}
    const nextParentRequests = [
      newParentRequest,
      ...existingRequests.filter(r => r && r.id !== newParentRequest.id && r.parentId !== data.id),
    ];

    let serverState: any = null;
    try {
      serverState = await syncManager.commitStateMutationToServer({
        collection: 'parents',
        parents: [parentWithStatus],
        payments: [newPay],
        requests: [newParentRequest],
        parentTutorRequests: [newParentRequest],
      });
    } catch (err: any) {
      const msg =
        err?.message ||
        'Failed to save parent registration to the WordPress database. Please verify your connection and try again.';
      showToast('error', msg, 'Database Save Failed');
      throw new Error(msg);
    }

    const authoritativeParents: ParentRegistration19[] = Array.isArray(serverState?.parents)
      ? [parentWithStatus, ...serverState.parents.filter((p: any) => p && p.id !== parentWithStatus.id)]
      : nextParents;
    const authoritativePayments: PaymentRecord[] = Array.isArray(serverState?.payments)
      ? [newPay, ...serverState.payments.filter((p: any) => p && p.id !== newPay.id)]
      : nextPayments;
    const authoritativeRequests: any[] = Array.isArray(serverState?.parentTutorRequests)
      ? [newParentRequest, ...serverState.parentTutorRequests.filter((r: any) => r && r.id !== newParentRequest.id && r.parentId !== data.id)]
      : nextParentRequests;

    saveRegistration({ ...parentWithStatus, role: 'parent' });
    setParentRegistrations(authoritativeParents);
    safeStorage.setItem('ador_parent_registrations', JSON.stringify(authoritativeParents));
    syncManager.broadcast('ador_parent_registrations', authoritativeParents, false);

    setPayments(authoritativePayments);
    safeStorage.setItem('ador_payments', JSON.stringify(authoritativePayments));
    syncManager.broadcast('ador_payments', authoritativePayments, false);

    safeStorage.setItem('ador_parent_tutoring_requests', JSON.stringify(authoritativeRequests));
    syncManager.broadcast('ador_parent_tutoring_requests', authoritativeRequests, false);

    if (data.profilePictureUrl) {
      safeStorage.setItem(`ador_parent_avatar_${data.id}`, data.profilePictureUrl);
      if (data.email) {
        safeStorage.setItem(`ador_parent_avatar_${data.email.trim().toLowerCase()}`, data.profilePictureUrl);
      }
      safeStorage.setItem('ador_parent_avatar', data.profilePictureUrl);
    }

    const newUser: CurrentUser = {
      id: data.id,
      role: 'parent',
      name: data.parentFullName,
      email: data.email || 'parent@adortutorial.com',
      phone: data.phoneNumber1,
      avatarUrl: data.profilePictureUrl || data.avatarUrl || '',
      isVerified: false,
    };
    safeStorage.setItem('ador_current_user', JSON.stringify(newUser));
    safeStorage.setItem('ador_active_view', 'parent');
    setIsParentRegOpen(false);
    if (typeof window !== 'undefined') {
      window.history.replaceState({ view: 'parent' }, '', `${resolveSitePath('/dashboard/parent')}#parent`);
    }
    setCurrentUser(newUser);
    setActiveView('parent');

    if (data.email && data.password) {
      createUserWithEmailAndPassword(auth, data.email.trim().toLowerCase(), data.password)
        .catch(err => {
          if (err?.code !== 'auth/email-already-in-use') {
            console.warn('Firebase parent registration sync:', err?.code);
          }
        });
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('ador_storage_updated'));
    }

    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', `19-Point Intake for ${data.studentFullName} saved to database! Awaiting administrator approval before accessing the full dashboard.`, 'Pending Admin Approval');
  };

  // Admin approves registered parent (Strict Server-Confirmed Persistence)
  const handleApproveParent = async (parentId: string) => {
    const nowTs = Date.now();
    const exists = parentRegistrations.some(p => p.id === parentId);
    let baseParents = parentRegistrations;
    if (!exists) {
      const stored = getStoredRegistrations().find(r => r && r.id === parentId);
      if (stored) {
        baseParents = [stored as ParentRegistration19, ...parentRegistrations];
      }
    }
    const nextParents = baseParents.map(p =>
      p.id === parentId ? ({ ...p, status: 'verified' as const, updatedAt: nowTs } as any) : p
    );
    const nextPayments = payments.map(p =>
      p.parentId === parentId && p.status === 'pending'
        ? ({ ...p, status: 'approved' as const, updatedAt: nowTs } as any)
        : p
    );

    try {
      await syncManager.commitStateMutationToServer({
        parents: nextParents,
        payments: nextPayments,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save parent approval to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    updateStoredRegistrationStatus(parentId, 'verified');
    setParentRegistrations(nextParents);
    safeStorage.setItem('ador_parent_registrations', JSON.stringify(nextParents));
    syncManager.broadcast('ador_parent_registrations', nextParents, false);

    setPayments(nextPayments);
    safeStorage.setItem('ador_payments', JSON.stringify(nextPayments));
    syncManager.broadcast('ador_payments', nextPayments, false);

    if (currentUser.role === 'parent' && currentUser.id === parentId) {
      setCurrentUser(prev => ({ ...prev, isVerified: true }));
    }
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', 'Parent registration approved and saved to database! Full dashboard access granted.', 'Parent Approved');
  };

  // Admin declines registered parent (Strict Server-Confirmed Persistence)
  const handleDeclineParent = async (parentId: string) => {
    const nowTs = Date.now();
    const exists = parentRegistrations.some(p => p.id === parentId);
    let baseParents = parentRegistrations;
    if (!exists) {
      const stored = getStoredRegistrations().find(r => r && r.id === parentId);
      if (stored) {
        baseParents = [stored as ParentRegistration19, ...parentRegistrations];
      }
    }
    const nextParents = baseParents.map(p =>
      p.id === parentId ? ({ ...p, status: 'declined' as const, updatedAt: nowTs } as any) : p
    );
    const nextPayments = payments.map(p =>
      p.parentId === parentId ? ({ ...p, status: 'rejected' as const, updatedAt: nowTs } as any) : p
    );

    try {
      await syncManager.commitStateMutationToServer({
        parents: nextParents,
        payments: nextPayments,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save parent decline status to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    updateStoredRegistrationStatus(parentId, 'declined');
    setParentRegistrations(nextParents);
    safeStorage.setItem('ador_parent_registrations', JSON.stringify(nextParents));
    syncManager.broadcast('ador_parent_registrations', nextParents, false);

    setPayments(nextPayments);
    safeStorage.setItem('ador_payments', JSON.stringify(nextPayments));
    syncManager.broadcast('ador_payments', nextPayments, false);

    if (currentUser.role === 'parent' && currentUser.id === parentId) {
      setCurrentUser(prev => ({ ...prev, isVerified: false, status: 'declined' as any }));
    }
    syncManager.pullUnifiedStateFromServer(true);
    showToast('error', 'Parent registration declined. Dashboard access is blocked permanently.', 'Parent Registration Declined');
  };

  // Admin approves registered tutor (sets profileStatus = 'PROFILE_APPROVED' & membership500Status = 'UNPAID', unlocking 500 ETB Membership Fee Verification Desk)
  const handleApproveTutor = async (tutorId: string) => {
    const nowTs = Date.now();
    const prevTutor = tutors.find(t => t.id === tutorId) || null;
    const prevReg =
      tutorRegistrations.find(
        r => r.id === tutorId || (prevTutor?.email && r.email?.trim().toLowerCase() === prevTutor.email.trim().toLowerCase())
      ) || null;
    const resolvedTutor =
      prevTutor ||
      (prevReg?.email
        ? tutors.find(t => t.email?.trim().toLowerCase() === prevReg.email.trim().toLowerCase()) || null
        : null);
    const targetEmail = (resolvedTutor?.email || prevReg?.email || '').trim().toLowerCase();

    const existsInTutors = tutors.some(
      t => t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)
    );
    let baseTutors = tutors;
    if (!existsInTutors && prevReg) {
      baseTutors = [
        {
          id: prevReg.id || tutorId,
          name: prevReg.fullName || 'Registered Tutor',
          email: prevReg.email || '',
          phone: prevReg.phoneNumber || '',
          avatarUrl: prevReg.profilePictureUrl || '',
          specialties: prevReg.tutorTeachingPreferences || ['General Tutoring'],
          education: `${prevReg.qualificationTier || 'Degree'} in ${prevReg.fieldOfStudy || 'Education'}`,
          profileStatus: 'PROFILE_APPROVED',
          membership500Status: 'UNPAID',
          accreditationStatus: 'approved',
          membershipStatus: 'unpaid',
          membershipMethod: prevReg.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
          membershipReference: prevReg.membershipReference || `REG-${String(prevReg.id).slice(-6)}`,
          membershipDate: prevReg.registrationDate || new Date().toISOString().split('T')[0],
          highestTierDocUrl: prevReg.highestTierDocUrl,
          tempoUrl: prevReg.tempoUrl,
          transcriptUrl: prevReg.transcriptUrl,
          entranceExamUrl: prevReg.entranceExamUrl,
          cvResumeUrl: prevReg.cvResumeUrl,
          nationalIdUrl: prevReg.nationalIdUrl,
          universityStudentIdUrl: prevReg.universityStudentIdUrl,
          coverLetterText: prevReg.coverLetterText,
          documentMeta: prevReg.documentMeta,
          updatedAt: nowTs,
        } as any,
        ...tutors,
      ];
    }

    const nextTutors = baseTutors.map(t => {
      if (t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)) {
        const wasAlreadyProfileApproved = t.profileStatus === 'PROFILE_APPROVED';
        const alreadyVerified =
          wasAlreadyProfileApproved &&
          t.membership500Status === 'VERIFIED' &&
          Boolean(t.membershipReceiptUrl);
        const receiptSubmitted =
          wasAlreadyProfileApproved &&
          !alreadyVerified &&
          t.membership500Status === 'RECEIPT_SUBMITTED' &&
          Boolean(t.membershipReceiptUrl);
        return {
          ...t,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: alreadyVerified
            ? ('VERIFIED' as const)
            : receiptSubmitted
            ? ('RECEIPT_SUBMITTED' as const)
            : ('UNPAID' as const),
          membershipStatus: (alreadyVerified
            ? 'verified'
            : receiptSubmitted
            ? 'pending_verification'
            : 'unpaid') as any,
          updatedAt: nowTs,
        } as any;
      }
      return t;
    });

    const nextTutorRegs = tutorRegistrations.map(t => {
      if (t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)) {
        const wasAlreadyProfileApproved = t.profileStatus === 'PROFILE_APPROVED';
        const alreadyVerified =
          wasAlreadyProfileApproved &&
          t.membership500Status === 'VERIFIED' &&
          Boolean(t.membershipReceiptUrl);
        const receiptSubmitted =
          wasAlreadyProfileApproved &&
          !alreadyVerified &&
          t.membership500Status === 'RECEIPT_SUBMITTED' &&
          Boolean(t.membershipReceiptUrl);
        return {
          ...t,
          status: 'approved' as any,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: alreadyVerified
            ? ('VERIFIED' as const)
            : receiptSubmitted
            ? ('RECEIPT_SUBMITTED' as const)
            : ('UNPAID' as const),
          membershipStatus: (alreadyVerified
            ? 'verified'
            : receiptSubmitted
            ? 'pending_verification'
            : 'unpaid') as any,
          updatedAt: nowTs,
        } as any;
      }
      return t;
    });

    try {
      await syncManager.commitStateMutationToServer({
        tutors: nextTutors,
        tutorRegistrations: nextTutorRegs,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save tutor accreditation approval to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    updateStoredRegistrationStatus(tutorId, 'approved' as any, targetEmail);
    setTutors(nextTutors);
    safeStorage.setItem('ador_tutors', JSON.stringify(nextTutors));
    syncManager.broadcast('ador_tutors', nextTutors, false);

    setTutorRegistrations(nextTutorRegs);
    safeStorage.setItem('ador_tutor_registrations', JSON.stringify(nextTutorRegs));
    syncManager.broadcast('ador_tutor_registrations', nextTutorRegs, false);

    if (
      currentUser.role === 'tutor' &&
      (currentUser.id === tutorId || (targetEmail && (currentUser.email || '').trim().toLowerCase() === targetEmail))
    ) {
      setCurrentUser(prev => {
        const wasAlreadyApproved = prev.profileStatus === 'PROFILE_APPROVED';
        const nextMemStatus =
          wasAlreadyApproved && prev.membership500Status === 'VERIFIED'
            ? 'VERIFIED'
            : wasAlreadyApproved && prev.membership500Status === 'RECEIPT_SUBMITTED'
            ? 'RECEIPT_SUBMITTED'
            : 'UNPAID';
        return {
          ...prev,
          profileStatus: 'PROFILE_APPROVED',
          membership500Status: nextMemStatus,
          isVerified: nextMemStatus === 'VERIFIED',
        };
      });
    }

    if (resolvedTutor || prevReg) {
      const tutorName = resolvedTutor?.name || prevReg?.fullName || tutorId;
      recordAuditMutation({
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.adminDesignation || 'super_admin',
        actionType: 'STATUS_CHANGE',
        entityType: 'tutor',
        entityId: tutorId,
        entityLabel: `Tutor: ${tutorName}`,
        summary: `Approved tutor accreditation for ${tutorName} (directed to 500 ETB Membership Fee Desk)`,
        previousState: resolvedTutor || prevReg,
        newState: {
          ...(resolvedTutor || prevReg),
          profileStatus: 'PROFILE_APPROVED',
          membership500Status: 'UNPAID',
          accreditationStatus: 'approved',
          membershipStatus: 'unpaid',
          status: 'approved',
          updatedAt: nowTs,
        },
      });
    }

    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', 'Tutor accreditation approved! Tutor is now directed to the 500 ETB Membership Fee Verification Desk.', 'Tutor Approved');
  };

  // Admin declines registered tutor (Strict Server-Confirmed Persistence)
  const handleDeclineTutor = async (tutorId: string) => {
    const nowTs = Date.now();
    const prevTutor = tutors.find(t => t.id === tutorId) || null;
    const prevReg =
      tutorRegistrations.find(
        r => r.id === tutorId || (prevTutor?.email && r.email?.trim().toLowerCase() === prevTutor.email.trim().toLowerCase())
      ) || null;
    const targetEmail = (prevTutor?.email || prevReg?.email || '').trim().toLowerCase();

    const nextTutors = tutors.map(t =>
      t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)
        ? ({
            ...t,
            profileStatus: 'DECLINED' as const,
            membership500Status: 'DECLINED' as const,
            accreditationStatus: 'declined' as const,
            membershipStatus: 'declined' as any,
            updatedAt: nowTs,
          } as any)
        : t
    );

    const nextTutorRegs = tutorRegistrations.map(t =>
      t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)
        ? ({
            ...t,
            status: 'declined' as any,
            profileStatus: 'DECLINED' as const,
            membership500Status: 'DECLINED' as const,
            accreditationStatus: 'declined' as const,
            membershipStatus: 'declined' as any,
            updatedAt: nowTs,
          } as any)
        : t
    );

    try {
      await syncManager.commitStateMutationToServer({
        tutors: nextTutors,
        tutorRegistrations: nextTutorRegs,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save tutor decline status to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    updateStoredRegistrationStatus(tutorId, 'declined', targetEmail);
    setTutors(nextTutors);
    safeStorage.setItem('ador_tutors', JSON.stringify(nextTutors));
    syncManager.broadcast('ador_tutors', nextTutors, false);

    setTutorRegistrations(nextTutorRegs);
    safeStorage.setItem('ador_tutor_registrations', JSON.stringify(nextTutorRegs));
    syncManager.broadcast('ador_tutor_registrations', nextTutorRegs, false);

    if (
      currentUser.role === 'tutor' &&
      (currentUser.id === tutorId || (targetEmail && (currentUser.email || '').trim().toLowerCase() === targetEmail))
    ) {
      setCurrentUser(prev => ({
        ...prev,
        isVerified: false,
        status: 'declined' as any,
        profileStatus: 'DECLINED',
        membership500Status: 'DECLINED',
      }));
    }

    if (prevTutor || prevReg) {
      const tutorName = prevTutor?.name || prevReg?.fullName || tutorId;
      recordAuditMutation({
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.adminDesignation || 'super_admin',
        actionType: 'STATUS_CHANGE',
        entityType: 'tutor',
        entityId: tutorId,
        entityLabel: `Tutor: ${tutorName}`,
        summary: `Declined tutor accreditation for ${tutorName}`,
        previousState: prevTutor || prevReg,
        newState: {
          ...(prevTutor || prevReg),
          profileStatus: 'DECLINED',
          membership500Status: 'DECLINED',
          accreditationStatus: 'declined',
          membershipStatus: 'declined',
          status: 'declined',
          updatedAt: nowTs,
        },
      });
    }

    syncManager.pullUnifiedStateFromServer(true);
    showToast('error', 'Tutor accreditation declined. Workspace access is blocked permanently.', 'Tutor Declined');
  };

  // Admin deletes parent or parent tuition payment record (Strict Server-Confirmed Persistence)
  const handleDeleteParent = async (parentOrPaymentId: string) => {
    const targetParent = parentRegistrations.find(p => p.id === parentOrPaymentId) || payments.find(p => p.id === parentOrPaymentId);
    const targetEmail = String((targetParent as any)?.email || (targetParent as any)?.parentEmail || '').trim().toLowerCase();
    const matchedIds = new Set<string>([parentOrPaymentId]);
    if (targetEmail) {
      parentRegistrations.forEach(p => {
        if (String(p.email || '').trim().toLowerCase() === targetEmail) matchedIds.add(p.id);
      });
    }

    try {
      for (const id of matchedIds) {
        await syncManager.deleteItemOnServer('parents', id);
        await syncManager.deleteItemOnServer('payments', id);
      }
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to delete parent record from the database. Please try again.',
        'Database Delete Failed'
      );
      return;
    }

    if (targetParent) {
      recordAuditMutation({
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.adminDesignation || 'super_admin',
        actionType: 'DELETE',
        entityType: 'parent',
        entityId: parentOrPaymentId,
        entityLabel: `Parent/Payment: ${(targetParent as any).fullName || (targetParent as any).parentName || parentOrPaymentId}`,
        summary: `Soft-trashed parent/payment record (${parentOrPaymentId}) into Trash Vault`,
        previousState: targetParent,
        newState: null,
      });
    }
    matchedIds.forEach(id => removeStoredRegistration(id));
    setParentRegistrations(prev => {
      const next = prev.filter(p => !matchedIds.has(p.id) && !(targetEmail && String(p.email || '').trim().toLowerCase() === targetEmail));
      safeStorage.setItem('ador_parent_registrations', JSON.stringify(next));
      syncManager.broadcast('ador_parent_registrations', next, false);
      return next;
    });
    setPayments(prev => {
      const next = prev.filter(p => !matchedIds.has(p.id) && (!p.parentId || !matchedIds.has(p.parentId)));
      safeStorage.setItem('ador_payments', JSON.stringify(next));
      syncManager.broadcast('ador_payments', next, false);
      return next;
    });
    syncManager.pullUnifiedStateFromServer(true);
    if (currentUser.role === 'parent' && (matchedIds.has(currentUser.id) || (targetEmail && currentUser.email.trim().toLowerCase() === targetEmail))) {
      handleSignOut();
      showToast('info', 'Your parent account has been removed by the administration.', 'Account Removed');
    } else {
      showToast('success', 'Record moved to Soft-Trash Vault and synchronized across all portals.', 'Record Soft-Deleted');
    }
  };

  // Admin deletes tutor when leaving organization (Strict Server-Confirmed Persistence)
  const handleDeleteTutor = async (tutorId: string) => {
    const targetTutor = tutors.find(t => t.id === tutorId) || tutorRegistrations.find(t => t.id === tutorId);
    const targetEmail = String((targetTutor as any)?.email || '').trim().toLowerCase();
    const matchedIds = new Set<string>([tutorId]);
    if (targetEmail) {
      tutors.forEach(t => {
        if (String(t.email || '').trim().toLowerCase() === targetEmail) matchedIds.add(t.id);
      });
      tutorRegistrations.forEach(r => {
        if (String(r.email || '').trim().toLowerCase() === targetEmail) matchedIds.add(r.id);
      });
    }

    try {
      for (const id of matchedIds) {
        await syncManager.deleteItemOnServer('tutors', id);
        await syncManager.deleteItemOnServer('tutorRegistrations', id);
      }
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to delete tutor record from the database. Please try again.',
        'Database Delete Failed'
      );
      return;
    }

    if (targetTutor) {
      recordAuditMutation({
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.adminDesignation || 'super_admin',
        actionType: 'DELETE',
        entityType: 'tutor',
        entityId: tutorId,
        entityLabel: `Tutor: ${(targetTutor as any).name || (targetTutor as any).fullName || tutorId}`,
        summary: `Soft-trashed tutor profile (${tutorId}) into Trash Vault`,
        previousState: targetTutor,
        newState: null,
      });
    }
    matchedIds.forEach(id => removeStoredRegistration(id));
    setTutors(prev => {
      const next = prev.filter(t => !matchedIds.has(t.id) && !(targetEmail && String(t.email || '').trim().toLowerCase() === targetEmail));
      safeStorage.setItem('ador_tutors', JSON.stringify(next));
      syncManager.broadcast('ador_tutors', next, false);
      return next;
    });
    setTutorRegistrations(prev => {
      const next = prev.filter(t => !matchedIds.has(t.id) && !(targetEmail && String(t.email || '').trim().toLowerCase() === targetEmail));
      safeStorage.setItem('ador_tutor_registrations', JSON.stringify(next));
      syncManager.broadcast('ador_tutor_registrations', next, false);
      return next;
    });
    setApplications(prev => {
      const next = prev.filter(a => !matchedIds.has(a.tutorId) && !(targetEmail && String(a.tutorEmail || '').trim().toLowerCase() === targetEmail));
      safeStorage.setItem('ador_applications', JSON.stringify(next));
      syncManager.broadcast('ador_applications', next, false);
      return next;
    });
    syncManager.pullUnifiedStateFromServer(true);
    if (currentUser.role === 'tutor' && (matchedIds.has(currentUser.id) || (targetEmail && currentUser.email.trim().toLowerCase() === targetEmail))) {
      handleSignOut();
      showToast('info', 'Your tutor account has been removed by the administration.', 'Account Removed');
    } else {
      showToast('success', 'Tutor moved to Soft-Trash Vault and logged in Version Control.', 'Tutor Soft-Deleted');
    }
  };

  // One-Click Rollback / Restore from Audit Revision or Soft-Trash Vault
  const handleRestoreAuditState = (entityType: string, entityId: string, restoredState: any, _actionType: string) => {
    if (!restoredState) return;
    const nowTs = Date.now();
    const stamped = { ...restoredState, restoredAt: nowTs, updatedAt: nowTs };
    if (entityType === 'tutor') {
      setTutors(prev => {
        const exists = prev.some(t => t.id === entityId);
        return exists ? prev.map(t => (t.id === entityId ? { ...t, ...stamped } : t)) : [stamped, ...prev];
      });
    } else if (entityType === 'parent' || entityType === 'payment') {
      if (stamped.studentName && stamped.amount !== undefined) {
        setPayments(prev => {
          const exists = prev.some(p => p.id === entityId);
          return exists ? prev.map(p => (p.id === entityId ? { ...p, ...stamped } : p)) : [stamped, ...prev];
        });
      } else {
        setParentRegistrations(prev => {
          const exists = prev.some(p => p.id === entityId);
          return exists ? prev.map(p => (p.id === entityId ? { ...p, ...stamped } : p)) : [stamped, ...prev];
        });
      }
    } else if (entityType === 'job') {
      setJobs(prev => {
        const exists = prev.some(j => j.id === entityId);
        return exists ? prev.map(j => (j.id === entityId ? { ...j, ...stamped } : j)) : [stamped, ...prev];
      });
    } else if (entityType === 'report') {
      setReports(prev => {
        const exists = prev.some(r => r.id === entityId);
        return exists ? prev.map(r => (r.id === entityId ? { ...r, ...stamped } : r)) : [stamped, ...prev];
      });
    }
  };

  // --- 21 Requests Tutor Registration Submission (Strict Server-Confirmed Persistence) ---
  const handleTutorRegistrationSubmit = async (data: TutorRegistration21): Promise<void> => {
    const nowTs = Date.now();
    const resolvedPhotoUrl =
      (data as any).profilePhotoUrl || data.profilePictureUrl || (data as any).avatarUrl || '';
    const resolvedDocsMap = (data as any).documents || {
      highestTierDocUrl: data.highestTierDocUrl || '',
      tempoUrl: data.tempoUrl || '',
      transcriptUrl: data.transcriptUrl || '',
      entranceExamUrl: data.entranceExamUrl || '',
      cvResumeUrl: data.cvResumeUrl || '',
      nationalIdUrl: data.nationalIdUrl || '',
      universityStudentIdUrl: data.universityStudentIdUrl || '',
    };
    const stampedReg: TutorRegistration21 = {
      ...data,
      profilePictureUrl: resolvedPhotoUrl,
      profilePhotoUrl: resolvedPhotoUrl,
      avatarUrl: resolvedPhotoUrl,
      documents: resolvedDocsMap,
      status: 'pending_review',
      profileStatus: 'PENDING_VERIFICATION',
      membership500Status: 'UNPAID',
      accreditationStatus: 'pending',
      membershipStatus: 'unpaid',
      createdAt: (data as any).createdAt || nowTs,
      updatedAt: nowTs,
    } as any;
    const nextTutorRegs = [stampedReg, ...tutorRegistrations.filter(r => r.id !== data.id)];

    const newTutor: TutorProfile = {
      id: data.id,
      name: data.fullName,
      fullName: data.fullName,
      email: data.email,
      phone: data.phoneNumber,
      phoneNumber: data.phoneNumber,
      mobileNumber: data.mobileNumber,
      telegramUsername: data.telegramUsername,
      gender: data.gender,
      religion: data.religion,
      city: data.city,
      specificArea: data.specificArea,
      qualificationTier: data.qualificationTier,
      fieldOfStudy: data.fieldOfStudy,
      studentAcademicYear: data.studentAcademicYear,
      yearsOfExperience: data.yearsOfExperience,
      tutorTeachingPreferences: data.tutorTeachingPreferences,
      preferredLocations: data.preferredLocations,
      internationalCurriculums: data.internationalCurriculums,
      avatarUrl: resolvedPhotoUrl,
      profilePictureUrl: resolvedPhotoUrl,
      profilePhotoUrl: resolvedPhotoUrl,
      specialties: data.tutorTeachingPreferences || ['General Tutoring'],
      education: `${data.qualificationTier} in ${data.fieldOfStudy}`,
      profileStatus: 'PENDING_VERIFICATION',
      membership500Status: 'UNPAID',
      accreditationStatus: 'pending',
      membershipStatus: 'unpaid',
      membershipMethod: 'Commercial Bank of Ethiopia (CBE)',
      membershipReference: '',
      membershipDate: new Date().toISOString().split('T')[0],
      highestTierDocUrl: data.highestTierDocUrl,
      tempoUrl: data.tempoUrl,
      transcriptUrl: data.transcriptUrl,
      entranceExamUrl: data.entranceExamUrl,
      cvResumeUrl: data.cvResumeUrl,
      nationalIdUrl: data.nationalIdUrl,
      universityStudentIdUrl: data.universityStudentIdUrl,
      documents: resolvedDocsMap,
      coverLetterText: data.coverLetterText,
      documentMeta: data.documentMeta,
      submittedAt: data.submittedAt || new Date(nowTs).toISOString(),
      createdAt: (data as any).createdAt || nowTs,
      updatedAt: nowTs,
    } as any;
    const nextTutors = [newTutor, ...tutors.filter(t => t.id !== newTutor.id)];

    let nextApps: JobApplication[] | null = null;
    let newlyCreatedApp: JobApplication | null = null;
    try {
      const pendingJobId = localStorage.getItem('ador_pending_apply_job_id');
      const pendingJobTitle = localStorage.getItem('ador_pending_apply_job_title');
      if (pendingJobId) {
        const matchedJob = jobs.find(j => String(j.id) === String(pendingJobId));
        const newApp: JobApplication = {
          id: 'app-' + nowTs,
          jobId: pendingJobId,
          jobTitle: matchedJob?.title || pendingJobTitle || 'Tutoring Placement',
          tutorId: data.id,
          tutorName: data.fullName,
          tutorEmail: data.email,
          tutorPhone: data.phoneNumber,
          coverNote: data.coverLetterText || `New Educator Registration & Placement Application for ${matchedJob?.title || pendingJobTitle || pendingJobId}.`,
          status: 'pending',
          serviceFeeStatus: 'unpaid',
          appliedDate: new Date().toISOString().split('T')[0],
          createdAt: nowTs,
          updatedAt: nowTs,
        } as any;
        newlyCreatedApp = newApp;
        nextApps = [newApp, ...applications];
      }
    } catch {}

    let serverTutorState: any = null;
    try {
      serverTutorState = await syncManager.commitStateMutationToServer({
        collection: 'tutors',
        tutorRegistrations: [stampedReg],
        tutors: [newTutor],
        ...(newlyCreatedApp ? { applications: [newlyCreatedApp] } : {}),
      });
    } catch (err: any) {
      const msg =
        err?.message ||
        'Failed to save tutor registration to the WordPress database. Please verify your connection and try again.';
      showToast('error', msg, 'Database Save Failed');
      throw new Error(msg);
    }

    const matchedServerReg = Array.isArray(serverTutorState?.tutorRegistrations)
      ? serverTutorState.tutorRegistrations.find(
          (r: any) =>
            r &&
            (r.id === stampedReg.id ||
              (r.email && stampedReg.email && String(r.email).toLowerCase() === String(stampedReg.email).toLowerCase()))
        )
      : null;
    const finalStampedReg: TutorRegistration21 = matchedServerReg
      ? { ...stampedReg, ...matchedServerReg, id: matchedServerReg.id || stampedReg.id }
      : stampedReg;

    const matchedServerTutor = Array.isArray(serverTutorState?.tutors)
      ? serverTutorState.tutors.find(
          (t: any) =>
            t &&
            (t.id === newTutor.id ||
              (t.email && newTutor.email && String(t.email).toLowerCase() === String(newTutor.email).toLowerCase()))
        )
      : null;
    const finalNewTutor: TutorProfile = matchedServerTutor
      ? {
          ...newTutor,
          ...matchedServerTutor,
          id: matchedServerTutor.id || newTutor.id,
          name: matchedServerTutor.name || matchedServerTutor.fullName || newTutor.name,
        }
      : newTutor;

    const authoritativeTutorRegs: TutorRegistration21[] = Array.isArray(serverTutorState?.tutorRegistrations)
      ? [
          finalStampedReg,
          ...serverTutorState.tutorRegistrations.filter(
            (r: any) =>
              r &&
              r.id !== finalStampedReg.id &&
              String(r.email || '').toLowerCase() !== String(finalStampedReg.email || '').toLowerCase()
          ),
        ]
      : [finalStampedReg, ...nextTutorRegs.filter((r) => r.id !== finalStampedReg.id)];
    const authoritativeTutors: TutorProfile[] = Array.isArray(serverTutorState?.tutors)
      ? [
          finalNewTutor,
          ...serverTutorState.tutors.filter(
            (t: any) =>
              t &&
              t.id !== finalNewTutor.id &&
              String(t.email || '').toLowerCase() !== String(finalNewTutor.email || '').toLowerCase()
          ),
        ]
      : [finalNewTutor, ...nextTutors.filter((t) => t.id !== finalNewTutor.id)];

    saveRegistration({ ...finalStampedReg, role: 'tutor', status: 'pending_review' });
    safeStorage.setItem('ador_tutor_registrations', JSON.stringify(authoritativeTutorRegs));
    syncManager.broadcast('ador_tutor_registrations', authoritativeTutorRegs, false);
    setTutorRegistrations(authoritativeTutorRegs);

    safeStorage.setItem('ador_tutors', JSON.stringify(authoritativeTutors));
    syncManager.broadcast('ador_tutors', authoritativeTutors, false);
    setTutors(authoritativeTutors);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('ador_storage_updated'));
    }

    if (nextApps) {
      const authoritativeApps: JobApplication[] = Array.isArray(serverTutorState?.applications) && newlyCreatedApp
        ? [newlyCreatedApp, ...serverTutorState.applications.filter((a: any) => a && a.id !== newlyCreatedApp!.id)]
        : nextApps;
      safeStorage.setItem('ador_applications', JSON.stringify(authoritativeApps));
      syncManager.broadcast('ador_applications', authoritativeApps, false);
      setApplications(authoritativeApps);
      try {
        localStorage.removeItem('ador_pending_apply_job_id');
        localStorage.removeItem('ador_pending_apply_job_title');
      } catch {}
    }

    const newUser: CurrentUser = {
      id: data.id,
      role: 'tutor',
      name: data.fullName,
      email: data.email,
      phone: data.phoneNumber,
      avatarUrl: resolvedPhotoUrl,
      profilePhotoUrl: resolvedPhotoUrl,
      profilePictureUrl: resolvedPhotoUrl,
      profileStatus: 'PENDING_VERIFICATION',
      membership500Status: 'UNPAID',
      isVerified: false,
    } as any;
    safeStorage.setItem('ador_current_user', JSON.stringify(newUser));
    safeStorage.setItem('ador_active_view', 'tutor');
    setIsTutorRegOpen(false);
    if (typeof window !== 'undefined') {
      window.history.replaceState({ view: 'tutor' }, '', `${resolveSitePath('/dashboard/tutor')}#tutor`);
    }
    setCurrentUser(newUser);
    setActiveView('tutor');

    if (data.email && data.password) {
      createUserWithEmailAndPassword(auth, data.email.trim().toLowerCase(), data.password)
        .catch(err => {
          if (err?.code !== 'auth/email-already-in-use') {
            console.warn('Firebase tutor registration sync:', err?.code);
          }
        });
    }

    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', `Application saved to database! Direct contact: Telegram @Adortutors. Awaiting Admin verification.`, 'Pending Admin Approval');
  };

  // --- Official Admin Registration Submission (Strict Server-Confirmed Persistence) ---
  const handleAdminRegistrationSubmit = async (newAdmin: SubAdminUser) => {
    const stampedAdmin = { ...newAdmin, updatedAt: Date.now() } as SubAdminUser;
    const nextSubAdmins = [...subAdmins.filter(s => s.id !== stampedAdmin.id), stampedAdmin];

    try {
      await syncManager.commitStateMutationToServer({
        subAdmins: nextSubAdmins,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save administrator registration to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    setSubAdmins(nextSubAdmins);
    safeStorage.setItem('ador_subadmins', JSON.stringify(nextSubAdmins));
    syncManager.broadcast('ador_subadmins', nextSubAdmins, false);

    const newUser: CurrentUser = {
      id: newAdmin.id,
      role: 'admin',
      name: newAdmin.name,
      email: newAdmin.email,
      phone: newAdmin.phone,
      adminDesignation: newAdmin.designation,
      permissions: newAdmin.permissions,
      isVerified: true,
    };
    setCurrentUser(newUser);

    if (newAdmin.email && newAdmin.password) {
      createUserWithEmailAndPassword(auth, newAdmin.email.trim().toLowerCase(), newAdmin.password)
        .catch(err => {
          if (err?.code !== 'auth/email-already-in-use') {
            console.warn('Firebase admin registration sync:', err?.code);
          }
        });
    }

    setActiveView('admin');
    if (typeof window !== 'undefined') window.location.hash = '#admin';
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', `Welcome ${newAdmin.name}! You are registered and authenticated as ${newAdmin.roleTitle}.`, 'Admin Registered');
  };

  // Reset to initial test dataset
  const handleResetData = () => {
    setPayments(INITIAL_PAYMENTS);
    setTutors(INITIAL_TUTORS);
    setJobs(INITIAL_JOBS);
    setApplications(INITIAL_APPLICATIONS);
    setReports(INITIAL_REPORTS);
    setSubAdmins(INITIAL_SUBADMINS);
    setParentRegistrations([]);
    setTutorRegistrations([]);
    safeStorage.removeItem('ador_payments');
    safeStorage.removeItem('ador_tutors');
    safeStorage.removeItem('ador_jobs');
    safeStorage.removeItem('ador_applications');
    safeStorage.removeItem('ador_reports');
    safeStorage.removeItem('ador_subadmins');
    safeStorage.removeItem('ador_parent_registrations');
    safeStorage.removeItem('ador_tutor_registrations');
    showToast('info', 'All data reset to official initial state.', 'System Reset');
  };

  // Sub-Admin role delegation updates (Strict Server-Confirmed Persistence)
  const handleUpdateSubAdmins = async (updated: SubAdminUser[]) => {
    const nowTs = Date.now();
    const stamped = updated.map(s => ({ ...s, updatedAt: (s as any).updatedAt || nowTs }));
    try {
      await syncManager.commitStateMutationToServer({
        subAdmins: stamped,
        _replace: true,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save Sub-Admin updates to the WordPress database. Please try again.',
        'Database Save Failed'
      );
      return;
    }
    setSubAdmins(stamped);
    safeStorage.setItem('ador_subadmins', JSON.stringify(stamped));
    syncManager.broadcast('ador_subadmins', stamped, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // Quick perspective switcher for testing isolated dashboards
  const handleSwitchAdminDesignation = (designation: AdminDesignation) => {
    if (currentUser.role === 'admin') {
      const match = subAdmins.find(s => s.designation === designation);
      const updated: CurrentUser = {
        ...currentUser,
        adminDesignation: designation,
        name: match ? match.name : currentUser.name,
        email: match ? match.email : currentUser.email,
        permissions: match ? match.permissions : currentUser.permissions,
      };
      setCurrentUser(updated);
      showToast('info', `Simulating isolated workspace for: ${match ? match.roleTitle : designation}`, 'Perspective Switched');
    }
  };

  // --- Actions (Strict Server-Confirmed Persistence) ---

  // 1. Parent adds payment
  const handleAddPayment = async (newPay: Omit<PaymentRecord, 'id' | 'date' | 'status'>) => {
    const nowTs = Date.now();
    const resolvedParentId = newPay.parentId ? String(newPay.parentId).trim() : (currentUser?.id ? String(currentUser.id).trim() : 'parent0001');
    const payment: PaymentRecord = {
      ...newPay,
      parentId: resolvedParentId,
      id: 'pay-' + nowTs,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      updatedAt: nowTs,
    } as any;
    const nextPayments = [payment, ...payments];
    setPayments(nextPayments);
    safeStorage.setItem('ador_payments', JSON.stringify(nextPayments));
    syncManager.broadcast('ador_payments', nextPayments, false);

    try {
      await syncManager.commitStateMutationToServer({ payments: nextPayments });
    } catch (err: any) {
      console.warn('Server sync skipped for payment:', err?.message);
    }

    try {
      const win = window as any;
      if (win.ADOR_WP_CONFIG && win.ADOR_WP_CONFIG.ajaxUrl) {
        fetch(win.ADOR_WP_CONFIG.ajaxUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'ador_save_payment', payment }),
        }).catch(() => {});
      }
    } catch {}

    syncManager.pullUnifiedStateFromServer(true);
  };

  // 2. Parent accepts or disputes report
  const handleParentDecision = async (reportId: string, decision: 'accepted' | 'declined', feedback: string) => {
    const nowTs = Date.now();
    const nextReports = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          parentDecision: decision,
          parentFeedback: feedback,
          parentRespondedDate: new Date().toISOString().split('T')[0],
          updatedAt: nowTs,
        } as any;
      }
      return r;
    });
    try {
      await syncManager.commitStateMutationToServer({ reports: nextReports });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save report decision to the database.', 'Database Save Failed');
      return;
    }
    setReports(nextReports);
    safeStorage.setItem('ador_reports', JSON.stringify(nextReports));
    syncManager.broadcast('ador_reports', nextReports, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 3. Tutor submits monthly performance report
  const handleTutorSubmitReport = async (newReport: Omit<MonthlyReport, 'id' | 'status' | 'parentDecision' | 'submittedDate'>) => {
    const nowTs = Date.now();
    const tutorId = newReport.tutorId || currentTutorProfile?.id || currentUser.id || 'AT001';
    const tutorName = newReport.tutorName || currentTutorProfile?.name || currentUser.name || 'Registered Tutor';
    const report: MonthlyReport = {
      ...newReport,
      tutorId,
      tutorName,
      id: 'rep-' + nowTs,
      status: 'pending_admin',
      parentDecision: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
      updatedAt: nowTs,
    } as any;
    const nextReports = [report, ...reports];
    try {
      await syncManager.commitStateMutationToServer({ reports: nextReports });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save monthly report to the database.', 'Database Save Failed');
      return;
    }
    setReports(nextReports);
    safeStorage.setItem('ador_reports', JSON.stringify(nextReports));
    syncManager.broadcast('ador_reports', nextReports, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 4. Tutor submits registration/membership fee slip (transitions membership500Status from 'UNPAID' -> 'RECEIPT_SUBMITTED')
  const handleTutorSubmitMembershipFee = async (
    tutorId: string,
    method: string,
    reference: string,
    receiptUrl: string
  ) => {
    const nowTs = Date.now();
    const todayStr = new Date().toISOString().split('T')[0];
    const matchedTutor = tutors.find(t => t.id === tutorId) || null;
    const matchedReg =
      tutorRegistrations.find(
        r => r.id === tutorId || (matchedTutor?.email && r.email?.trim().toLowerCase() === matchedTutor.email.trim().toLowerCase())
      ) || null;
    const targetEmail = (
      matchedTutor?.email ||
      matchedReg?.email ||
      (currentUser.role === 'tutor' ? currentUser.email : '') ||
      ''
    )
      .trim()
      .toLowerCase();

    const existsInTutors = tutors.some(
      t => t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)
    );
    let baseTutors = tutors;
    if (!existsInTutors && (matchedReg || currentTutorProfile)) {
      baseTutors = [
        {
          ...currentTutorProfile,
          id: matchedReg?.id || tutorId,
          profileStatus: 'PROFILE_APPROVED',
          membership500Status: 'RECEIPT_SUBMITTED',
          accreditationStatus: 'approved',
          membershipStatus: 'pending_verification',
          membershipMethod: method,
          membershipReference: reference,
          membershipReceiptUrl: receiptUrl,
          membershipDate: todayStr,
          updatedAt: nowTs,
        } as any,
        ...tutors,
      ];
    }
    const nextTutors = baseTutors.map(t => {
      if (t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)) {
        return {
          ...t,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: 'RECEIPT_SUBMITTED' as const,
          membershipStatus: 'pending_verification' as const,
          membershipMethod: method,
          membershipReference: reference,
          membershipReceiptUrl: receiptUrl,
          membershipDate: todayStr,
          updatedAt: nowTs,
        } as any;
      }
      return t;
    });

    const nextTutorRegs = tutorRegistrations.map(r => {
      if (r.id === tutorId || (targetEmail && (r.email || '').trim().toLowerCase() === targetEmail)) {
        return {
          ...r,
          status: 'approved' as const,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: 'RECEIPT_SUBMITTED' as const,
          membershipStatus: 'pending_verification' as const,
          membershipMethod: method,
          membershipReference: reference,
          membershipReceiptUrl: receiptUrl,
          updatedAt: nowTs,
        } as any;
      }
      return r;
    });

    try {
      await syncManager.commitStateMutationToServer({
        tutors: nextTutors,
        tutorRegistrations: nextTutorRegs,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to submit 500 ETB receipt to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    setTutors(nextTutors);
    safeStorage.setItem('ador_tutors', JSON.stringify(nextTutors));
    syncManager.broadcast('ador_tutors', nextTutors, false);

    setTutorRegistrations(nextTutorRegs);
    safeStorage.setItem('ador_tutor_registrations', JSON.stringify(nextTutorRegs));
    syncManager.broadcast('ador_tutor_registrations', nextTutorRegs, false);

    if (
      currentUser.role === 'tutor' &&
      (currentUser.id === tutorId || (targetEmail && (currentUser.email || '').trim().toLowerCase() === targetEmail))
    ) {
      setCurrentUser(prev => ({
        ...prev,
        profileStatus: 'PROFILE_APPROVED',
        membership500Status: 'RECEIPT_SUBMITTED',
        isVerified: false,
      }));
    }

    syncManager.pullUnifiedStateFromServer(true);
  };

  // 5. Tutor chooses service fee model & submits placement fee
  const handleTutorSubmitServiceFee = async (
    applicationId: string,
    serviceFeeChoice: '60_percent_first_month' | '23_percent_monthly',
    method: string,
    reference: string,
    receiptUrl: string,
    payoutPhone?: string,
    abyssiniaAccount?: string
  ) => {
    const nowTs = Date.now();
    const nextApps = applications.map(a => {
      if (a.id === applicationId) {
        return {
          ...a,
          serviceFeeChoice,
          serviceFeeStatus: 'pending_verification',
          serviceFeeMethod: method,
          serviceFeeReference: reference,
          serviceFeeReceiptUrl: receiptUrl,
          payoutPhone: payoutPhone || a.payoutPhone,
          abyssiniaAccount: abyssiniaAccount || a.abyssiniaAccount,
          updatedAt: nowTs,
        } as any;
      }
      return a;
    });
    try {
      await syncManager.commitStateMutationToServer({ applications: nextApps });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save service fee submission to the database.', 'Database Save Failed');
      return;
    }
    setApplications(nextApps);
    safeStorage.setItem('ador_applications', JSON.stringify(nextApps));
    syncManager.broadcast('ador_applications', nextApps, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 6. Admin approves or rejects parent payment
  const handleAdminVerifyPayment = async (paymentId: string, status: 'approved' | 'rejected', notes?: string) => {
    const nowTs = Date.now();
    const nextPayments = payments.map(p => {
      if (p.id === paymentId) {
        return { ...p, status, adminNotes: notes || p.adminNotes, updatedAt: nowTs } as any;
      }
      return p;
    });
    try {
      await syncManager.commitStateMutationToServer({ payments: nextPayments });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save payment verification status to the database.', 'Database Save Failed');
      return;
    }
    setPayments(nextPayments);
    safeStorage.setItem('ador_payments', JSON.stringify(nextPayments));
    syncManager.broadcast('ador_payments', nextPayments, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 7. Admin verifies tutor 500 ETB membership (transitions membership500Status to 'VERIFIED' and unlocks full Tutor Dashboard)
  const handleAdminVerifyTutor = async (tutorId: string, status: 'verified' | 'unpaid') => {
    const nowTs = Date.now();
    const targetTutor = tutors.find(t => t.id === tutorId) || null;
    const targetReg =
      tutorRegistrations.find(
        r => r.id === tutorId || (targetTutor?.email && r.email?.trim().toLowerCase() === targetTutor.email.trim().toLowerCase())
      ) || null;
    const targetEmail = (targetTutor?.email || targetReg?.email || '').trim().toLowerCase();

    const nextTutors = tutors.map(t => {
      if (t.id === tutorId || (targetEmail && (t.email || '').trim().toLowerCase() === targetEmail)) {
        return {
          ...t,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: status === 'verified' ? ('VERIFIED' as const) : ('UNPAID' as const),
          membershipStatus: status,
          updatedAt: nowTs,
        } as any;
      }
      return t;
    });

    const nextTutorRegs = tutorRegistrations.map(r => {
      if (r.id === tutorId || (targetEmail && (r.email || '').trim().toLowerCase() === targetEmail)) {
        return {
          ...r,
          status: 'approved' as const,
          profileStatus: 'PROFILE_APPROVED' as const,
          accreditationStatus: 'approved' as const,
          membership500Status: status === 'verified' ? ('VERIFIED' as const) : ('UNPAID' as const),
          membershipStatus: status,
          updatedAt: nowTs,
        } as any;
      }
      return r;
    });

    try {
      await syncManager.commitStateMutationToServer({
        tutors: nextTutors,
        tutorRegistrations: nextTutorRegs,
      });
    } catch (err: any) {
      showToast(
        'error',
        err?.message || 'Failed to save 500 ETB membership verification to the database. Please try again.',
        'Database Save Failed'
      );
      return;
    }

    updateStoredRegistrationStatus(tutorId, status === 'verified' ? 'verified' : 'approved', targetEmail);
    setTutors(nextTutors);
    safeStorage.setItem('ador_tutors', JSON.stringify(nextTutors));
    syncManager.broadcast('ador_tutors', nextTutors, false);

    setTutorRegistrations(nextTutorRegs);
    safeStorage.setItem('ador_tutor_registrations', JSON.stringify(nextTutorRegs));
    syncManager.broadcast('ador_tutor_registrations', nextTutorRegs, false);

    setCurrentUser(prev => {
      if (prev.role === 'admin') return prev;
      if (prev.id === tutorId || (targetEmail && (prev.email || '').trim().toLowerCase() === targetEmail)) {
        return {
          ...prev,
          profileStatus: 'PROFILE_APPROVED',
          membership500Status: status === 'verified' ? 'VERIFIED' : 'UNPAID',
          isVerified: status === 'verified',
        };
      }
      return prev;
    });

    syncManager.pullUnifiedStateFromServer(true);
  };

  // 8. Admin approves tutor service fee payment
  const handleAdminUpdateServiceFee = async (applicationId: string, status: 'approved' | 'rejected') => {
    const nowTs = Date.now();
    const targetApp = applications.find(a => a.id === applicationId);
    const nextApps = applications.map(a => {
      if (a.id === applicationId) {
        return { ...a, serviceFeeStatus: status, status: status === 'approved' ? 'approved' : a.status, updatedAt: nowTs } as any;
      }
      return a;
    });
    const nextJobs =
      status === 'approved' && targetApp
        ? jobs.map(j => {
            const isMatch =
              String(j.id) === String(targetApp.jobId) ||
              Boolean(j.title && targetApp.jobTitle && j.title.toLowerCase().trim() === targetApp.jobTitle.toLowerCase().trim());
            if (isMatch) {
              const nextFilled = (j.filledCount || 0) + 1;
              return {
                ...j,
                filledCount: nextFilled,
                updatedAt: nowTs,
              } as any;
            }
            return j;
          })
        : jobs;

    try {
      await syncManager.commitStateMutationToServer({
        applications: nextApps,
        ...(status === 'approved' && targetApp ? { jobs: nextJobs } : {}),
      });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save service fee update to the database.', 'Database Save Failed');
      return;
    }

    setApplications(nextApps);
    safeStorage.setItem('ador_applications', JSON.stringify(nextApps));
    syncManager.broadcast('ador_applications', nextApps, false);
    if (status === 'approved' && targetApp) {
      setJobs(nextJobs);
      safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
      syncManager.broadcast('ador_jobs', nextJobs, false);
    }
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 9. Admin releases monthly report to parent
  const handleAdminApproveReport = async (reportId: string) => {
    const nowTs = Date.now();
    const nextReports = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: 'approved_for_parent',
          adminApprovedDate: new Date().toISOString().split('T')[0],
          updatedAt: nowTs,
        } as any;
      }
      return r;
    });
    try {
      await syncManager.commitStateMutationToServer({ reports: nextReports });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save report approval to the database.', 'Database Save Failed');
      return;
    }
    setReports(nextReports);
    safeStorage.setItem('ador_reports', JSON.stringify(nextReports));
    syncManager.broadcast('ador_reports', nextReports, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 9b. Admin declines monthly report (requests revision)
  const handleAdminDeclineReport = async (reportId: string, feedback?: string) => {
    const nowTs = Date.now();
    const nextReports = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: 'rejected' as any,
          adminNotes: feedback || 'Declined by Administrator. Please review hours and feedback.',
          updatedAt: nowTs,
        } as any;
      }
      return r;
    });
    try {
      await syncManager.commitStateMutationToServer({ reports: nextReports });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save report decline to the database.', 'Database Save Failed');
      return;
    }
    setReports(nextReports);
    safeStorage.setItem('ador_reports', JSON.stringify(nextReports));
    syncManager.broadcast('ador_reports', nextReports, false);
    syncManager.pullUnifiedStateFromServer(true);
  };

  // 10. Admin accepts or declines tutor application for job
  const handleAdminUpdateApplication = async (applicationId: string, status: 'approved' | 'declined') => {
    const nowTs = Date.now();
    const targetApp = applications.find(a => a.id === applicationId);
    const nextApps = applications.map(a => {
      if (a.id === applicationId) {
        return { ...a, status, updatedAt: nowTs } as any;
      }
      return a;
    });
    const nextJobs =
      status === 'approved' && targetApp
        ? jobs.map(j => {
            const isMatch =
              String(j.id) === String(targetApp.jobId) ||
              Boolean(j.title && targetApp.jobTitle && j.title.toLowerCase().trim() === targetApp.jobTitle.toLowerCase().trim());
            if (isMatch) {
              const nextFilled = (j.filledCount || 0) + 1;
              return {
                ...j,
                filledCount: nextFilled,
                updatedAt: nowTs,
              } as any;
            }
            return j;
          })
        : jobs;

    try {
      await syncManager.commitStateMutationToServer({
        applications: nextApps,
        ...(status === 'approved' && targetApp ? { jobs: nextJobs } : {}),
      });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save job application status to the database.', 'Database Save Failed');
      return;
    }

    setApplications(nextApps);
    safeStorage.setItem('ador_applications', JSON.stringify(nextApps));
    syncManager.broadcast('ador_applications', nextApps, false);
    if (status === 'approved' && targetApp) {
      setJobs(nextJobs);
      safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
      syncManager.broadcast('ador_jobs', nextJobs, false);
    }
    syncManager.pullUnifiedStateFromServer(true);
  };

  // Manual Vacancy Toggle (Open / Closed)
  const handleToggleJobClosed = async (jobId: string) => {
    const nowTs = Date.now();
    const nextJobs = jobs.map(j => {
      if (j.id === jobId) {
        const nextClosed = !j.isClosed;
        return {
          ...j,
          isClosed: nextClosed,
          status: nextClosed ? ('assigned' as const) : ('open' as const),
          updatedAt: nowTs,
        } as any;
      }
      return j;
    });
    try {
      await syncManager.commitStateMutationToServer({ jobs: nextJobs });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to update job vacancy status in the database.', 'Database Save Failed');
      return;
    }
    setJobs(nextJobs);
    safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
    syncManager.broadcast('ador_jobs', nextJobs, false);
    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', 'Job vacancy visibility updated.', 'Vacancy Status');
  };

  // 10b. Admin deletes tutor placement / job application / service fee record
  const handleDeleteServiceFeeOrApplication = async (applicationId: string) => {
    try {
      await syncManager.deleteItemOnServer('applications', applicationId);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete application from the database.', 'Database Delete Failed');
      return;
    }
    setApplications(prev => prev.filter(a => a.id !== applicationId));
    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', 'Tutor placement & application record deleted and synchronized.', 'Placement Deleted');
  };

  // 10c. Admin deletes monthly academic report
  const handleDeleteReport = async (reportId: string) => {
    try {
      await syncManager.deleteItemOnServer('reports', reportId);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete report from the database.', 'Database Delete Failed');
      return;
    }
    setReports(prev => prev.filter(r => r.id !== reportId));
    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', 'Monthly academic report deleted and synchronized.', 'Report Deleted');
  };

  // 10d. Admin deletes tutor payout record
  const handleDeletePayout = async (payoutId: string) => {
    try {
      await syncManager.deleteItemOnServer('payouts', payoutId);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete payout record from the database.', 'Database Delete Failed');
      return;
    }
    setPayouts(prev => prev.filter(p => p.id !== payoutId));
    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', 'Tutor payout & receipt record deleted and synchronized.', 'Payout Deleted');
  };

  // 11. Admin adds new tutoring job opening
  const handleAddNewJob = async (newJob: Omit<TutoringJob, 'id' | 'postedDate' | 'status'>) => {
    const nowTs = Date.now();
    const uniqueId = getNextJobId(jobs);
    const job: TutoringJob = {
      ...newJob,
      id: uniqueId,
      status: 'open',
      postedDate: new Date().toISOString().split('T')[0],
      updatedAt: nowTs,
    } as any;
    const deduplicated = jobs.filter(
      j => j.id !== job.id && !(j.title === job.title && j.location === job.location && j.postedDate === job.postedDate)
    );
    const nextJobs = [job, ...deduplicated];
    try {
      await syncManager.commitStateMutationToServer({ jobs: nextJobs });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save new job opening to the database.', 'Database Save Failed');
      return;
    }
    setJobs(nextJobs);
    safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
    syncManager.broadcast('ador_jobs', nextJobs, false);
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', `Tutoring opening "${job.title}" (${uniqueId}) successfully dispatched to live board!`);
  };

  // 11b. Admin / Academic Sub-Admin Updates Posted Job
  const handleUpdateJob = async (updatedJob: TutoringJob) => {
    const stamped = { ...updatedJob, updatedAt: Date.now() } as TutoringJob;
    const nextJobs = jobs.map(j => (j.id === stamped.id ? stamped : j));
    try {
      await syncManager.commitStateMutationToServer({ jobs: nextJobs });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save job update to the database.', 'Database Save Failed');
      return;
    }
    setJobs(nextJobs);
    safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
    syncManager.broadcast('ador_jobs', nextJobs, false);
    window.dispatchEvent(new CustomEvent('ador_jobs_updated', { detail: nextJobs }));
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', `Job posting "${updatedJob.title}" updated successfully!`, 'Job Updated');
  };

  // 11c. Admin / Academic Sub-Admin Deletes Posted Job
  const handleDeleteJob = async (jobId: string) => {
    const jobToDelete = jobs.find(j => j.id === jobId);
    const title = jobToDelete ? jobToDelete.title : 'Selected job';
    try {
      await syncManager.deleteItemOnServer('jobs', jobId);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete job from the database.', 'Database Delete Failed');
      return;
    }
    const nextJobs = jobs.filter(j => j.id !== jobId);
    setJobs(nextJobs);
    safeStorage.setItem('ador_jobs', JSON.stringify(nextJobs));
    syncManager.broadcast('ador_jobs', nextJobs, false);
    window.dispatchEvent(new CustomEvent('ador_jobs_updated', { detail: nextJobs }));
    syncManager.pullUnifiedStateFromServer(true);
    showToast('info', `Job posting "${title}" permanently removed from live board.`, 'Job Deleted');
  };

  // 12. Public or tutor applies for job
  const handlePublicJobApply = async (applicationData: {
    jobId: string;
    jobTitle: string;
    tutorName: string;
    tutorEmail: string;
    tutorPhone: string;
    coverNote: string;
  }) => {
    const nowTs = Date.now();
    const app: JobApplication = {
      id: 'app-' + nowTs,
      ...applicationData,
      tutorId: currentUser.role === 'tutor' ? currentUser.id : 'applicant-' + nowTs,
      status: 'pending',
      serviceFeeStatus: 'unpaid',
      appliedDate: new Date().toISOString().split('T')[0],
      updatedAt: nowTs,
    } as any;
    const nextApps = [app, ...applications];
    try {
      await syncManager.commitStateMutationToServer({ applications: nextApps });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to submit application to the database.', 'Database Save Failed');
      return;
    }
    setApplications(nextApps);
    safeStorage.setItem('ador_applications', JSON.stringify(nextApps));
    syncManager.broadcast('ador_applications', nextApps, false);
    setSelectedJobForApply(null);
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', 'Your tutoring application was sent! Our dispatch team will review your qualifications.');
  };

  // 13. Tutor applies directly from Tutor Workspace (1-Click or custom note)
  const handleTutorApplyJob = async (jobId: string, coverNote?: string) => {
    const targetJob = jobs.find(j => j.id === jobId);
    if (!targetJob) return;

    const existing = applications.find(
      a => a.jobId === jobId && (
        a.tutorId === currentTutorProfile.id || 
        a.tutorEmail.toLowerCase() === currentTutorProfile.email.toLowerCase()
      )
    );

    if (existing) {
      showToast('info', `You have already applied for "${targetJob.title}". Status: ${existing.status.toUpperCase()}`, 'Already Applied');
      return;
    }

    const nowTs = Date.now();
    const app: JobApplication = {
      id: 'app-' + nowTs,
      jobId: targetJob.id,
      jobTitle: targetJob.title,
      tutorId: currentTutorProfile.id,
      tutorName: currentTutorProfile.name,
      tutorEmail: currentTutorProfile.email,
      tutorPhone: currentTutorProfile.phone,
      coverNote: coverNote || `Direct application by ${currentTutorProfile.name} for ${targetJob.title}. Experienced educator for ${targetJob.grade}.`,
      status: 'pending',
      serviceFeeStatus: 'unpaid',
      appliedDate: new Date().toISOString().split('T')[0],
      updatedAt: nowTs,
    } as any;

    const nextApps = [app, ...applications];
    try {
      await syncManager.commitStateMutationToServer({ applications: nextApps });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to submit job application to the database.', 'Database Save Failed');
      return;
    }
    setApplications(nextApps);
    safeStorage.setItem('ador_applications', JSON.stringify(nextApps));
    syncManager.broadcast('ador_applications', nextApps, false);
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', `Application for "${targetJob.title}" submitted successfully! Application is now under admin review.`, 'Application Submitted');
  };

  // 14. Admin sends monthly payout and receipt screenshot to tutor
  const handleAdminSendPayout = async (payoutData: Omit<TutorMonthlyPayout, 'id' | 'disbursedDate' | 'status'>) => {
    const nowTs = Date.now();
    const newPayout: TutorMonthlyPayout = {
      id: 'payout-' + nowTs,
      ...payoutData,
      disbursedDate: new Date().toISOString().split('T')[0],
      status: 'received',
      updatedAt: nowTs,
    } as any;
    const nextPayouts = [newPayout, ...payouts];
    try {
      await syncManager.commitStateMutationToServer({ payouts: nextPayouts });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save payout disbursement to the database.', 'Database Save Failed');
      return;
    }
    setPayouts(nextPayouts);
    safeStorage.setItem('ador_tutor_payouts', JSON.stringify(nextPayouts));
    syncManager.broadcast('ador_tutor_payouts', nextPayouts, false);
    syncManager.pullUnifiedStateFromServer(true);
    showToast('success', `Monthly payout voucher & receipt screenshot sent to ${payoutData.tutorName}!`, 'Payout Disbursed');
  };

  // 15. Open global receipt viewer modal (directs accurately to screenshot)
  const handleViewReceipt = (arg1: string, arg2?: any, arg3?: any) => {
    let title = 'Payment & Transaction Verification Screenshot';
    let url = '';
    let details: any = undefined;

    if (typeof arg2 === 'object' && arg2 !== null && !arg3) {
      // Called as onViewReceipt(url, details)
      url = arg1;
      details = arg2;
      if (details?.title) {
        title = details.title;
      } else if (details?.payerOrStudent) {
        title = `Verification Document: ${details.payerOrStudent}`;
      } else if (details?.studentName) {
        title = `Verification Document: ${details.studentName}`;
      }
    } else if (typeof arg2 === 'string') {
      // Called as onViewReceipt(title, url, details)
      title = arg1;
      url = arg2;
      details = arg3;
    } else {
      url = arg1;
      details = arg2;
    }

    if (!url || typeof url !== 'string' || url === '[object Object]') {
      url = details?.receiptUrl || details?.screenshotUrl || '';
    }

    setReceiptModal({
      isOpen: true,
      title,
      url: sanitizeSafeDocumentUrl(url),
      details,
    });
  };

  const uniqueJobs = useMemo(() => deduplicateJobs(jobs), [jobs]);

  // Pending count calculations for badge alerts (includes real-time tutor onboarding & placement applications)
  const pendingCounts = {
    parent: reports.filter(r => r.status === 'approved_for_parent' && r.parentDecision === 'pending').length,
    tutor: applications.filter(a => a.status === 'approved' && a.serviceFeeStatus === 'unpaid').length +
           tutors.filter(t => t.membershipStatus === 'unpaid').length,
    admin: payments.filter(p => p.status === 'pending').length +
           tutors.filter(t => t.membershipStatus === 'pending_verification').length +
           tutorRegistrations.filter(r => r.status === 'pending_review').length +
           applications.filter(a => a.status === 'pending' || a.serviceFeeStatus === 'pending_verification').length +
           reports.filter(r => r.status === 'pending_admin').length,
  };

  return (
    <div translate="no" className={`notranslate min-h-screen ${theme === 'dark' ? 'dark bg-[#004AAD] text-white' : 'bg-white text-[#004AAD]'} flex flex-col selection:bg-[#004AAD] selection:text-white font-sans antialiased transition-colors duration-200 overflow-x-hidden max-w-full w-full`}>
      
      {/* Navigation Bar with Top-Left Role-Specific Sign In/Sign Up & Brand Logo */}
      <div key="navbar-shell" className="contents">
        <Navbar
          activeView={activeView}
          onSelectView={handleSelectView}
          language={language}
          onSelectLanguage={setLanguage}
          t={t}
          pendingCounts={pendingCounts}
          currentUser={currentUser}
          onOpenSignIn={handleOpenRoleSignIn}
          onOpenSignUp={handleOpenRoleSignUp}
          onSignOut={handleSignOut}
          theme={theme}
          onToggleTheme={toggleTheme}
          hasPendingReset={hasPendingReset}
        />
      </div>

      {/* Main Container with Persistent Keyed View Wrappers and Isolated Portal Error Boundaries */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <ErrorBoundary fallbackMode="inline">
          {/* VIEW 1: Official Public Website */}
          {activeView === 'website' ? (
            <div key="view-container-website">
              <ErrorBoundary key="boundary-website" fallbackMode="inline">
                <PublicWebsite
                  jobs={uniqueJobs}
                  applications={applications}
                  t={t}
                  language={language}
                  currentUser={currentUser}
                  showToast={showToast}
                  onNavigateToPortal={handleSelectView}
                  onApplyJob={(job) => setSelectedJobForApply(job)}
                  onOpenParentRegistration={handleRequestOpenParentRegistration}
                  onOpenTutorRegistration={handleRequestOpenTutorRegistration}
                  onOpenSignUp={() => setIsRoleSelectOpen(true)}
                  onOpenAdminSignIn={() => handleOpenRoleSignIn('admin')}
                  onOpenAdminSignUp={() => handleOpenRoleSignUp('admin')}
                />
              </ErrorBoundary>
            </div>
          ) : null}

          {/* VIEW 2: Parent & Student Portal or Pending Approval Screen */}
          {activeView === 'parent' && currentUser.role !== 'guest' ? (
            <div key={`view-container-parent-${currentUser.id}-${currentUser.email}`}>
              <ErrorBoundary key={`boundary-parent-${currentUser.id}-${currentUser.email}`} fallbackMode="inline">
                {currentUser.isVerified !== false ? (
                  <Suspense fallback={<div className="py-16 text-center font-bold"><span>Loading Parent Portal...</span></div>}>
                    <ParentPortal
                      key={`parent-portal-${currentUser.id}-${currentUser.email}`}
                      payments={payments}
                      reports={reports}
                      currentUser={currentUser}
                      onUpdateCurrentUser={(updates) => {
                        const nowTs = Date.now();
                        setCurrentUser(prev => ({ ...prev, ...updates }));
                        if (updates.avatarUrl) {
                          const cleanEmail = (currentUser.email || '').trim().toLowerCase();
                          setParentRegistrations(prev => {
                            const next = prev.map(p =>
                              p.id === currentUser.id || (cleanEmail && (p.email || '').trim().toLowerCase() === cleanEmail)
                                ? ({ ...p, profilePictureUrl: updates.avatarUrl!, avatarUrl: updates.avatarUrl!, updatedAt: nowTs } as any)
                                : p
                            );
                            safeStorage.setItem('ador_parent_registrations', JSON.stringify(next));
                            syncManager.broadcast('ador_parent_registrations', next);
                            return next;
                          });
                          syncManager.flushNow().catch(() => {});
                        }
                      }}
                      t={t}
                      language={language}
                      onAddPayment={handleAddPayment}
                      onParentDecision={handleParentDecision}
                      onViewReceipt={handleViewReceipt}
                      showToast={showToast}
                    />
                  </Suspense>
                ) : (
                  <ParentPendingApprovalScreen
                    currentUser={currentUser}
                    parentRegistration={findEntityByEmailOrSafeId(parentRegistrations, currentUser.id, currentUser.email)}
                    onSignOut={handleSignOut}
                    onCheckStatus={() => {
                      const reg = findEntityByEmailOrSafeId(parentRegistrations, currentUser.id, currentUser.email);
                      if (reg && reg.status === 'verified') {
                        setCurrentUser(prev => ({ ...prev, isVerified: true }));
                        showToast('success', 'Your parent account has been verified and approved by Admin!', 'Approval Granted');
                      } else {
                        showToast('info', 'Your registration is still under review by Administration.', 'Pending Verification');
                      }
                    }}
                    language={language}
                  />
                )}
              </ErrorBoundary>
            </div>
          ) : null}

          {/* VIEW 3: Tutor Operational Workspace or Locked Pending Screen */}
          {activeView === 'tutor' && currentUser.role !== 'guest' ? (
            <div key={`view-container-tutor-${currentUser.id}-${currentUser.email}`}>
              <ErrorBoundary key={`boundary-tutor-${currentUser.id}-${currentUser.email}`} fallbackMode="inline">
                {currentTutorProfile.profileStatus === 'PROFILE_APPROVED' ? (
                  <Suspense fallback={<div className="py-16 text-center font-bold"><span>Loading Tutor Workspace...</span></div>}>
                    <TutorPortal
                      key={`tutor-portal-${currentTutorProfile.id}-${currentUser.email}`}
                      tutor={currentTutorProfile}
                      tutors={tutors}
                      jobs={uniqueJobs}
                      applications={applications}
                      reports={reports}
                      payouts={payouts}
                      language={language}
                      t={t}
                      onUpdateCurrentUser={(updates) => {
                        const nowTs = Date.now();
                        setCurrentUser(prev => ({ ...prev, ...updates }));
                        if (updates.avatarUrl) {
                          const cleanEmail = (currentUser.email || '').trim().toLowerCase();
                          const targetId = currentTutorProfile?.id || currentUser.id;
                          setTutors(prev => {
                            const next = prev.map(tu =>
                              tu.id === targetId || (cleanEmail && (tu.email || '').trim().toLowerCase() === cleanEmail)
                                ? ({ ...tu, avatarUrl: updates.avatarUrl!, profilePictureUrl: updates.avatarUrl!, updatedAt: nowTs } as any)
                                : tu
                            );
                            safeStorage.setItem('ador_tutors', JSON.stringify(next));
                            syncManager.broadcast('ador_tutors', next);
                            return next;
                          });
                          setTutorRegistrations(prev => {
                            const next = prev.map(r =>
                              r.id === targetId || (cleanEmail && (r.email || '').trim().toLowerCase() === cleanEmail)
                                ? ({ ...r, profilePictureUrl: updates.avatarUrl!, avatarUrl: updates.avatarUrl!, updatedAt: nowTs } as any)
                                : r
                            );
                            safeStorage.setItem('ador_tutor_registrations', JSON.stringify(next));
                            syncManager.broadcast('ador_tutor_registrations', next);
                            return next;
                          });
                          syncManager.flushNow().catch(() => {});
                        }
                      }}
                      onSubmitReport={handleTutorSubmitReport}
                      onSubmitMembershipFee={handleTutorSubmitMembershipFee}
                      onUpdateMembership={({ method, reference, receiptUrl }) =>
                        handleTutorSubmitMembershipFee(currentTutorProfile.id, method, reference, receiptUrl)
                      }
                      onSubmitServiceFee={handleTutorSubmitServiceFee}
                      onApplyJob={handleTutorApplyJob}
                      onViewReceipt={handleViewReceipt}
                      showToast={showToast}
                    />
                  </Suspense>
                ) : (
                  <TutorPendingApprovalScreen
                    tutor={currentTutorProfile}
                    currentUser={currentUser}
                    onSignOut={handleSignOut}
                    onCheckStatus={() => {
                      syncManager.pullUnifiedStateFromServer(true).finally(() => {
                        const refreshed = findEntityByEmailOrSafeId(tutors, currentUser.id, currentUser.email);
                        const reg = findEntityByEmailOrSafeId(tutorRegistrations, currentUser.id, currentUser.email);
                        const isProfileApproved =
                          (refreshed && (refreshed.profileStatus === 'PROFILE_APPROVED' || refreshed.accreditationStatus === 'approved' || refreshed.membershipStatus === 'verified')) ||
                          (reg && (reg.profileStatus === 'PROFILE_APPROVED' || reg.status === 'approved' || reg.accreditationStatus === 'approved'));
                        const isFeeVerified =
                          (refreshed && (refreshed.membership500Status === 'VERIFIED' || refreshed.membershipStatus === 'verified')) ||
                          (reg && (reg.membership500Status === 'VERIFIED' || reg.membershipStatus === 'verified'));
                        if (isProfileApproved) {
                          setCurrentUser(prev => ({
                            ...prev,
                            profileStatus: 'PROFILE_APPROVED',
                            membership500Status: isFeeVerified ? 'VERIFIED' : (prev.membership500Status || 'UNPAID'),
                            isVerified: Boolean(isFeeVerified),
                          }));
                          showToast('success', 'Your tutor accreditation is approved! Complete your 500 ETB Membership Fee on your desk.', 'Approval Granted');
                        } else {
                          showToast('info', 'Your application is still under review by Administration.', 'Pending Verification');
                        }
                      });
                    }}
                    language={language}
                  />
                )}
              </ErrorBoundary>
            </div>
          ) : null}

          {/* VIEW 4: Executive Administrator Console */}
          {activeView === 'admin' && currentUser.role === 'admin' ? (
            <div key="view-container-admin">
              <ErrorBoundary key="boundary-admin" fallbackMode="inline">
                <Suspense fallback={<div className="py-16 text-center font-bold"><span>Loading Executive Admin Console...</span></div>}>
                  <AdminPortal
                  payments={payments}
                  tutors={tutors}
                  jobs={uniqueJobs}
                  applications={applications}
                  reports={reports}
                  payouts={payouts}
                  language={language}
                  currentUser={currentUser}
                  subAdmins={subAdmins}
                  parentRegistrations={parentRegistrations}
                  tutorRegistrations={tutorRegistrations}
                  existingUsers={allExistingUsers}
                  onUpdatePaymentStatus={handleAdminVerifyPayment}
                  onApproveParent={handleApproveParent}
                  onDeclineParent={handleDeclineParent}
                  onDeleteParent={handleDeleteParent}
                  onApproveTutor={handleApproveTutor}
                  onDeclineTutor={handleDeclineTutor}
                  onDeleteTutor={handleDeleteTutor}
                  onUpdateTutorMembership={handleAdminVerifyTutor}
                  onUpdateServiceFeeStatus={handleAdminUpdateServiceFee}
                  onApproveReportForParent={handleAdminApproveReport}
                  onDeclineReport={handleAdminDeclineReport}
                  onUpdateApplicationStatus={handleAdminUpdateApplication}
                  onDeleteApplication={handleDeleteServiceFeeOrApplication}
                  onDeleteReport={handleDeleteReport}
                  onDeletePayout={handleDeletePayout}
                  onSendPayout={handleAdminSendPayout}
                  onOpenNewJobModal={() => setIsNewJobModalOpen(true)}
                  onUpdateJob={handleUpdateJob}
                  onDeleteJob={handleDeleteJob}
                  onViewReceipt={handleViewReceipt}
                  onUpdateSubAdmins={handleUpdateSubAdmins}
                  onUpdateCurrentUser={(updates) => {
                    const nowTs = Date.now();
                    setCurrentUser(prev => ({ ...prev, ...updates }));
                    if (updates.avatarUrl) {
                      const cleanEmail = (currentUser.email || '').trim().toLowerCase();
                      const isSuper = !currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin';
                      setSubAdmins(prev => {
                        const next = prev.map(s =>
                          s.id === currentUser.id ||
                          (cleanEmail && (s.email || '').trim().toLowerCase() === cleanEmail) ||
                          (isSuper && (s.id === 'admin-super-1' || s.designation === 'super_admin'))
                            ? ({ ...s, avatarUrl: updates.avatarUrl!, updatedAt: nowTs } as any)
                            : s
                        );
                        safeStorage.setItem('ador_subadmins', JSON.stringify(next));
                        syncManager.broadcast('ador_subadmins', next);
                        return next;
                      });
                      syncManager.flushNow().catch(() => {});
                    }
                  }}
                  onSwitchAdminDesignation={handleSwitchAdminDesignation}
                  onNavigateToWebsite={() => handleSelectView('website')}
                  onRestoreAuditState={handleRestoreAuditState}
                  onUpdateTutorDocument={(tutorId, field, dataUrl) => {
                    const isDeletedOrInvalidated = !dataUrl;
                    const nowTs = Date.now();
                    let nextTutorsSnapshot: TutorProfile[] = [];
                    let nextRegsSnapshot: TutorRegistration21[] = [];
                    setTutors(prev => {
                      const next = prev.map(t => {
                        if (t.id !== tutorId) return t;
                        return {
                          ...t,
                          [field]: dataUrl || '',
                          documents: {
                            ...((t as any).documents || {}),
                            [field]: dataUrl || '',
                          },
                          deletedDocFields: {
                            ...((t as any).deletedDocFields || {}),
                            [field]: isDeletedOrInvalidated,
                          },
                          updatedAt: nowTs,
                          ...(isDeletedOrInvalidated
                            ? {
                                accreditationStatus: 'pending' as const,
                                membershipStatus: 'pending_verification' as const,
                              }
                            : {}),
                        } as any;
                      });
                      nextTutorsSnapshot = next;
                      safeStorage.setItem('ador_tutors', JSON.stringify(next));
                      syncManager.broadcast('ador_tutors', next);
                      return next;
                    });
                    setTutorRegistrations(prev => {
                      const next = prev.map(r => {
                        if (r.id !== tutorId) return r;
                        return {
                          ...r,
                          [field]: dataUrl || '',
                          documents: {
                            ...((r as any).documents || {}),
                            [field]: dataUrl || '',
                          },
                          deletedDocFields: {
                            ...((r as any).deletedDocFields || {}),
                            [field]: isDeletedOrInvalidated,
                          },
                          updatedAt: nowTs,
                          ...(isDeletedOrInvalidated ? { status: 'pending_review' as const } : {}),
                        } as any;
                      });
                      nextRegsSnapshot = next;
                      safeStorage.setItem('ador_tutor_registrations', JSON.stringify(next));
                      syncManager.broadcast('ador_tutor_registrations', next);
                      return next;
                    });
                    syncManager
                      .commitStateMutationToServer({
                        ...(nextTutorsSnapshot.length > 0 ? { tutors: nextTutorsSnapshot } : {}),
                        ...(nextRegsSnapshot.length > 0 ? { tutorRegistrations: nextRegsSnapshot } : {}),
                      })
                      .catch(() => {
                        syncManager.flushNow().catch(() => {});
                      });
                    if (isDeletedOrInvalidated) {
                      updateStoredRegistrationStatus(tutorId, 'pending');
                    }
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new Event('ador_storage_updated'));
                    }
                  }}
                  showToast={showToast}
                />
                </Suspense>
              </ErrorBoundary>
            </div>
          ) : null}
        </ErrorBoundary>
      </main>

      {/* Persistent Modal Layer with Stable Keyed Containers */}
      <ErrorBoundary fallbackMode="inline">
        <Suspense fallback={null}>
        <div key="modal-layer-root">
          {isSignInOpen ? (
            <div key="modal-signin">
              <SignInModal
                isOpen={isSignInOpen}
                onClose={() => {
                  setIsSignInOpen(false);
                  setSignInTargetRole('parent');
                  if (typeof window !== 'undefined' && currentUser.role === 'guest') {
                    if ((window as any).ADOR_WP_CONFIG?.initialView === 'admin') {
                      (window as any).ADOR_WP_CONFIG.initialView = 'website';
                    }
                    if (
                      window.location.pathname.includes('admin-portal') ||
                      window.location.hash.toLowerCase().includes('admin')
                    ) {
                      window.history.replaceState({ view: 'website' }, '', resolveSitePath('/'));
                    }
                  }
                }}
                onSignIn={handleSignIn}
                targetRole={signInTargetRole}
                onOpenSignUp={(role) => {
                  setIsSignInOpen(false);
                  handleOpenRoleSignUp(role);
                }}
                t={t}
                language={language}
                existingUsers={allExistingUsers}
                tutors={tutors}
                tutorRegistrations={tutorRegistrations}
                parentRegistrations={parentRegistrations}
                subAdmins={subAdmins}
              />
            </div>
          ) : null}

          {isRoleSelectOpen ? (
            <div key="modal-roleselect">
              <RoleSelectModal
                isOpen={isRoleSelectOpen}
                onClose={() => setIsRoleSelectOpen(false)}
                onSelectParent={() => {
                  setIsRoleSelectOpen(false);
                  handleRequestOpenParentRegistration();
                }}
                onSelectTutor={() => {
                  setIsRoleSelectOpen(false);
                  handleRequestOpenTutorRegistration();
                }}
                onOpenSignIn={() => {
                  setIsRoleSelectOpen(false);
                  handleOpenRoleSignIn('parent');
                }}
                t={t}
                language={language}
              />
            </div>
          ) : null}

          {isParentRegOpen ? (
            <div key="modal-parentreg">
              <ParentRegistrationModal
                isOpen={isParentRegOpen}
                onClose={() => setIsParentRegOpen(false)}
                onSubmit={handleParentRegistrationSubmit}
                existingUsers={allExistingUsers}
                t={t}
                language={language}
              />
            </div>
          ) : null}

          {isTutorRegOpen ? (
            <div key="modal-tutorreg">
              <TutorRegistrationModal
                isOpen={isTutorRegOpen}
                onClose={() => setIsTutorRegOpen(false)}
                onSubmit={handleTutorRegistrationSubmit}
                existingUsers={allExistingUsers}
                t={t}
                language={language}
              />
            </div>
          ) : null}

          {isAdminRegOpen ? (
            <div key="modal-adminreg">
              <AdminRegistrationModal
                isOpen={isAdminRegOpen}
                onClose={() => setIsAdminRegOpen(false)}
                onSubmit={handleAdminRegistrationSubmit}
                existingUsers={allExistingUsers}
                language={language}
              />
            </div>
          ) : null}

          {accessDeniedView ? (
            <div key="modal-accessdenied">
              <AccessDeniedModal
                isOpen={!!accessDeniedView}
                onClose={() => setAccessDeniedView(null)}
                currentUser={currentUser}
                attemptedView={accessDeniedView || 'website'}
                onSwitchAccount={() => {
                  const target = accessDeniedView === 'parent' ? 'parent' : accessDeniedView === 'tutor' ? 'tutor' : 'admin';
                  setAccessDeniedView(null);
                  handleOpenRoleSignIn(target);
                }}
                onNavigateSafe={(view) => {
                  setAccessDeniedView(null);
                  setActiveView(view);
                }}
                t={t}
                language={language}
              />
            </div>
          ) : null}

          {receiptModal.isOpen ? (
            <div key="modal-receipt">
              <ReceiptModal
                isOpen={receiptModal.isOpen}
                onClose={() => setReceiptModal(prev => ({ ...prev, isOpen: false }))}
                title={receiptModal.title}
                receiptUrl={receiptModal.url}
                details={receiptModal.details}
                language={language}
              />
            </div>
          ) : null}

          {isNewJobModalOpen ? (
            <div key="modal-newjob">
              <NewJobModal
                isOpen={isNewJobModalOpen}
                onClose={() => setIsNewJobModalOpen(false)}
                onAddJob={handleAddNewJob}
                language={language}
              />
            </div>
          ) : null}

          {selectedJobForApply ? (
            <div key="modal-publicapply">
              <PublicApplyModal
                isOpen={!!selectedJobForApply}
                onClose={() => setSelectedJobForApply(null)}
                job={selectedJobForApply}
                t={t}
                language={language}
                currentUserRole={currentUser.role}
                currentUserName={currentUser.name}
                currentUserEmail={currentUser.email}
                currentUserPhone={currentUser.phone}
                onDirectRegisteredApply={(jobOrId) => {
                  const targetId = typeof jobOrId === 'string' ? jobOrId : jobOrId.id;
                  handleTutorApplyJob(targetId);
                  setSelectedJobForApply(null);
                  setActiveView('tutor');
                }}
                onOpenSignIn={() => {
                  setSelectedJobForApply(null);
                  handleOpenRoleSignIn('tutor');
                }}
                onOpenRegistration={() => {
                  setSelectedJobForApply(null);
                  setIsTutorRegOpen(true);
                }}
                onSubmitApplication={(jobId, applicantData) => {
                  const targetJob = jobs.find(j => j.id === jobId);
                  handlePublicJobApply({
                    jobId,
                    jobTitle: targetJob?.title || 'Tutoring Placement',
                    tutorName: applicantData.name,
                    tutorEmail: applicantData.email,
                    tutorPhone: applicantData.phone,
                    coverNote: applicantData.note,
                  });
                }}
              />
            </div>
          ) : null}

          {isFirebaseResetModalOpen ? (
            <div key="modal-firebasereset">
              <Suspense fallback={null}>
                <FirebasePasswordResetModal
                  isOpen={isFirebaseResetModalOpen}
                  onClose={() => {
                    setIsFirebaseResetModalOpen(false);
                    setFirebaseResetOobCode('');
                    if (typeof window !== 'undefined') {
                      const cleanUrl = window.location.origin + window.location.pathname + (window.location.hash.includes('#') ? window.location.hash.split('?')[0] : '');
                      window.history.replaceState({}, document.title, cleanUrl);
                    }
                  }}
                  oobCode={firebaseResetOobCode}
                  onSuccess={(email) => {
                    setIsFirebaseResetModalOpen(false);
                    setFirebaseResetOobCode('');
                    if (typeof window !== 'undefined') {
                      const cleanUrl = window.location.origin + window.location.pathname + (window.location.hash.includes('#') ? window.location.hash.split('?')[0] : '');
                      window.history.replaceState({}, document.title, cleanUrl);
                    }
                    handleDirectUserByRegistrationStatus(email);
                  }}
                  language={language}
                />
              </Suspense>
            </div>
          ) : null}
        </div>
        </Suspense>
      </ErrorBoundary>

      {/* Floating Prompt to Resume Password Reset if user navigated away while waiting for email code */}
      <div key="floating-reset-prompt-shell">
        {hasPendingReset && !isSignInOpen && !isFirebaseResetModalOpen ? (
          <div className="fixed bottom-4 inset-x-0 mx-auto w-fit max-w-[95vw] z-50 animate-fade-in">
            <div className="flex items-center justify-center gap-1.5 p-1 bg-[#004AAD] border-2 border-white shadow-2xl rounded-2xl text-white">
              <button
                type="button"
                onClick={() => setIsSignInOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2.5 bg-[#004AAD] hover:bg-[#004AAD] text-white rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-102 shadow-xs"
              >
                <KeyRound className="w-4 h-4 text-white animate-pulse" />
                <span>Resume Password Reset &bull; Enter Code</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasPendingReset(false);
                  try {
                    localStorage.removeItem('ador_password_reset_state');
                  } catch (e) {}
                }}
                title="Dismiss reset session"
                className="px-2 py-2 text-white hover:text-white rounded-lg text-xs font-bold hover:bg-[#004AAD] transition-colors cursor-pointer"
              >
                <span>✕</span>
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Floating Toast Feedback Notifications */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} language={language} />
    </div>
  );
}
