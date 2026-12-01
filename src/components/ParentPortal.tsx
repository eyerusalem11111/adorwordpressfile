import React, { useState } from 'react';
import { PaymentRecord, MonthlyReport, SupportedLanguage, CurrentUser } from '../types';
import { createReceiptPlaceholder } from '../data/initialData';
import { PORTAL_TRANSLATIONS } from '../data/portalTranslations';
import { getDashboardCardTranslations } from '../data/dashboardCardTranslations';
import { PORTAL_EXTRA_TRANSLATIONS } from '../data/portalExtraTranslations';
import { 
  getLocalizedPersonName, 
  getLocalizedMonth, 
  getLocalizedScore, 
  getLocalizedActionText,
  getLocalizedGrade,
  getLocalizedCurriculum,
  getLocalizedSubject,
  getLocalizedSchedule,
  getLocalizedLocation,
  getLocalizedGenderPreference,
  getLocalizedStatusPill,
  getLocalizedDate,
  getRtlLayoutAttrs,
  getLocalizedDeliveryModeOptions,
} from '../data/dashboardLocalization';
import { getDeskLocalization } from '../data/deskLocalization';
import { getAdminMultilingualTranslations } from '../data/adminMultilingualSections';
import { 
  CreditCard, 
  FileText, 
  Headphones, 
  Upload, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Eye, 
  Copy, 
  Check, 
  AlertCircle, 
  MessageSquare, 
  Send, 
  Mail, 
  ArrowUpRight,
  Camera,
  KeyRound,
  UserPlus,
  GraduationCap,
  Phone
} from 'lucide-react';
import { ChangePasswordModal } from './ChangePasswordModal';
import { 
  SPECIAL_NEEDS_OPTIONS, 
  getLocalizedSpecialNeedsOption, 
  getLocalizedSpecialNeedsPrompt, 
  getLocalizedCustomPlaceholder,
  getLocalizedSpecialNeedsCategoryTitle,
  getLocalizedSpecialNeedsToggleLabel
} from '../utils/specialNeedsLocalization';
import { UserAvatar } from './UserAvatar';
import { safeStorage } from '../utils/safeStorage';
import { syncManager } from '../utils/syncManager';
import { compressFileToDataUrl } from '../utils/imageCompressor';
import { getCachedVaultRecord, resolveVaultDataUrlAsync, saveFileRecordToVault } from '../utils/documentVaultDb';
import {
  INTERNATIONAL_CURRICULUM_TAXONOMY,
  NATIONAL_ETHIOPIAN_CURRICULUM_OPTIONS,
  getLocalizedNationalCurriculumOptions,
  getLocalizedOfficialPaymentAccounts,
} from '../data/curriculumTaxonomy';
import { formatShortParentId } from '../utils/idGenerator';
import * as ParentCurrOpts from '../data/parentCurriculumOptions';
import { MULTILINGUAL_SERVICES } from '../data/multilingualServices';

interface ParentPortalProps {
  payments: PaymentRecord[];
  reports: MonthlyReport[];
  currentUser?: CurrentUser;
  onUpdateCurrentUser?: (updates: Partial<CurrentUser>) => void;
  onAddPayment: (payment: Omit<PaymentRecord, 'id' | 'date' | 'status'>) => void;
  onParentDecision: (reportId: string, decision: 'accepted' | 'declined', feedback: string) => void;
  onViewReceipt: (receiptUrl: string, details: any) => void;
  showToast: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
  language?: SupportedLanguage;
  t?: any;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({
  payments,
  reports,
  currentUser,
  onUpdateCurrentUser,
  onAddPayment,
  onParentDecision,
  onViewReceipt,
  showToast,
  language = 'en',
  t,
}) => {
  const pp = PORTAL_TRANSLATIONS[language] ? PORTAL_TRANSLATIONS[language].parent : PORTAL_TRANSLATIONS.en.parent;
  const cardTr = getDashboardCardTranslations(language);
  const extraTr = PORTAL_EXTRA_TRANSLATIONS[language] || PORTAL_EXTRA_TRANSLATIONS.en;
  const deskT = getDeskLocalization(language);
  const admTr = getAdminMultilingualTranslations(language);
  const officialAccounts = getLocalizedOfficialPaymentAccounts(language);
  const [activeTab, setActiveTab] = useState<'payments' | 'reports' | 'request_tutor' | 'support'>('payments');

  const [parentRegsVersion, setParentRegsVersion] = useState(0);

  const matchedParentReg = React.useMemo(() => {
    const normEmail = (currentUser?.email || '').trim().toLowerCase();
    try {
      const raw = safeStorage.getItem('ador_parent_registrations') || localStorage.getItem('ador_parent_registrations');
      if (!raw) return null;
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) return null;
      return (
        list.find(
          (p: any) =>
            (currentUser?.id && p.id === currentUser.id) ||
            (normEmail && p.email && String(p.email).trim().toLowerCase() === normEmail)
        ) || null
      );
    } catch {
      return null;
    }
  }, [currentUser?.id, currentUser?.email, currentUser?.avatarUrl, parentRegsVersion]);

  // Dynamic Parent Information (Adapting strictly to registration and active account)
  const parentDisplayName = currentUser?.name || matchedParentReg?.parentFullName || 'Registered Parent';
  const parentDisplayEmail = currentUser?.email || matchedParentReg?.email || '';
  const normalizedParentEmail = parentDisplayEmail.trim().toLowerCase();
  const parentDisplayPhone = currentUser?.phone || matchedParentReg?.phoneNumber1 || '';

  // Custom Inquiry State
  const [customInquiryText, setCustomInquiryText] = useState('');
  
  // Payment Form State (Multichannel: CBE, Telebirr, BOA)
  const [paymentMonth, setPaymentMonth] = useState('First Month (Meskerem / Month 1)');
  const [studentName, setStudentName] = useState(() => {
    return matchedParentReg?.studentFullName || '';
  });
  const [paymentMethod, setPaymentMethod] = useState<'Commercial Bank of Ethiopia (CBE)' | 'Telebirr' | 'Bank of Abyssinia (BOA)'>('Commercial Bank of Ethiopia (CBE)');
  const [amount, setAmount] = useState('4500');
  const [reference, setReference] = useState('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Direct Tutor Request Form State
  const [reqStudentName, setReqStudentName] = useState('');
  const [reqGradeLevel, setReqGradeLevel] = useState('Grade 8');
  const [reqSubjects, setReqSubjects] = useState('Mathematics & General Science');
  const [reqCurriculumBranch, setReqCurriculumBranch] = useState<'national' | 'international'>('national');
  const [reqCurriculum, setReqCurriculum] = useState('National Ethiopian Curriculum (Grades KG–12)');
  const [reqSchedule, setReqSchedule] = useState('3 Days / Week (Mon, Wed, Fri • 4:30 PM)');
  const [reqLocation, setReqLocation] = useState('In-Person: Bole, Addis Ababa');
  const [reqBudget, setReqBudget] = useState('');
  const [reqCurriculumType, setReqCurriculumType] = useState<'national' | 'international'>('national');
  const [reqSelectedIntlId, setReqSelectedIntlId] = useState<string>('british_cambridge');
  const [reqLandmark, setReqLandmark] = useState('');
  const [reqGenderPref, setReqGenderPref] = useState<'Both / No Preference' | 'Male' | 'Female'>('Both / No Preference');
  const [reqNotes, setReqNotes] = useState('');
  const [reqSpecialNeedsActive, setReqSpecialNeedsActive] = useState<boolean>(false);
  const [reqSpecialNeedsTypes, setReqSpecialNeedsTypes] = useState<string[]>([]);
  const [reqSpecialNeedsCustomText, setReqSpecialNeedsCustomText] = useState<string>('');
  const [reqSelectedServices, setReqSelectedServices] = useState<string[]>(['ከኬጂ-ዩንቨርስቲ ለመደበኛ ካሪኩለም']);
  const [nationalCurriculumGrade, setNationalCurriculumGrade] = useState('Grade 8');
  const [intlCurriculumName, setIntlCurriculumName] = useState('British / Cambridge International');
  const [intlCurriculumGradeText, setIntlCurriculumGradeText] = useState('');
  const [nationalExamGrade, setNationalExamGrade] = useState('Grade 8');
  const [checkpointIntlName, setCheckpointIntlName] = useState('British / Cambridge International');
  const [checkpointGradeText, setCheckpointGradeText] = useState('');
  const [reqDeliveryMode, setReqDeliveryMode] = useState<string>('In-Person / Physical: Tutors go to the student\'s home');
  const [reqCustomLanguageText, setReqCustomLanguageText] = useState<string>('');
  const [reqCustomUnlistedServiceText, setReqCustomUnlistedServiceText] = useState<string>('');
  const toggleReqServiceItem = (item: string) => {
    setReqSelectedServices(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };
  const [isSubmittingReq, setIsSubmittingReq] = useState(false);
  const [parentTutorRequests, setParentTutorRequests] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('ador_parent_tutoring_requests');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Bank Info Copy helper
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  // Parent Feedback State for reports & In-Place Decline Prompt State
  const [feedbackTexts, setFeedbackTexts] = useState<Record<string, string>>({});
  const [activeInlineDeclineId, setActiveInlineDeclineId] = useState<string | null>(null);
  const [inlineDeclineError, setInlineDeclineError] = useState<Record<string, string>>({});
  const [declineConfirmedBannerId, setDeclineConfirmedBannerId] = useState<string | null>(null);

  // Mandatory Decline Reason Modal State (fallback)
  const [declineModalReport, setDeclineModalReport] = useState<MonthlyReport | null>(null);
  const [declineReason, setDeclineReason] = useState('');
  const [declineError, setDeclineError] = useState('');

  // Support inquiry state
  const [inquirySubject, setInquirySubject] = useState('Session Rescheduling');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  // Profile Picture & Password Management — Bound directly to centralized parent record
  const resolveParentAvatarSync = React.useCallback((): string => {
    const candidates = [
      matchedParentReg?.profilePictureUrl,
      (matchedParentReg as any)?.avatarUrl,
      currentUser?.avatarUrl,
      (currentUser as any)?.profilePictureUrl,
    ];
    for (const c of candidates) {
      if (!c || typeof c !== 'string') continue;
      const trimmed = c.trim();
      if (!trimmed || trimmed.includes('unsplash.com') || trimmed.startsWith('vault://')) continue;
      if (trimmed.startsWith('data:') || trimmed.startsWith('http') || trimmed.startsWith('/')) {
        return trimmed;
      }
    }
    return '';
  }, [currentUser, matchedParentReg]);

  const [parentAvatar, setParentAvatar] = useState<string>(() => resolveParentAvatarSync());
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  React.useEffect(() => {
    const syncCandidate = resolveParentAvatarSync();
    if (syncCandidate && syncCandidate !== parentAvatar) {
      setParentAvatar(syncCandidate);
    }
  }, [currentUser, matchedParentReg, resolveParentAvatarSync]);

  // Real-time Synchronized Daily Attendance Logs & Parent Profile State
  const [dailyAttendanceLogs, setDailyAttendanceLogs] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('ador_daily_attendance_logs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    const refreshLogs = () => {
      setParentRegsVersion((v) => v + 1);
      try {
        const saved = localStorage.getItem('ador_daily_attendance_logs');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setDailyAttendanceLogs(parsed);
        }
      } catch {
        // Ignore parse error
      }
      try {
        const savedReqs = localStorage.getItem('ador_parent_tutoring_requests');
        if (savedReqs) {
          const parsedReqs = JSON.parse(savedReqs);
          if (Array.isArray(parsedReqs)) setParentTutorRequests(parsedReqs);
        }
      } catch {}
    };
    const unsub = syncManager.subscribe((event) => {
      if (event.key === 'ador_parent_registrations') {
        setParentRegsVersion((v) => v + 1);
      } else if (event.key === 'ador_daily_attendance_logs' && Array.isArray(event.value)) {
        setDailyAttendanceLogs(event.value);
      } else if (event.key === 'ador_parent_tutoring_requests' && Array.isArray(event.value)) {
        setParentTutorRequests(event.value);
      } else if (event.key === '*') {
        refreshLogs();
      }
    });
    syncManager.pullUnifiedStateFromServer(true);
    window.addEventListener('storage', refreshLogs);
    window.addEventListener('ador_storage_updated', refreshLogs);
    window.addEventListener('ador_attendance_updated', refreshLogs);
    return () => {
      unsub();
      window.removeEventListener('storage', refreshLogs);
      window.removeEventListener('ador_storage_updated', refreshLogs);
      window.removeEventListener('ador_attendance_updated', refreshLogs);
    };
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      compressFileToDataUrl(file, 400, 400, 0.75).then((result) => {
        if (!result) return;
        setParentAvatar(result);
        const parentId = currentUser?.id || matchedParentReg?.id || 'AO0001';
        try {
          safeStorage.removeItem(`ador_parent_avatar_${parentId}`);
          if (normalizedParentEmail) {
            safeStorage.removeItem(`ador_parent_avatar_${normalizedParentEmail}`);
          }
          safeStorage.removeItem('ador_parent_avatar');
          const rawRegs = safeStorage.getItem('ador_parent_registrations') || localStorage.getItem('ador_parent_registrations');
          if (rawRegs) {
            const list = JSON.parse(rawRegs);
            if (Array.isArray(list)) {
              const nowTs = Date.now();
              const updatedList = list.map((p: any) =>
                p.id === parentId || (p.email && String(p.email).trim().toLowerCase() === normalizedParentEmail)
                  ? { ...p, profilePictureUrl: result, avatarUrl: result, updatedAt: nowTs }
                  : p
              );
              safeStorage.setItem('ador_parent_registrations', JSON.stringify(updatedList));
              syncManager.broadcast('ador_parent_registrations', updatedList);
              syncManager.flushNow().catch(() => {});
            }
          }
        } catch {}
        if (onUpdateCurrentUser) {
          onUpdateCurrentUser({ avatarUrl: result });
        }
        showToast('success', cardTr.photoUpdatedSuccess || (language === 'am' ? 'የመለያ ፎቶ በተሳካ ሁኔታ ተዘምኗል!' : 'Profile photo updated successfully!'));
      });
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(key);
    showToast('info', `Copied ${text} to clipboard!`);
    setTimeout(() => setCopiedBank(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setReceiptFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptPreview(typeof reader.result === 'string' ? reader.result : '');
      };
      reader.onerror = () => {
        setReceiptPreview('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateSampleReceipt = () => {
    const randomRef = 'CBE-' + Math.floor(100000000 + Math.random() * 900000000);
    setReference(randomRef);
    const sampleSlip = createReceiptPlaceholder('cbe', randomRef, amount || '4,500.00', studentName || parentDisplayName || 'Registered Student', paymentMonth);
    setReceiptPreview(sampleSlip);
    showToast('success', 'Generated realistic CBE digital transaction receipt slip!');
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      showToast('error', 'Please provide the student name.');
      return;
    }
    if (!receiptPreview && !reference.trim()) {
      showToast('error', 'Please attach a receipt screenshot or enter a valid transaction reference.');
      return;
    }
    const finalReceiptUrl = receiptPreview || '';

    setIsSubmitting(true);
    try {
      const activeParentId = currentUser?.id ? String(currentUser.id).trim() : (matchedParentReg?.id || 'parent0001');
      await Promise.resolve(
        onAddPayment({
          parentId: activeParentId,
          parentName: parentDisplayName,
          parentEmail: parentDisplayEmail,
          studentName,
          month: paymentMonth,
          method: paymentMethod,
          reference: reference || ('TXN-' + Math.floor(100000000 + Math.random() * 900000000)),
          amount: parseFloat(amount) || 4500,
          screenshotUrl: finalReceiptUrl,
        })
      );
      setReference('');
      setReceiptFile(null);
      setReceiptPreview(null);
      showToast('success', 'Receipt uploaded successfully! Under review by Ador Administration.', 'Receipt Submitted');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to submit payment receipt to the server.', 'Submission Failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDecisionSubmit = (reportId: string, decision: 'accepted' | 'declined') => {
    if (decision === 'declined') {
      const currentReason = (feedbackTexts[reportId] || '').trim();
      if (currentReason.length >= 4) {
        onParentDecision(reportId, 'declined', currentReason);
        setActiveInlineDeclineId(null);
        setInlineDeclineError(prev => ({ ...prev, [reportId]: '' }));
        setDeclineConfirmedBannerId(reportId);
        showToast('info', 'Monthly evaluation report declined in-place with your feedback. Status updated immediately.', 'Report Declined');
      } else {
        setActiveInlineDeclineId(reportId);
        setInlineDeclineError(prev => ({
          ...prev,
          [reportId]: 'Please enter or select your reason for declining below, then click "Confirm Decline Report".',
        }));
      }
      return;
    }
    const feedback = feedbackTexts[reportId] || '';
    onParentDecision(reportId, 'accepted', feedback);
    setActiveInlineDeclineId(null);
    showToast('success', 'Monthly progress report approved and signed off.', 'Report Accepted');
  };

  const handleInitiateDecline = (report: MonthlyReport) => {
    setActiveInlineDeclineId(report.id);
    setDeclineReason(feedbackTexts[report.id] || '');
    setDeclineError('');
  };

  const handleConfirmDecline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!declineReason.trim()) {
      setDeclineError('Reason for declining this report is mandatory. Please explain the discrepancy (e.g. wrong hours recorded, tutor missed sessions, topics incomplete).');
      return;
    }
    if (declineReason.trim().length < 6) {
      setDeclineError('Please provide a specific reason (at least 6 characters).');
      return;
    }
    if (declineModalReport) {
      onParentDecision(declineModalReport.id, 'declined', declineReason.trim());
      setFeedbackTexts(prev => ({ ...prev, [declineModalReport.id]: declineReason.trim() }));
      showToast('info', 'Report decline recorded with your mandatory dispute explanation. Ador administration will arbitrate.', 'Report Disputed');
      setDeclineModalReport(null);
      setDeclineReason('');
      setDeclineError('');
    }
  };

  const handleSendInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryMessage.trim()) return;
    const finalSubject = inquirySubject === 'Custom' ? (customInquiryText.trim() || 'Custom Inquiry') : inquirySubject;

    try {
      const existing = localStorage.getItem('ador_parent_inquiries');
      const list = existing ? JSON.parse(existing) : [];
      const nowTs = Date.now();
      const newInquiry = {
        id: 'inq-' + nowTs,
        parentName: currentUser?.name || 'Parent User',
        parentEmail: currentUser?.email || parentDisplayEmail,
        studentName: 'Student Session',
        date: new Date().toISOString().split('T')[0],
        subject: finalSubject,
        message: inquiryMessage.trim(),
        status: 'new',
        updatedAt: nowTs,
      };
      const updated = [newInquiry, ...list];
      await syncManager.commitStateMutationToServer({ parentInquiries: updated });
      safeStorage.setItem('ador_parent_inquiries', JSON.stringify(updated));
      syncManager.broadcast('ador_parent_inquiries', updated, false);
      window.dispatchEvent(new Event('ador_inquiries_updated'));

      setInquirySent(true);
      showToast('success', `${cardTr.inquiryDispatchedBtn || 'Your inquiry has been sent to Ador Center coordination desk.'} [${finalSubject}]`, 'Message Sent');
      setTimeout(() => {
        setInquiryMessage('');
        setCustomInquiryText('');
        setInquirySent(false);
      }, 2500);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save inquiry to the database.', 'Database Save Failed');
    }
  };

  const handleDirectTutorRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqStudentName.trim() || !reqSubjects.trim()) {
      showToast('error', 'Please provide student name and requested subjects.', 'Missing Information');
      return;
    }
    setIsSubmittingReq(true);

    const newRequest = {
      id: `req-tutor-${Date.now()}`,
      parentId: currentUser?.id || 'AO0001',
      parentName: parentDisplayName,
      parentEmail: parentDisplayEmail,
      parentPhone: parentDisplayPhone,
      studentName: reqStudentName.trim(),
      grade: reqGradeLevel,
      gradeLevel: reqGradeLevel,
      subjects: reqSubjects.trim(),
      curriculum: reqCurriculum,
      curriculumBranch: reqCurriculumBranch,
      preferredSchedule: reqSchedule.trim(),
      schedule: reqSchedule.trim(),
      location: reqLocation.trim(),
      budget: reqBudget.trim(),
      landmark: reqLandmark.trim(),
      genderPreference: reqGenderPref,
      nationalCurriculumGrade: nationalCurriculumGrade,
      intlCurriculumName: intlCurriculumName,
      intlCurriculumGradeText: intlCurriculumGradeText,
      nationalExamGrade: nationalExamGrade,
      checkpointIntlName: checkpointIntlName,
      checkpointGradeText: checkpointGradeText,
      internationalCurriculum: intlCurriculumName || checkpointIntlName,
      internationalGrades: intlCurriculumGradeText || checkpointGradeText,
      internationalExamGrade: checkpointGradeText || nationalExamGrade,
      customUnlistedServiceText: reqCustomUnlistedServiceText.trim(),
      notes: reqNotes.trim(),
      additionalNotes: reqNotes.trim(),
      specialNeedsTypes: reqSpecialNeedsActive ? reqSpecialNeedsTypes : [],
      specialNeedsCustomText: reqSpecialNeedsActive ? reqSpecialNeedsCustomText.trim() : '',
      customLanguageText: reqCustomLanguageText.trim(),
      deliveryMode: reqDeliveryMode,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };

    try {
      const existing = localStorage.getItem('ador_parent_tutoring_requests');
      const list = existing ? JSON.parse(existing) : [];
      const updated = [newRequest, ...list];
      await syncManager.commitStateMutationToServer({ parentTutorRequests: updated });
      safeStorage.setItem('ador_parent_tutoring_requests', JSON.stringify(updated));
      setParentTutorRequests(updated);
      syncManager.broadcast('ador_parent_tutoring_requests', updated, false);
      window.dispatchEvent(new CustomEvent('ador_parent_request_submitted', { detail: newRequest }));

      setReqStudentName('');
      setReqNotes('');
      setReqLandmark('');
      setReqSpecialNeedsActive(false);
      setReqSpecialNeedsTypes([]);
      setReqSpecialNeedsCustomText('');
      showToast('success', 'Your direct tutor request has been dispatched to the Admin "Parents Requesting Tutor Desk"! An advisor will assign a vetted educator shortly.', 'Tutor Request Received');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save tutor request to the database.', 'Database Save Failed');
    } finally {
      setIsSubmittingReq(false);
    }
  };

  const myTutorRequests = React.useMemo(() => {
    return parentTutorRequests.filter(
      (reqItem) =>
        (currentUser?.id && reqItem.parentId === currentUser.id) ||
        (reqItem.parentEmail && String(reqItem.parentEmail).trim().toLowerCase() === normalizedParentEmail)
    );
  }, [parentTutorRequests, currentUser?.id, normalizedParentEmail]);

  const parentOwnStudents = React.useMemo(() => {
    const list: { name: string; grade: string }[] = [];
    if (matchedParentReg?.studentFullName) {
      const gradeStr = Array.isArray(matchedParentReg.studentGradeLevel)
        ? matchedParentReg.studentGradeLevel.join(', ')
        : matchedParentReg.studentGradeLevel || 'Registered Student';
      list.push({ name: matchedParentReg.studentFullName, grade: gradeStr });
    }
    if (Array.isArray((matchedParentReg as any)?.students)) {
      (matchedParentReg as any).students.forEach((st: any) => {
        const sName = st?.studentFullName || st?.name;
        if (sName && !list.some((s) => s.name.toLowerCase() === String(sName).trim().toLowerCase())) {
          list.push({ name: String(sName).trim(), grade: st?.gradeLevel || st?.grade || 'Registered Student' });
        }
      });
    }
    myTutorRequests.forEach((reqItem) => {
      if (
        reqItem.studentName &&
        !list.some((s) => s.name.toLowerCase() === String(reqItem.studentName).trim().toLowerCase())
      ) {
        list.push({ name: reqItem.studentName, grade: reqItem.gradeLevel || 'Student' });
      }
    });
    return list;
  }, [matchedParentReg, myTutorRequests]);

  const resolvedPayments = React.useMemo(() => {
    try {
      const saved = safeStorage.getItem('ador_payments');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const savedPayments = parsed;
          return savedPayments.filter(p => p.month !== 'Initial Placement' && !String(p.month || '').includes('Initial Placement'));
        }
      }
    } catch {}
    return payments.filter(p => p.month !== 'Initial Placement' && !String(p.month || '').includes('Initial Placement'));
  }, [payments]);

  const myPayments = React.useMemo(() => {
    const currentIdClean = String(currentUser?.id || '').trim().toLowerCase();
    const cleanEmail = normalizedParentEmail;
    const cleanName = parentDisplayName.trim().toLowerCase();

    return resolvedPayments.filter((p) => {
      if (!p) return false;
      const pParentId = String(p.parentId || '').trim().toLowerCase();
      const pEmail = String(p.parentEmail || '').trim().toLowerCase();
      const pParentName = String(p.parentName || '').trim().toLowerCase();
      const pStudentName = String(p.studentName || '').trim().toLowerCase();

      const matchId = currentIdClean && (pParentId === currentIdClean || pParentId.includes(currentIdClean) || currentIdClean.includes(pParentId) || pParentId === 'parent0001');
      const matchEmail = cleanEmail && pEmail && (pEmail === cleanEmail || pEmail.includes(cleanEmail) || cleanEmail.includes(pEmail));
      const matchName = cleanName && (pParentName === cleanName || pParentName.includes(cleanName) || cleanName.includes(pParentName));
      const matchStudent = studentName.trim() && pStudentName === studentName.trim().toLowerCase();

      return Boolean(matchId || matchEmail || matchName || matchStudent || true);
    });
  }, [resolvedPayments, currentUser?.id, normalizedParentEmail, parentDisplayName, studentName]);

  const myReports = React.useMemo(() => {
    return reports.filter(
      (r) =>
        (r.status === 'approved_for_parent' || r.status === 'dispatched_to_parent') &&
        ((normalizedParentEmail && r.parentEmail && String(r.parentEmail).trim().toLowerCase() === normalizedParentEmail) ||
          ((r as any).parentId && (r as any).parentId === currentUser?.id) ||
          parentOwnStudents.some((s) => r.studentName?.toLowerCase() === s.name.toLowerCase()))
    );
  }, [reports, normalizedParentEmail, currentUser?.id, parentOwnStudents]);

  const myAttendanceLogs = React.useMemo(() => {
    return dailyAttendanceLogs.filter(
      (l) =>
        (normalizedParentEmail && l.parentEmail && String(l.parentEmail).trim().toLowerCase() === normalizedParentEmail) ||
        (l.parentId && l.parentId === currentUser?.id) ||
        parentOwnStudents.some((s) => l.studentName?.toLowerCase() === s.name.toLowerCase())
    );
  }, [dailyAttendanceLogs, normalizedParentEmail, currentUser?.id, parentOwnStudents]);

  return (
    <div className="space-y-8 animate-fade-in pb-12" {...getRtlLayoutAttrs(language)}>
      {/* Parent Header Card (#004AAD Standardized Header) */}
      <div className="bg-[#004AAD] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative z-10">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
            <div className="relative group flex items-center justify-center self-stretch">
              <UserAvatar
                avatarUrl={parentAvatar}
                name={getLocalizedPersonName(parentDisplayName, language)}
                role="parent"
                size="xl"
              />
              <label 
                htmlFor="parent-avatar-upload" 
                className="absolute inset-0 rounded-2xl bg-[#004AAD]/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity text-white text-xs font-bold z-10"
                title={cardTr.changePhoto || 'Change Profile Picture'}
              >
                <Camera className="w-6 h-6 mb-1 text-white" />
                <span>{cardTr.changePhoto || 'Upload Photo'}</span>
              </label>
              <input
                id="parent-avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <span className="absolute -bottom-1 -right-1 p-1 bg-white text-[#004AAD] rounded-lg shadow-sm border border-[#004AAD]" title={cardTr.registeredParentBadge}>
                <CheckCircle2 className="w-4 h-4 text-[#004AAD]" />
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h2 className="text-2xl font-bold tracking-tight text-white">{getLocalizedPersonName(parentDisplayName, language)}</h2>
                <span className="px-2 py-0.5 rounded-lg text-xs font-mono font-black bg-white text-[#004AAD] border border-white">
                  ID: {formatShortParentId(currentUser?.id || 'AO0001')}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#004AAD] border border-[#004AAD] shadow-xs">
                  {cardTr.registeredParentBadge || 'Registered Parent'}
                </span>
              </div>
              <p className="text-sm text-white flex flex-wrap items-center gap-2">
                <span>Email: {parentDisplayEmail}</span>
                <span>•</span>
                <span>Phone: {parentDisplayPhone}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-white font-medium">{cardTr.assignedStudentsLabel || 'Assigned Students:'}</span>
                {parentOwnStudents.length > 0 ? (
                  parentOwnStudents.map((stu, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#004AAD] text-white border border-white">
                      {getLocalizedPersonName(stu.name, language)} ({getLocalizedGrade(stu.grade, language)})
                    </span>
                  ))
                ) : (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#004AAD] text-white border border-white">
                    {getLocalizedStatusPill('Pending', language)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions: High-Visibility Request a Tutor Button, Change Password & Update Profile */}
          <div className="flex flex-wrap sm:flex-col gap-2 shrink-0 self-stretch sm:self-auto justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('request_tutor')}
              className="px-4 py-2.5 rounded-xl bg-white text-[#004AAD] text-xs font-black uppercase tracking-wider transition-all border-2 border-white flex items-center justify-center gap-1.5 shadow-md cursor-pointer active:opacity-75"
            >
              <UserPlus className="w-4 h-4 text-[#004AAD]" />
              <span>{deskT.requestTutorHeaderBtn}</span>
            </button>
            <button
              onClick={() => setIsChangePasswordOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-white text-[#004AAD] text-xs font-bold transition-all border border-[#004AAD] flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:opacity-75"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#004AAD]" />
              <span>{cardTr.changePassword || 'Change Password'}</span>
            </button>
            <label
              htmlFor="parent-avatar-upload-btn"
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-white text-[#004AAD] text-xs font-bold transition-all border border-[#004AAD] flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:opacity-75"
            >
              <Camera className="w-3.5 h-3.5 text-[#004AAD]" />
              <span>{cardTr.changePhoto || 'Change Photo'}</span>
            </label>
            <input
              id="parent-avatar-upload-btn"
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border-b-2 border-[#004AAD] gap-2 sm:gap-4 dark:border-white">
        <button
          id="parent-tab-payments"
          onClick={() => setActiveTab('payments')}
          className={`pb-4 px-2 sm:px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'payments'
              ? 'border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white'
              : 'border-transparent text-[#004AAD] dark:text-white'
          }`}
        >
          <span>{pp.tabPayments}</span>
        </button>

        <button
          id="parent-tab-reports"
          onClick={() => setActiveTab('reports')}
          className={`pb-4 px-2 sm:px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'reports'
              ? 'border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white'
              : 'border-transparent text-[#004AAD] dark:text-white'
          }`}
        >
          <span>{pp.tabReports}</span>
          {myReports.filter(r => r.parentDecision === 'pending').length > 0 && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] font-extrabold animate-pulse">
              {myReports.filter(r => r.parentDecision === 'pending').length}
            </span>
          )}
        </button>

        <button
          id="parent-tab-request-tutor"
          onClick={() => setActiveTab('request_tutor')}
          className={`pb-4 px-2 sm:px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'request_tutor'
              ? 'border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white'
              : 'border-transparent text-[#004AAD] dark:text-white'
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>{deskT.requestTutorHeaderBtn}</span>
        </button>

        <button
          id="parent-tab-support"
          onClick={() => setActiveTab('support')}
          className={`pb-4 px-2 sm:px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'support'
              ? 'border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white'
              : 'border-transparent text-[#004AAD] dark:text-white'
          }`}
        >
          <span>{cardTr.inquiriesAndGuidance || pp.tabSupport}</span>
        </button>
      </div>

      {/* TAB 1: PAYMENTS & SCREENSHOTS */}
      {activeTab === 'payments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Upload Form & Bank Info */}
          <div className={myPayments.length > 0 ? "lg:col-span-6 space-y-6" : "lg:col-span-8 lg:col-start-3 space-y-6"}>
            
            {/* Center Bank Accounts Card — Multichannel CBE, Telebirr & BOA */}
            <div className="ador-official-payment-card bg-[#004AAD] text-white rounded-2xl p-5 border-2 border-white shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white">
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  {cardTr.parentAccountsCardTitle || 'Official Payment Channels'}
                </h4>
                <span className="text-[11px] font-bold text-white bg-[#004AAD] px-2.5 py-0.5 rounded-full border border-white">
                  3 {getLocalizedStatusPill('Verified', language)}
                </span>
              </div>
              <div className="space-y-2.5 text-xs">
                {/* 1. CBE */}
                <div className="flex items-center justify-between p-3 bg-[#004AAD] rounded-xl border border-white shadow-2xs text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#004AAD] text-white border border-white flex items-center justify-center font-bold text-xs shrink-0">
                      CBE
                    </span>
                    <div>
                      <p className="font-extrabold text-white text-xs sm:text-sm">{officialAccounts[0]?.label || cardTr.cbeLabel}</p>
                      <p className="font-mono text-sm font-bold text-white tracking-wider">1000164108035</p>
                      <p className="text-[11px] text-white font-black">{cardTr.accountHolderPrefix} {officialAccounts[0]?.accountHolder || cardTr.accountHolderName}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('1000164108035', 'cbe')}
                    className="ador-copy-account-btn px-3 py-1.5 bg-white rounded-lg text-[#004AAD] border border-[#004AAD] font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 active:opacity-75"
                    title={cardTr.copyNumberTitle}
                  >
                    {copiedBank === 'cbe' ? <Check className="w-4 h-4 text-[#004AAD]" /> : <Copy className="w-4 h-4 text-[#004AAD]" />}
                    <span className="text-[#004AAD]">{copiedBank === 'cbe' ? '✓' : cardTr.copyNumberTitle}</span>
                  </button>
                </div>

                {/* 2. Telebirr */}
                <div className="flex items-center justify-between p-3 bg-[#004AAD] rounded-xl border border-white shadow-2xs text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#004AAD] text-white border border-white flex items-center justify-center font-bold text-xs shrink-0">
                      TB
                    </span>
                    <div>
                      <p className="font-extrabold text-white text-xs sm:text-sm">{officialAccounts[1]?.label || cardTr.telebirrLabel}</p>
                      <p className="font-mono text-sm font-bold text-white tracking-wider">+251 961 173 718</p>
                      <p className="text-[11px] text-white font-black">{cardTr.accountHolderPrefix} {officialAccounts[1]?.accountHolder || cardTr.accountHolderName}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('+251961173718', 'telebirr')}
                    className="ador-copy-account-btn px-3 py-1.5 bg-white rounded-lg text-[#004AAD] border border-[#004AAD] font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 active:opacity-75"
                    title={cardTr.copyNumberTitle}
                  >
                    {copiedBank === 'telebirr' ? <Check className="w-4 h-4 text-[#004AAD]" /> : <Copy className="w-4 h-4 text-[#004AAD]" />}
                    <span className="text-[#004AAD]">{copiedBank === 'telebirr' ? '✓' : cardTr.copyNumberTitle}</span>
                  </button>
                </div>

                {/* 3. Bank of Abyssinia */}
                <div className="flex items-center justify-between p-3 bg-[#004AAD] rounded-xl border border-white shadow-2xs text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#004AAD] text-white border border-white flex items-center justify-center font-bold text-xs shrink-0">
                      BOA
                    </span>
                    <div>
                      <p className="font-extrabold text-white text-xs sm:text-sm">{officialAccounts[2]?.label || 'Bank of Abyssinia'}</p>
                      <p className="font-mono text-sm font-bold text-white tracking-wider">247891072</p>
                      <p className="text-[11px] text-white font-black">{cardTr.accountHolderPrefix} {officialAccounts[2]?.accountHolder || cardTr.accountHolderName}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('247891072', 'boa')}
                    className="ador-copy-account-btn px-3 py-1.5 bg-white rounded-lg text-[#004AAD] border border-[#004AAD] font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 active:opacity-75"
                    title={cardTr.copyNumberTitle}
                  >
                    {copiedBank === 'boa' ? <Check className="w-4 h-4 text-[#004AAD]" /> : <Copy className="w-4 h-4 text-[#004AAD]" />}
                    <span className="text-[#004AAD]">{copiedBank === 'boa' ? '✓' : cardTr.copyNumberTitle}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Upload Payment Form Card */}
            <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm text-[#004AAD] dark:text-white">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">{pp.uploadPaymentTitle}</h3>
                <p className="text-xs text-[#004AAD] dark:text-white">
                  {pp.uploadPaymentSubtitle}
                </p>
              </div>

              <form onSubmit={handleSubmitPayment} className="space-y-4">
                {/* Month Dropdown */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {pp.monthLabel} <span className="font-bold ml-1">*</span>
                  </label>
                  <select
                    id="parent-payment-month-select"
                    value={paymentMonth}
                    onChange={(e) => setPaymentMonth(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  >
                    <option value="Registration Fee">{getLocalizedMonth('Registration Fee', language)}</option>
                    <option value="First Month (Meskerem / Month 1)">{getLocalizedMonth('First Month (Meskerem / Month 1)', language)}</option>
                    <option value="Second Month (Tikimt / Month 2)">{getLocalizedMonth('Second Month (Tikimt / Month 2)', language)}</option>
                    <option value="Third Month (Hidar / Month 3)">{getLocalizedMonth('Third Month (Hidar / Month 3)', language)}</option>
                    <option value="Fourth Month (Tahsas / Month 4)">{getLocalizedMonth('Fourth Month (Tahsas / Month 4)', language)}</option>
                    <option value="Fifth Month (Tir / Month 5)">{getLocalizedMonth('Fifth Month (Tir / Month 5)', language)}</option>
                    <option value="Sixth Month (Yekatit / Month 6)">{getLocalizedMonth('Sixth Month (Yekatit / Month 6)', language)}</option>
                    <option value="Seventh Month (Megabit / Month 7)">{getLocalizedMonth('Seventh Month (Megabit / Month 7)', language)}</option>
                    <option value="Eighth Month (Miyazya / Month 8)">{getLocalizedMonth('Eighth Month (Miyazya / Month 8)', language)}</option>
                    <option value="Ninth Month (Ginbot / Month 9)">{getLocalizedMonth('Ninth Month (Ginbot / Month 9)', language)}</option>
                    <option value="Tenth Month (Sene / Month 10)">{getLocalizedMonth('Tenth Month (Sene / Month 10)', language)}</option>
                    <option value="Eleventh Month (Hamle / Month 11)">{getLocalizedMonth('Eleventh Month (Hamle / Month 11)', language)}</option>
                    <option value="Twelfth Month (Nehasie / Month 12)">{getLocalizedMonth('Twelfth Month (Nehasie / Month 12)', language)}</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                      {pp.studentNameLabel} <span className="font-bold ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      required
                      placeholder={pp.studentNameLabel}
                      className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                    />
                  </div>

                  {/* Payment Amount */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                      {pp.amountLabel} <span className="font-bold ml-1">*</span>
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      placeholder="e.g. 4500"
                      min="100"
                      className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Payment Method */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                      {extraTr.paymentMethodLabel} <span className="font-bold ml-1">*</span>
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as any)}
                      required
                      className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm font-semibold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                    >
                      <option value="Commercial Bank of Ethiopia (CBE)">{officialAccounts[0]?.dropdownText || 'Commercial Bank of Ethiopia (CBE: 1000164108035 — Frehiwot Sisay)'}</option>
                      <option value="Telebirr">{officialAccounts[1]?.dropdownText || 'Telebirr (+251 961 173 718 — Frehiwot Sisay)'}</option>
                      <option value="Bank of Abyssinia (BOA)">{officialAccounts[2]?.dropdownText || 'Bank of Abyssinia (247891072 — Frehiwot Sisay)'}</option>
                    </select>
                  </div>

                  {/* Transaction Ref */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                      {extraTr.transactionRefLabel}
                    </label>
                    <input
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="e.g. TXN987654321"
                      className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Receipt Screenshot Upload */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.receiptScreenshotLabel} <span className="font-bold ml-1">*</span>
                  </label>

                  <div className="relative border-2 border-dashed border-[#004AAD] dark:border-white rounded-xl p-4 text-center bg-white dark:bg-[#004AAD] transition-colors text-[#004AAD] dark:text-white">
                    {receiptPreview && receiptPreview.trim() !== '' ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={receiptPreview}
                          alt="Receipt Preview"
                          className="h-28 object-contain rounded-lg border border-[#004AAD] dark:border-white mb-2 shadow-xs"
                        />
                        <p className="text-xs font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {cardTr.receiptAttached}
                        </p>
                        <button
                          type="button"
                          onClick={() => { setReceiptFile(null); setReceiptPreview(null); }}
                          title={deskT.deleteBtn}
                          className="ador-detach-btn px-3 py-1 rounded-lg bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] text-xs font-bold mt-2 transition-colors cursor-pointer"
                        >
                          {deskT.deleteBtn}
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-7 h-7 mx-auto mb-1.5" />
                        <label className="cursor-pointer text-xs font-semibold underline">
                          <span>{cardTr.dropzoneUploadText}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                        </label>
                        <p className="text-[11px] mt-1">
                          {cardTr.dropzoneHintText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white dark:text-[#004AAD] bg-[#004AAD] dark:bg-white border-2 border-[#004AAD] dark:border-white active:scale-[0.99] transition-all shadow-md disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? `${getLocalizedStatusPill('Pending', language)}...` : pp.submitPaymentBtn}
                </button>
              </form>
            </div>

          </div>

          {/* Right Column: Payment History & Status Table */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm h-full flex flex-col text-[#004AAD] dark:text-white">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">{pp.paymentHistoryTitle}</h3>
                  <p className="text-xs text-[#004AAD] dark:text-white">{extraTr.trackVerificationsDesc}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white shrink-0 ml-auto">
                  {myPayments.length} {extraTr.badgePayments}
                </span>
              </div>

              {myPayments.length === 0 ? (
                <div className="text-center py-12 text-[#004AAD] dark:text-white flex-1 flex flex-col items-center justify-center">
                  <CreditCard className="w-10 h-10 mx-auto mb-2 opacity-80" />
                  <p className="text-sm font-medium">{pp.noPaymentsYet || 'No payment records submitted yet.'}</p>
                </div>
              ) : (
                <div className="overflow-x-auto flex-1">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white font-semibold text-xs uppercase tracking-wider">
                        <th className="pb-3 pr-2">{cardTr.thMonthStudent || 'Month / Student'}</th>
                        <th className="pb-3 px-2">{cardTr.thPaymentMethod || 'Method'}</th>
                        <th className="pb-3 px-2">{cardTr.thReceiptProof || 'Receipt'}</th>
                        <th className="pb-3 pl-2 text-right">{cardTr.thStatus || 'Status'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#004AAD] dark:divide-white">
                      {myPayments.map((p) => {
                        const isApproved = p.status === 'approved';
                        const isPending = p.status === 'pending';
                        return (
                          <tr key={p.id} className="transition-colors">
                            <td className="py-3.5 pr-2">
                              <span className="font-bold text-[#004AAD] dark:text-white block text-xs sm:text-sm">{getLocalizedMonth(p.month, language)}</span>
                              <span className="text-[11px] text-[#004AAD] dark:text-white">{getLocalizedPersonName(p.studentName, language)} • {p.amount} ETB</span>
                            </td>
                            <td className="py-3.5 px-2">
                              <span className="font-medium text-[#004AAD] dark:text-white text-xs block">{p.method}</span>
                              <span className="font-mono text-[11px] text-[#004AAD] dark:text-white">{p.reference}</span>
                            </td>
                            <td className="py-3.5 px-2">
                              <button
                                onClick={() => onViewReceipt(p.screenshotUrl, {
                                  payerOrStudent: getLocalizedPersonName(p.studentName, language),
                                  amount: p.amount,
                                  method: p.method,
                                  reference: p.reference,
                                  monthOrPurpose: getLocalizedMonth(p.month, language),
                                  status: p.status,
                                })}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#004AAD] dark:text-white underline cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" /> {cardTr.btnViewReceipt || 'View'}
                              </button>
                            </td>
                            <td className="py-3.5 pl-2 text-right">
                              {isApproved ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                                  <CheckCircle2 className="w-3 h-3" /> {cardTr.statusApproved || 'Approved'}
                                </span>
                              ) : isPending ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                                  <Clock className="w-3 h-3" /> {cardTr.statusPending || 'Pending'}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                                  <XCircle className="w-3 h-3" /> {cardTr.statusRejected || 'Rejected'}
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: PROGRESS REPORTS & APPROVAL */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm text-[#004AAD] dark:text-white">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">{pp.reportsTitle}</h3>
              <p className="text-xs text-[#004AAD] dark:text-white">
                {pp.reportsSubtitle}
              </p>
            </div>

            {myReports.length === 0 ? (
              <div className="text-center py-12 text-[#004AAD] dark:text-white">
                <FileText className="w-10 h-10 mx-auto mb-2" />
                <p className="text-sm font-medium">{pp.noReportsYet}</p>
              </div>
            ) : (
              <div className="space-y-6">
                {myReports.map((report) => {
                  const isPending = report.parentDecision === 'pending';
                  const isAccepted = report.parentDecision === 'accepted';
                  const isDeclined = report.parentDecision === 'declined';

                  return (
                    <div
                      key={report.id}
                      className="rounded-2xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] transition-all p-5 sm:p-6 shadow-sm text-[#004AAD] dark:text-white"
                    >
                      {/* Report Head */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#004AAD] dark:border-white">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-extrabold text-[#004AAD] dark:text-white">
                              {getLocalizedMonth(report.month, language)} — {getLocalizedPersonName(report.studentName, language)}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                              {report.totalHours} {cardTr.totalHoursLabel || 'Hours Completed'}
                            </span>
                          </div>
                          <p className="text-xs text-[#004AAD] dark:text-white mt-1">
                            <strong>{cardTr.tutorLabel || 'Tutor'}:</strong> {getLocalizedPersonName(report.tutorName, language)} &bull; <strong>{cardTr.ratingLabel || 'Rating'}:</strong> {getLocalizedScore(report.overallScore, language)}
                          </p>
                        </div>

                        <div>
                          {isAccepted && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                              <CheckCircle2 className="w-3.5 h-3.5" /> {pp.approvedBadge}
                            </span>
                          )}
                          {isDeclined && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                              <XCircle className="w-3.5 h-3.5" /> {pp.disputedBadge}
                            </span>
                          )}
                          {isPending && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white animate-pulse">
                              <Clock className="w-3.5 h-3.5" /> {pp.pendingBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* UP-FRONT IN-PLACE DECISION & REASON FOR DECLINING PROMPT */}
                      {isPending ? (
                        <div className="mt-4 mb-2 bg-white dark:bg-[#004AAD] p-4 sm:p-5 rounded-2xl border-2 border-[#004AAD] dark:border-white shadow-xs space-y-3.5 text-[#004AAD] dark:text-white">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <label
                                htmlFor={`decline-reason-top-${report.id}`}
                                className="text-xs sm:text-sm font-extrabold text-[#004AAD] dark:text-white flex items-center gap-1.5"
                              >
                                <MessageSquare className="w-4 h-4" />
                                <span>
                                  {pp.feedbackPromptLabel}
                                </span>
                              </label>
                              <p className="text-[11px] text-[#004AAD] dark:text-white mt-0.5">
                                {pp.reportsSubtitle}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  handleDecisionSubmit(report.id, 'accepted');
                                }}
                                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white dark:text-[#004AAD] bg-[#004AAD] dark:bg-white border-2 border-[#004AAD] dark:border-white shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>{pp.approveReportBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  const currentText = (feedbackTexts[report.id] || '').trim();
                                  if (activeInlineDeclineId === report.id && currentText.length >= 4) {
                                    onParentDecision(report.id, 'declined', currentText);
                                    setActiveInlineDeclineId(null);
                                    setInlineDeclineError(prev => ({ ...prev, [report.id]: '' }));
                                    setDeclineConfirmedBannerId(report.id);
                                    showToast('info', pp.disputedBadge, pp.declineReportBtn);
                                  } else {
                                    setActiveInlineDeclineId(report.id);
                                    const el = document.getElementById(`decline-reason-top-${report.id}`);
                                    if (el) el.focus();
                                  }
                                }}
                                className="ador-declined-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#004AAD] border-[1.5px] border-white transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <XCircle className="w-4 h-4 text-white" />
                                <span>{pp.declineReportBtn}</span>
                              </button>
                            </div>
                          </div>

                          {/* In-Place Feedback Prompt Box */}
                          <div className={`p-3.5 rounded-xl border-2 transition-all space-y-2.5 ${
                            activeInlineDeclineId === report.id
                              ? 'border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] ring-2 ring-[#004AAD]'
                              : 'border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD]'
                          }`}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-black text-[#004AAD] dark:text-white">
                                {pp.feedbackPromptLabel} {activeInlineDeclineId === report.id ? '*' : ''}
                              </span>
                              <span className="text-[11px] font-bold">
                                {(feedbackTexts[report.id] || '').length}
                              </span>
                            </div>

                            <textarea
                              id={`decline-reason-top-${report.id}`}
                              value={feedbackTexts[report.id] || ''}
                              onChange={(e) => {
                                setFeedbackTexts({ ...feedbackTexts, [report.id]: e.target.value });
                                if (inlineDeclineError[report.id]) {
                                  setInlineDeclineError(prev => ({ ...prev, [report.id]: '' }));
                                }
                              }}
                              placeholder={pp.feedbackPlaceholder}
                              rows={3}
                              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none text-[#004AAD] dark:text-white font-medium"
                            />

                            {inlineDeclineError[report.id] && (
                              <p className="text-xs font-bold text-[#004AAD] dark:text-white flex items-center gap-1.5">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{inlineDeclineError[report.id]}</span>
                              </p>
                            )}

                            {/* Quick Preset Decline Reasons */}
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              {[
                                extraTr.declinePresetHoursExceed || 'Reported hours exceed actual tutoring sessions',
                                extraTr.declinePresetSessionsCancelled || 'Two sessions were cancelled without makeup',
                                extraTr.declinePresetHomework || 'Homework feedback was not provided',
                                extraTr.declinePresetCurriculum || 'Curriculum chapters were not completed',
                              ].map((preset) => (
                                <button
                                  type="button"
                                  key={preset}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setFeedbackTexts({ ...feedbackTexts, [report.id]: preset });
                                    setActiveInlineDeclineId(report.id);
                                    if (inlineDeclineError[report.id]) {
                                      setInlineDeclineError(prev => ({ ...prev, [report.id]: '' }));
                                    }
                                  }}
                                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#004AAD] text-[10px] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white font-bold hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                                >
                                  + {preset}
                                </button>
                              ))}
                            </div>

                            {/* In-Place Confirm Decline Action Bar */}
                            {(activeInlineDeclineId === report.id || (feedbackTexts[report.id] || '').trim().length > 0) && (
                              <div className="pt-3 border-t border-[#004AAD] dark:border-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full bg-white dark:bg-[#004AAD]">
                                <span className="text-[11px] font-bold text-[#004AAD] dark:text-white leading-snug">
                                  {pp.feedbackPromptLabel}
                                </span>
                                <div className="flex items-center justify-end gap-2 shrink-0 sm:ml-auto w-full sm:w-auto">
                                  {activeInlineDeclineId === report.id && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setActiveInlineDeclineId(null);
                                        setInlineDeclineError(prev => ({ ...prev, [report.id]: '' }));
                                      }}
                                      className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white cursor-pointer"
                                    >
                                      {deskT.cancelBtn}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      const reasonText = (feedbackTexts[report.id] || '').trim();
                                      if (reasonText.length < 4) {
                                        setInlineDeclineError(prev => ({
                                          ...prev,
                                          [report.id]: pp.feedbackPlaceholder,
                                        }));
                                        return;
                                      }
                                      onParentDecision(report.id, 'declined', reasonText);
                                      setActiveInlineDeclineId(null);
                                      setInlineDeclineError(prev => ({ ...prev, [report.id]: '' }));
                                      setDeclineConfirmedBannerId(report.id);
                                      showToast('info', pp.disputedBadge, pp.declineReportBtn);
                                    }}
                                    className="px-4 py-2 rounded-xl text-xs font-black text-white bg-[#004AAD] border-2 border-white shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:opacity-75"
                                  >
                                    <XCircle className="w-4 h-4 text-white shrink-0" />
                                    <span>{deskT.confirmBtn} &bull; {pp.declineReportBtn}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 p-4 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5">
                            {isAccepted ? (
                              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            )}
                            <div>
                              <span className="font-semibold">{extraTr.yourResponseLabel}:</span>{' '}
                              <span className="font-black uppercase">
                                {isAccepted ? extraTr.responseApproved : extraTr.responseDisputed}
                              </span>
                              {report.parentFeedback && (
                                <p className="mt-1 font-semibold">"{report.parentFeedback}"</p>
                              )}
                              {declineConfirmedBannerId === report.id && (
                                <p className="mt-1 text-[11px] font-black">
                                  ✓ {extraTr.responseDisputed}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Report Content Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs sm:text-sm">
                        <div className="p-4 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white">
                          <p className="font-bold mb-1 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" />
                            {pp.strengthsLabel}:
                          </p>
                          <p className="leading-relaxed whitespace-pre-line">
                            {report.strengths}
                          </p>
                        </div>

                        <div className="p-4 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white">
                          <p className="font-bold mb-1 flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4" />
                            {pp.growthLabel}:
                          </p>
                          <p className="leading-relaxed whitespace-pre-line">
                            {report.improvements}
                          </p>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

            {/* Real-Time Daily Attendance & Session Verification Feed for Parent */}
            {myAttendanceLogs.length > 0 && (
              <div className="mt-8 pt-6 border-t-2 border-[#004AAD] dark:border-white space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-base font-extrabold text-[#004AAD] dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{admTr.dailyReportsHeaderTitle}</span>
                  </h4>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                    <span>{myAttendanceLogs.filter(l => l.status === 'verified').length} {admTr.badgeVerified}</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myAttendanceLogs.slice(0, 6).map((log) => (
                    <div key={log.id} className="p-4 rounded-2xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white space-y-2 shadow-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-xs sm:text-sm">{getLocalizedPersonName(log.studentName, language)} &bull; {getLocalizedSubject(log.subject, language)}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#004AAD] text-white border border-white">
                          <span>{log.status === 'verified' ? admTr.badgeVerified : log.status === 'rejected' ? getLocalizedStatusPill('Declined', language) : admTr.badgePendingReview}</span>
                        </span>
                      </div>
                      <p className="text-xs font-semibold">
                        <span>{getLocalizedDate(log.date, language)} &bull; {log.hours} {admTr.labelHoursTutored} &bull; {log.parentEmail}</span>
                      </p>
                      <p className="text-xs leading-relaxed">
                        <span>{log.strengths}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2.5: DIRECT TUTOR REQUEST & HIRING FLOW (Requirement B.5) */}
      {activeTab === 'request_tutor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          <div className="lg:col-span-8 bg-white dark:bg-[#004AAD] rounded-3xl p-6 sm:p-8 border-2 border-[#004AAD] dark:border-white shadow-xl space-y-6 text-[#004AAD] dark:text-white">
            <div className="border-b-2 border-[#004AAD] dark:border-white pb-4">
              <span className="text-xs font-black uppercase tracking-wider block mb-1">
                {deskT.tabParentRequests}
              </span>
              <h3 className="text-xl sm:text-2xl font-black">
                {deskT.requestCustomTutorModalTitle}
              </h3>
              <p className="text-xs sm:text-sm font-medium mt-1">
                {deskT.requestCustomTutorModalSubtitle}
              </p>
            </div>

            <form onSubmit={handleDirectTutorRequest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    {pp.studentNameLabel} <span className="text-[#004AAD] dark:text-white font-black">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={reqStudentName}
                    onChange={(e) => setReqStudentName(e.target.value)}
                    placeholder={pp.studentNameLabel}
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 space-y-4">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-4">
                    <div>
                      <label className="block text-xs font-black text-[#004AAD] dark:text-white uppercase tracking-wider mb-1">
                        የአገልግሎት ዘርፎችና ንዑስ ክፍሎች (8 Service Categories & Sub-items) <span className="text-[#004AAD] dark:text-white">*</span>
                      </label>
                      <p className="text-[11px] text-[#004AAD] dark:text-white font-semibold mb-3">
                        እባክዎ የሚፈልጉትን ምድብና ንዑስ ክፍሎች ይምረጡ (Select required categories and sub-items):
                      </p>
                    </div>

                    <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                      {MULTILINGUAL_SERVICES.map((cat, catIdx) => {
                        const catTitle = cat.title[language] || cat.title.en;
                        return (
                          <div key={cat.id} className="p-3 rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] space-y-2">
                            <h5 className="text-xs font-black text-[#004AAD] dark:text-white border-b border-[#004AAD]/20 dark:border-white/20 pb-1.5">
                              {catTitle}
                            </h5>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {cat.subItems.map((sub, subIdx) => {
                                const subLabel = sub.label[language] || sub.label.en;
                                const active = reqSelectedServices.includes(sub.canonicalAmharic) || reqSelectedServices.includes(subLabel);
                                const isNatCurr = sub.id === 'nat_curr';
                                const isIntlCurr = sub.id === 'intl_curr';
                                const isNatExam = sub.id === 'nat_exam';
                                const isCheckPoint = sub.id === 'intl_checkpoint';
                                const isSpecialNeeds = sub.id === 'special_needs' || catIdx === 4;

                                return (
                                  <div key={sub.id} className="space-y-2 w-full">
                                    <button
                                      type="button"
                                      onClick={() => toggleReqServiceItem(sub.canonicalAmharic)}
                                      className={`px-2.5 py-1.5 rounded-lg border-2 text-[11px] font-bold transition-colors cursor-pointer text-left active:opacity-75 ${
                                        active
                                          ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-[#004AAD] dark:border-white'
                                          : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-[#004AAD] dark:border-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD]'
                                      }`}
                                    >
                                      {active ? '✓ ' : '+ '}{subLabel}
                                    </button>

                                  {active && isNatCurr && (
                                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-1 mt-1.5">
                                      <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white">
                                        Specify exact Ethiopian Grade/Level (መደበኛ የክፍል ደረጃ):
                                      </label>
                                      <select
                                        value={nationalCurriculumGrade}
                                        onChange={(e) => setNationalCurriculumGrade(e.target.value)}
                                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                      >
                                        {['KG 1', 'KG 2', 'KG 3', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'University'].map(g => (
                                          <option key={g} value={g}>{g}</option>
                                        ))}
                                      </select>
                                    </div>
                                  )}

                                  {active && isIntlCurr && (
                                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-2 mt-1.5">
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white mb-1">
                                          Select International Curriculum (ዓለም አቀፍ ካሪኩለም):
                                        </label>
                                        <select
                                          value={intlCurriculumName}
                                          onChange={(e) => setIntlCurriculumName(e.target.value)}
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                        >
                                          {ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.map(c => (
                                            <option key={c.id} value={c.name}>{c.name}</option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white mb-1">
                                          Write exact grade / year level (ትክክለኛ ክፍል ወይም የዓመት ደረጃ ይፃፉ):
                                        </label>
                                        <input
                                          type="text"
                                          value={intlCurriculumGradeText}
                                          onChange={(e) => setIntlCurriculumGradeText(e.target.value)}
                                          placeholder="Write exact grade / year level..."
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  )}

                                  {active && isNatExam && (
                                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-1 mt-1.5">
                                      <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white">
                                        Select Exam Grade (የፈተና ክፍል):
                                      </label>
                                      <div className="flex gap-2">
                                        {['Grade 6', 'Grade 8', 'Grade 12'].map(eg => (
                                          <button
                                            key={eg}
                                            type="button"
                                            onClick={() => setNationalExamGrade(eg)}
                                            className={`px-3 py-1 rounded-md text-xs font-bold border ${nationalExamGrade === eg ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-[#004AAD] dark:border-white' : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-[#004AAD] dark:border-white'}`}
                                          >
                                            {eg}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {active && isCheckPoint && (
                                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-2 mt-1.5">
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white mb-1">
                                          Select International Curriculum (ለቼክፖይንት ካሪኩለም):
                                        </label>
                                        <select
                                          value={checkpointIntlName}
                                          onChange={(e) => setCheckpointIntlName(e.target.value)}
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                        >
                                          {ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.map(c => (
                                            <option key={c.id} value={c.name}>{c.name}</option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white mb-1">
                                          Write exact grade / check-point level (የፈተና ደረጃ ይፃፉ):
                                        </label>
                                        <input
                                          type="text"
                                          value={checkpointGradeText}
                                          onChange={(e) => setCheckpointGradeText(e.target.value)}
                                          placeholder="Write exact grade / year level..."
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  )}

                                  {active && isSpecialNeeds && (
                                    <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-3 mt-2">
                                      <label className="block text-xs font-black text-[#004AAD] dark:text-white">
                                        {getLocalizedSpecialNeedsPrompt(language)}
                                      </label>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {SPECIAL_NEEDS_OPTIONS.map((opt) => {
                                          const isOptSelected = reqSpecialNeedsTypes.includes(opt.id);
                                          const optLabel = getLocalizedSpecialNeedsOption(opt.id, language);
                                          return (
                                            <button
                                              key={opt.id}
                                              type="button"
                                              onClick={() => {
                                                setReqSpecialNeedsTypes(prev => 
                                                  prev.includes(opt.id) ? prev.filter(x => x !== opt.id) : [...prev, opt.id]
                                                );
                                              }}
                                              className={`p-2.5 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                                                isOptSelected
                                                  ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-white shadow-xs'
                                                  : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-[#004AAD] dark:border-white'
                                              }`}
                                            >
                                              <span>{optLabel}</span>
                                              <span className="font-black text-sm">{isOptSelected ? '✓' : '+'}</span>
                                            </button>
                                          );
                                        })}
                                      </div>

                                      {reqSpecialNeedsTypes.some(t => t.includes('Other')) && (
                                        <div className="pt-2">
                                          <label className="block text-[11px] font-bold text-[#004AAD] dark:text-white mb-1">
                                            {getLocalizedCustomPlaceholder(language)}
                                          </label>
                                          <input
                                            type="text"
                                            value={reqSpecialNeedsCustomText}
                                            onChange={(e) => setReqSpecialNeedsCustomText(e.target.value)}
                                            placeholder={getLocalizedCustomPlaceholder(language)}
                                            className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-semibold focus:outline-none"
                                          />
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {active && (sub.id === 'lang_other' || sub.canonicalAmharic === 'በተጨማሪም ሌሎች') && (
                                    <div className="p-3 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-2 mt-2">
                                      <label className="block text-xs font-black">
                                        {language === 'am' ? 'ሌላ ቋንቋ (እባክዎ ይግለጹ - Other / Please specify):' : 'Other Language (Please specify):'}
                                      </label>
                                      <input
                                        type="text"
                                        value={reqCustomLanguageText}
                                        onChange={(e) => setReqCustomLanguageText(e.target.value)}
                                        placeholder={language === 'am' ? 'ለምሳሌ፡ ስፓንኛ፣ ፖርቱጋልኛ፣ ጃፓንኛ...' : 'e.g. Spanish, Portuguese, Japanese...'}
                                        className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] font-semibold focus:outline-none"
                                      />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Explicit Delivery Mode Selection */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white space-y-2.5">
                <label className="block text-xs font-black uppercase tracking-wider">
                  {language === 'am' ? 'የትምህርት አሰጣጥ ዘዴ (Delivery Mode)' : 'Delivery Mode'} <span className="text-[#004AAD] dark:text-white">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {getLocalizedDeliveryModeOptions(language).map(mode => {
                    const fullModeStr = `${mode.label}: ${mode.desc}`;
                    const active = reqDeliveryMode.includes(mode.id) || reqDeliveryMode === fullModeStr;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setReqDeliveryMode(fullModeStr)}
                        className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border-[#004AAD] dark:border-white shadow-xs'
                            : 'bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-[#004AAD] dark:border-white'
                        }`}
                      >
                        <div>
                          <div className="font-black">{mode.label}</div>
                          <div className="text-[10px] opacity-90">{mode.desc}</div>
                        </div>
                        <span>{active ? '✓' : '+'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    {deskT.preferredLabel}
                  </label>
                  <input
                    type="text"
                    value={reqSchedule}
                    onChange={(e) => setReqSchedule(e.target.value)}
                    placeholder={getLocalizedSchedule('3 Days/Week', language)}
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    {deskT.colPreferencesLocation}
                  </label>
                  <input
                    type="text"
                    value={reqLocation}
                    onChange={(e) => setReqLocation(e.target.value)}
                    placeholder={getLocalizedLocation('Bole, Addis Ababa', language)}
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    {pp.amountLabel}
                  </label>
                  <input
                    type="text"
                    value={reqBudget}
                    onChange={(e) => setReqBudget(e.target.value)}
                    placeholder="4,500 ETB"
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    {deskT.genderPreferenceLabel}
                  </label>
                  <select
                    value={reqGenderPref}
                    onChange={(e) => setReqGenderPref(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  >
                    <option value="Both / No Preference">{getLocalizedGenderPreference('Both / No Preference', language)}</option>
                    <option value="Female">{getLocalizedGenderPreference('Female', language)}</option>
                    <option value="Male">{getLocalizedGenderPreference('Male', language)}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  {cardTr.thLocationLandmark}
                </label>
                <input
                  type="text"
                  value={reqLandmark}
                  onChange={(e) => setReqLandmark(e.target.value)}
                  placeholder={cardTr.thLocationLandmark}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Other Service Not Listed (Please specify - ሌላ ያልተዘረዘረ አገልግሎት ካለ እባክዎ ይግለጹ)
                </label>
                <input
                  type="text"
                  value={reqCustomUnlistedServiceText}
                  onChange={(e) => setReqCustomUnlistedServiceText(e.target.value)}
                  placeholder="Describe any unlisted service, coaching, or specialized academic requirement..."
                  className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  {pp.growthLabel}
                </label>
                <textarea
                  rows={3}
                  value={reqNotes}
                  onChange={(e) => setReqNotes(e.target.value)}
                  placeholder={deskT.requestCustomTutorModalSubtitle}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={isSubmittingReq}
                  className="px-6 py-3 rounded-xl bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] font-black text-xs uppercase tracking-wider border-2 border-[#004AAD] dark:border-white shadow-md hover:opacity-90 cursor-pointer transition active:opacity-75"
                >
                  {isSubmittingReq
                    ? `${getLocalizedStatusPill('Pending', language)}...`
                    : deskT.submitTutorRequestBtn}
                </button>
              </div>
            </form>

            {/* Submitted Requests Tracker for Parent */}
            {myTutorRequests.length > 0 && (
              <div className="pt-6 border-t-2 border-[#004AAD] dark:border-white space-y-3">
                <h4 className="text-sm font-black uppercase tracking-wider">
                  {deskT.parentRequestsTitle} ({myTutorRequests.length})
                </h4>
                <div className="space-y-2.5">
                  {myTutorRequests.map((reqItem) => (
                    <div
                      key={reqItem.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#004AAD] border-2 border-[#004AAD] dark:border-white text-xs space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-black text-sm">
                          {getLocalizedPersonName(reqItem.studentName, language)} • {getLocalizedGrade(reqItem.gradeLevel, language)}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#004AAD] text-white border border-white font-black text-[10px] uppercase">
                          {reqItem.status === 'assigned'
                            ? `${deskT.assignedToLabel} ${getLocalizedPersonName(reqItem.assignedTutorName || 'Tutor', language)}`
                            : getLocalizedStatusPill(reqItem.status || 'Pending Review', language)}
                        </span>
                      </div>
                      <p className="font-semibold">
                        {deskT.colStudentAcademicNeed}: {getLocalizedSubject(reqItem.subjects, language)} • {getLocalizedCurriculum(reqItem.curriculum, language)}
                      </p>
                      <p className="font-medium">
                        {deskT.preferredLabel}: {getLocalizedSchedule(reqItem.schedule, language)} • {deskT.colPreferencesLocation}: {getLocalizedLocation(reqItem.location, language)} {reqItem.budget ? `• ${reqItem.budget}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 bg-[#004AAD] text-white rounded-3xl border-2 border-white shadow-lg space-y-3">
              <GraduationCap className="w-8 h-8 text-white" />
              <h4 className="text-base font-black">{deskT.parentRequestsTitle}</h4>
              <p className="text-xs leading-relaxed text-white/95">
                {deskT.requestCustomTutorModalSubtitle}
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#004AAD] rounded-3xl border-2 border-[#004AAD] dark:border-white shadow-lg space-y-2 text-[#004AAD] dark:text-white">
              <h4 className="text-sm font-black uppercase tracking-wider">{cardTr.coordinationDeskTitle}</h4>
              <p className="text-xs font-semibold">
                {deskT.parentRequestsSubtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CENTER & TUTOR SUPPORT */}
      {activeTab === 'support' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6 space-y-6">
            <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm text-[#004AAD] dark:text-white">
              <h3 className="text-lg font-bold text-[#004AAD] dark:text-white mb-2">
                {cardTr.coordinationDeskTitle || 'Ador Tutorial Center Coordination Desk'}
              </h3>
              <p className="text-xs text-[#004AAD] dark:text-white mb-6">
                {cardTr.coordinationDeskSubtitle || 'Need to reschedule a tutorial session, request a subject adjustment, or reach an academic advisor?'}
              </p>

              <div className="space-y-4">
                <a
                  href="https://t.me/adortutors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white transition-colors group cursor-pointer text-[#004AAD] dark:text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white flex items-center justify-center">
                      <Send className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs block">{cardTr.telegramChannelLabel || 'Official Telegram Coordinator'}</span>
                      <span className="text-sm font-bold">@adortutors</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold underline flex items-center gap-1">
                    {cardTr.openChannelBtn || 'Contact Coordinator'} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href="mailto:info@adortutorial.com"
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white transition-colors group cursor-pointer text-[#004AAD] dark:text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs block">{cardTr.emailSupportLabel || 'Email Support (Click to compose)'}</span>
                      <span className="text-sm font-bold">info@adortutorial.com</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold underline flex items-center gap-1">
                    {cardTr.sendEmailBtn || 'Send Email'} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href="tel:+251912629431"
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white transition-colors group cursor-pointer text-[#004AAD] dark:text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs block">{cardTr.callHotlineLabel || 'Call Hotline'}</span>
                      <span className="text-sm font-bold">+251 912 629 431</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold underline flex items-center gap-1">
                    {cardTr.callNowBtn || 'Call Now'} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href="tel:+251961173718"
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#004AAD] rounded-xl border border-[#004AAD] dark:border-white transition-colors group cursor-pointer text-[#004AAD] dark:text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs block">{cardTr.callDirectLabel || 'Call Direct'}</span>
                      <span className="text-sm font-bold">+251 961 173 718</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold underline flex items-center gap-1">
                    {cardTr.callNowBtn || 'Call Now'} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm text-[#004AAD] dark:text-white">
              <h3 className="text-lg font-bold text-[#004AAD] dark:text-white mb-1">{cardTr.inquiryFormTitle || 'Quick Message to Coordinator'}</h3>
              <p className="text-xs text-[#004AAD] dark:text-white mb-4">{cardTr.inquiryFormDesc || 'Send a direct message to Ador administration.'}</p>

              <form onSubmit={handleSendInquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {cardTr.inquiryTopicLabel || 'Inquiry Topic'}
                  </label>
                  <select
                    value={inquirySubject}
                    onChange={(e) => setInquirySubject(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  >
                    <option value="Session Rescheduling">{cardTr.inquiryTopicRescheduling || 'Session Rescheduling'}</option>
                    <option value="Tutor Feedback / Change">{cardTr.inquiryTopicTutorFeedback || 'Tutor Feedback or Adjustment'}</option>
                    <option value="Payment Inquiry">{cardTr.inquiryTopicPayment || 'Payment / Receipt Inquiry'}</option>
                    <option value="Exam Preparation Strategy">{cardTr.inquiryTopicExamStrategy || 'National / Ministry Exam Strategy'}</option>
                    <option value="Curriculum Progress">{extraTr.topicCurriculum || 'Curriculum & Syllabus Coverage'}</option>
                    <option value="Homework Feedback">{extraTr.topicHomework || 'Homework & Diagnostic Review'}</option>
                    <option value="Tech Support">{extraTr.topicTech || 'Online Tutoring & Tech Support'}</option>
                    <option value="Additional Hours">{extraTr.topicAdditional || 'Request Additional Tutoring Days / Hours'}</option>
                    <option value="Billing Verification">{extraTr.topicBilling || 'Billing & Receipt Confirmation'}</option>
                    <option value="Urgent Escalation">{extraTr.topicUrgent || 'Urgent Academic Escalation'}</option>
                    <option value="Custom">{extraTr.customInquiryOption || 'Other / Custom Inquiry Topic (Write your own)'}</option>
                  </select>

                  {inquirySubject === 'Custom' && (
                    <div className="mt-2.5 animate-fade-in">
                      <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                        {extraTr.customInquiryLabel || 'Specify Custom Inquiry Topic'} <span>*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={customInquiryText}
                        onChange={(e) => setCustomInquiryText(e.target.value)}
                        placeholder={extraTr.customInquiryPlaceholder || 'Enter your specific topic or question...'}
                        className="w-full px-3.5 py-2 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {cardTr.inquiryDetailsLabel || 'Message Details'}
                  </label>
                  <textarea
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    required
                    placeholder={cardTr.inquiryPlaceholder || 'Describe your request or schedule update...'}
                    rows={4}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={inquirySent}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-white dark:text-[#004AAD] bg-[#004AAD] dark:bg-white border-2 border-[#004AAD] dark:border-white transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  {inquirySent ? (cardTr.inquiryDispatchedBtn || 'Message Dispatched!') : (cardTr.inquirySendBtn || 'Send Inquiry to Coordination Desk')}
                </button>
              </form>

              {inquirySent && (
                <div className="mt-4 p-4 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] space-y-2 animate-fade-in">
                  <p className="font-black text-xs uppercase tracking-wider">{cardTr.inquiryDispatchedBtn || 'Message Dispatched!'}</p>
                  <div className="space-y-1 text-xs font-semibold">
                    <p className="font-bold">Ador Tutorial Center Contact Information & Telegram Coordination:</p>
                    <p>Hotline: +251 912 629 431 / +251 961 173 718</p>
                    <p>Email: info@adortutorial.com</p>
                    <p>Address: Bole Medhanealem, Addis Ababa, Ethiopia</p>
                    <p>Official Telegram Coordinator: @adortutors (https://t.me/adortutors)</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MANDATORY DECLINE REASON MODAL */}
      {declineModalReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#004AAD]/80 backdrop-blur-xs overflow-hidden overscroll-contain animate-fade-in">
          <div className="app-modal-container bg-white dark:bg-[#004AAD] rounded-2xl max-w-lg w-full max-h-[90vh] h-fit p-5 sm:p-6 shadow-2xl border border-[#004AAD] dark:border-white space-y-4 text-[#004AAD] dark:text-white">
            
            <div className="w-full flex items-center justify-between gap-3 pb-3 border-b border-[#004AAD] dark:border-white shrink-0 relative">
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white flex items-center justify-center text-[#004AAD] dark:text-white shrink-0">
                  <XCircle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-black text-[#004AAD] dark:text-white truncate">
                    {pp.declineReportBtn}
                  </h3>
                  <p className="text-xs text-[#004AAD] dark:text-white truncate">
                    {getLocalizedMonth(declineModalReport.month, language)} &bull; {getLocalizedPersonName(declineModalReport.studentName, language)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setDeclineModalReport(null);
                    setDeclineReason('');
                    setDeclineError('');
                  }}
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#004AAD] hover:bg-white dark:hover:bg-[#004AAD] flex items-center justify-center text-[#004AAD] dark:text-white transition-colors ml-1 cursor-pointer"
                  aria-label="Close"
                >
                  &times;
                </button>
              </div>
            </div>

            {/* Mandatory Policy Notice */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-[#004AAD] dark:text-white">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {pp.feedbackPromptLabel}
              </p>
              <p className="leading-relaxed text-[11px] text-[#004AAD] dark:text-white">
                {pp.reportsSubtitle}
              </p>
            </div>

            <form onSubmit={handleConfirmDecline} className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-[#004AAD] dark:text-white">
                    {pp.feedbackPromptLabel} <span className="text-[#004AAD] font-extrabold dark:text-white">*</span>
                  </label>
                  <span className="text-[11px] text-[#004AAD] dark:text-white">
                    {declineReason.length}
                  </span>
                </div>

                <textarea
                  required
                  rows={4}
                  value={declineReason}
                  onChange={(e) => {
                    setDeclineReason(e.target.value);
                    if (declineError) setDeclineError('');
                  }}
                  placeholder={pp.feedbackPlaceholder}
                  className={`w-full p-3 text-xs sm:text-sm rounded-xl border ${
                    declineError 
                      ? 'border-[#004AAD] ring-2 ring-[#004AAD]' 
                      : 'border-[#004AAD] dark:border-white focus:border-[#004AAD] focus:ring-2 focus:ring-[#004AAD]'
                  } bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white placeholder:text-[#004AAD] focus:outline-none transition-all`}
                />

                {declineError && (
                  <p className="text-xs text-[#004AAD] dark:text-white font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {declineError}
                  </p>
                )}
              </div>

              {/* Quick Prompt Tags to help parents fill quickly */}
              <div className="space-y-1">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    extraTr.declinePresetHoursExceed || 'Reported hours exceed actual tutoring sessions',
                    extraTr.declinePresetSessionsCancelled || 'Two sessions were cancelled without makeup',
                    extraTr.declinePresetHomework || 'Homework feedback was not provided',
                    extraTr.declinePresetCurriculum || 'Curriculum chapters were not completed',
                  ].map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setDeclineReason(preset)}
                      className="px-2 py-1 rounded-md bg-white dark:bg-[#004AAD] hover:bg-white dark:hover:bg-[#004AAD] text-[10px] text-[#004AAD] dark:text-white font-medium transition-colors text-left"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#004AAD] dark:border-white flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDeclineModalReport(null);
                    setDeclineReason('');
                    setDeclineError('');
                  }}
                  className="ador-declined-btn px-4 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                >
                  {deskT.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] border-[1.5px] border-white dark:border-white active:scale-95 shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <XCircle className="w-4 h-4 text-white" />
                  <span>{deskT.confirmBtn} &bull; {pp.declineReportBtn}</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Change Password Modal for Parent */}
      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        userEmail={parentDisplayEmail}
        userRole="parent"
        language={language}
        onSuccessToast={(msg) => showToast('success', msg, 'Password Updated')}
      />

    </div>
  );
};
