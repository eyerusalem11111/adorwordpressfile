import React, { useState, useMemo, Suspense } from 'react';
import { 
  PaymentRecord, 
  TutorProfile, 
  TutoringJob, 
  JobApplication, 
  MonthlyReport, 
  CurrentUser, 
  SubAdminUser, 
  AdminDesignation, 
  AdminPermissions,
  TutorMonthlyPayout,
  SupportedLanguage,
  TutorRegistration21
} from '../types';
import { PORTAL_TRANSLATIONS } from '../data/portalTranslations';
import { getDashboardCardTranslations } from '../data/dashboardCardTranslations';
import { getAdminMultilingualTranslations } from '../data/adminMultilingualSections';
import { 
  getLocalizedPersonName, 
  getLocalizedRoleName,
  getLocalizedMonth, 
  getLocalizedScore, 
  getLocalizedActionText,
  getLocalizedLocation,
  getLocalizedDate,
  getLocalizedGrade,
  getLocalizedCurriculum,
  getLocalizedSubject,
  getLocalizedSchedule,
  getLocalizedGenderPreference,
  getLocalizedStatusPill,
  getRtlLayoutAttrs
} from '../data/dashboardLocalization';
import { getLocalizedJob } from '../data/localizedJobs';
import { createReceiptPlaceholder, createPayoutReceiptPlaceholder } from '../data/initialData';
import { getLocalizedSubItemText } from '../data/multilingualServices';
const SafeDocumentViewer = React.lazy(() => import('./SafeDocumentViewer').then(m => ({ default: m.SafeDocumentViewer })));
const AuditRecoverySection = React.lazy(() => import('./AuditRecoverySection').then(m => ({ default: m.AuditRecoverySection })));
import {
  hydrateVaultCache,
  getCachedVaultRecord,
  readFileAsDataUrlRecord,
  saveFileRecordToVault,
  deleteFileRecordFromVault,
  resolveTutorDocumentFileRecord,
  resolveVaultDataUrlAsync,
  downloadDocumentOrImageFile,
  createBlobUrlFromDataUrl,
  validateStrictPdfFile,
  computeFileSha256Hash,
  checkDocumentDuplicateSecurity,
  pickBestDocumentUrl,
  normalizeServerUploadUrl,
  uploadBinaryFileToServer,
  deleteFileFromServer,
  appendCacheBusterToUrl,
  isValidStoredDataUrl,
  extractTutorDocumentSlotFromSources,
  normalizeAndUpsertTutorDocumentsArray,
  STRICT_PDF_ONLY_ERROR_MSG,
} from '../utils/documentVaultDb';
import { getGovernanceTranslations } from '../data/governanceAndDisbursementTranslations';
import { getPortalExtraTranslations } from '../data/portalExtraTranslations';
import { getAuthTranslations } from '../data/authTranslations';
import { getDeskLocalization } from '../data/deskLocalization';
import { 
  ETHIOPIAN_CITIES, 
  getSubcitiesForCity, 
  getAreasForCityAndSubcity, 
  getLandmarksForCityAndSubcity 
} from '../data/ethiopianLocations';
import { 
  validateEthiopianPhone, 
  checkRegistrationUniqueness, 
  UserUniquenessCheckItem 
} from '../utils/ethiopianValidation';
import { safeStorage, getStoredRegistrations } from '../utils/safeStorage';
import { syncManager, syncCredentialsToServer, uploadDataUrlToServer } from '../utils/syncManager';
import { compressFileToDataUrl } from '../utils/imageCompressor';
import { 
  ShieldCheck, 
  CreditCard, 
  Award, 
  DollarSign, 
  FileText, 
  Briefcase, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Plus, 
  Users, 
  Search,
  Filter,
  MapPin,
  Check,
  AlertTriangle,
  UserCheck,
  UserX,
  Shield,
  Key,
  Lock,
  Edit2,
  Trash2,
  Sliders,
  ShieldAlert,
  Upload,
  Send,
  BookOpen,
  Download,
  ExternalLink,
  Camera,
  KeyRound,
  Globe,
  X,
  MessageSquare,
  Calendar,
  Mail,
  Phone,
  GraduationCap,
  Folder,
  History,
  RotateCcw,
  Database,
  GitCommit,
  FilePlus
} from 'lucide-react';
import { ChangePasswordModal } from './ChangePasswordModal';
import { UserAvatar } from './UserAvatar';
const MonthlyReportPdfModal = React.lazy(() => import('./MonthlyReportPdfModal').then(m => ({ default: m.MonthlyReportPdfModal })));
import { formatShortJobId, formatShortTutorId, formatShortParentId } from '../utils/idGenerator';

function formatAdminTimestamp(rawDate?: string): string {
  if (!rawDate || !rawDate.trim()) {
    return '2026-09-15 • 09:30 AM';
  }
  const clean = rawDate.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return `${clean} • 09:30 AM`;
  }
  const parsed = new Date(clean);
  if (!isNaN(parsed.getTime())) {
    const yyyy = parsed.getFullYear();
    const mm = String(parsed.getMonth() + 1).padStart(2, '0');
    const dd = String(parsed.getDate()).padStart(2, '0');
    const timeStr = parsed.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    return `${yyyy}-${mm}-${dd} • ${timeStr}`;
  }
  return clean.includes('•') ? clean : `${clean} • 09:30 AM`;
}
import {
  getAuditRevisionLog,
  getTrashVaultItems,
  recordAuditMutation,
  markAuditRevisionRestored,
  removeRecordFromTrashVault,
  deleteAuditRevisionPermanently,
  deleteTrashItemPermanently,
  syncAuditLogFromWordPress,
  AuditRevisionEntry,
  TrashedRecordItem,
} from '../utils/auditVersionControl';

interface AdminPortalProps {
  payments: PaymentRecord[];
  tutors: TutorProfile[];
  jobs: TutoringJob[];
  applications: JobApplication[];
  reports: MonthlyReport[];
  payouts?: TutorMonthlyPayout[];
  currentUser: CurrentUser;
  subAdmins: SubAdminUser[];
  parentRegistrations?: any[];
  tutorRegistrations?: TutorRegistration21[];
  existingUsers?: UserUniquenessCheckItem[];
  onUpdatePaymentStatus: (id: string, status: 'approved' | 'rejected') => void;
  onApproveParent?: (parentId: string) => void;
  onDeclineParent?: (parentId: string) => void;
  onDeleteParent?: (parentId: string) => void;
  onApproveTutor?: (tutorId: string) => void;
  onDeclineTutor?: (tutorId: string) => void;
  onDeleteTutor?: (tutorId: string) => void;
  onUpdateTutorMembership: (tutorId: string, status: 'verified' | 'unpaid') => void;
  onUpdateServiceFeeStatus: (applicationId: string, status: 'approved' | 'rejected') => void;
  onApproveReportForParent: (reportId: string) => void;
  onDeclineReport?: (reportId: string, feedback?: string) => void;
  onUpdateApplicationStatus: (applicationId: string, status: 'approved' | 'declined') => void;
  onDeleteApplication?: (applicationId: string) => void;
  onDeleteReport?: (reportId: string) => void;
  onDeletePayout?: (payoutId: string) => void;
  onSendPayout?: (payoutData: Omit<TutorMonthlyPayout, 'id' | 'disbursedDate' | 'status'>) => void;
  onOpenNewJobModal: () => void;
  onUpdateJob?: (job: TutoringJob) => void;
  onDeleteJob?: (jobId: string) => void;
  onViewReceipt: (receiptUrl: string, details: any) => void;
  onUpdateSubAdmins: (subAdmins: SubAdminUser[]) => void;
  onUpdateCurrentUser?: (updates: Partial<CurrentUser>) => void;
  onSwitchAdminDesignation?: (designation: AdminDesignation) => void;
  onNavigateToWebsite?: () => void;
  onRestoreAuditState?: (entityType: string, entityId: string, restoredState: any, actionType: string) => void;
  onUpdateTutorDocument?: (tutorId: string, field: string, dataUrl: string | undefined) => void;
  showToast: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
  language?: SupportedLanguage;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  payments: paymentsProp,
  tutors,
  jobs,
  applications: applicationsProp,
  reports: reportsProp,
  payouts = [],
  currentUser,
  subAdmins,
  parentRegistrations: parentRegistrationsProp = [],
  tutorRegistrations: tutorRegistrationsProp = [],
  existingUsers = [],
  onUpdatePaymentStatus,
  onApproveParent,
  onDeclineParent,
  onDeleteParent,
  onApproveTutor,
  onDeclineTutor,
  onDeleteTutor,
  onUpdateTutorMembership,
  onUpdateServiceFeeStatus,
  onApproveReportForParent,
  onDeclineReport,
  onUpdateApplicationStatus,
  onDeleteApplication,
  onDeleteReport,
  onDeletePayout,
  onSendPayout,
  onOpenNewJobModal,
  onUpdateJob,
  onDeleteJob,
  onViewReceipt,
  onUpdateSubAdmins,
  onUpdateCurrentUser,
  onSwitchAdminDesignation,
  onNavigateToWebsite,
  onRestoreAuditState,
  onUpdateTutorDocument,
  showToast,
  language = 'en',
}) => {
  const pa = PORTAL_TRANSLATIONS[language] ? PORTAL_TRANSLATIONS[language].admin : PORTAL_TRANSLATIONS.en.admin;
  const cardTr = getDashboardCardTranslations(language);
  const admTr = getAdminMultilingualTranslations(language);
  const govTr = getGovernanceTranslations(language);
  const extraTr = getPortalExtraTranslations(language);
  const authTr = getAuthTranslations(language);

  // Sub-admin Account Navigator State (Item 6 & 7: Super Admin seamlessly navigates all sub-admins without logging out)
  const [simulatedSubAdminId, setSimulatedSubAdminId] = useState<string | null>(null);

  const isRootSuperAdminRecord = (sub: SubAdminUser): boolean => {
    if (!sub) return true;
    const cleanName = (sub.name || '').trim().toLowerCase();
    const cleanEmail = (sub.email || '').trim().toLowerCase();
    const rootEmail = (currentUser.email || '').trim().toLowerCase();
    const isCurrentRoot = !currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin';
    if (sub.id === 'admin-super-1') return true;
    if (/^(root\s+)?super\s+admin(istrator)?$/i.test(cleanName)) return true;
    if (
      sub.designation === 'super_admin' &&
      (cleanEmail === 'adortutorial@gmail.com' ||
        cleanEmail === 'admin@adortutorial.com' ||
        (isCurrentRoot && Boolean(rootEmail) && cleanEmail === rootEmail))
    ) {
      return true;
    }
    return false;
  };

  const getSubAdminAssignedDesksSummary = (sub: SubAdminUser): string[] => {
    const perms = sub.permissions;
    const desks: string[] = [];
    if (perms) {
      if (perms.canVerifyPayments) desks.push(govTr.permParentPayments || 'Parent Payments & Service Fees');
      if (perms.canVerifyTutors) desks.push(govTr.permTutorVetting || 'Tutor Vetting & Memberships');
      if (perms.canPostJobs) desks.push(govTr.permPostJobs || 'Job Postings');
      if (perms.canApproveReports) desks.push(govTr.permApproveReports || 'Academic & Daily Reports');
      if (perms.canManageApplications) desks.push(govTr.permManageApps || 'Job Applications & Parent Requests');
      if (perms.canAssignRoles) desks.push(govTr.permAssignRoles || 'Sub-Admin Role Governance');
    } else {
      if (sub.designation === 'finance_officer') desks.push(govTr.permParentPayments || 'Parent Payments & Service Fees');
      if (sub.designation === 'academic_coordinator' || sub.designation === 'operations_manager') {
        desks.push(govTr.permTutorVetting || 'Tutor Vetting & Memberships', govTr.permPostJobs || 'Job Postings');
      }
      if (sub.designation === 'academic_coordinator' || sub.designation === 'counselor') {
        desks.push(govTr.permApproveReports || 'Academic & Daily Reports');
      }
    }
    return desks.length > 0 ? desks : ['Read-Only Workspace'];
  };

  const liveActiveSubAdmins = useMemo(() => {
    const combined: SubAdminUser[] = [...(Array.isArray(subAdmins) ? subAdmins : [])];

    const seenIds = new Set<string>();
    const seenEmails = new Set<string>();
    const result: SubAdminUser[] = [];

    for (const sub of combined) {
      if (!sub || !sub.id) continue;
      if (isRootSuperAdminRecord(sub)) continue;
      if (sub.status && sub.status !== 'active' && sub.id !== simulatedSubAdminId) continue;

      const emailKey = (sub.email || '').trim().toLowerCase();
      if (seenIds.has(sub.id)) continue;
      if (emailKey && seenEmails.has(emailKey)) continue;

      seenIds.add(sub.id);
      if (emailKey) seenEmails.add(emailKey);
      result.push(sub);
    }

    return result;
  }, [subAdmins, currentUser.email, currentUser.adminDesignation, simulatedSubAdminId]);

  const activeSubAdmin = simulatedSubAdminId 
    ? (liveActiveSubAdmins.find(s => s.id === simulatedSubAdminId) || subAdmins.find(s => s.id === simulatedSubAdminId && !isRootSuperAdminRecord(s)) || null)
    : null;

  const effectiveUser = activeSubAdmin 
    ? {
        ...currentUser,
        id: activeSubAdmin.id,
        name: activeSubAdmin.name,
        email: activeSubAdmin.email,
        adminDesignation: activeSubAdmin.designation,
        permissions: activeSubAdmin.permissions,
      }
    : currentUser;

  const currentDesignation = effectiveUser.adminDesignation || 'super_admin';
  const effectivePermissions = effectiveUser.permissions;
  const hasExplicitPermissions = Boolean(activeSubAdmin?.permissions || currentUser.permissions);
  const isSuperAdmin = !activeSubAdmin
    ? currentDesignation === 'super_admin'
    : Boolean(
        activeSubAdmin.designation === 'super_admin' &&
          effectivePermissions?.canVerifyPayments &&
          effectivePermissions?.canVerifyTutors &&
          effectivePermissions?.canPostJobs &&
          effectivePermissions?.canApproveReports &&
          effectivePermissions?.canManageApplications &&
          effectivePermissions?.canAssignRoles
      );

  // Sub-admin action permission flags scoped dynamically to effectiveUser (selected Sub-Admin or signed-in user)
  const canVerifyPayments = isSuperAdmin || (hasExplicitPermissions ? Boolean(effectivePermissions?.canVerifyPayments) : currentDesignation === 'finance_officer');
  const canVerifyTutors = isSuperAdmin || (hasExplicitPermissions ? Boolean(effectivePermissions?.canVerifyTutors) : (currentDesignation === 'academic_coordinator' || currentDesignation === 'operations_manager'));
  const canPostJobs = isSuperAdmin || (hasExplicitPermissions ? Boolean(effectivePermissions?.canPostJobs) : (currentDesignation === 'academic_coordinator' || currentDesignation === 'operations_manager'));
  const canManageJobs = isSuperAdmin || canPostJobs || (hasExplicitPermissions ? Boolean(effectivePermissions?.canManageApplications) : (currentDesignation === 'academic_coordinator' || currentDesignation === 'operations_manager'));
  const canApproveReports = isSuperAdmin || (hasExplicitPermissions ? Boolean(effectivePermissions?.canApproveReports) : (currentDesignation === 'academic_coordinator' || currentDesignation === 'counselor'));
  const canManageApplications = isSuperAdmin || (hasExplicitPermissions ? Boolean(effectivePermissions?.canManageApplications) : (currentDesignation === 'academic_coordinator' || currentDesignation === 'operations_manager'));
  const canAssignRoles = isSuperAdmin || Boolean(effectivePermissions?.canAssignRoles);

  // Sub-admin view classification: dynamically scoped to the selected Sub-Admin's exact permission set
  const canViewParentDesk = isSuperAdmin || canVerifyPayments || canApproveReports || canManageApplications;
  const canViewTutorDesk = isSuperAdmin || canVerifyTutors || canManageApplications;
  const canViewParentRequests = isSuperAdmin || canManageApplications || canPostJobs || canApproveReports;
  const canViewResignedTutors = isSuperAdmin || canVerifyTutors || canManageApplications;
  const canViewPayments = isSuperAdmin || canVerifyPayments;
  const canViewMembership = isSuperAdmin || canVerifyTutors || canVerifyPayments;
  const canViewServiceFees = isSuperAdmin || canVerifyPayments;
  const canViewReports = isSuperAdmin || canApproveReports;
  const canViewDailyReports = isSuperAdmin || canApproveReports;
  const canViewInquiries = isSuperAdmin || canApproveReports || canManageApplications;
  const canViewJobs = isSuperAdmin || canPostJobs || canManageApplications;
  const canViewPayouts = isSuperAdmin || canVerifyPayments;
  const canViewRoles = isSuperAdmin || canAssignRoles;
  const canViewAuditBackup = isSuperAdmin || canAssignRoles;

  // Compute allowed tabs based on classified role permissions
  const allowedTabs: Array<'parent_desk' | 'tutor_desk' | 'parent_requests' | 'resigned_tutors' | 'payments' | 'membership' | 'service fees' | 'reports' | 'daily_reports' | 'inquiries' | 'jobs' | 'payouts' | 'roles' | 'audit_backup'> = useMemo(() => {
    const tabs: Array<'parent_desk' | 'tutor_desk' | 'parent_requests' | 'resigned_tutors' | 'payments' | 'membership' | 'service fees' | 'reports' | 'daily_reports' | 'inquiries' | 'jobs' | 'payouts' | 'roles' | 'audit_backup'> = [];
    if (canViewParentDesk) tabs.push('parent_desk');
    if (canViewTutorDesk) tabs.push('tutor_desk');
    if (canViewParentRequests) tabs.push('parent_requests');
    if (canViewResignedTutors) tabs.push('resigned_tutors');
    if (canViewPayments) tabs.push('payments');
    if (canViewMembership) tabs.push('membership');
    if (canViewServiceFees) tabs.push('service fees');
    if (canViewReports) tabs.push('reports');
    if (canViewDailyReports) tabs.push('daily_reports');
    if (canViewInquiries) tabs.push('inquiries');
    if (canViewJobs) tabs.push('jobs');
    if (canViewPayouts) tabs.push('payouts');
    if (canViewRoles) tabs.push('roles');
    if (canViewAuditBackup) tabs.push('audit_backup');
    if (tabs.length === 0) tabs.push('parent_desk');
    return tabs;
  }, [canViewParentDesk, canViewTutorDesk, canViewParentRequests, canViewResignedTutors, canViewPayments, canViewMembership, canViewServiceFees, canViewReports, canViewDailyReports, canViewInquiries, canViewJobs, canViewPayouts, canViewRoles, canViewAuditBackup]);

  const defaultTab = allowedTabs[0] || 'parent_desk';

  const [activeTab, setActiveTab] = useState<'parent_desk' | 'tutor_desk' | 'parent_requests' | 'resigned_tutors' | 'payments' | 'membership' | 'service fees' | 'reports' | 'daily_reports' | 'inquiries' | 'jobs' | 'payouts' | 'roles' | 'audit_backup'>(defaultTab);
  const [searchTerm, setSearchTerm] = useState('');

  // Recovery, Audit Log & Version-Control Backup State (lazy-hydrated when audit_backup tab is opened)
  const [auditRevisions, setAuditRevisions] = useState<AuditRevisionEntry[]>([]);
  const [trashVaultItems, setTrashVaultItems] = useState<TrashedRecordItem[]>([]);
  const [auditSubView, setAuditSubView] = useState<'commits' | 'trash'>('commits');
  const [auditFilterType, setAuditFilterType] = useState<string>('ALL');
  const [selectedAuditDiff, setSelectedAuditDiff] = useState<AuditRevisionEntry | null>(null);

  const refreshAuditLogs = () => {
    setAuditRevisions(getAuditRevisionLog());
    setTrashVaultItems(getTrashVaultItems());
  };

  React.useEffect(() => {
    syncManager.pullUnifiedStateFromServer(true);
    if (activeTab !== 'audit_backup') return;
    refreshAuditLogs();
    syncAuditLogFromWordPress().then((synced) => {
      if (synced && synced.length > 0) {
        setAuditRevisions(synced);
      }
    });
  }, [activeTab]);

  // Daily Tutor Attendance & Session Reports (Requirement 6)
  const deskT = getDeskLocalization(language);
  const [dailyReports, setDailyReports] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('ador_daily_attendance_logs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((l: any) => l && l.id !== 'att-1' && l.id !== 'att-2');
        }
      }
    } catch (e) {}
    return [];
  });
  const [activeDailyScreenshot, setActiveDailyScreenshot] = useState<{ url: string; title: string; student: string } | null>(null);
  const [dailyStatusFilter, setDailyStatusFilter] = useState<'all' | 'pending' | 'verified'>('all');
  const [rejectAttendanceModalLog, setRejectAttendanceModalLog] = useState<any | null>(null);
  const [rejectionReasonText, setRejectionReasonText] = useState('');
  const [rawParentTutoringRequests, setParentTutoringRequests] = useState<any[]>(() => {
    try {
      const raw = localStorage.getItem('ador_parent_tutoring_requests');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [selectedEducatorByRequestId, setSelectedEducatorByRequestId] = useState<Record<string, string>>({});

  const [tutorResignations, setTutorResignations] = useState<any[]>(() => {
    try {
      const raw = localStorage.getItem('ador_tutor_resignations');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    const syncRequests = () => {
      try {
        const raw = localStorage.getItem('ador_parent_tutoring_requests');
        if (raw) {
          const parsed = JSON.parse(raw);
          setParentTutoringRequests((prev) => (JSON.stringify(prev) === raw ? prev : parsed));
        }
      } catch {}
      try {
        const rawRes = localStorage.getItem('ador_tutor_resignations');
        if (rawRes) {
          const parsedRes = JSON.parse(rawRes);
          setTutorResignations((prev) => (JSON.stringify(prev) === rawRes ? prev : parsedRes));
        }
      } catch {}
    };
    window.addEventListener('storage', syncRequests);
    window.addEventListener('ador_storage_updated', syncRequests);
    window.addEventListener('ador_resignations_updated', syncRequests);
    const un = syncManager.subscribe((ev) => {
      if (ev.key === 'ador_parent_tutoring_requests' && Array.isArray(ev.value)) {
        const nextJson = JSON.stringify(ev.value);
        setParentTutoringRequests((prev) => (JSON.stringify(prev) === nextJson ? prev : ev.value));
      } else if (ev.key === 'ador_tutor_resignations' && Array.isArray(ev.value)) {
        const nextJson = JSON.stringify(ev.value);
        setTutorResignations((prev) => (JSON.stringify(prev) === nextJson ? prev : ev.value));
      }
    });
    return () => {
      window.removeEventListener('storage', syncRequests);
      window.removeEventListener('ador_storage_updated', syncRequests);
      window.removeEventListener('ador_resignations_updated', syncRequests);
      un();
    };
  }, []);

  const handleAssignEducatorToRequest = async (reqId: string) => {
    const selectedTutorId = selectedEducatorByRequestId[reqId];
    if (!selectedTutorId) {
      showToast('error', 'Please select a vetted educator to assign to this parent request.', 'Educator Required');
      return;
    }
    const targetTutor = allTutorsList.find(t => String(t.id) === String(selectedTutorId));
    if (!targetTutor) {
      showToast('error', 'Selected educator could not be found in the roster.', 'Educator Not Found');
      return;
    }

    const nowTs = Date.now();
    const updated = parentTutoringRequests.map((r) => {
      if (r.id === reqId) {
        return {
          ...r,
          status: 'assigned',
          assignedTutorId: targetTutor.id,
          assignedTutorName: targetTutor.name,
          assignedTutorEmail: targetTutor.email || '',
          assignedTutorPhone: targetTutor.phone || '',
          assignedAt: new Date().toISOString().split('T')[0],
          updatedAt: nowTs,
        };
      }
      return r;
    });
    try {
      await syncManager.commitStateMutationToServer({ parentTutorRequests: updated });
      setParentTutoringRequests(updated);
      localStorage.setItem('ador_parent_tutoring_requests', JSON.stringify(updated));
      window.dispatchEvent(new Event('ador_storage_updated'));
      syncManager.broadcast('ador_parent_tutoring_requests', updated, false);
      showToast('success', `${targetTutor.name} has been assigned to this parent tutoring request!`, 'Educator Assigned');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save educator assignment to the database.', 'Database Save Failed');
    }
  };

  const handleDeleteParentRequest = async (reqId: string) => {
    try {
      await syncManager.deleteItemOnServer('parentTutorRequests', reqId);
      setParentTutoringRequests((prev) => {
        const updated = prev.filter((r) => r.id !== reqId);
        try {
          localStorage.setItem('ador_parent_tutoring_requests', JSON.stringify(updated));
          window.dispatchEvent(new Event('ador_storage_updated'));
          syncManager.broadcast('ador_parent_tutoring_requests', updated, false);
        } catch {}
        return updated;
      });
      showToast('info', 'Parent tutor request removed.', 'Request Deleted');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete parent request from the database.', 'Delete Failed');
    }
  };

  const handleAcknowledgeResignation = async (resId: string) => {
    const nowTs = Date.now();
    const updated = tutorResignations.map((r) => (r.id === resId ? { ...r, status: 'acknowledged', updatedAt: nowTs } : r));
    try {
      await syncManager.commitStateMutationToServer({ tutorResignations: updated });
      setTutorResignations(updated);
      localStorage.setItem('ador_tutor_resignations', JSON.stringify(updated));
      window.dispatchEvent(new Event('ador_resignations_updated'));
      syncManager.broadcast('ador_tutor_resignations', updated, false);
      showToast('success', 'Tutor resignation acknowledged and logged.', 'Resignation Acknowledged');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to acknowledge resignation in the database.', 'Database Save Failed');
    }
  };

  const handleDeleteResignation = async (resId: string) => {
    try {
      await syncManager.deleteItemOnServer('tutorResignations', resId);
      setTutorResignations((prev) => {
        const updated = prev.filter((r) => r.id !== resId);
        try {
          localStorage.setItem('ador_tutor_resignations', JSON.stringify(updated));
          window.dispatchEvent(new Event('ador_resignations_updated'));
          syncManager.broadcast('ador_tutor_resignations', updated, false);
        } catch {}
        return updated;
      });
      showToast('info', 'Resignation record removed.', 'Record Deleted');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete resignation record from the database.', 'Delete Failed');
    }
  };

  // Candidate Tutor Dossier & Verification Documents Review Modal
  const [selectedTutorDossier, setSelectedTutorDossier] = useState<{ tutor: TutorProfile; reg?: TutorRegistration21 } | null>(null);
  const [selectedParentDossier, setSelectedParentDossier] = useState<any | null>(null);
  const [activeDocumentPreview, setActiveDocumentPreview] = useState<{
    title: string;
    url: string;
    docType?: string;
    tutorId?: string;
    tutorEmail?: string;
    tutorName?: string;
    fileName?: string;
    mimeType?: string;
    fileSize?: number;
    docField?: 'highestTierDocUrl' | 'tempoUrl' | 'transcriptUrl' | 'entranceExamUrl' | 'cvResumeUrl' | 'nationalIdUrl' | 'universityStudentIdUrl';
  } | null>(null);
  const [confirmDeleteTutorDoc, setConfirmDeleteTutorDoc] = useState<{
    tutorId: string;
    field: 'highestTierDocUrl' | 'tempoUrl' | 'transcriptUrl' | 'entranceExamUrl' | 'cvResumeUrl' | 'nationalIdUrl' | 'universityStudentIdUrl';
    label: string;
  } | null>(null);
  const [vaultVersion, setVaultVersion] = useState<number>(0);

  // Instant Optimistic UI State Maps for Zero-Refresh Reactive Admin Desks
  const [optimisticParentStatus, setOptimisticParentStatus] = useState<Record<string, 'verified' | 'declined' | 'pending'>>({});
  const [optimisticTutorStatus, setOptimisticTutorStatus] = useState<Record<string, 'verified' | 'declined' | 'unpaid' | 'pending_verification' | 'approved_pending_fee'>>({});
  const [optimisticPaymentStatus, setOptimisticPaymentStatus] = useState<Record<string, 'approved' | 'rejected' | 'pending'>>({});
  const [optimisticServiceFeeStatus, setOptimisticServiceFeeStatus] = useState<Record<string, 'approved' | 'rejected' | 'pending_verification' | 'unpaid'>>({});
  const [optimisticAppStatus, setOptimisticAppStatus] = useState<Record<string, 'approved' | 'declined' | 'pending'>>({});
  const [optimisticReportStatus, setOptimisticReportStatus] = useState<Record<string, { status: 'approved_for_parent' | 'rejected' | 'pending_admin'; adminDeclineFeedback?: string }>>({});

  // Clear local optimistic overrides whenever authoritative props update from the backend server
  React.useEffect(() => {
    setOptimisticParentStatus({});
  }, [parentRegistrationsProp]);

  React.useEffect(() => {
    setOptimisticTutorStatus({});
    setDocUrlOverrides({});
    safeStorage.removeItem('ador_doc_url_overrides');
  }, [tutors, tutorRegistrationsProp]);

  React.useEffect(() => {
    setOptimisticPaymentStatus({});
  }, [paymentsProp]);

  React.useEffect(() => {
    setOptimisticAppStatus({});
    setOptimisticServiceFeeStatus({});
  }, [applicationsProp]);

  React.useEffect(() => {
    setOptimisticReportStatus({});
  }, [reportsProp]);

  const payments = useMemo(
    () =>
      paymentsProp.map((p) => {
        const opt = optimisticPaymentStatus[p.id];
        return opt ? { ...p, status: opt } : p;
      }),
    [paymentsProp, optimisticPaymentStatus]
  );

  const applications = useMemo(
    () =>
      applicationsProp.map((a) => {
        const optStatus = optimisticAppStatus[a.id];
        const optComm = optimisticServiceFeeStatus[a.id];
        if (!optStatus && !optComm) return a;
        return {
          ...a,
          ...(optStatus ? { status: optStatus } : {}),
          ...(optComm ? { serviceFeeStatus: optComm } : {}),
        };
      }),
    [applicationsProp, optimisticAppStatus, optimisticServiceFeeStatus]
  );

  const [selectedDispatchParentByReportId, setSelectedDispatchParentByReportId] = useState<Record<string, string>>({});
  const [optimisticReportTargetParent, setOptimisticReportTargetParent] = useState<
    Record<string, { targetParentId: string; targetParentName: string; parentEmail?: string }>
  >({});

  const reports = useMemo(
    () =>
      reportsProp.map((r) => {
        const opt = optimisticReportStatus[r.id];
        const targetOpt = optimisticReportTargetParent[r.id];
        if (!opt && !targetOpt) return r;
        return {
          ...r,
          ...(opt ? { status: opt.status } : {}),
          ...(opt?.adminDeclineFeedback !== undefined ? { adminDeclineFeedback: opt.adminDeclineFeedback } : {}),
          ...(targetOpt
            ? {
                targetParentId: targetOpt.targetParentId,
                targetParentName: targetOpt.targetParentName,
                parentId: targetOpt.targetParentId,
                parentName: targetOpt.targetParentName,
                ...(targetOpt.parentEmail ? { parentEmail: targetOpt.parentEmail } : {}),
              }
            : {}),
        };
      }),
    [reportsProp, optimisticReportStatus, optimisticReportTargetParent]
  );

  const [tutorStorageSyncTick, setTutorStorageSyncTick] = useState(0);

  React.useEffect(() => {
    syncManager.pullUnifiedStateFromServer(true);
    const syncRegistrations = () => {
      hydrateVaultCache()
        .then(() => {
          setVaultVersion((v) => v + 1);
        })
        .catch(() => {});
      setTutorStorageSyncTick((v) => v + 1);
    };
    const handleVaultEvent = () => {
      setVaultVersion((v) => v + 1);
      setTutorStorageSyncTick((v) => v + 1);
    };
    syncRegistrations();
    window.addEventListener('storage', syncRegistrations);
    window.addEventListener('ador_storage_updated', syncRegistrations);
    window.addEventListener('ador_vault_hydrated', handleVaultEvent);
    window.addEventListener('ador_vault_updated', handleVaultEvent);
    const unsub = syncManager.subscribe((ev) => {
      if (
        ev.key === 'ador_tutors' ||
        ev.key === 'ador_tutor_registrations' ||
        ev.key === 'ador_pending_registrations_v1'
      ) {
        setTutorStorageSyncTick((v) => v + 1);
      }
    });
    return () => {
      window.removeEventListener('storage', syncRegistrations);
      window.removeEventListener('ador_storage_updated', syncRegistrations);
      window.removeEventListener('ador_vault_hydrated', handleVaultEvent);
      window.removeEventListener('ador_vault_updated', handleVaultEvent);
      unsub();
    };
  }, [tutors.length, tutorRegistrationsProp.length, parentRegistrationsProp.length]);

  React.useEffect(() => {
    if (activeTab === 'tutor_desk') {
      syncManager.pullUnifiedStateFromServer(true).catch(() => {});
      setTutorStorageSyncTick((v) => v + 1);
    }
  }, [activeTab]);

  // Hydrate Registered Parents & Registered Tutors directly from authoritative synchronized props
  const parentRegistrations = useMemo(() => {
    const map = new Map<string, any>();
    for (const p of parentRegistrationsProp) {
      if (p && p.id) map.set(p.id, p);
    }
    const computeRecTs = (rec: any): number => {
      if (!rec) return 0;
      const cAt = Number(rec.createdAt || 0);
      const uAt = Number(rec.updatedAt || 0);
      let sAt = 0;
      const subStr = rec.submittedAt || rec.registrationDate;
      if (typeof subStr === 'string' && subStr) {
        const parsed = Date.parse(subStr);
        if (!Number.isNaN(parsed)) sAt = parsed;
      }
      return Math.max(cAt, uAt, sAt);
    };
    return Array.from(map.values())
      .map((p) => {
        const opt = optimisticParentStatus[p.id];
        return opt ? { ...p, status: opt } : p;
      })
      .sort((a, b) => computeRecTs(b) - computeRecTs(a));
  }, [parentRegistrationsProp, vaultVersion, optimisticParentStatus]);

  const parentTutoringRequests = useMemo(() => {
    const reqMap = new Map<string, any>();
    if (Array.isArray(rawParentTutoringRequests)) {
      for (const r of rawParentTutoringRequests) {
        if (r && r.id) reqMap.set(String(r.id), r);
      }
    }
    for (const p of parentRegistrations) {
      if (!p || !p.id) continue;
      const pid = String(p.id);
      const synthId = `req-${pid}`;
      const pEmail = String(p.email || '').trim().toLowerCase();
      const alreadyExists = Array.from(reqMap.values()).some((ex) => {
        if (!ex) return false;
        const exId = String(ex.id || '');
        const exPid = String(ex.parentId || '');
        const exEm = String(ex.parentEmail || ex.email || '').trim().toLowerCase();
        return exId === synthId || exId === pid || exPid === pid || (pEmail && exEm === pEmail);
      });
      if (!alreadyExists) {
        const gradesJoined = Array.isArray(p.studentGradeLevel)
          ? p.studentGradeLevel.join(', ')
          : String(p.studentGradeLevel || 'Grade 8');
        const curriculumJoined = Array.isArray(p.tutorProgramSubscription)
          ? p.tutorProgramSubscription.join(', ')
          : String(p.curriculumTrack || 'National School');
        const scheduleJoined = `${(p.tutorDaysPerWeek || ['Monday', 'Wednesday', 'Friday']).join(', ')} (${(
          p.tutorPreferredTimeBlock || ['Afternoon']
        ).join(', ')})`;
        reqMap.set(synthId, {
          id: synthId,
          parentId: pid,
          parentName: p.parentFullName || p.name || 'Registered Parent',
          parentEmail: p.email || '',
          parentPhone: p.phoneNumber1 || p.phone || '',
          studentName: p.studentFullName || 'Student',
          grade: gradesJoined,
          gradeLevel: gradesJoined,
          subjects: p.requestedSubjects || 'Core Academic Subjects',
          curriculum: curriculumJoined,
          location: `${p.subcity || 'Addis Ababa'}${p.specificArea ? `, ${p.specificArea}` : ''}`,
          landmark: p.landmark || '',
          schedule: scheduleJoined,
          preferredSchedule: scheduleJoined,
          notes: p.additionalNotes || '',
          status: p.status || 'PENDING_VERIFICATION',
          submittedAt: p.submittedAt || p.registrationDate || '',
          createdAt: p.createdAt || p.updatedAt || 0,
          updatedAt: p.updatedAt || p.createdAt || 0,
        });
      }
    }
    const computeReqTs = (rec: any): number => {
      if (!rec) return 0;
      const cAt = Number(rec.createdAt || 0);
      const uAt = Number(rec.updatedAt || 0);
      let sAt = 0;
      if (typeof rec.submittedAt === 'string' && rec.submittedAt) {
        const parsed = Date.parse(rec.submittedAt);
        if (!Number.isNaN(parsed)) sAt = parsed;
      }
      return Math.max(cAt, uAt, sAt);
    };
    return Array.from(reqMap.values()).sort((a, b) => computeReqTs(b) - computeReqTs(a));
  }, [rawParentTutoringRequests, parentRegistrations]);

  const isSyntheticMetaName = (candidateName: string | undefined, ownerId: string | undefined, field: string): boolean => {
    if (!candidateName || !candidateName.trim()) return true;
    const clean = candidateName.trim();
    if (clean === field || clean === `${field}.pdf`) return true;
    if (ownerId && clean.toLowerCase() === `${ownerId.toLowerCase()}_${field.toLowerCase()}.pdf`) return true;
    if (new RegExp(`_${field}\\.(pdf|png|jpe?g|webp)$`, 'i').test(clean) && /^(tutor-|reg-|utut-|record_)/i.test(clean)) {
      return true;
    }
    return false;
  };

  const mergeTutorDocumentRecords = (older: any, newer: any, recordId: string) => {
    const merged = { ...older, ...newer, id: recordId };
    const docFields = [
      'highestTierDocUrl',
      'tempoUrl',
      'transcriptUrl',
      'entranceExamUrl',
      'cvResumeUrl',
      'nationalIdUrl',
      'universityStudentIdUrl',
      'membershipReceiptUrl',
    ];
    const olderDel = older?.deletedDocFields && typeof older.deletedDocFields === 'object' ? older.deletedDocFields : {};
    const newerDel = newer?.deletedDocFields && typeof newer.deletedDocFields === 'object' ? newer.deletedDocFields : {};
    const mergedDel: Record<string, boolean> = { ...olderDel, ...newerDel };
    merged.deletedDocFields = mergedDel;

    const isGenuineNonVaultUrl = (u: any): u is string =>
      typeof u === 'string' &&
      u.trim() !== '' &&
      !u.trim().startsWith('vault://') &&
      !u.trim().startsWith('data:image/svg+xml') &&
      isValidStoredDataUrl(u.trim());

    // Preserve real tutor profile photo across merges (never let compacted vault:// or empty strings overwrite real URLs)
    const extractedPhotoSlot = extractTutorDocumentSlotFromSources({
      sources: [newer, older],
      field: 'profilePhotoUrl',
      urlAliases: ['profilePhotoUrl', 'profilePictureUrl', 'avatarUrl'],
    });
    const photoCandidates = [
      newer?.profilePhotoUrl,
      newer?.profilePictureUrl,
      newer?.avatarUrl,
      older?.profilePhotoUrl,
      older?.profilePictureUrl,
      older?.avatarUrl,
      ...extractedPhotoSlot.urls,
    ];
    const bestPhoto =
      photoCandidates.find(isGenuineNonVaultUrl) ||
      getCachedVaultRecord(recordId, 'profilePhotoUrl', newer?.email || older?.email)?.dataUrl ||
      getCachedVaultRecord(recordId, 'profilePictureUrl', newer?.email || older?.email)?.dataUrl ||
      getCachedVaultRecord(recordId, 'avatarUrl', newer?.email || older?.email)?.dataUrl ||
      '';
    if (bestPhoto && !bestPhoto.startsWith('vault://') && !bestPhoto.startsWith('data:image/svg+xml')) {
      merged.profilePhotoUrl = bestPhoto;
      merged.profilePictureUrl = bestPhoto;
      merged.avatarUrl = bestPhoto;
    }

    const olderMeta = older?.documentMeta && typeof older.documentMeta === 'object' ? older.documentMeta : {};
    const newerMeta = newer?.documentMeta && typeof newer.documentMeta === 'object' ? newer.documentMeta : {};
    const mergedMeta: Record<string, any> = { ...olderMeta, ...newerMeta };

    for (const f of docFields) {
      if (mergedDel[f] === true) {
        merged[f] = '';
        delete mergedMeta[f];
        continue;
      }
      const extractedSlot = extractTutorDocumentSlotFromSources({
        sources: [newer, older],
        field: f,
      });
      const candidates = [
        newer?.[f],
        ...extractedSlot.urls,
        older?.[f],
      ];
      const bestReal = candidates.find(isGenuineNonVaultUrl) || pickBestDocumentUrl(...candidates);
      const cleanBest = bestReal && !bestReal.startsWith('vault://') ? bestReal : '';
      if (cleanBest) {
        merged[f] = cleanBest;
        const existingMeta = mergedMeta[f] || {};
        mergedMeta[f] = {
          ...existingMeta,
          url: cleanBest,
          name:
            existingMeta.name ||
            extractedSlot.names.find((n) => !isSyntheticMetaName(n, recordId, f)) ||
            extractedSlot.names[0] ||
            `${f}.pdf`,
          ...(extractedSlot.type && !existingMeta.type ? { type: extractedSlot.type } : {}),
          ...(extractedSlot.size && !existingMeta.size ? { size: extractedSlot.size } : {}),
        };
      }
    }

    for (const f of Object.keys(mergedMeta)) {
      if (mergedDel[f] === true) {
        delete mergedMeta[f];
        continue;
      }
      const oEntry = olderMeta[f];
      const nEntry = newerMeta[f];
      if (oEntry && nEntry) {
        const nName = nEntry.originalName || nEntry.fileName || nEntry.name;
        const oName = oEntry.originalName || oEntry.fileName || oEntry.name;
        const preferOlderName =
          isSyntheticMetaName(nName, recordId, f) && !isSyntheticMetaName(oName, recordId, f);
        mergedMeta[f] = {
          ...oEntry,
          ...nEntry,
          name: preferOlderName ? oName : nName || oName,
        };
      }
    }
    merged.documentMeta = mergedMeta;
    merged.documents = normalizeAndUpsertTutorDocumentsArray(merged);
    return merged;
  };

  const tutorRegistrations = useMemo(() => {
    let deletedMap: Record<string, number> = {};
    try {
      const rawDel = safeStorage.getItem('ador_deleted_ids');
      if (rawDel) {
        const parsedDel = JSON.parse(rawDel);
        if (parsedDel && typeof parsedDel === 'object' && !Array.isArray(parsedDel)) {
          deletedMap = parsedDel;
        }
      }
    } catch {}
    const isRecordDeleted = (rec: any): boolean => {
      if (!rec || !rec.id) return true;
      const delTs = Number(deletedMap[String(rec.id)] || 0);
      if (!delTs) return false;
      const recTs = Number(rec.restoredAt || rec.updatedAt || rec.createdAt || 0);
      return recTs <= delTs;
    };

    const map = new Map<string, TutorRegistration21>();
    const addRegCandidate = (r: any) => {
      if (!r || !r.id || isRecordDeleted(r)) return;
      if (r.role === 'parent' || r.parentFullName !== undefined) return;
      const cleanEmail = String(r.email || '').trim().toLowerCase();
      let existingKey = String(r.id);
      if (cleanEmail) {
        for (const [k, v] of map.entries()) {
          if (String(v.email || '').trim().toLowerCase() === cleanEmail) {
            existingKey = k;
            break;
          }
        }
      }
      const prev = map.get(existingKey);
      if (!prev) {
        map.set(existingKey, {
          ...r,
          id: existingKey,
          fullName: r.fullName || r.name || 'Registered Tutor',
          phoneNumber: r.phoneNumber || r.phone || '',
        } as TutorRegistration21);
      } else {
        const prevTs = Number((prev as any).updatedAt || (prev as any).createdAt || 0);
        const nextTs = Number(r.updatedAt || r.createdAt || 0);
        const merged =
          nextTs > prevTs
            ? mergeTutorDocumentRecords(prev, r, existingKey)
            : mergeTutorDocumentRecords(r, prev, existingKey);
        merged.fullName = merged.fullName || (merged as any).name || 'Registered Tutor';
        merged.phoneNumber = merged.phoneNumber || (merged as any).phone || '';
        map.set(existingKey, merged as TutorRegistration21);
      }
    };

    for (const r of tutorRegistrationsProp) {
      addRegCandidate(r);
    }
    try {
      const rawRegs = safeStorage.getItem('ador_tutor_registrations');
      if (rawRegs) {
        const parsedRegs = JSON.parse(rawRegs);
        if (Array.isArray(parsedRegs)) {
          for (const r of parsedRegs) addRegCandidate(r);
        }
      }
    } catch {}
    try {
      const pendingRegs = getStoredRegistrations();
      if (Array.isArray(pendingRegs)) {
        for (const r of pendingRegs) {
          if (r && (r.role === 'tutor' || r.qualificationTier !== undefined || r.tutorTeachingPreferences !== undefined)) {
            addRegCandidate(r);
          }
        }
      }
    } catch {}

    return Array.from(map.values()).map((r) => {
      const opt = optimisticTutorStatus[r.id];
      if (!opt) return r;
      const mappedStatus =
        opt === 'verified' ? 'approved' : opt === 'declined' ? 'declined' : 'pending_review';
      return { ...r, status: mappedStatus as any };
    });
  }, [tutorRegistrationsProp, vaultVersion, optimisticTutorStatus, tutorStorageSyncTick]);

  // Admin Document CRUD State (Rename, Replace, Delete, Download)
  const [customDocTitles, setCustomDocTitles] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ador_custom_doc_titles');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [renamingDocKey, setRenamingDocKey] = useState<string | null>(null);
  const [renameDocInput, setRenameDocInput] = useState<string>('');
  const [docUrlOverrides, setDocUrlOverrides] = useState<Record<string, string | null>>(() => {
    try {
      const saved = safeStorage.getItem('ador_doc_url_overrides');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [docMetaOverrides, setDocMetaOverrides] = useState<
    Record<string, { name: string; size?: number; type?: string; uploadedAt?: string; sha256Hash?: string }>
  >(() => {
    try {
      const saved = safeStorage.getItem('ador_doc_meta_overrides');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Admin Custom Addendum Documents per Tutor (Create / Upload new administrative addendums or signed agreements)
  const [adminAddendumDocs, setAdminAddendumDocs] = useState<Record<string, Array<{ id: string; title: string; url: string; uploadedAt: string }>>>(() => {
    try {
      const saved = localStorage.getItem('ador_admin_tutor_addendums');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleUploadAdminAddendum = async (
    tutorId: string,
    tutorName: string,
    file: File,
    inputEl?: HTMLInputElement | null
  ) => {
    const pdfCheck = validateStrictPdfFile(file);
    if (!pdfCheck.isValid) {
      if (inputEl) inputEl.value = '';
      showToast('error', pdfCheck.error || STRICT_PDF_ONLY_ERROR_MSG, 'PDF Required');
      return;
    }

    const matchedTutor = tutors.find((t) => t.id === tutorId) || tutorRegistrations.find((r) => r.id === tutorId);
    const sha256Hash = await computeFileSha256Hash(file);
    const dupCheck = checkDocumentDuplicateSecurity({
      sha256Hash,
      currentTutorId: tutorId,
      currentTutorEmail: matchedTutor?.email,
      currentDocField: `addendum_${Date.now()}`,
    });
    if (dupCheck.isDuplicate) {
      if (inputEl) inputEl.value = '';
      showToast('error', dupCheck.errorMessage || 'Duplicate PDF detected.', 'Duplicate Document Blocked');
      return;
    }

    try {
      const uploadedResult = await uploadBinaryFileToServer(file, file.name, {
        category: 'adminAddendum',
      });
      const persistedUrl = uploadedResult.url;
      if (!persistedUrl) return;
      const newDoc = {
        id: 'addendum-' + Date.now(),
        title: file.name || 'Administrative Addendum.pdf',
        url: persistedUrl,
        uploadedAt: new Date().toISOString().split('T')[0],
      };
      const prevList = adminAddendumDocs[tutorId] || [];
      const nextMap = { ...adminAddendumDocs, [tutorId]: [newDoc, ...prevList] };
      setAdminAddendumDocs(nextMap);
      safeStorage.setItem('ador_admin_tutor_addendums', JSON.stringify(nextMap));

      recordAuditMutation({
        authorId: effectiveUser.id || 'admin-1',
        authorName: effectiveUser.name || 'Super Admin',
        authorRole: currentDesignation,
        actionType: 'FILE_REPLACE',
        entityType: 'file',
        entityId: `${tutorId}_${newDoc.id}`,
        entityLabel: `${tutorName} — ${newDoc.title}`,
        summary: `Uploaded administrative addendum "${file.name}" to ${tutorName}'s dossier`,
        previousState: null,
        newState: { tutorId, tutorName, docId: newDoc.id, title: newDoc.title, uploadedAt: newDoc.uploadedAt },
      });
      refreshAuditLogs();
      showToast('success', `Administrative addendum "${file.name}" added to ${tutorName}'s file repository.`, 'Addendum Uploaded');
    } catch (err: any) {
      if (inputEl) inputEl.value = '';
      showToast('error', err?.message || STRICT_PDF_ONLY_ERROR_MSG, 'Upload Error');
    }
  };

  const handleReplaceAdminAddendum = async (
    tutorId: string,
    tutorName: string,
    docId: string,
    file: File,
    inputEl?: HTMLInputElement | null
  ) => {
    const isImageFile = Boolean(file.type && file.type.toLowerCase().startsWith('image/')) || /\.(png|jpe?g|webp|gif)$/i.test(file.name);
    if (!isImageFile) {
      const pdfCheck = validateStrictPdfFile(file);
      if (!pdfCheck.isValid) {
        if (inputEl) inputEl.value = '';
        showToast('error', pdfCheck.error || STRICT_PDF_ONLY_ERROR_MSG, 'Invalid Document File');
        return;
      }
    }
    const prevList = adminAddendumDocs[tutorId] || [];
    const targetDoc = prevList.find((d) => d.id === docId) || null;
    try {
      const uploadedResult = await uploadBinaryFileToServer(file, file.name, {
        previousUrl: targetDoc?.url || undefined,
        category: 'adminAddendum',
      });
      const persistedUrl = uploadedResult.url;
      if (!persistedUrl) return;
      if (targetDoc?.url && targetDoc.url !== persistedUrl) {
        deleteFileFromServer({ fileUrl: targetDoc.url, tutorId, field: 'adminAddendum' }).catch(() => {});
      }
      const updatedDoc = {
        id: docId,
        title: file.name || targetDoc?.title || 'Administrative Addendum.pdf',
        url: persistedUrl,
        uploadedAt: new Date().toISOString().split('T')[0],
      };
      const nextList = prevList.map((d) => (d.id === docId ? updatedDoc : d));
      const nextMap = { ...adminAddendumDocs, [tutorId]: nextList };
      setAdminAddendumDocs(nextMap);
      safeStorage.setItem('ador_admin_tutor_addendums', JSON.stringify(nextMap));
      recordAuditMutation({
        authorId: effectiveUser.id || 'admin-1',
        authorName: effectiveUser.name || 'Super Admin',
        authorRole: currentDesignation,
        actionType: 'FILE_REPLACE',
        entityType: 'file',
        entityId: `${tutorId}_${docId}`,
        entityLabel: `${tutorName} — ${updatedDoc.title}`,
        summary: `Replaced administrative addendum with "${updatedDoc.title}" in ${tutorName}'s dossier`,
        previousState: targetDoc,
        newState: updatedDoc,
      });
      refreshAuditLogs();
      if (inputEl) inputEl.value = '';
      showToast('success', `Replaced file with "${updatedDoc.title}".`, 'Document Replaced');
    } catch (err: any) {
      if (inputEl) inputEl.value = '';
      showToast('error', err?.message || STRICT_PDF_ONLY_ERROR_MSG, 'Replace Error');
    }
  };

  const handleDeleteAdminAddendum = (tutorId: string, tutorName: string, docId: string, docTitle: string) => {
    const prevList = adminAddendumDocs[tutorId] || [];
    const targetDoc = prevList.find(d => d.id === docId) || null;
    if (targetDoc?.url) {
      void deleteFileFromServer({
        fileUrl: targetDoc.url,
        tutorId,
        field: 'adminAddendum',
      });
    }
    const nextMap = { ...adminAddendumDocs, [tutorId]: prevList.filter(d => d.id !== docId) };
    setAdminAddendumDocs(nextMap);
    safeStorage.setItem('ador_admin_tutor_addendums', JSON.stringify(nextMap));

    recordAuditMutation({
      authorId: effectiveUser.id || 'admin-1',
      authorName: effectiveUser.name || 'Super Admin',
      authorRole: currentDesignation,
      actionType: 'FILE_DELETE',
      entityType: 'file',
      entityId: `${tutorId}_${docId}`,
      entityLabel: `${tutorName} — ${docTitle}`,
      summary: `Deleted administrative addendum "${docTitle}" from ${tutorName}'s dossier`,
      previousState: targetDoc,
      newState: null,
    });
    refreshAuditLogs();
    showToast('info', `Addendum "${docTitle}" removed and deleted from server storage.`, 'Addendum Deleted');
  };

  const handleSaveDocRename = (docKey: string) => {
    const trimmed = renameDocInput.trim();
    if (!trimmed) return;
    const prevTitle = customDocTitles[docKey] || docKey;
    const updated = { ...customDocTitles, [docKey]: trimmed };
    setCustomDocTitles(updated);
    safeStorage.setItem('ador_custom_doc_titles', JSON.stringify(updated));
    recordAuditMutation({
      authorId: effectiveUser.id || 'admin-1',
      authorName: effectiveUser.name || 'Super Admin',
      authorRole: currentDesignation,
      actionType: 'UPDATE',
      entityType: 'file',
      entityId: docKey,
      entityLabel: trimmed,
      summary: `Renamed document metadata from "${prevTitle}" to "${trimmed}"`,
      previousState: { docKey, title: prevTitle },
      newState: { docKey, title: trimmed },
    });
    refreshAuditLogs();
    setRenamingDocKey(null);
    setRenameDocInput('');
    showToast('success', 'Document title renamed and logged in version control.', 'Document Renamed');
  };

  const handleDownloadTutorDoc = (
    url: string,
    filename: string,
    context?: {
      tutorId?: string;
      tutorEmail?: string;
      tutorName?: string;
      docField?: string;
      docType?: string;
    }
  ) => {
    const cleanName = (filename || 'Uploaded_Document.pdf').replace(/[^a-zA-Z0-9_.-]/g, '_');
    downloadDocumentOrImageFile({
      url,
      fileName: cleanName,
      title: filename || context?.docType || 'Official Credential Document',
      holderName:
        context?.tutorName ||
        selectedTutorDossier?.tutor?.name ||
        activeDocumentPreview?.tutorName ||
        'Registered Educator',
      docType: context?.docType || activeDocumentPreview?.docType || 'Official Academic Credential',
      ownerId: context?.tutorId || selectedTutorDossier?.tutor?.id || activeDocumentPreview?.tutorId,
      docField: context?.docField || activeDocumentPreview?.docField,
      ownerEmail: context?.tutorEmail || selectedTutorDossier?.tutor?.email || activeDocumentPreview?.tutorEmail,
      preferPdf: !/\.(png|jpe?g|webp|gif)$/i.test(cleanName),
    })
      .then(() => {
        showToast('success', `Downloaded "${cleanName}" to your device.`, 'Download Complete');
      })
      .catch(() => {
        showToast('error', 'Unable to download document directly.', 'Download Error');
      });
  };

  const handleExportParentsCsv = () => {
    if (!parentRegistrations || parentRegistrations.length === 0) {
      showToast('error', 'No parent registration records available to export.');
      return;
    }
    const headers = [
      'ID',
      'Submitted Date',
      'Parent Full Name',
      'Student Full Name',
      'Email',
      'Phone Number 1',
      'Phone Number 2',
      'Telegram Username',
      'City',
      'Subcity',
      'Specific Area',
      'Landmark',
      'Grade Level',
      'Current School',
      'Requested Subjects',
      'Programs Subscribed / Selected Services',
      'Custom Language',
      'Special Needs Types',
      'Special Needs Custom Notes',
      'National Curriculum Grade',
      'Intl Curriculum Name',
      'Intl Curriculum Grade',
      'Exam Prep Grade',
      'Checkpoint Curriculum',
      'Days Per Week',
      'Time Block',
      'Hourly Subscription Tier',
      'Yearly Commitment',
      'Payment Method',
      'Transaction Reference',
      'Additional Notes',
      'Status'
    ];

    const escapeCsv = (val: any) => {
      if (val === null || val === undefined) return '""';
      const str = Array.isArray(val) ? val.join('; ') : String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = parentRegistrations.map((p: any) => [
      escapeCsv(p.id),
      escapeCsv(p.registrationDate || p.submittedAt || ''),
      escapeCsv(p.parentFullName),
      escapeCsv(p.studentFullName),
      escapeCsv(p.email),
      escapeCsv(p.phoneNumber1),
      escapeCsv(p.phoneNumber2 || ''),
      escapeCsv(p.telegramUsername || ''),
      escapeCsv(p.city || ''),
      escapeCsv(p.subcity || ''),
      escapeCsv(p.specificArea || ''),
      escapeCsv(p.landmark || ''),
      escapeCsv(p.studentGradeLevel),
      escapeCsv(p.studentCurrentSchool || ''),
      escapeCsv(p.requestedSubjects || ''),
      escapeCsv(p.selectedServices || p.tutorProgramSubscription || ''),
      escapeCsv(p.customLanguageText || ''),
      escapeCsv(Array.isArray(p.specialNeedsTypes) ? p.specialNeedsTypes : (p.specialNeedsTypes ? [p.specialNeedsTypes] : [])),
      escapeCsv(p.specialNeedsCustomText || ''),
      escapeCsv(p.nationalCurriculumGrade || ''),
      escapeCsv(p.intlCurriculumName || ''),
      escapeCsv(p.intlCurriculumGradeText || ''),
      escapeCsv(p.nationalExamGrade || ''),
      escapeCsv(p.checkpointIntlName || ''),
      escapeCsv(p.tutorDaysPerWeek || ''),
      escapeCsv(p.tutorPreferredTimeBlock || ''),
      escapeCsv(p.hourlySubscriptionTier || ''),
      escapeCsv(p.yearlyPlanCommitment || ''),
      escapeCsv(p.paymentMethod || ''),
      escapeCsv(p.transactionReference || ''),
      escapeCsv(p.additionalNotes || ''),
      escapeCsv(p.status || 'pending')
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Ador_Parent_Registrations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('success', 'Parent registrations exported successfully to CSV.');
  };

  const handleExportRequestsCsv = () => {
    if (!parentTutoringRequests || parentTutoringRequests.length === 0) {
      showToast('error', 'No parent tutoring requests available to export.');
      return;
    }
    const headers = [
      'Request ID',
      'Submitted Date',
      'Student Name',
      'Parent Name',
      'Parent Email',
      'Parent Phone',
      'Curriculum',
      'Grade Level',
      'Subjects',
      'Special Needs Types',
      'Special Needs Custom Notes',
      'Preferred Schedule',
      'Location',
      'Budget (ETB)',
      'Status',
      'Notes'
    ];
    const escapeCsv = (val: any) => {
      if (val === null || val === undefined) return '""';
      const str = Array.isArray(val) ? val.join('; ') : String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };
    const rows = parentTutoringRequests.map((r: any) => [
      escapeCsv(r.id),
      escapeCsv(r.submittedAt || ''),
      escapeCsv(r.studentName),
      escapeCsv(r.parentName),
      escapeCsv(r.parentEmail),
      escapeCsv(r.parentPhone || ''),
      escapeCsv(r.curriculum || ''),
      escapeCsv(r.grade || r.gradeLevel || ''),
      escapeCsv(r.subjects || ''),
      escapeCsv(Array.isArray(r.specialNeedsTypes) ? r.specialNeedsTypes : (r.specialNeedsTypes ? [r.specialNeedsTypes] : [])),
      escapeCsv(r.specialNeedsCustomText || ''),
      escapeCsv(r.preferredSchedule || r.schedule || ''),
      escapeCsv(r.location || ''),
      escapeCsv(r.budget || ''),
      escapeCsv(r.status || 'pending'),
      escapeCsv(r.notes || r.additionalNotes || '')
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(row => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Ador_Parent_Custom_Requests_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('success', 'Parent custom tutor requests exported successfully to CSV.');
  };

  const handleReplaceTutorDoc = async (
    tutorId: string,
    field: 'highestTierDocUrl' | 'tempoUrl' | 'transcriptUrl' | 'entranceExamUrl' | 'cvResumeUrl' | 'nationalIdUrl' | 'universityStudentIdUrl',
    file: File,
    inputEl?: HTMLInputElement | null
  ) => {
    const isImageFile = Boolean(file.type && file.type.toLowerCase().startsWith('image/')) || /\.(png|jpe?g|webp|gif)$/i.test(file.name);
    if (!isImageFile) {
      const pdfCheck = validateStrictPdfFile(file);
      if (!pdfCheck.isValid) {
        if (inputEl) inputEl.value = '';
        showToast('error', pdfCheck.error || STRICT_PDF_ONLY_ERROR_MSG, 'Invalid Document File');
        return;
      }
    }

    const matchedTutor =
      tutors.find((t) => t.id === tutorId) ||
      tutorRegistrations.find((r) => r.id === tutorId) ||
      tutorRegistrationsProp.find((r) => r.id === tutorId);
    const tutorEmail = matchedTutor?.email;
    const docKey = `${tutorId}_${field}`;
    const existingPrevSlot = extractTutorDocumentSlotFromSources({
      sources: [matchedTutor, selectedTutorDossier?.tutor, selectedTutorDossier?.reg],
      field,
    });
    const previousUrl =
      docUrlOverrides[docKey] ||
      existingPrevSlot.urls[0] ||
      '';

    const sha256Hash = await computeFileSha256Hash(file);
    if (!isImageFile) {
      const dupCheck = checkDocumentDuplicateSecurity({
        sha256Hash,
        currentTutorId: tutorId,
        currentTutorEmail: tutorEmail,
        currentDocField: field,
      });
      if (dupCheck.isDuplicate) {
        if (inputEl) inputEl.value = '';
        showToast('error', dupCheck.errorMessage || 'Duplicate PDF detected.', 'Duplicate Document Blocked');
        return;
      }
    }

    try {
      const uploadedRes = await uploadBinaryFileToServer(file, file.name, {
        previousUrl: previousUrl || undefined,
        category: field,
      });

      let persistedUrl = uploadedRes.url || '';
      if (!persistedUrl || persistedUrl.startsWith('blob:')) {
        const fileRecord = await readFileAsDataUrlRecord(file, {
          tutorId,
          tutorEmail,
          docField: field,
          enforcePdfOnly: !isImageFile,
        });
        persistedUrl = fileRecord.dataUrl ? await uploadDataUrlToServer(fileRecord.dataUrl, file.name) : '';
      }

      if (!persistedUrl || persistedUrl.startsWith('blob:')) {
        throw new Error('Failed to upload file to WordPress server storage.');
      }

      if (previousUrl && previousUrl !== persistedUrl && !previousUrl.startsWith('data:')) {
        deleteFileFromServer({ fileUrl: previousUrl }).catch(() => {});
      }

      const uploadedAtIso = new Date().toISOString();
      const resolvedMime = uploadedRes.mimeType || uploadedRes.type || file.type || (isImageFile ? 'image/jpeg' : 'application/pdf');
      const resolvedSize = uploadedRes.sizeBytes || uploadedRes.size || file.size || 0;
      const resolvedName = file.name || uploadedRes.originalName || uploadedRes.name || uploadedRes.fileName || `${field}.pdf`;
      const newMetaEntry = {
        name: resolvedName,
        url: persistedUrl,
        size: resolvedSize,
        type: resolvedMime,
        category: field,
        uploadedAt: uploadedAtIso,
        sha256Hash: uploadedRes.sha256Hash || sha256Hash,
      };

      const nextOverrides = { ...docUrlOverrides, [docKey]: persistedUrl };
      setDocUrlOverrides(nextOverrides);
      safeStorage.setItem('ador_doc_url_overrides', JSON.stringify(nextOverrides));

      const nextMetaOverrides = { ...docMetaOverrides, [docKey]: newMetaEntry };
      setDocMetaOverrides(nextMetaOverrides);
      safeStorage.setItem('ador_doc_meta_overrides', JSON.stringify(nextMetaOverrides));

      saveFileRecordToVault(
        tutorId,
        field,
        {
          name: resolvedName,
          size: resolvedSize,
          type: resolvedMime,
          dataUrl: persistedUrl,
          uploadedAt: uploadedAtIso,
          sha256Hash: uploadedRes.sha256Hash || sha256Hash,
          tutorId,
          tutorEmail,
          docField: field,
        },
        tutorEmail
      ).then(() => {
        setVaultVersion((v) => v + 1);
      });

      onUpdateTutorDocument?.(tutorId, field, persistedUrl);

      try {
        const nowTs = Date.now();
        const storedTutorsRaw = safeStorage.getItem('ador_tutors');
        const storedTutors = storedTutorsRaw ? JSON.parse(storedTutorsRaw) : [];
        const baseTutors =
          Array.isArray(tutors) && tutors.length > 0
            ? tutors
            : Array.isArray(storedTutors)
            ? storedTutors
            : [];
        let updatedTutors: any[] = [];
        if (Array.isArray(baseTutors)) {
          updatedTutors = baseTutors.map((t: any) =>
            t.id === tutorId || (tutorEmail && t.email?.toLowerCase() === tutorEmail.toLowerCase())
              ? {
                  ...t,
                  [field]: persistedUrl,
                  deletedDocFields: { ...(t.deletedDocFields || {}), [field]: false },
                  documentMeta: { ...(t.documentMeta || {}), [field]: newMetaEntry },
                  documents: normalizeAndUpsertTutorDocumentsArray(
                    {
                      ...t,
                      [field]: persistedUrl,
                      deletedDocFields: { ...(t.deletedDocFields || {}), [field]: false },
                      documentMeta: { ...(t.documentMeta || {}), [field]: newMetaEntry },
                    },
                    { field, entry: newMetaEntry }
                  ),
                  updatedAt: nowTs,
                }
              : t
          );
          safeStorage.setItem('ador_tutors', JSON.stringify(updatedTutors));
          syncManager.broadcast('ador_tutors', updatedTutors);
        }
        const baseRegs =
          Array.isArray(tutorRegistrations) && tutorRegistrations.length > 0
            ? tutorRegistrations
            : Array.isArray(tutorRegistrationsProp)
            ? tutorRegistrationsProp
            : [];
        let updatedRegs: any[] = [];
        if (Array.isArray(baseRegs)) {
          updatedRegs = baseRegs.map((r: any) =>
            r.id === tutorId || (tutorEmail && r.email?.toLowerCase() === tutorEmail.toLowerCase())
              ? {
                  ...r,
                  [field]: persistedUrl,
                  deletedDocFields: { ...(r.deletedDocFields || {}), [field]: false },
                  documentMeta: { ...(r.documentMeta || {}), [field]: newMetaEntry },
                  documents: normalizeAndUpsertTutorDocumentsArray(
                    {
                      ...r,
                      [field]: persistedUrl,
                      deletedDocFields: { ...(r.deletedDocFields || {}), [field]: false },
                      documentMeta: { ...(r.documentMeta || {}), [field]: newMetaEntry },
                    },
                    { field, entry: newMetaEntry }
                  ),
                  updatedAt: nowTs,
                }
              : r
          );
          safeStorage.setItem('ador_tutor_registrations', JSON.stringify(updatedRegs));
          syncManager.broadcast('ador_tutor_registrations', updatedRegs);
        }
        setTutorStorageSyncTick((v) => v + 1);
        syncManager
          .commitStateMutationToServer({
            ...(updatedTutors.length > 0 ? { tutors: updatedTutors } : {}),
            ...(updatedRegs.length > 0 ? { tutorRegistrations: updatedRegs } : {}),
          })
          .catch(() => {
            syncManager.flushNow().catch(() => {});
          });
      } catch {}

      recordAuditMutation({
        authorId: effectiveUser.id || 'admin-1',
        authorName: effectiveUser.name || 'Super Admin',
        authorRole: currentDesignation,
        actionType: 'FILE_REPLACE',
        entityType: 'file',
        entityId: docKey,
        entityLabel: `${tutorId} (${field})`,
        summary: `Replaced tutor document ${field} with "${resolvedName}"`,
        previousState: { tutorId, field, hadPreviousFile: Boolean(previousUrl) },
        newState: { tutorId, field, fileName: resolvedName, url: persistedUrl, updatedAt: uploadedAtIso },
      });
      refreshAuditLogs();

      setSelectedTutorDossier((prev) => {
        if (!prev || prev.tutor.id !== tutorId) return prev;
        const nextMeta = {
          ...(prev.tutor.documentMeta || {}),
          [field]: newMetaEntry,
        };
        const nextDel = { ...((prev.tutor as any).deletedDocFields || {}), [field]: false };
        return {
          tutor: {
            ...prev.tutor,
            [field]: persistedUrl,
            deletedDocFields: nextDel,
            documentMeta: nextMeta,
            documents: normalizeAndUpsertTutorDocumentsArray(
              { ...prev.tutor, [field]: persistedUrl, deletedDocFields: nextDel, documentMeta: nextMeta },
              { field, entry: newMetaEntry }
            ),
          } as any,
          reg: prev.reg
            ? ({
                ...prev.reg,
                [field]: persistedUrl,
                deletedDocFields: { ...((prev.reg as any).deletedDocFields || {}), [field]: false },
                documentMeta: nextMeta,
                documents: normalizeAndUpsertTutorDocumentsArray(
                  { ...prev.reg, [field]: persistedUrl, deletedDocFields: nextDel, documentMeta: nextMeta },
                  { field, entry: newMetaEntry }
                ),
              } as any)
            : undefined,
        };
      });
      setActiveDocumentPreview((prev) => {
        if (!prev || prev.tutorId !== tutorId || prev.docField !== field) return prev;
        return {
          ...prev,
          url: persistedUrl,
          fileName: resolvedName,
          mimeType: resolvedMime,
          fileSize: resolvedSize,
        };
      });
      if (inputEl) inputEl.value = '';
      showToast('success', `Document "${resolvedName}" uploaded, saved to WordPress storage, and synchronized across all devices.`, 'Document Saved');
    } catch (err: any) {
      if (inputEl) inputEl.value = '';
      showToast('error', err?.message || STRICT_PDF_ONLY_ERROR_MSG, 'Upload Error');
    }
  };

  const handleDeleteTutorDoc = (
    tutorId: string,
    field: 'highestTierDocUrl' | 'tempoUrl' | 'transcriptUrl' | 'entranceExamUrl' | 'cvResumeUrl' | 'nationalIdUrl' | 'universityStudentIdUrl',
    label: string
  ) => {
    const matchedTutor =
      tutors.find((t) => t.id === tutorId) ||
      tutorRegistrations.find((r) => r.id === tutorId) ||
      tutorRegistrationsProp.find((r) => r.id === tutorId);
    const tutorEmail = matchedTutor?.email;
    const docKey = `${tutorId}_${field}`;
    const existingPrevSlot = extractTutorDocumentSlotFromSources({
      sources: [matchedTutor, selectedTutorDossier?.tutor, selectedTutorDossier?.reg],
      field,
    });
    const prevUrl =
      docUrlOverrides[docKey] ??
      existingPrevSlot.urls[0] ??
      null;
    const nextOverrides = { ...docUrlOverrides, [docKey]: '' };
    setDocUrlOverrides(nextOverrides);
    safeStorage.setItem('ador_doc_url_overrides', JSON.stringify(nextOverrides));

    const nextMetaOverrides = { ...docMetaOverrides };
    delete nextMetaOverrides[docKey];
    setDocMetaOverrides(nextMetaOverrides);
    safeStorage.setItem('ador_doc_meta_overrides', JSON.stringify(nextMetaOverrides));

    setOptimisticTutorStatus((prev) => ({ ...prev, [tutorId]: 'pending_verification' }));

    // Delete physical file on WordPress server (wp_delete_file) and clear server database slot
    deleteFileFromServer({
      fileUrl: prevUrl,
      tutorId,
      tutorEmail,
      field,
    }).catch(() => {});

    deleteFileRecordFromVault(tutorId, field, tutorEmail).then(() => {
      setVaultVersion((v) => v + 1);
    });

    onUpdateTutorDocument?.(tutorId, field, undefined);

    try {
      const nowTs = Date.now();
      const storedTutorsRaw = safeStorage.getItem('ador_tutors');
      const storedTutors = storedTutorsRaw ? JSON.parse(storedTutorsRaw) : [];
      const baseTutors =
        Array.isArray(tutors) && tutors.length > 0
          ? tutors
          : Array.isArray(storedTutors)
          ? storedTutors
          : [];
      let updatedTutors: any[] = [];
      if (Array.isArray(baseTutors)) {
        updatedTutors = baseTutors.map((t: any) => {
          if (t.id === tutorId || (tutorEmail && t.email?.toLowerCase() === tutorEmail.toLowerCase())) {
            const nextMeta = { ...(t.documentMeta || {}) };
            delete nextMeta[field];
            const nextDel = { ...(t.deletedDocFields || {}), [field]: true };
            return {
              ...t,
              [field]: '',
              documentMeta: nextMeta,
              deletedDocFields: nextDel,
              documents: normalizeAndUpsertTutorDocumentsArray(
                { ...t, [field]: '', documentMeta: nextMeta, deletedDocFields: nextDel },
                { field, entry: null }
              ),
              accreditationStatus: 'pending',
              membershipStatus: 'pending_verification',
              updatedAt: nowTs,
            };
          }
          return t;
        });
        safeStorage.setItem('ador_tutors', JSON.stringify(updatedTutors));
        syncManager.broadcast('ador_tutors', updatedTutors);
      }
      const baseRegs =
        Array.isArray(tutorRegistrations) && tutorRegistrations.length > 0
          ? tutorRegistrations
          : Array.isArray(tutorRegistrationsProp)
          ? tutorRegistrationsProp
          : [];
      let updatedRegs: any[] = [];
      if (Array.isArray(baseRegs)) {
        updatedRegs = baseRegs.map((r: any) => {
          if (r.id === tutorId || (tutorEmail && r.email?.toLowerCase() === tutorEmail.toLowerCase())) {
            const nextMeta = { ...(r.documentMeta || {}) };
            delete nextMeta[field];
            const nextDel = { ...(r.deletedDocFields || {}), [field]: true };
            return {
              ...r,
              [field]: '',
              documentMeta: nextMeta,
              deletedDocFields: nextDel,
              documents: normalizeAndUpsertTutorDocumentsArray(
                { ...r, [field]: '', documentMeta: nextMeta, deletedDocFields: nextDel },
                { field, entry: null }
              ),
              status: 'pending_review',
              updatedAt: nowTs,
            };
          }
          return r;
        });
        safeStorage.setItem('ador_tutor_registrations', JSON.stringify(updatedRegs));
        syncManager.broadcast('ador_tutor_registrations', updatedRegs);
      }
      setTutorStorageSyncTick((v) => v + 1);
      syncManager
        .commitStateMutationToServer({
          ...(updatedTutors.length > 0 ? { tutors: updatedTutors } : {}),
          ...(updatedRegs.length > 0 ? { tutorRegistrations: updatedRegs } : {}),
        })
        .catch(() => {
          syncManager.flushNow().catch(() => {});
        });
    } catch {}

    recordAuditMutation({
      authorId: effectiveUser.id || 'admin-1',
      authorName: effectiveUser.name || 'Super Admin',
      authorRole: currentDesignation,
      actionType: 'FILE_DELETE',
      entityType: 'file',
      entityId: docKey,
      entityLabel: `${tutorId} — ${label}`,
      summary: `Invalidated and deleted tutor document "${label}" (${field}) from server storage and database`,
      previousState: { tutorId, field, label, url: prevUrl },
      newState: null,
    });
    refreshAuditLogs();

    setSelectedTutorDossier((prev) => {
      if (!prev || prev.tutor.id !== tutorId) return prev;
      const nextTutorMeta = { ...(prev.tutor.documentMeta || {}) };
      delete nextTutorMeta[field];
      const nextRegMeta = { ...(prev.reg?.documentMeta || {}) };
      delete nextRegMeta[field];
      const nextTutorDel = { ...((prev.tutor as any).deletedDocFields || {}), [field]: true };
      const nextRegDel = { ...((prev.reg as any)?.deletedDocFields || {}), [field]: true };
      return {
        tutor: {
          ...prev.tutor,
          [field]: undefined,
          documentMeta: nextTutorMeta,
          deletedDocFields: nextTutorDel,
          documents: normalizeAndUpsertTutorDocumentsArray(
            { ...prev.tutor, [field]: '', documentMeta: nextTutorMeta, deletedDocFields: nextTutorDel },
            { field, entry: null }
          ),
          accreditationStatus: 'pending',
          membershipStatus: 'pending_verification',
        } as any,
        reg: prev.reg
          ? ({
              ...prev.reg,
              [field]: undefined,
              documentMeta: nextRegMeta,
              deletedDocFields: nextRegDel,
              documents: normalizeAndUpsertTutorDocumentsArray(
                { ...prev.reg, [field]: '', documentMeta: nextRegMeta, deletedDocFields: nextRegDel },
                { field, entry: null }
              ),
              status: 'pending_review',
            } as any)
          : undefined,
      };
    });
    if (activeDocumentPreview?.tutorId === tutorId && activeDocumentPreview?.docField === field) {
      setActiveDocumentPreview(null);
    }
    setConfirmDeleteTutorDoc(null);
    showToast(
      'info',
      `${label} deleted from WordPress server storage & database across all devices.`,
      'File Deleted'
    );
  };

  // Unified Tutor Roster: merges tutors array, tutorRegistrations, and central server URLs so all uploaded documents resolve identically across devices
  const allTutorsList = useMemo(() => {
    const unwrapRealDocUrl = (
      candidateUrl: string | undefined | null,
      tutorId: string,
      tutorEmail: string | undefined,
      docField: string
    ): string | undefined => {
      if (!candidateUrl || typeof candidateUrl !== 'string') return undefined;
      const trimmed = candidateUrl.trim();
      if (!trimmed || trimmed.startsWith('data:image/svg+xml')) return undefined;
      if (trimmed.startsWith('vault://')) {
        const refPath = trimmed.slice('vault://'.length);
        const slashIdx = refPath.indexOf('/');
        if (slashIdx > 0) {
          const refTutorId = refPath.slice(0, slashIdx);
          const refField = refPath.slice(slashIdx + 1);
          const pointerRec = getCachedVaultRecord(refTutorId, refField, tutorEmail);
          if (
            pointerRec?.dataUrl &&
            !pointerRec.dataUrl.startsWith('vault://') &&
            !pointerRec.dataUrl.startsWith('data:image/svg+xml') &&
            isValidStoredDataUrl(pointerRec.dataUrl)
          ) {
            return normalizeServerUploadUrl(pointerRec.dataUrl);
          }
        }
        const fallbackRec = getCachedVaultRecord(tutorId, docField, tutorEmail);
        if (
          fallbackRec?.dataUrl &&
          !fallbackRec.dataUrl.startsWith('vault://') &&
          !fallbackRec.dataUrl.startsWith('data:image/svg+xml') &&
          isValidStoredDataUrl(fallbackRec.dataUrl)
        ) {
          return normalizeServerUploadUrl(fallbackRec.dataUrl);
        }
        return undefined;
      }
      if (isValidStoredDataUrl(trimmed)) {
        return normalizeServerUploadUrl(trimmed);
      }
      return undefined;
    };

    const resolveFieldUrl = (
      tutorId: string,
      tutorEmail: string | undefined,
      _tutorName: string,
      docField: 'highestTierDocUrl' | 'tempoUrl' | 'transcriptUrl' | 'entranceExamUrl' | 'cvResumeUrl' | 'nationalIdUrl' | 'universityStudentIdUrl',
      _docTitle: string,
      _docType: string,
      rawCandidateUrl?: string,
      _preferFormat: 'pdf' | 'image' = 'pdf',
      isExplicitlyDeleted?: boolean
    ): string | undefined => {
      if (isExplicitlyDeleted) {
        return undefined;
      }
      const overrideKey = `${tutorId}_${docField}`;
      if (overrideKey in docUrlOverrides) {
        const ov = docUrlOverrides[overrideKey];
        if (ov === '' || ov === null) return undefined;
        const resolvedOv = unwrapRealDocUrl(ov, tutorId, tutorEmail, docField);
        if (resolvedOv) return resolvedOv;
      }
      const resolvedCandidate = unwrapRealDocUrl(rawCandidateUrl, tutorId, tutorEmail, docField);
      if (resolvedCandidate) {
        return resolvedCandidate;
      }
      const vaultRec = getCachedVaultRecord(tutorId, docField, tutorEmail);
      const resolvedVault = unwrapRealDocUrl(vaultRec?.dataUrl, tutorId, tutorEmail, docField);
      if (resolvedVault) {
        return resolvedVault;
      }
      // Return undefined when no real file has been uploaded (never synthesize mock PDFs)
      return undefined;
    };

    const pickValidTutorAvatar = (tutorId: string, email: string | undefined, versionTs: number, ...cands: Array<string | undefined | null>): string => {
      const vaultPhoto =
        getCachedVaultRecord(tutorId, 'profilePhotoUrl', email)?.dataUrl ||
        getCachedVaultRecord(tutorId, 'profilePictureUrl', email)?.dataUrl ||
        getCachedVaultRecord(tutorId, 'avatarUrl', email)?.dataUrl;
      const unwrappedCands = cands.map((c) => unwrapRealDocUrl(c, tutorId, email, 'profilePhotoUrl'));
      for (const c of [...unwrappedCands, vaultPhoto]) {
        if (
          typeof c === 'string' &&
          c.trim() !== '' &&
          !c.startsWith('data:image/svg+xml') &&
          !c.startsWith('vault://')
        ) {
          const norm = normalizeServerUploadUrl(c.trim());
          return norm.startsWith('data:') || norm.startsWith('blob:')
            ? norm
            : appendCacheBusterToUrl(norm, versionTs || 1);
        }
      }
      return '';
    };

    let deletedMap: Record<string, number> = {};
    try {
      const rawDel = safeStorage.getItem('ador_deleted_ids');
      if (rawDel) {
        const parsedDel = JSON.parse(rawDel);
        if (parsedDel && typeof parsedDel === 'object' && !Array.isArray(parsedDel)) {
          deletedMap = parsedDel;
        }
      }
    } catch {}
    const isRecordDeleted = (rec: any): boolean => {
      if (!rec || !rec.id) return true;
      const delTs = Number(deletedMap[String(rec.id)] || 0);
      if (!delTs) return false;
      const recTs = Number(rec.restoredAt || rec.updatedAt || rec.createdAt || 0);
      return recTs <= delTs;
    };

    const combinedTutorsMap = new Map<string, TutorProfile>();
    const addTutorCandidate = (t: any) => {
      if (!t || !t.id || isRecordDeleted(t)) return;
      if (t.role === 'parent' || t.parentFullName !== undefined) return;
      const cleanEmail = String(t.email || '').trim().toLowerCase();
      let existingKey = String(t.id);
      if (cleanEmail) {
        for (const [k, v] of combinedTutorsMap.entries()) {
          if (String(v.email || '').trim().toLowerCase() === cleanEmail) {
            existingKey = k;
            break;
          }
        }
      }
      const prev = combinedTutorsMap.get(existingKey);
      if (!prev) {
        combinedTutorsMap.set(existingKey, {
          ...t,
          id: existingKey,
          name: t.name || t.fullName || 'Registered Tutor',
        } as TutorProfile);
      } else {
        const prevTs = Number((prev as any).updatedAt || (prev as any).createdAt || 0);
        const nextTs = Number(t.updatedAt || t.createdAt || 0);
        const merged =
          nextTs > prevTs
            ? mergeTutorDocumentRecords(prev, t, existingKey)
            : mergeTutorDocumentRecords(t, prev, existingKey);
        merged.name = merged.name || (merged as any).fullName || 'Registered Tutor';
        combinedTutorsMap.set(existingKey, merged as TutorProfile);
      }
    };

    for (const t of tutors) {
      addTutorCandidate(t);
    }
    try {
      const rawTutors = safeStorage.getItem('ador_tutors');
      if (rawTutors) {
        const parsedTutors = JSON.parse(rawTutors);
        if (Array.isArray(parsedTutors)) {
          for (const t of parsedTutors) addTutorCandidate(t);
        }
      }
    } catch {}

    const list = Array.from(combinedTutorsMap.values()).map((t) => {
      const matchingReg = tutorRegistrations.find(
        (r) => r.id === t.id || (t.email && r.email && t.email.toLowerCase() === r.email.toLowerCase())
      );
      const email = t.email || matchingReg?.email;
      const name = t.name || matchingReg?.fullName || 'Registered Tutor';
      const tTime = Number((t as any).updatedAt || 0);
      const rTime = Number((matchingReg as any)?.updatedAt || 0);
      const tDel = (t as any).deletedDocFields || {};
      const rDel = (matchingReg as any)?.deletedDocFields || {};
      const isFieldDeleted = (f: string): boolean =>
        tTime >= rTime
          ? Boolean(tDel[f]) || (Boolean(rDel[f]) && tDel[f] !== false)
          : Boolean(rDel[f]) || (Boolean(tDel[f]) && rDel[f] !== false);
      const pickNewestDocUrl = (f: keyof TutorProfile & keyof TutorRegistration21): string | undefined => {
        if (isFieldDeleted(String(f))) return undefined;
        const orderedSources = tTime >= rTime ? [t, matchingReg] : [matchingReg, t];
        const extracted = extractTutorDocumentSlotFromSources({
          sources: orderedSources,
          field: String(f),
        });
        const unwrappedCandidates = extracted.urls.map((u) => unwrapRealDocUrl(u, t.id, email, String(f)));
        return pickBestDocumentUrl(...unwrappedCandidates) || unwrappedCandidates.find(Boolean);
      };
      const resolvedTutorAvatar =
        tTime >= rTime
          ? pickValidTutorAvatar(
              t.id,
              email,
              Math.max(tTime, rTime),
              (t as any).profilePhotoUrl,
              (t as any).profilePictureUrl,
              t.avatarUrl,
              (matchingReg as any)?.profilePhotoUrl,
              matchingReg?.profilePictureUrl,
              (matchingReg as any)?.avatarUrl
            )
          : pickValidTutorAvatar(
              t.id,
              email,
              Math.max(tTime, rTime),
              (matchingReg as any)?.profilePhotoUrl,
              matchingReg?.profilePictureUrl,
              (matchingReg as any)?.avatarUrl,
              (t as any).profilePhotoUrl,
              (t as any).profilePictureUrl,
              t.avatarUrl
            );
      const mergedDocMeta = mergeTutorDocumentRecords(matchingReg || {}, t, t.id).documentMeta;
      return {
        ...t,
        avatarUrl: resolvedTutorAvatar,
        profilePictureUrl: resolvedTutorAvatar,
        profilePhotoUrl: resolvedTutorAvatar,
        highestTierDocUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'highestTierDocUrl',
          `${name} — Degree / CGPA Document`,
          'Degree / CGPA Document',
          pickNewestDocUrl('highestTierDocUrl' as any),
          'pdf',
          isFieldDeleted('highestTierDocUrl')
        ),
        tempoUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'tempoUrl',
          `${name} — Tempo / Graduation Letter`,
          'Tempo / Graduation Letter',
          pickNewestDocUrl('tempoUrl' as any),
          'pdf',
          isFieldDeleted('tempoUrl')
        ),
        transcriptUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'transcriptUrl',
          `${name} — Official Academic Transcript`,
          'Official Academic Transcript',
          pickNewestDocUrl('transcriptUrl' as any),
          'pdf',
          isFieldDeleted('transcriptUrl')
        ),
        entranceExamUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'entranceExamUrl',
          `${name} — National Entrance Exam Certificate`,
          'National Entrance Exam Certificate',
          pickNewestDocUrl('entranceExamUrl' as any),
          'pdf',
          isFieldDeleted('entranceExamUrl')
        ),
        cvResumeUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'cvResumeUrl',
          `${name} — Curriculum Vitae (CV / Resume)`,
          'Curriculum Vitae (CV / Resume)',
          pickNewestDocUrl('cvResumeUrl' as any),
          'pdf',
          isFieldDeleted('cvResumeUrl')
        ),
        nationalIdUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'nationalIdUrl',
          `${name} — National / Kebele Government ID`,
          'National / Kebele Government ID',
          pickNewestDocUrl('nationalIdUrl' as any),
          'pdf',
          isFieldDeleted('nationalIdUrl')
        ),
        universityStudentIdUrl: resolveFieldUrl(
          t.id,
          email,
          name,
          'universityStudentIdUrl',
          `${name} — University Student ID Card`,
          'University Student ID Card',
          pickNewestDocUrl('universityStudentIdUrl' as any),
          'pdf',
          isFieldDeleted('universityStudentIdUrl')
        ),
        membershipReceiptUrl:
          pickBestDocumentUrl(
            unwrapRealDocUrl(t.membershipReceiptUrl, t.id, email, 'membershipReceiptUrl'),
            unwrapRealDocUrl((matchingReg as any)?.membershipReceiptUrl, matchingReg?.id || t.id, email, 'membershipReceiptUrl'),
            getCachedVaultRecord(t.id, 'membershipReceiptUrl', email)?.dataUrl
          ) || undefined,
        coverLetterText: matchingReg?.coverLetterText || t.coverLetterText,
        documentMeta: mergedDocMeta,
      };
    });

    for (const reg of tutorRegistrations) {
      const exists = list.some(
        (t) => t.id === reg.id || (t.email && reg.email && t.email.toLowerCase() === reg.email.toLowerCase())
      );
      if (!exists) {
        const name = reg.fullName || 'Registered Tutor';
        const regTime = Number((reg as any).updatedAt || (reg as any).createdAt || 0);
        const regAvatar = pickValidTutorAvatar(
          reg.id,
          reg.email,
          regTime,
          (reg as any).profilePhotoUrl,
          reg.profilePictureUrl,
          (reg as any).avatarUrl
        );
        list.unshift({
          id: reg.id,
          name,
          email: reg.email,
          phone: reg.phoneNumber,
          avatarUrl: regAvatar,
          profilePictureUrl: regAvatar,
          profilePhotoUrl: regAvatar,
          specialties: reg.tutorTeachingPreferences || ['General Tutoring'],
          education: `${reg.qualificationTier || 'Degree'} in ${reg.fieldOfStudy || 'Education'}`,
          accreditationStatus: (reg.status === 'approved'
            ? 'approved'
            : reg.status === 'declined' || reg.status === 'rejected'
            ? 'declined'
            : 'pending') as any,
          membershipStatus: (reg.status === 'declined' || reg.status === 'rejected'
            ? 'declined'
            : 'unpaid') as any,
          membershipMethod: 'Commercial Bank of Ethiopia (CBE)',
          membershipReference: `REG-${reg.id.slice(-6)}`,
          membershipDate: reg.registrationDate || new Date().toISOString().split('T')[0],
          highestTierDocUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'highestTierDocUrl',
            `${name} — Degree / CGPA Document`,
            'Degree / CGPA Document',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'highestTierDocUrl' }).urls[0],
            'pdf'
          ),
          tempoUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'tempoUrl',
            `${name} — Tempo / Graduation Letter`,
            'Tempo / Graduation Letter',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'tempoUrl' }).urls[0],
            'pdf'
          ),
          transcriptUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'transcriptUrl',
            `${name} — Official Academic Transcript`,
            'Official Academic Transcript',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'transcriptUrl' }).urls[0],
            'pdf'
          ),
          entranceExamUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'entranceExamUrl',
            `${name} — National Entrance Exam Certificate`,
            'National Entrance Exam Certificate',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'entranceExamUrl' }).urls[0],
            'pdf'
          ),
          cvResumeUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'cvResumeUrl',
            `${name} — Curriculum Vitae (CV / Resume)`,
            'Curriculum Vitae (CV / Resume)',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'cvResumeUrl' }).urls[0],
            'pdf'
          ),
          nationalIdUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'nationalIdUrl',
            `${name} — National / Kebele Government ID`,
            'National / Kebele Government ID',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'nationalIdUrl' }).urls[0],
            'pdf'
          ),
          universityStudentIdUrl: resolveFieldUrl(
            reg.id,
            reg.email,
            name,
            'universityStudentIdUrl',
            `${name} — University Student ID Card`,
            'University Student ID Card',
            extractTutorDocumentSlotFromSources({ sources: [reg], field: 'universityStudentIdUrl' }).urls[0],
            'pdf'
          ),
          membershipReceiptUrl:
            (reg as any).membershipReceiptUrl ||
            getCachedVaultRecord(reg.id, 'membershipReceiptUrl', reg.email)?.dataUrl ||
            undefined,
          coverLetterText: reg.coverLetterText,
          documents: (reg as any).documents,
          documentMeta: reg.documentMeta,
        } as any);
      }
    }
    const mappedList = list.map((item) => {
      const matchingReg = tutorRegistrations.find(
        (r) => r.id === item.id || (item.email && r.email && item.email.toLowerCase() === r.email.toLowerCase())
      );
      const optStatus = optimisticTutorStatus[item.id];
      const regStatus = String(matchingReg?.status || '').trim().toLowerCase();
      const rawProfileStatus = String(item.profileStatus || (matchingReg as any)?.profileStatus || '').trim();
      const rawProfileStatusUpper = rawProfileStatus.toUpperCase();
      const rawAccreditation = String((item as any).accreditationStatus || (matchingReg as any)?.accreditationStatus || '').trim().toLowerCase();
      const rawMembershipStatus = String(item.membershipStatus || (matchingReg as any)?.membershipStatus || '').trim().toLowerCase();
      const rawMembership500Status = String(item.membership500Status || (matchingReg as any)?.membership500Status || '').trim().toUpperCase();

      const isDeclined =
        optStatus === 'declined' ||
        rawProfileStatusUpper === 'DECLINED' ||
        rawProfileStatusUpper === 'REJECTED' ||
        rawMembership500Status === 'DECLINED' ||
        rawMembershipStatus === 'declined' ||
        rawAccreditation === 'declined' ||
        regStatus === 'declined' ||
        regStatus === 'rejected';
      const isFeeVerified =
        !isDeclined &&
        (optStatus === 'verified' ||
          (optStatus !== 'unpaid' &&
            optStatus !== 'approved_pending_fee' &&
            (rawMembership500Status === 'VERIFIED' || rawMembershipStatus === 'verified')));
      const isReceiptSubmitted =
        !isDeclined &&
        !isFeeVerified &&
        optStatus !== 'unpaid' &&
        (rawMembership500Status === 'RECEIPT_SUBMITTED' ||
          rawMembershipStatus === 'pending_verification');
      const isExplicitlyPendingRegistration =
        rawProfileStatusUpper === 'PENDING_VERIFICATION' ||
        rawProfileStatusUpper === 'PENDING APPROVAL' ||
        rawProfileStatusUpper === 'PENDING VERIFICATION' ||
        rawProfileStatusUpper === 'PENDING' ||
        rawAccreditation === 'pending' ||
        rawAccreditation === 'pending_verification' ||
        regStatus === 'pending_review' ||
        regStatus === 'pending_verification' ||
        regStatus === 'pending';
      const isAccreditationApproved =
        !isDeclined &&
        (isFeeVerified ||
          isReceiptSubmitted ||
          optStatus === 'approved_pending_fee' ||
          rawProfileStatusUpper === 'PROFILE_APPROVED' ||
          rawProfileStatusUpper === 'APPROVED' ||
          rawAccreditation === 'approved' ||
          regStatus === 'approved') &&
        !(
          optStatus !== 'approved_pending_fee' &&
          optStatus !== 'verified' &&
          rawProfileStatusUpper !== 'PROFILE_APPROVED' &&
          rawProfileStatusUpper !== 'APPROVED' &&
          rawAccreditation !== 'approved' &&
          regStatus !== 'approved' &&
          isExplicitlyPendingRegistration
        );

      const effectiveMembershipStatus = isDeclined
        ? 'declined'
        : isFeeVerified
        ? 'verified'
        : isReceiptSubmitted
        ? 'pending_verification'
        : 'unpaid';

      const effectiveProfileStatus = isDeclined
        ? ('DECLINED' as const)
        : isAccreditationApproved
        ? ('PROFILE_APPROVED' as const)
        : ('PENDING_VERIFICATION' as const);

      const effectiveMembership500Status = isDeclined
        ? ('DECLINED' as const)
        : isFeeVerified
        ? ('VERIFIED' as const)
        : isReceiptSubmitted
        ? ('RECEIPT_SUBMITTED' as const)
        : ('UNPAID' as const);

      const itemCreatedAt = Number((item as any).createdAt || (matchingReg as any)?.createdAt || 0);
      const itemUpdatedAt = Number((item as any).updatedAt || (matchingReg as any)?.updatedAt || 0);
      const itemSubmittedAt = (item as any).submittedAt || matchingReg?.submittedAt || '';

      return {
        ...item,
        createdAt: itemCreatedAt || itemUpdatedAt || undefined,
        updatedAt: Math.max(itemUpdatedAt, itemCreatedAt) || undefined,
        submittedAt: itemSubmittedAt || undefined,
        shortTutorId: formatShortTutorId(
          (item as any).shortTutorId || (matchingReg as any)?.shortTutorId || item.id
        ),
        profileStatus: effectiveProfileStatus,
        membership500Status: effectiveMembership500Status,
        membershipStatus: effectiveMembershipStatus as any,
        accreditationStatus: isDeclined
          ? ('declined' as const)
          : isAccreditationApproved
          ? ('approved' as const)
          : ('pending' as const),
        documentMeta: {
          ...(matchingReg?.documentMeta || {}),
          ...(item.documentMeta || {}),
        },
        deletedDocFields: {
          ...((matchingReg as any)?.deletedDocFields || {}),
          ...((item as any).deletedDocFields || {}),
        },
      };
    });

    const computeSortTimestamp = (rec: any): number => {
      if (!rec) return 0;
      const cAt = Number(rec.createdAt || 0);
      const uAt = Number(rec.updatedAt || 0);
      let sAt = 0;
      if (typeof rec.submittedAt === 'string' && rec.submittedAt) {
        const parsed = Date.parse(rec.submittedAt);
        if (!Number.isNaN(parsed)) sAt = parsed;
      }
      return Math.max(cAt, uAt, sAt);
    };

    return mappedList.sort((a, b) => computeSortTimestamp(b) - computeSortTimestamp(a));
  }, [tutors, tutorRegistrations, docUrlOverrides, vaultVersion, optimisticTutorStatus, tutorStorageSyncTick]);

  // Keep open Tutor Dossier Modal live-synchronized when server updates arrive across devices
  React.useEffect(() => {
    setSelectedTutorDossier((prev) => {
      if (!prev) return null;
      const targetId = prev.tutor.id;
      const targetEmail = (prev.tutor.email || prev.reg?.email || '').toLowerCase();
      const freshTutor = allTutorsList.find(
        (t) => t.id === targetId || (targetEmail && t.email?.toLowerCase() === targetEmail)
      );
      const freshReg = tutorRegistrations.find(
        (r) => r.id === targetId || (targetEmail && r.email?.toLowerCase() === targetEmail)
      );
      if (!freshTutor && !freshReg) return prev;
      return {
        tutor: (freshTutor || prev.tutor) as TutorProfile,
        reg: freshReg || prev.reg,
      };
    });
  }, [allTutorsList, tutorRegistrations]);

  // Parent Message Queries & Support Desk (Requirement 7)
  const [parentInquiries, setParentInquiries] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('ador_parent_inquiries');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((q: any) => q && q.id !== 'inq-101' && q.id !== 'inq-102');
        }
      }
    } catch (e) {}
    return [];
  });
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<'all' | 'new' | 'resolved'>('all');

  // Listen to cross-component updates for inquiries & daily attendance
  React.useEffect(() => {
    const handleInquiriesUpdate = () => {
      try {
        const saved = localStorage.getItem('ador_parent_inquiries');
        if (saved) {
          const parsed = JSON.parse(saved);
          const parsedJson = JSON.stringify(parsed);
          setParentInquiries(prev => (JSON.stringify(prev) === parsedJson ? prev : parsed));
        }
      } catch (e) {}
    };
    const handleDailyUpdate = () => {
      try {
        const saved = localStorage.getItem('ador_daily_attendance_logs');
        if (saved) {
          const parsed = JSON.parse(saved);
          const parsedJson = JSON.stringify(parsed);
          setDailyReports(prev => (JSON.stringify(prev) === parsedJson ? prev : parsed));
        }
      } catch (e) {}
    };
    const handleCustomAttendanceEvent = (e: Event) => {
      const customEvt = e as CustomEvent;
      if (customEvt.detail && customEvt.detail.id) {
        setDailyReports((prev) => {
          const exists = prev.some((item) => item.id === customEvt.detail.id);
          if (exists) {
            return prev.map((item) => (item.id === customEvt.detail.id ? { ...item, ...customEvt.detail } : item));
          }
          return [customEvt.detail, ...prev];
        });
      } else {
        handleDailyUpdate();
      }
    };
    const unsubSync = syncManager.subscribe(({ key, value }) => {
      if (!value) return;
      try {
        const valJson = JSON.stringify(value);
        if (key === 'ador_parent_inquiries') {
          setParentInquiries(prev => (JSON.stringify(prev) === valJson ? prev : value));
        } else if (key === 'ador_daily_attendance_logs') {
          setDailyReports(prev => (JSON.stringify(prev) === valJson ? prev : value));
        }
      } catch (e) {}
    });
    const handleVaultChanged = () => {
      setVaultVersion((v) => v + 1);
    };
    const handleStorageAndServerSync = () => {
      handleInquiriesUpdate();
      handleDailyUpdate();
    };
    window.addEventListener('ador_inquiries_updated', handleInquiriesUpdate);
    window.addEventListener('ador_attendance_updated', handleCustomAttendanceEvent);
    window.addEventListener('ador_storage_updated', handleStorageAndServerSync);
    window.addEventListener('ador_vault_hydrated', handleVaultChanged);
    window.addEventListener('ador_vault_updated', handleVaultChanged);
    window.addEventListener('storage', handleStorageAndServerSync);
    return () => {
      unsubSync();
      window.removeEventListener('ador_inquiries_updated', handleInquiriesUpdate);
      window.removeEventListener('ador_attendance_updated', handleCustomAttendanceEvent);
      window.removeEventListener('ador_storage_updated', handleStorageAndServerSync);
      window.removeEventListener('ador_vault_hydrated', handleVaultChanged);
      window.removeEventListener('ador_vault_updated', handleVaultChanged);
      window.removeEventListener('storage', handleStorageAndServerSync);
    };
  }, []);

  const handleVerifyDailyReport = (logId: string) => {
    const nowTs = Date.now();
    setDailyReports((prev) => {
      let verifiedTarget: any = null;
      const updated = prev.map((l) => {
        if (l.id === logId) {
          verifiedTarget = { ...l, status: 'verified', updatedAt: nowTs };
          return verifiedTarget;
        }
        return l;
      });
      try {
        localStorage.setItem('ador_daily_attendance_logs', JSON.stringify(updated));
        syncManager.broadcast('ador_daily_attendance_logs', updated);
        if (verifiedTarget) {
          window.dispatchEvent(new CustomEvent('ador_attendance_updated', { detail: verifiedTarget }));
          window.dispatchEvent(new CustomEvent('ador_daily_attendance_verified', { detail: verifiedTarget }));
        }
      } catch {}
      return updated;
    });
    showToast('success', admTr.toastDailyVerified, admTr.badgeVerified);
  };

  const handleRejectDailyReport = (log: any) => {
    setRejectAttendanceModalLog(log);
    setRejectionReasonText('');
  };

  const handleConfirmRejectDailyReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectAttendanceModalLog || !rejectionReasonText.trim()) {
      showToast('error', 'Rejection reason is mandatory.', 'Reason Required');
      return;
    }
    const reason = rejectionReasonText.trim();
    const logId = rejectAttendanceModalLog.id;
    const nowTs = Date.now();

    setDailyReports((prev) => {
      let rejectedTarget: any = null;
      const updated = prev.map((l) => {
        if (l.id === logId) {
          rejectedTarget = { ...l, status: 'rejected', rejectionReason: reason, updatedAt: nowTs };
          return rejectedTarget;
        }
        return l;
      });
      try {
        localStorage.setItem('ador_daily_attendance_logs', JSON.stringify(updated));
        syncManager.broadcast('ador_daily_attendance_logs', updated);
        if (rejectedTarget) {
          window.dispatchEvent(new CustomEvent('ador_attendance_updated', { detail: rejectedTarget }));
        }
      } catch {}
      return updated;
    });

    setRejectAttendanceModalLog(null);
    setRejectionReasonText('');
    showToast('info', 'Daily attendance session marked as rejected with reason dispatched to tutor.', 'Session Rejected');
  };

  const handleDeleteDailyReport = (logId: string) => {
    syncManager.deleteItemOnServer('dailyAttendanceLogs', logId);
    setDailyReports((prev) => {
      const updated = prev.filter((l) => l.id !== logId);
      try {
        localStorage.setItem('ador_daily_attendance_logs', JSON.stringify(updated));
        syncManager.broadcast('ador_daily_attendance_logs', updated);
      } catch {}
      return updated;
    });
    showToast('info', 'Daily attendance & performance report deleted and synchronized.', 'Daily Report Deleted');
  };

  const handleToggleInquiryStatus = (inqId: string) => {
    const nowTs = Date.now();
    setParentInquiries((prev) => {
      const updated = prev.map((inq) => {
        if (inq.id === inqId) {
          const nextStatus = inq.status === 'resolved' ? 'new' : 'resolved';
          return { ...inq, status: nextStatus, updatedAt: nowTs };
        }
        return inq;
      });
      try {
        localStorage.setItem('ador_parent_inquiries', JSON.stringify(updated));
        window.dispatchEvent(new Event('ador_inquiries_updated'));
        syncManager.broadcast('ador_parent_inquiries', updated);
      } catch {}
      return updated;
    });
    showToast('success', admTr.toastQueryUpdated, admTr.badgeResolved);
  };

  const handleDeleteInquiry = (inqId: string) => {
    syncManager.deleteItemOnServer('parentInquiries', inqId);
    setParentInquiries((prev) => {
      const updated = prev.filter((inq) => inq.id !== inqId);
      try {
        localStorage.setItem('ador_parent_inquiries', JSON.stringify(updated));
        window.dispatchEvent(new Event('ador_inquiries_updated'));
        syncManager.broadcast('ador_parent_inquiries', updated);
      } catch {}
      return updated;
    });
    showToast('info', 'Parent query deleted from inbox and synchronized.', 'Query Deleted');
  };

  // Profile Picture & Password Management (Persistently bound to Admin ID, Email, SubAdmins, and Vault)
  const findMatchedSubAdmin = (list: typeof subAdmins) => {
    const emailKey = (currentUser.email || '').trim().toLowerCase();
    const isSuperAdmin = !currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin';
    const candidates = list.filter(
      (s) =>
        s.id === currentUser.id ||
        (emailKey && (s.email || '').trim().toLowerCase() === emailKey) ||
        (isSuperAdmin && (s.id === 'admin-super-1' || s.designation === 'super_admin'))
    );
    if (candidates.length === 0) return undefined;
    // Prefer the most recently updated candidate that has an avatarUrl so Desktop <-> Mobile sync is deterministic
    const withAvatar = candidates.filter((c) => Boolean(c.avatarUrl));
    const pool = withAvatar.length > 0 ? withAvatar : candidates;
    return [...pool].sort((a, b) => Number((b as any).updatedAt || 0) - Number((a as any).updatedAt || 0))[0];
  };

  const [adminAvatar, setAdminAvatar] = useState<string>(() => {
    const matchedSub = findMatchedSubAdmin(subAdmins);
    return (
      matchedSub?.avatarUrl ||
      currentUser.avatarUrl ||
      getCachedVaultRecord(currentUser.id || 'admin-super-1', 'avatarUrl', currentUser.email)?.dataUrl ||
      ''
    );
  });
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  React.useEffect(() => {
    const matchedSub = findMatchedSubAdmin(subAdmins);
    // Read strictly from synchronized subAdmins/currentUser record so remote changes from Desktop/Mobile reflect immediately
    const stored = matchedSub?.avatarUrl || currentUser.avatarUrl || '';
    if (stored && stored !== adminAvatar && !stored.startsWith('vault://')) {
      setAdminAvatar(stored);
    } else if (stored && stored.startsWith('vault://')) {
      resolveVaultDataUrlAsync(stored, currentUser.id || 'admin-super-1', 'avatarUrl', currentUser.email).then((rec) => {
        if (rec?.dataUrl) {
          setAdminAvatar(rec.dataUrl);
        }
      });
    }
  }, [currentUser.id, currentUser.email, currentUser.avatarUrl, subAdmins]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      compressFileToDataUrl(file, 360, 360, 0.72).then((result) => {
        if (!result) return;
        setAdminAvatar(result);
        const emailKey = (currentUser.email || '').trim().toLowerCase();
        if (onUpdateCurrentUser) {
          onUpdateCurrentUser({ avatarUrl: result });
        }
        const isSuperAdmin = !currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin';
        const nowTs = Date.now();
        const matchesAdminTarget = (s: (typeof subAdmins)[number]) =>
          s.id === currentUser.id ||
          (emailKey && (s.email || '').trim().toLowerCase() === emailKey) ||
          (isSuperAdmin && (s.id === 'admin-super-1' || s.designation === 'super_admin'));

        const hasExistingSub = subAdmins.some(matchesAdminTarget);
        const updatedSubs = hasExistingSub
          ? subAdmins.map((s) =>
              matchesAdminTarget(s)
                ? {
                    ...s,
                    id: isSuperAdmin && (s.id === 'admin-super-1' || s.designation === 'super_admin') ? 'admin-super-1' : s.id,
                    avatarUrl: result,
                    updatedAt: nowTs,
                  }
                : s
            )
          : [
              ...subAdmins,
              {
                id: isSuperAdmin ? 'admin-super-1' : (currentUser.id || 'admin-super-1'),
                name: currentUser.name || 'Super Admin',
                email: emailKey || 'adortutorial@gmail.com',
                phone: '+251 948 538 338',
                role: 'super_admin' as const,
                designation: 'super_admin' as const,
                roleTitle: 'Super Admin',
                status: 'active' as const,
                addedAt: new Date().toISOString().split('T')[0],
                avatarUrl: result,
                updatedAt: nowTs,
                permissions: {
                  canVerifyPayments: true,
                  canVerifyTutors: true,
                  canPostJobs: true,
                  canApproveReports: true,
                  canManageApplications: true,
                  canAssignRoles: true,
                },
              },
            ];
        safeStorage.setItem('ador_subadmins', JSON.stringify(updatedSubs));
        syncManager.broadcast('ador_subadmins', updatedSubs);
        syncManager.flushNow().catch(() => {});
        if (onUpdateSubAdmins) {
          onUpdateSubAdmins(updatedSubs);
        }
        showToast('success', language === 'am' ? 'የአድሚን መለያ ፎቶ በተሳካ ሁኔታ ተዘምኗል!' : 'Admin profile photo updated and saved permanently!');
      });
    }
  };

  // Auto-switch to allowed tab if role or activeTab mismatch
  React.useEffect(() => {
    if (!allowedTabs.includes(activeTab)) {
      setActiveTab(allowedTabs[0]);
    }
  }, [currentDesignation, allowedTabs, activeTab]);

  const [confirmDeleteParentId, setConfirmDeleteParentId] = useState<string | null>(null);
  const [confirmDeleteTutorId, setConfirmDeleteTutorId] = useState<string | null>(null);
  const [confirmDeleteRecord, setConfirmDeleteRecord] = useState<{
    type: 'payment' | 'parent' | 'tutor' | 'service fee' | 'report' | 'daily_report' | 'inquiry' | 'application' | 'payout';
    id: string;
    label: string;
  } | null>(null);

  // Read Full Report & Expand State (Requirement 1)
  const [selectedReportToRead, setSelectedReportToRead] = useState<MonthlyReport | null>(null);
  const [expandedReportIds, setExpandedReportIds] = useState<Set<string>>(new Set());

  const toggleReportExpand = (id: string) => {
    setExpandedReportIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Report 7-Page Template Modal & PDF Preview
  const [reportForPdfModal, setReportForPdfModal] = useState<MonthlyReport | null>(null);

  // Admin Monthly Payout to Tutor State (Requirements 3, 10, & 11: Multi-Job Placement Selection & Dynamic Rate Calculation)
  const [payoutTutorId, setPayoutTutorId] = useState<string>('');
  const [selectedPayoutPlacementId, setSelectedPayoutPlacementId] = useState<string>('');
  const [showOtherPayoutTutors, setShowOtherPayoutTutors] = useState<boolean>(false);
  const [payoutTutorSearch, setPayoutTutorSearch] = useState<string>('');
  const [manualTutorName, setManualTutorName] = useState<string>('');
  const [manualTutorEmail, setManualTutorEmail] = useState<string>('');
  const [manualTutorPhone, setManualTutorPhone] = useState<string>('');
  const [payoutStudentName, setPayoutStudentName] = useState<string>('');
  const [payoutMonth, setPayoutMonth] = useState<string>('First Month (Meskerem)');
  const [payoutHours, setPayoutHours] = useState<string>('16');
  const [payoutAmount, setPayoutAmount] = useState<string>('8000');
  const [payoutMethod, setPayoutMethod] = useState<'Commercial Bank of Ethiopia (CBE)'>('Commercial Bank of Ethiopia (CBE)');
  const [payoutReference, setPayoutReference] = useState<string>('');
  const [payoutNotes, setPayoutNotes] = useState<string>('');
  const [payoutScreenshotUrl, setPayoutScreenshotUrl] = useState<string | null>(null);
  const [isSendingPayout, setIsSendingPayout] = useState<boolean>(false);

  // Build list of active job occupations / student placements for the selected tutor
  const tutorActivePlacements = useMemo(() => {
    const targetTutor = allTutorsList.find(
      t =>
        t.id === payoutTutorId ||
        (manualTutorName && t.name.toLowerCase().trim() === manualTutorName.toLowerCase().trim())
    );
    const hourlyRate = targetTutor?.hourlyRate || 500;
    const placements: Array<{
      id: string;
      jobTitle: string;
      studentName: string;
      month: string;
      hours: number;
      grossMonthly: number;
      netPayout: number;
      serviceFeeChoice?: string;
      rateDescription: string;
    }> = [];

    if (targetTutor) {
      // 1. Approved / active job applications for this tutor
      const tutorApps = applications.filter(
        a =>
          (String(a.tutorId) === String(targetTutor.id) ||
            (a.tutorEmail && targetTutor.email && a.tutorEmail.toLowerCase() === targetTutor.email.toLowerCase()) ||
            (a.tutorName && a.tutorName.toLowerCase().trim() === targetTutor.name.toLowerCase().trim())) &&
          a.status === 'approved'
      );

      tutorApps.forEach((app) => {
        const matchedJob = jobs.find(
          j =>
            String(j.id) === String(app.jobId) ||
            (j.title && app.jobTitle && j.title.toLowerCase().trim() === app.jobTitle.toLowerCase().trim())
        );
        const matchingRep = reports.find(
          r =>
            r.tutorId === targetTutor.id ||
            (r.tutorName && r.tutorName.toLowerCase().trim() === targetTutor.name.toLowerCase().trim())
        );
        const hours = matchingRep?.totalHours || 16;
        const grossMonthly =
          matchedJob?.monthlyEstimate && matchedJob.monthlyEstimate > 0
            ? matchedJob.monthlyEstimate
            : hourlyRate * hours;
        const choice = app.serviceFeeChoice;
        const netPayout =
          choice === '23_percent_monthly'
            ? Math.round(grossMonthly * 0.77)
            : choice === '60_percent_first_month'
            ? Math.round(grossMonthly * 0.40)
            : grossMonthly;
        const studentLabel = matchingRep
          ? `${matchingRep.studentName} (${matchedJob?.grade || 'Assigned Grade'})`
          : `Student Placement — ${matchedJob?.grade || app.jobTitle}`;

        placements.push({
          id: `app-${app.id}`,
          jobTitle: matchedJob?.title || app.jobTitle,
          studentName: studentLabel,
          month: matchingRep?.month || 'First Month (Meskerem)',
          hours,
          grossMonthly,
          netPayout,
          serviceFeeChoice: choice,
          rateDescription: `${grossMonthly.toLocaleString()} ETB Gross (${hourlyRate} ETB/hr × ${hours} hrs)${
            choice === '23_percent_monthly'
              ? ` • Net after 23% fee: ${netPayout.toLocaleString()} ETB`
              : choice === '60_percent_first_month'
              ? ` • Net after 60% 1st-mo fee: ${netPayout.toLocaleString()} ETB`
              : ''
          }`,
        });
      });

      // 2. Reports submitted by this tutor not already covered
      const tutorReports = reports.filter(
        r =>
          String(r.tutorId) === String(targetTutor.id) ||
          (r.tutorName && r.tutorName.toLowerCase().trim() === targetTutor.name.toLowerCase().trim())
      );
      tutorReports.forEach((rep) => {
        const alreadyIncluded = placements.some(p =>
          p.studentName.toLowerCase().includes(rep.studentName.toLowerCase())
        );
        if (!alreadyIncluded) {
          const hours = rep.totalHours || 16;
          const grossMonthly = hourlyRate * hours;
          placements.push({
            id: `rep-${rep.id}`,
            jobTitle: `${rep.studentName} — Monthly Academic Tutoring`,
            studentName: rep.studentName,
            month: rep.month || 'First Month (Meskerem)',
            hours,
            grossMonthly,
            netPayout: grossMonthly,
            rateDescription: `${grossMonthly.toLocaleString()} ETB (${hourlyRate} ETB/hr × ${hours} hrs)`,
          });
        }
      });
    }

    // 3. Also include open/assigned jobs so Admin can select any job occupation for this tutor if needed
    const seenPlacementIds = new Set(placements.map(p => p.id));
    jobs.forEach((j) => {
      const candidateId = `job-${j.id}`;
      if (seenPlacementIds.has(candidateId)) return;
      const alreadyInList = placements.some(
        p => p.jobTitle.toLowerCase().trim() === j.title.toLowerCase().trim()
      );
      if (!alreadyInList) {
        seenPlacementIds.add(candidateId);
        const hours = 16;
        const grossMonthly = j.monthlyEstimate && j.monthlyEstimate > 0 ? j.monthlyEstimate : hourlyRate * hours;
        placements.push({
          id: candidateId,
          jobTitle: `${j.title} (${j.grade} • ${j.location})`,
          studentName: `Student (${j.grade} — ${j.subject})`,
          month: 'First Month (Meskerem)',
          hours,
          grossMonthly,
          netPayout: grossMonthly,
          rateDescription: `${grossMonthly.toLocaleString()} ETB (${j.rate || `${hourlyRate} ETB/hr`})`,
        });
      }
    });

    return placements;
  }, [allTutorsList, payoutTutorId, manualTutorName, applications, jobs, reports]);

  const applySelectedPlacementToPayout = (
    tutorName: string,
    placement: {
      id: string;
      jobTitle: string;
      studentName: string;
      month: string;
      hours: number;
      grossMonthly: number;
      netPayout: number;
      rateDescription: string;
    }
  ) => {
    setSelectedPayoutPlacementId(placement.id);
    setPayoutStudentName(placement.studentName);
    setPayoutHours(String(placement.hours));
    setPayoutAmount(String(placement.netPayout));
    const ref = `CBE-PAY-${Math.floor(100000 + Math.random() * 900000)}`;
    setPayoutReference(ref);
    const receiptPlaceholder = createPayoutReceiptPlaceholder(
      'cbe',
      ref,
      placement.netPayout.toLocaleString('en-US', { minimumFractionDigits: 2 }),
      tutorName,
      `${placement.month} • ${placement.studentName}`
    );
    setPayoutScreenshotUrl(receiptPlaceholder);
  };

  // Auto-populate tutor fields according to selected tutor profile (Requirement 8 & 11)
  const handleSelectPayoutTutor = (tutorId: string) => {
    setPayoutTutorId(tutorId);
    if (!tutorId || tutorId === '__manual__') return;
    const target = allTutorsList.find(t => t.id === tutorId) || tutors.find(t => t.id === tutorId);
    if (!target) return;

    setManualTutorName(target.name);
    setManualTutorEmail(target.email || '');
    setManualTutorPhone(target.phone || '');

    const hourlyRate = (target as TutorProfile).hourlyRate || 500;
    const tutorReport = reports.find(
      r => r.tutorId === tutorId || (target.name && r.tutorName && r.tutorName.toLowerCase() === target.name.toLowerCase())
    );
    const tutorApp = applications.find(
      a =>
        (a.tutorId === tutorId ||
          (target.name && a.tutorName && a.tutorName.toLowerCase() === target.name.toLowerCase())) &&
        a.status === 'approved'
    );
    const matchedJob = tutorApp ? jobs.find(j => String(j.id) === String(tutorApp.jobId)) : undefined;

    const hours = tutorReport ? tutorReport.totalHours : 16;
    const grossAmt =
      matchedJob && matchedJob.monthlyEstimate
        ? matchedJob.monthlyEstimate
        : hourlyRate * hours;
    const computedAmt =
      tutorApp?.serviceFeeChoice === '23_percent_monthly'
        ? Math.round(grossAmt * 0.77)
        : tutorApp?.serviceFeeChoice === '60_percent_first_month'
        ? Math.round(grossAmt * 0.40)
        : grossAmt;

    if (tutorReport) {
      const studentGrade = matchedJob ? matchedJob.grade : (tutorReport.month.includes('Grade') ? '' : 'Grade 12');
      setPayoutStudentName(`${tutorReport.studentName}${studentGrade ? ` (${studentGrade})` : ''}`);
      setPayoutMonth(tutorReport.month);
      setPayoutHours(String(hours));
    } else if (matchedJob) {
      setPayoutStudentName(`Student (${matchedJob.grade} — ${matchedJob.subject})`);
      setPayoutHours(String(hours));
    } else {
      setPayoutStudentName('');
      setPayoutHours(String(hours));
    }

    setPayoutAmount(String(computedAmt));
    setSelectedPayoutPlacementId(tutorApp ? `app-${tutorApp.id}` : tutorReport ? `rep-${tutorReport.id}` : '');

    const method: 'Commercial Bank of Ethiopia (CBE)' = 'Commercial Bank of Ethiopia (CBE)';
    setPayoutMethod(method);

    const ref = `CBE-PAY-${Math.floor(100000 + Math.random() * 900000)}`;
    setPayoutReference(ref);

    const receiptPlaceholder = createPayoutReceiptPlaceholder(
      'cbe',
      ref,
      computedAmt.toLocaleString('en-US', { minimumFractionDigits: 2 }),
      target.name,
      tutorReport ? `${tutorReport.month} • ${tutorReport.studentName}` : `Meskerem • ${target.name}`
    );
    setPayoutScreenshotUrl(receiptPlaceholder);
  };

  // Job Management State (Update & Delete)
  const [editingJob, setEditingJob] = useState<TutoringJob | null>(null);
  const [editJobForm, setEditJobForm] = useState({
    title: '',
    grade: '',
    subject: '',
    location: '',
    rate: '',
    monthlyEstimate: '8000',
    tutorsNeeded: '1',
    schedule: '',
    description: '',
    status: 'open' as 'open' | 'assigned' | 'closed',
    requirements: '',
  });
  const [deletingJob, setDeletingJob] = useState<TutoringJob | null>(null);
  const [jobStatusFilter, setJobStatusFilter] = useState<'all' | 'open' | 'assigned' | 'closed'>('open');

  const handleStartEditJob = (job: TutoringJob) => {
    if (!canManageJobs) {
      showToast('error', 'Only Academic Coordinator or Super Admin can edit job openings.', 'Permission Denied');
      return;
    }
    setEditingJob(job);
    setEditJobForm({
      title: job.title || '',
      grade: job.grade || '',
      subject: job.subject || '',
      location: job.location || '',
      rate: job.rate || '',
      monthlyEstimate: String(job.monthlyEstimate || 8000),
      tutorsNeeded: String(job.tutorsNeeded || job.capacity || 1),
      schedule: job.schedule || '',
      description: job.description || '',
      status: job.status || 'open',
      requirements: job.requirements || '',
    });
  };

  const handleSaveJobUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJob) return;
    if (!editJobForm.title.trim()) {
      showToast('error', 'Job title is required', 'Validation Error');
      return;
    }
    const parsedTutorsNeeded = Math.max(1, parseInt(editJobForm.tutorsNeeded, 10) || 1);
    const updated: TutoringJob = {
      ...editingJob,
      title: editJobForm.title.trim(),
      grade: editJobForm.grade.trim(),
      subject: editJobForm.subject.trim(),
      location: editJobForm.location.trim(),
      rate: editJobForm.rate.trim(),
      monthlyEstimate: parseFloat(editJobForm.monthlyEstimate) || editingJob.monthlyEstimate,
      capacity: parsedTutorsNeeded,
      tutorsNeeded: parsedTutorsNeeded,
      schedule: editJobForm.schedule.trim(),
      description: editJobForm.description.trim(),
      status: editJobForm.status,
      requirements: editJobForm.requirements.trim() || undefined,
    };
    if (onUpdateJob) {
      onUpdateJob(updated);
    }
    setEditingJob(null);
  };

  const handleConfirmDeleteJob = () => {
    if (!deletingJob) return;
    if (!canManageJobs) {
      showToast('error', 'Only Academic Coordinator or Super Admin can delete job openings.', 'Permission Denied');
      return;
    }
    if (onDeleteJob) {
      onDeleteJob(deletingJob.id);
    }
    setDeletingJob(null);
  };

  // Sub-Admin Management Modal State
  const [isSubAdminModalOpen, setIsSubAdminModalOpen] = useState(false);
  const [editingSubAdminId, setEditingSubAdminId] = useState<string | null>(null);

  // Admin Change Email Modal State
  const [isChangeEmailOpen, setIsChangeEmailOpen] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [confirmAdminEmail, setConfirmAdminEmail] = useState('');
  const [emailChangeCurrentPass, setEmailChangeCurrentPass] = useState('');
  const [emailChangeError, setEmailChangeError] = useState('');
  const [emailChangeSuccess, setEmailChangeSuccess] = useState(false);

  const handleAdminEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailChangeError('');

    const currentEmailClean = (effectiveUser.email || currentUser.email || '').trim().toLowerCase();
    const targetEmail = newAdminEmail.trim().toLowerCase();
    const confirmClean = confirmAdminEmail.trim().toLowerCase();
    const passClean = emailChangeCurrentPass.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!targetEmail || !emailRegex.test(targetEmail)) {
      setEmailChangeError('Please enter a valid email address (e.g., coordinator@adortutorial.com).');
      return;
    }

    if (targetEmail !== confirmClean) {
      setEmailChangeError('New email address and confirmation email do not match.');
      return;
    }

    if (targetEmail === currentEmailClean) {
      setEmailChangeError('New email address must be different from your current email address.');
      return;
    }

    // Verify Current Password before allowing email change
    const storedPass =
      localStorage.getItem(`ador_password_${currentEmailClean}`) ||
      localStorage.getItem(`ador_password_${effectiveUser.email}`) ||
      subAdmins.find(s => s.email?.trim().toLowerCase() === currentEmailClean)?.password;
    const expectedPass = storedPass || 'Admin@Ador2026!';
    const isValidLegacyOrCurrent =
      !storedPass && (passClean === 'Admin@Ador2026!' || passClean === 'Admin@2025!');

    if (!passClean || (passClean !== expectedPass && !isValidLegacyOrCurrent)) {
      setEmailChangeError('Authentication Failed: Please enter your valid Current Password to authorize this email change.');
      return;
    }

    // Persist updated email across subAdmins, currentUser, localStorage, and unified server credential authority
    const activePassToSave = storedPass || passClean || 'Admin@Ador2026!';
    try {
      localStorage.setItem(`ador_password_${targetEmail}`, activePassToSave);
      localStorage.setItem(`ador_user_role_${targetEmail}`, 'admin');
      syncCredentialsToServer({
        email: targetEmail,
        password: activePassToSave,
        role: 'admin',
        name: effectiveUser.name || currentUser.name,
        previousEmail: currentEmailClean,
      });
    } catch (err) {}

    const updatedSubAdmins = subAdmins.map(s =>
      s.email?.trim().toLowerCase() === currentEmailClean
        ? { ...s, email: targetEmail, password: activePassToSave }
        : s
    );
    onUpdateSubAdmins(updatedSubAdmins);

    if (onUpdateCurrentUser && (!activeSubAdmin || activeSubAdmin.email?.trim().toLowerCase() === currentUser.email?.trim().toLowerCase())) {
      onUpdateCurrentUser({ email: targetEmail });
    }

    setEmailChangeSuccess(true);
    showToast('success', `Administrator email updated to ${targetEmail}`, 'Email Updated');
  };
  const [subAdminForm, setSubAdminForm] = useState<{
    name: string;
    email: string;
    phone: string;
    telegramUsername: string;
    city: string;
    customCity?: string;
    subcity: string;
    customSubcity?: string;
    specificArea: string;
    customSpecificArea?: string;
    landmark: string;
    customLandmark?: string;
    designation: AdminDesignation;
    roleTitle: string;
    customRoleTitle?: string;
    permissions: AdminPermissions;
  }>({
    name: '',
    email: '',
    phone: '',
    telegramUsername: '',
    city: 'Addis Ababa',
    subcity: 'Bole',
    specificArea: '',
    landmark: '',
    designation: 'academic_coordinator',
    roleTitle: 'Academic Coordinator',
    permissions: {
      canVerifyPayments: false,
      canVerifyTutors: true,
      canPostJobs: true,
      canApproveReports: true,
      canManageApplications: true,
      canAssignRoles: false,
    }
  });

  const handleOpenAddSubAdmin = () => {
    setEditingSubAdminId(null);
    setSubAdminForm({
      name: '',
      email: '',
      phone: '',
      telegramUsername: '',
      city: 'Addis Ababa',
      subcity: 'Bole',
      specificArea: '',
      landmark: '',
      designation: 'academic_coordinator',
      roleTitle: 'Academic Coordinator',
      permissions: {
        canVerifyPayments: false,
        canVerifyTutors: true,
        canPostJobs: true,
        canApproveReports: true,
        canManageApplications: true,
        canAssignRoles: false,
      }
    });
    setIsSubAdminModalOpen(true);
  };

  const handleOpenEditSubAdmin = (admin: SubAdminUser) => {
    setEditingSubAdminId(admin.id);
    setSubAdminForm({
      name: admin.name,
      email: admin.email,
      phone: admin.phone || '',
      telegramUsername: admin.telegramUsername || '',
      city: admin.city || 'Addis Ababa',
      subcity: admin.subcity || 'Bole',
      specificArea: admin.specificArea || '',
      landmark: admin.landmark || '',
      designation: admin.designation,
      roleTitle: admin.roleTitle,
      customRoleTitle: admin.customRoleTitle || (admin.designation === 'other' ? admin.roleTitle : ''),
      permissions: { ...admin.permissions }
    });
    setIsSubAdminModalOpen(true);
  };

  const handleSaveSubAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subAdminForm.name.trim() || !subAdminForm.email.trim()) {
      showToast('error', 'Name and Email are required.');
      return;
    }

    // Obligate Ethiopian phone sequence
    if (subAdminForm.phone.trim()) {
      const phoneCheck = validateEthiopianPhone(subAdminForm.phone);
      if (!phoneCheck.isValid) {
        showToast('error', phoneCheck.error || 'Invalid Ethiopian phone number sequence.');
        return;
      }
    }

    // Uniqueness validation on Email, Telegram Username, Full Name
    const uniqueness = checkRegistrationUniqueness(
      {
        email: subAdminForm.email,
        telegramUsername: subAdminForm.telegramUsername,
        fullName: subAdminForm.name,
        currentUserId: editingSubAdminId || undefined,
      },
      existingUsers
    );

    if (!uniqueness.isUnique) {
      const firstErr = 
        uniqueness.fieldErrors.email || 
        uniqueness.fieldErrors.telegramUsername || 
        uniqueness.fieldErrors.fullName;
      showToast('error', firstErr || 'Duplicate administrative credentials found.');
      return;
    }

    const resolvedCity = subAdminForm.city === 'Other'
      ? (subAdminForm.customCity?.trim() || 'Custom City')
      : subAdminForm.city;
    const resolvedSubcity = subAdminForm.subcity === 'Other'
      ? (subAdminForm.customSubcity?.trim() || 'Custom Subcity')
      : subAdminForm.subcity;
    const resolvedArea = subAdminForm.specificArea === 'Other'
      ? (subAdminForm.customSpecificArea?.trim() || 'Custom Area')
      : (subAdminForm.customSpecificArea?.trim() || subAdminForm.specificArea);
    const resolvedLandmark = subAdminForm.landmark === 'Other'
      ? (subAdminForm.customLandmark?.trim() || 'Custom Landmark')
      : (subAdminForm.customLandmark?.trim() || subAdminForm.landmark);
    const resolvedRoleTitle = subAdminForm.designation === 'other'
      ? (subAdminForm.customRoleTitle?.trim() || 'Custom Sub-Admin')
      : subAdminForm.roleTitle;
    const resolvedCustomRoleTitle = subAdminForm.designation === 'other'
      ? (subAdminForm.customRoleTitle?.trim() || 'Custom Sub-Admin')
      : undefined;

    if (editingSubAdminId) {
      // Update existing
      const updated = subAdmins.map(s => {
        if (s.id === editingSubAdminId) {
          return {
            ...s,
            name: subAdminForm.name,
            email: subAdminForm.email,
            phone: subAdminForm.phone,
            telegramUsername: subAdminForm.telegramUsername,
            city: resolvedCity,
            subcity: resolvedSubcity,
            specificArea: resolvedArea,
            landmark: resolvedLandmark,
            designation: subAdminForm.designation,
            role: subAdminForm.designation,
            roleTitle: resolvedRoleTitle,
            customRoleTitle: resolvedCustomRoleTitle,
            permissions: subAdminForm.permissions,
          };
        }
        return s;
      });
      onUpdateSubAdmins(updated);
      showToast('success', `Updated permissions for ${subAdminForm.name}!`);
    } else {
      // Create new sub-admin
      const newAdmin: SubAdminUser = {
        id: `admin-${Date.now()}`,
        name: subAdminForm.name,
        email: subAdminForm.email,
        phone: subAdminForm.phone || '+251 91 123 4567',
        telegramUsername: subAdminForm.telegramUsername,
        city: resolvedCity,
        subcity: resolvedSubcity,
        specificArea: resolvedArea,
        landmark: resolvedLandmark,
        designation: subAdminForm.designation,
        role: subAdminForm.designation,
        roleTitle: resolvedRoleTitle,
        customRoleTitle: resolvedCustomRoleTitle,
        status: 'active',
        addedAt: new Date().toISOString().split('T')[0],
        lastActive: 'Newly Provisioned',
        permissions: subAdminForm.permissions,
      };
      onUpdateSubAdmins([...subAdmins, newAdmin]);
      showToast('success', `Sub-Admin ${newAdmin.name} provisioned with custom access rights!`);
    }
    setIsSubAdminModalOpen(false);
  };

  const handleToggleSubAdminStatus = (id: string) => {
    if (id === 'admin-super-1') {
      showToast('error', 'Cannot suspend the Super Administrator root account.');
      return;
    }
    const updated = subAdmins.map(s => {
      if (s.id === id) {
        const newStatus = s.status === 'active' ? 'suspended' as const : 'active' as const;
        return { ...s, status: newStatus };
      }
      return s;
    });
    onUpdateSubAdmins(updated);
    showToast('info', 'Sub-Admin status updated.');
  };

  const handleDeleteSubAdmin = (id: string) => {
    if (id === 'admin-super-1') {
      showToast('error', 'Cannot remove the Super Administrator root account.');
      return;
    }
    if (simulatedSubAdminId === id) {
      setSimulatedSubAdminId(null);
    }
    const updated = subAdmins.filter(s => s.id !== id);
    onUpdateSubAdmins(updated);
    showToast('info', 'Sub-Admin removed from active staff roster.');
  };

  // Counts for pending action items
  const pendingPayments = payments.filter(p => p.status === 'pending');
  const pendingMemberships = allTutorsList.filter(t => t.membershipStatus !== 'verified' && t.membershipStatus !== 'declined');
  const pendingServiceFees = applications.filter(a => a.status === 'approved' && a.serviceFeeStatus === 'pending_verification');
  const pendingReports = reports.filter(r => r.status === 'pending_admin');
  const pendingApps = applications.filter(a => a.status === 'pending');

  const handleParentApprove = async (parentId: string) => {
    await Promise.resolve(onApproveParent?.(parentId));
  };

  const handleParentDecline = async (parentId: string) => {
    await Promise.resolve(onDeclineParent?.(parentId));
  };

  const handleTutorApprove = async (tutorId: string) => {
    await Promise.resolve(onApproveTutor?.(tutorId));
    setSelectedTutorDossier((prev) => {
      if (!prev || prev.tutor.id !== tutorId) return prev;
      const wasAlreadyProfileApproved = prev.tutor.profileStatus === 'PROFILE_APPROVED';
      const keepVerified =
        wasAlreadyProfileApproved &&
        prev.tutor.membership500Status === 'VERIFIED' &&
        Boolean(prev.tutor.membershipReceiptUrl);
      const keepReceiptSubmitted =
        wasAlreadyProfileApproved &&
        !keepVerified &&
        prev.tutor.membership500Status === 'RECEIPT_SUBMITTED' &&
        Boolean(prev.tutor.membershipReceiptUrl);
      return {
        ...prev,
        tutor: {
          ...prev.tutor,
          profileStatus: 'PROFILE_APPROVED',
          accreditationStatus: 'approved',
          membership500Status: keepVerified
            ? 'VERIFIED'
            : keepReceiptSubmitted
            ? 'RECEIPT_SUBMITTED'
            : 'UNPAID',
          membershipStatus: keepVerified
            ? 'verified'
            : keepReceiptSubmitted
            ? 'pending_verification'
            : 'unpaid',
        },
        reg: prev.reg
          ? {
              ...prev.reg,
              status: 'approved' as any,
              profileStatus: 'PROFILE_APPROVED',
              accreditationStatus: 'approved',
              membership500Status: keepVerified
                ? 'VERIFIED'
                : keepReceiptSubmitted
                ? 'RECEIPT_SUBMITTED'
                : 'UNPAID',
              membershipStatus: keepVerified
                ? 'verified'
                : keepReceiptSubmitted
                ? 'pending_verification'
                : 'unpaid',
            }
          : prev.reg,
      };
    });
  };

  const handleTutorDecline = async (tutorId: string) => {
    await Promise.resolve(onDeclineTutor?.(tutorId));
    setSelectedTutorDossier((prev) =>
      prev && prev.tutor.id === tutorId
        ? {
            ...prev,
            tutor: {
              ...prev.tutor,
              profileStatus: 'DECLINED',
              membership500Status: 'DECLINED',
              membershipStatus: 'declined',
              accreditationStatus: 'declined',
            },
            reg: prev.reg
              ? {
                  ...prev.reg,
                  status: 'declined' as any,
                  profileStatus: 'DECLINED',
                  membership500Status: 'DECLINED',
                }
              : prev.reg,
          }
        : prev
    );
  };

  const handlePaymentAction = async (id: string, status: 'approved' | 'rejected') => {
    await Promise.resolve(onUpdatePaymentStatus(id, status));
    showToast(status === 'approved' ? 'success' : 'error', `Parent payment marked as ${status}.`);
  };

  const handleMembershipAction = async (tutorId: string, status: 'verified' | 'unpaid') => {
    await Promise.resolve(onUpdateTutorMembership(tutorId, status));
    setSelectedTutorDossier((prev) =>
      prev && prev.tutor.id === tutorId
        ? {
            ...prev,
            tutor: {
              ...prev.tutor,
              profileStatus: 'PROFILE_APPROVED',
              accreditationStatus: 'approved',
              membership500Status: status === 'verified' ? 'VERIFIED' : 'UNPAID',
              membershipStatus: status,
            },
          }
        : prev
    );
    showToast(status === 'verified' ? 'success' : 'error', `Tutor 500 ETB membership marked as ${status}.`);
  };

  const handleServiceFeeAction = async (appId: string, status: 'approved' | 'rejected') => {
    await Promise.resolve(onUpdateServiceFeeStatus(appId, status));
    showToast(status === 'approved' ? 'success' : 'error', `Placement payment marked as ${status}. Contract updated.`);
  };

  const resolveDefaultTargetParentIdForReport = (rep: any): string => {
    if (!rep) return '';
    const explicitSelected = selectedDispatchParentByReportId[rep.id];
    if (explicitSelected !== undefined) return explicitSelected;
    const optTarget = optimisticReportTargetParent[rep.id]?.targetParentId;
    if (optTarget) return optTarget;
    const savedTargetId = String(rep.targetParentId || rep.parentId || '').trim();
    if (savedTargetId) {
      const byId = parentRegistrations.find((p: any) => String(p.id) === savedTargetId);
      if (byId) return String(byId.id);
    }
    const repEmail = String(rep.parentEmail || '').trim().toLowerCase();
    if (repEmail) {
      const byEmail = parentRegistrations.find(
        (p: any) => String(p.email || '').trim().toLowerCase() === repEmail
      );
      if (byEmail) return String(byEmail.id);
    }
    const repStudent = String(rep.studentName || '').trim().toLowerCase();
    if (repStudent) {
      const byStudent = parentRegistrations.find(
        (p: any) => String(p.studentFullName || '').trim().toLowerCase() === repStudent
      );
      if (byStudent) return String(byStudent.id);
    }
    return '';
  };

  const handleReportApprove = async (reportId: string, explicitParentId?: string) => {
    const targetRep = reports.find((r) => r.id === reportId) || selectedReportToRead;
    const chosenParentId =
      explicitParentId !== undefined
        ? explicitParentId
        : targetRep
          ? resolveDefaultTargetParentIdForReport(targetRep)
          : '';
    const matchedParent = parentRegistrations.find(
      (p: any) => String(p.id) === String(chosenParentId)
    );

    if (parentRegistrations.length > 0 && !matchedParent) {
      showToast(
        'error',
        'Please choose a parent from the "Select Parent to Dispatch To" dropdown before dispatching.',
        'Select Target Parent'
      );
      return;
    }

    const targetParentId = matchedParent
      ? String(matchedParent.id)
      : String((targetRep as any)?.targetParentId || (targetRep as any)?.parentId || '');
    const targetParentName = matchedParent
      ? String(matchedParent.parentFullName || matchedParent.name || 'Registered Parent')
      : String((targetRep as any)?.targetParentName || (targetRep as any)?.parentName || '');
    const targetParentEmail = matchedParent?.email
      ? String(matchedParent.email).trim()
      : String(targetRep?.parentEmail || '');

    setOptimisticReportStatus((prev) => ({
      ...prev,
      [reportId]: { status: 'approved_for_parent' },
    }));
    if (targetParentId || targetParentName) {
      setOptimisticReportTargetParent((prev) => ({
        ...prev,
        [reportId]: {
          targetParentId,
          targetParentName,
          parentEmail: targetParentEmail,
        },
      }));
    }

    await Promise.resolve(onApproveReportForParent(reportId));

    try {
      const nowTs = Date.now() + 1;
      const approvedDate = new Date().toISOString().split('T')[0];
      const baseReports =
        Array.isArray(reportsProp) && reportsProp.length > 0
          ? reportsProp
          : JSON.parse(safeStorage.getItem('ador_reports') || '[]');
      if (Array.isArray(baseReports)) {
        const updatedReports = baseReports.map((r: any) =>
          r.id === reportId
            ? {
                ...r,
                status: 'approved_for_parent',
                adminApprovedDate: approvedDate,
                targetParentId,
                targetParentName,
                parentId: targetParentId || r.parentId,
                parentName: targetParentName || r.parentName,
                ...(targetParentEmail ? { parentEmail: targetParentEmail } : {}),
                updatedAt: nowTs,
              }
            : r
        );
        safeStorage.setItem('ador_reports', JSON.stringify(updatedReports));
        syncManager.broadcast('ador_reports', updatedReports);
        await syncManager.commitStateMutationToServer({ reports: updatedReports });
      }
    } catch {}

    setSelectedReportToRead((prev) =>
      prev && prev.id === reportId
        ? ({
            ...prev,
            status: 'approved_for_parent',
            targetParentId,
            targetParentName,
            parentId: targetParentId || (prev as any).parentId,
            parentName: targetParentName || (prev as any).parentName,
            ...(targetParentEmail ? { parentEmail: targetParentEmail } : {}),
          } as any)
        : prev
    );
    showToast(
      'success',
      targetParentName
        ? `Report verified by Admin and dispatched to ${targetParentName} (${formatShortParentId(targetParentId)})!`
        : 'Report verified by Admin and dispatched to Parent for sign-off!',
      'Report Dispatched'
    );
  };

  const handleReportDecline = async (reportId: string, reason?: string) => {
    const feedback = reason || 'Revision requested by Admin Desk.';
    if (onDeclineReport) {
      await Promise.resolve(onDeclineReport(reportId, reason));
    }
    setSelectedReportToRead((prev) =>
      prev && prev.id === reportId
        ? { ...prev, status: 'rejected', adminDeclineFeedback: feedback }
        : prev
    );
    showToast('info', 'Report marked as declined and sent back to tutor for revision.', 'Report Declined');
  };

  const handleAppAction = async (appId: string, status: 'approved' | 'declined') => {
    await Promise.resolve(onUpdateApplicationStatus(appId, status));
    if (status === 'approved') {
      showToast('success', 'Tutor accepted for job! Placement card unlocked for 60%/23% payment option.', 'Tutor Accepted');
    } else {
      showToast('info', 'Application declined.');
    }
  };

  const handleSendPayoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const typedName = manualTutorName.trim();
    const matchedFromList =
      tutors.find(t => t.id === payoutTutorId) ||
      (typedName
        ? tutors.find(t => t.name.toLowerCase() === typedName.toLowerCase())
        : undefined);

    const targetTutor = matchedFromList
      ? {
          id: matchedFromList.id,
          name: typedName || matchedFromList.name,
          email: manualTutorEmail.trim() || matchedFromList.email || 'tutor@adortutorial.com',
          phone: manualTutorPhone.trim() || matchedFromList.phone || '+251 91 123 4567',
        }
      : {
          id: `manual-tutor-${Date.now()}`,
          name: typedName || 'Accredited Tutor',
          email: manualTutorEmail.trim() || 'tutor@adortutorial.com',
          phone: manualTutorPhone.trim() || '+251 91 123 4567',
        };

    if (!typedName && !matchedFromList) {
      showToast('error', 'Please enter or select a recipient tutor name.');
      return;
    }

    const ref = payoutReference || ('TXN-DISB-' + Math.floor(100000 + Math.random() * 900000));
    const receipt = payoutScreenshotUrl || createReceiptPlaceholder(
      'cbe',
      ref,
      parseFloat(payoutAmount || '8000').toLocaleString('en-US', { minimumFractionDigits: 2 }),
      targetTutor.name,
      `Tutor Monthly Payment - ${payoutMonth}`
    );

    setIsSendingPayout(true);
    setTimeout(() => {
      if (onSendPayout) {
        onSendPayout({
          tutorId: targetTutor.id,
          tutorName: targetTutor.name,
          tutorEmail: targetTutor.email,
          tutorPhone: targetTutor.phone,
          studentName: payoutStudentName,
          month: payoutMonth,
          teachingHours: parseInt(payoutHours, 10) || 16,
          amount: parseFloat(payoutAmount) || 8000,
          method: payoutMethod,
          reference: ref,
          receiptScreenshotUrl: receipt,
          notes: payoutNotes || `Monthly payment for ${payoutMonth} (${payoutHours} hours). Well done!`,
        });
      }

      setIsSendingPayout(false);
      setPayoutReference('');
      setPayoutNotes('');
      setPayoutScreenshotUrl(null);
      showToast('success', `Monthly payout voucher and receipt screenshot successfully sent to ${targetTutor.name}!`, 'Receipt Sent');
    }, 400);
  };

  return (
    <div {...getRtlLayoutAttrs(language)} className="space-y-8 pb-12 w-full max-w-full overflow-x-hidden">
      
      {/* Top Admin Quick Navigation Bar */}
      <div className="bg-[#004AAD] border border-white rounded-2xl p-3.5 px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-md text-white w-full max-w-full overflow-x-hidden min-w-0">
        <div className="flex items-center gap-2.5 min-w-0 max-w-full flex-wrap">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse shadow-sm text-[#004AAD] shrink-0" />
          <span className="font-extrabold text-white text-xs sm:text-sm break-words [overflow-wrap:anywhere] min-w-0">
            {cardTr.adminExecutiveHub || 'Ador Executive Operations Console'}
          </span>
          <span className="hidden md:inline text-white font-medium break-words [overflow-wrap:anywhere] min-w-0">
            &bull; {cardTr.adorCentralDesk || 'Central Administrative Management Desk'}
          </span>
        </div>
        {activeSubAdmin && (
          <button
            type="button"
            onClick={() => setSimulatedSubAdminId(null)}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-white text-[#004AAD] font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer border border-[#004AAD] max-w-full min-w-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
            <span className="break-words [overflow-wrap:anywhere]">{govTr.returnToSuperAdminBtn}</span>
          </button>
        )}
      </div>

      {/* Persistent Inspection Banner when Super Admin is viewing through a Sub-Admin perspective */}
      {activeSubAdmin && (
        <div className="bg-[#004AAD] text-white px-5 py-3.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg border border-white animate-fade-in w-full max-w-full overflow-x-hidden min-w-0">
          <div className="flex items-center gap-3 min-w-0 max-w-full">
            <div className="p-2 bg-[#004AAD] rounded-xl text-white shrink-0">
              <Sliders className="w-5 h-5 text-white shrink-0" />
            </div>
            <div className="min-w-0 max-w-full">
              <p className="text-xs sm:text-sm font-black text-white break-words [overflow-wrap:anywhere]">
                {govTr.activePerspectiveLabel} <span className="underline decoration-white break-words [overflow-wrap:anywhere]">{getLocalizedPersonName(activeSubAdmin.name, language)}</span> ({getLocalizedRoleName(activeSubAdmin.roleTitle || activeSubAdmin.designation, language) || activeSubAdmin.roleTitle || activeSubAdmin.designation.replace('_', ' ')})
              </p>
              <p className="text-xs sm:text-sm text-white break-words [overflow-wrap:anywhere]">
                {govTr.staffEmailLabel}: <span className="break-all sm:break-words [overflow-wrap:anywhere]">{activeSubAdmin.email}</span> &bull; {govTr.isolatedPerspectiveDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSimulatedSubAdminId(null)}
            className="px-3.5 py-1.5 rounded-xl bg-white text-[#004AAD] font-black text-xs sm:text-sm hover:bg-white transition-all shadow-sm cursor-pointer border border-[#004AAD] max-w-full break-words [overflow-wrap:anywhere]"
          >
            &larr; {govTr.returnToSuperAdminBtn}
          </button>
        </div>
      )}

      {/* Executive Banner with Role Identity and Switcher (#004AAD Standardized Header) */}
      <div className="bg-[#004AAD] rounded-3xl p-4 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-white w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col gap-5 relative z-10 w-full max-w-full min-w-0">
          {/* Top Row: Profile Avatar & Full-Width Title / Perspective Block */}
          <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0 w-full max-w-full">
            <div className="relative group shrink-0 flex items-center">
              <UserAvatar
                avatarUrl={adminAvatar}
                name={getLocalizedPersonName(effectiveUser.name, language)}
                role="admin"
                size="xl"
                className="h-28 w-28 sm:h-34 sm:w-34"
              />
              <label
                htmlFor="admin-avatar-upload"
                className="absolute inset-0 rounded-2xl bg-[#004AAD] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity text-white text-[10px] font-bold z-10"
                title={cardTr.changePhoto || 'Change Admin Profile Photo'}
              >
                <Camera className="w-5 h-5 mb-0.5 text-white" />
                <span>{cardTr.changePhoto || 'Upload'}</span>
              </label>
              <input
                id="admin-avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <span className="absolute -bottom-1 -right-1 p-1 bg-[#004AAD] text-white rounded-lg shadow-sm" title="Active Admin Console">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>

            <div className="flex-1 min-w-0 w-full max-w-full space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                <span className="px-2.5 py-1 rounded-lg bg-[#004AAD] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-xs">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{cardTr.adorCentralDesk || 'ADOR CENTRAL DESK'}</span>
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs sm:text-sm font-bold bg-[#004AAD] text-white border border-white uppercase tracking-wider">
                  {currentDesignation === 'super_admin' ? (cardTr.adminRoleSuper || 'Root Super Administrator') :
                   currentDesignation === 'academic_coordinator' ? (cardTr.adminRoleAcademic || 'Academic Coordinator Sub-Admin') :
                   currentDesignation === 'finance_officer' ? (cardTr.adminRoleFinance || 'Finance Sub-Admin') : (cardTr.adminRoleCounselor || 'Counselor Sub-Admin')}
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black tracking-tight text-white leading-tight max-w-full">
                {cardTr.adminExecutiveHub || 'Ador Tutorial Center — Executive Operations Hub'}
              </h2>

              <p className="text-xs sm:text-sm text-white max-w-3xl leading-relaxed min-w-0">
                <span className="font-semibold text-white">{cardTr.signedInAs || 'Signed in as'}:</span>{' '}
                <strong className="text-white">{getLocalizedPersonName(effectiveUser.name, language)}</strong>{' '}
                (<span className="break-all sm:break-normal">{effectiveUser.email}</span>).{' '}
                {cardTr.activeSessionScopes || 'Active session permissions are enforced with role-isolated dashboard scopes.'}
              </p>

              {/* Dynamic Sub-Admin Account Navigator for Super Admin */}
              {(!currentUser.adminDesignation || currentUser.adminDesignation === 'super_admin' || Boolean(activeSubAdmin)) && (
                <div className="mt-3 bg-white rounded-2xl p-4 shadow-md border border-[#004AAD] w-full max-w-2xl text-[#004AAD] space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 min-w-0 w-full">
                    <span className="text-xs sm:text-sm font-bold text-[#004AAD] inline-flex flex-wrap items-center gap-2 min-w-0">
                      <Sliders className="w-4 h-4 text-[#004AAD] shrink-0" />
                      <span>{cardTr.auditPerspectiveLabel || 'Audit Perspective As:'}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#004AAD] text-white shrink-0">
                      {liveActiveSubAdmins.length} Active Sub-Admin{liveActiveSubAdmins.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full min-w-0">
                    <select
                      aria-label={cardTr.auditPerspectiveLabel || 'Audit Perspective As'}
                      value={activeSubAdmin ? activeSubAdmin.id : '__super_admin__'}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setSimulatedSubAdminId(nextVal === '__super_admin__' ? null : nextVal);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-[#004AAD] border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] cursor-pointer truncate min-w-0"
                    >
                      <option value="__super_admin__" className="text-xs sm:text-sm">
                        {cardTr.adminRoleSuper || 'Root Super Admin'} — {currentUser.email || 'admin@adortutorial.com'} (Unrestricted All Desks)
                      </option>
                      {liveActiveSubAdmins.map((sub) => {
                        const subDisplayRole = (sub.role === 'other' || sub.designation === 'other')
                          ? (sub.customRoleTitle || sub.roleTitle || 'Sub-Admin')
                          : (getLocalizedRoleName(sub.roleTitle || sub.designation, language) || sub.roleTitle || sub.designation.replace('_', ' '));
                        const assignedDesks = getSubAdminAssignedDesksSummary(sub);
                        return (
                          <option key={sub.id} value={sub.id} className="text-xs sm:text-sm">
                            {getLocalizedPersonName(sub.name, language)} — {sub.email} (ID: {sub.id}) • {subDisplayRole} [{assignedDesks.join(', ')}]
                          </option>
                        );
                      })}
                    </select>

                    {activeSubAdmin && (
                      <button
                        type="button"
                        onClick={() => setSimulatedSubAdminId(null)}
                        className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#004AAD] text-white border border-white shadow-xs hover:opacity-95 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>{govTr.returnToSuperAdminBtn || 'Return to Root Super Admin'}</span>
                      </button>
                    )}
                  </div>

                  {/* Quick-Switch Buttons for Root Super Admin and Live Active Sub-Admins */}
                  <div className="flex flex-wrap items-center gap-2 w-full min-w-0">
                    <button
                      type="button"
                      onClick={() => setSimulatedSubAdminId(null)}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer border ${
                        !activeSubAdmin
                          ? 'bg-[#004AAD] text-white border-white shadow-xs'
                          : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-white'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{cardTr.adminRoleSuper || 'Root Super Admin'}</span>
                    </button>
                    {liveActiveSubAdmins.map((sub) => {
                      const subDisplayRole = (sub.role === 'other' || sub.designation === 'other')
                        ? (sub.customRoleTitle || sub.roleTitle || 'Sub-Admin')
                        : (getLocalizedRoleName(sub.roleTitle || sub.designation, language) || sub.roleTitle || sub.designation.replace('_', ' '));
                      const assignedDesks = getSubAdminAssignedDesksSummary(sub);
                      const isSelected = activeSubAdmin?.id === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setSimulatedSubAdminId(sub.id)}
                          title={`${sub.name} (${sub.email} • ID: ${sub.id}) — Assigned Desks: ${assignedDesks.join(', ')}`}
                          className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer border max-w-full min-w-0 ${
                            isSelected
                              ? 'bg-[#004AAD] text-white border-white shadow-xs'
                              : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-white'
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-white text-[#004AAD]' : 'bg-[#004AAD] text-white'}`} />
                          <span className="truncate text-left min-w-0">
                            {getLocalizedPersonName(sub.name, language)} • {sub.email} ({subDisplayRole} — {assignedDesks.length} Desk{assignedDesks.length === 1 ? '' : 's'})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Sub-Admin Inspection Scope Banner */}
                  {activeSubAdmin && (
                    <div className="pt-2.5 border-t border-[#004AAD] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#004AAD] min-w-0 w-full">
                      <div className="space-y-1 min-w-0">
                        <div className="font-extrabold flex flex-wrap items-center gap-1.5 min-w-0">
                          <span>Inspecting Sub-Admin Workspace:</span>
                          <span className="underline">{getLocalizedPersonName(activeSubAdmin.name, language)}</span>
                          <span>({activeSubAdmin.email} • ID: {activeSubAdmin.id})</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="font-bold">Assigned Desk Permissions:</span>
                          {getSubAdminAssignedDesksSummary(activeSubAdmin).map((deskName) => (
                            <span
                              key={deskName}
                              className="px-2 py-0.5 rounded-md text-xs font-bold bg-[#004AAD] text-white border border-white"
                            >
                              {deskName}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSimulatedSubAdminId(null)}
                        className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-[#004AAD] text-white border border-white shadow-xs hover:opacity-95 transition-all cursor-pointer shrink-0 self-start sm:self-center"
                      >
                        {govTr.returnToSuperAdminBtn || 'Return to Root Super Admin'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Action Bar: Full-Width Wrapping Row */}
          <div className="flex flex-wrap gap-2.5 w-full pt-2 border-t border-white/25 min-w-0">
            <button
              type="button"
              onClick={() => {
                setNewAdminEmail('');
                setConfirmAdminEmail('');
                setEmailChangeCurrentPass('');
                setEmailChangeError('');
                setEmailChangeSuccess(false);
                setIsChangeEmailOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-white text-[#004AAD] transition-all border border-[#004AAD] shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#004AAD] shrink-0" />
              <span>{language === 'am' ? 'ኢሜይል ቀይር' : 'Change Email'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsChangePasswordOpen(true)}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-white text-[#004AAD] transition-all border border-[#004AAD] shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-[#004AAD] shrink-0" />
              <span>{cardTr.changePassword || 'Change Password'}</span>
            </button>
            <label
              htmlFor="admin-avatar-upload-btn"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-white text-[#004AAD] transition-all border border-[#004AAD] shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-[#004AAD] shrink-0" />
              <span>{cardTr.changePhoto || 'Change Photo'}</span>
            </label>
            <input
              id="admin-avatar-upload-btn"
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
            {isSuperAdmin && (
              <button
                onClick={handleOpenAddSubAdmin}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-white text-[#004AAD] transition-all border border-[#004AAD] shadow-md inline-flex items-center justify-center cursor-pointer"
              >
                <span>{cardTr.btnProvisionSubAdmin || '+ Provision Sub-Admin'}</span>
              </button>
            )}

            {canPostJobs && (
              <button
                onClick={onOpenNewJobModal}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-white text-[#004AAD] transition-all border border-[#004AAD] shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#004AAD] shrink-0" />
                <span>{cardTr.btnPostOpening || 'Post New Job Opening'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* KPI Metrics Grid - Cleanly Contained Card Headers & Right-Aligned Status Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 w-full max-w-full overflow-x-hidden">
        {/* Parent Payments */}
        {canViewPayments && (
          <div 
            onClick={() => setActiveTab('payments')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'payments' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {cardTr.kpiParentPayments}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {pendingPayments.length} {cardTr.badgePending || 'Pending'}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{payments.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{cardTr.kpiParentPaymentsSub}</p>
            </div>
          </div>
        )}

        {/* Registered Tutors */}
        {canViewMembership && (
          <div 
            onClick={() => setActiveTab('membership')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'membership' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {cardTr.kpiTutors}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {pendingMemberships.length} {cardTr.badgeToVerify || 'To Verify'}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{tutors.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{cardTr.kpiTutorsSub}</p>
            </div>
          </div>
        )}

        {/* Service Fees Desk */}
        {canViewServiceFees && (
          <div 
            onClick={() => setActiveTab('service fees')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'service fees' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {cardTr.kpiServiceFees}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {pendingServiceFees.length} {cardTr.badgeAction || 'Action'}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">
                {applications.filter(a => a.status === 'approved').length}
              </p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{cardTr.kpiServiceFeesSub}</p>
            </div>
          </div>
        )}

        {/* Monthly Reports */}
        {canViewReports && (
          <div 
            onClick={() => setActiveTab('reports')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'reports' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {cardTr.kpiReports}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {pendingReports.length} {cardTr.badgeReview || 'Review'}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{reports.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{cardTr.kpiReportsSub}</p>
            </div>
          </div>
        )}

        {/* Daily Tutor Attendance Reports (Requirement 6) */}
        {canViewDailyReports && (
          <div 
            onClick={() => setActiveTab('daily_reports')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'daily_reports' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {admTr.kpiDailyReportsTitle}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {dailyReports.filter(d => d.status !== 'verified').length} {admTr.kpiDailyReportsBadgeToVerify}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{dailyReports.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{admTr.kpiDailyReportsDesc}</p>
            </div>
          </div>
        )}

        {/* Parent Support Inquiries (Requirement 7) */}
        {canViewInquiries && (
          <div 
            onClick={() => setActiveTab('inquiries')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'inquiries' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {admTr.kpiParentQueriesTitle}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {parentInquiries.filter(i => i.status !== 'resolved').length} {admTr.kpiParentQueriesBadgePending}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{parentInquiries.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{admTr.kpiParentQueriesDesc}</p>
            </div>
          </div>
        )}

        {/* Tutor Payouts */}
        {canViewPayouts && (
          <div 
            onClick={() => setActiveTab('payouts')}
            className={`cursor-pointer bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all text-[#004AAD] min-w-0 max-w-full overflow-hidden flex flex-col justify-between ${
              activeTab === 'payouts' ? 'border-[#004AAD] ring-2 ring-[#004AAD]' : 'border-[#004AAD] hover:border-[#004AAD]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 w-full min-w-0">
              <span className="text-xs font-bold text-[#004AAD] uppercase tracking-wider truncate min-w-0">
                {cardTr.kpiPayouts}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] border border-[#004AAD] shrink-0 whitespace-nowrap ml-auto">
                {payouts.length} {cardTr.badgeSent || 'Sent'}
              </span>
            </div>
            <div>
              <p className="text-2xl font-black text-[#004AAD]">{payouts.length}</p>
              <p className="text-xs font-semibold text-[#004AAD] mt-1">{cardTr.kpiPayoutsSub}</p>
            </div>
          </div>
        )}
      </div>

      {/* Executive Navigation Bar & Desk Lister - Contained in Viewport with Zero Horizontal Overflow */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 border-2 border-[#004AAD] shadow-xs space-y-3 w-full max-w-full overflow-hidden text-[#004AAD]">
        {/* Mobile Quick Executive Desk Switcher */}
        <div className="sm:hidden flex items-center justify-between gap-2 pb-2 border-b border-[#004AAD]">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#004AAD] shrink-0">
            {cardTr.adminExecutiveHub || 'Executive Navigator'}
          </span>
          <select
            aria-label="Executive Desk Selector"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as any)}
            className="w-full max-w-[220px] px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
          >
            {canViewParentDesk && <option value="parent_desk">{cardTr.registeredParentDeskTitle || 'Registered Parent Desk'}</option>}
            {canViewTutorDesk && <option value="tutor_desk">{cardTr.registeredTutorDeskTitle || 'Registered Tutor Desk'}</option>}
            {canViewParentRequests && <option value="parent_requests">{deskT.tabParentRequests} ({parentTutoringRequests.length})</option>}
            {canViewResignedTutors && <option value="resigned_tutors">{deskT.tabResignedTutors} ({tutorResignations.length})</option>}
            {canViewPayments && <option value="payments">{pa.tabParentPayments || deskT.tabPayments}</option>}
            {canViewMembership && <option value="membership">{pa.tabTutorMemberships || deskT.tabMembership}</option>}
            {canViewServiceFees && <option value="service fees">{cardTr.deskServiceFeesTitle || cardTr.kpiServiceFees || 'Tutor Placement Payment Desk'}</option>}
            {canViewReports && <option value="reports">{pa.tabReports || deskT.tabReports}</option>}
            {canViewDailyReports && <option value="daily_reports">{admTr.tabDailyReports}</option>}
            {canViewInquiries && <option value="inquiries">{admTr.tabParentQueries}</option>}
            {canViewJobs && <option value="jobs">{pa.tabJobs || deskT.tabJobs}</option>}
            {canViewPayouts && <option value="payouts">{pa.tabPayouts || 'Tutor Monthly Payouts & Receipts'}</option>}
            {canViewRoles && <option value="roles">{pa.tabSubAdmins || deskT.tabRoles}</option>}
            {canViewAuditBackup && <option value="audit_backup">{deskT.tabAuditBackup}</option>}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full max-w-full">
          {canViewParentDesk && (
            <button
              id="admin-tab-parent-desk"
              type="button"
              onClick={() => setActiveTab('parent_desk')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'parent_desk'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{cardTr.registeredParentDeskTitle || 'Registered Parent Desk'}</span>
              {parentRegistrations.filter((p: any) => p.status !== 'verified' && p.status !== 'declined').length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'parent_desk'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {parentRegistrations.filter((p: any) => p.status !== 'verified' && p.status !== 'declined').length}
                </span>
              )}
            </button>
          )}

          {canViewTutorDesk && (
            <button
              id="admin-tab-tutor-desk"
              type="button"
              onClick={() => setActiveTab('tutor_desk')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'tutor_desk'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{cardTr.registeredTutorDeskTitle || 'Registered Tutor Desk'}</span>
              {allTutorsList.filter(t => t.membershipStatus !== 'verified' && t.membershipStatus !== 'declined').length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'tutor_desk'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {allTutorsList.filter(t => t.membershipStatus !== 'verified' && t.membershipStatus !== 'declined').length}
                </span>
              )}
            </button>
          )}

          {canViewParentRequests && (
            <button
              id="admin-tab-parent-requests"
              type="button"
              onClick={() => setActiveTab('parent_requests')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer active:opacity-75 ${
                activeTab === 'parent_requests'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{deskT.tabParentRequests}</span>
              {parentTutoringRequests.filter((r: any) => r.status !== 'assigned').length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'parent_requests'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {parentTutoringRequests.filter((r: any) => r.status !== 'assigned').length}
                </span>
              )}
            </button>
          )}

          {canViewResignedTutors && (
            <button
              id="admin-tab-resigned-tutors"
              type="button"
              onClick={() => setActiveTab('resigned_tutors')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer active:opacity-75 ${
                activeTab === 'resigned_tutors'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{deskT.tabResignedTutors}</span>
              {tutorResignations.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'resigned_tutors'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {tutorResignations.length}
                </span>
              )}
            </button>
          )}

          {canViewPayments && (
            <button
              id="admin-tab-payments"
              onClick={() => setActiveTab('payments')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'payments'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabParentPayments}</span>
              {pendingPayments.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'payments'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {pendingPayments.length}
                </span>
              )}
            </button>
          )}

          {canViewMembership && (
            <button
              id="admin-tab-membership"
              onClick={() => setActiveTab('membership')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'membership'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabTutorMemberships}</span>
              {pendingMemberships.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'membership'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {pendingMemberships.length}
                </span>
              )}
            </button>
          )}

          {canViewServiceFees && (
            <button
              id="admin-tab-service fees"
              onClick={() => setActiveTab('service fees')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'service fees'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{cardTr.deskServiceFeesTitle || cardTr.kpiServiceFees || 'Tutor Placement Payment Desk'}</span>
              {pendingServiceFees.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'service fees'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {pendingServiceFees.length}
                </span>
              )}
            </button>
          )}

          {canViewReports && (
            <button
              id="admin-tab-reports"
              onClick={() => setActiveTab('reports')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'reports'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabReports}</span>
              {pendingReports.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'reports'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {pendingReports.length}
                </span>
              )}
            </button>
          )}

          {canViewDailyReports && (
            <button
              id="admin-tab-daily-reports"
              onClick={() => setActiveTab('daily_reports')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'daily_reports'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{admTr.tabDailyReports}</span>
              {dailyReports.filter(d => d.status !== 'verified').length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'daily_reports'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {dailyReports.filter(d => d.status !== 'verified').length}
                </span>
              )}
            </button>
          )}

          {canViewInquiries && (
            <button
              id="admin-tab-inquiries"
              onClick={() => setActiveTab('inquiries')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{admTr.tabParentQueries}</span>
              {parentInquiries.filter(i => i.status !== 'resolved').length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'inquiries'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {parentInquiries.filter(i => i.status !== 'resolved').length}
                </span>
              )}
            </button>
          )}

          {canViewJobs && (
            <button
              id="admin-tab-jobs"
              onClick={() => setActiveTab('jobs')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabJobs}</span>
              {pendingApps.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                    activeTab === 'jobs'
                      ? 'bg-white text-[#004AAD] border-[#004AAD]'
                      : 'bg-[#004AAD] text-white border-white'
                  }`}
                >
                  {pendingApps.length}
                </span>
              )}
            </button>
          )}

          {canViewPayouts && (
            <button
              id="admin-tab-payouts"
              onClick={() => setActiveTab('payouts')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'payouts'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabPayouts || 'Tutor Monthly Payouts & Receipts'}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                  activeTab === 'payouts'
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
              >
                {payouts.length}
              </span>
            </button>
          )}

          {canViewRoles && (
            <button
              id="admin-tab-roles"
              onClick={() => setActiveTab('roles')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'roles'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <span>{pa.tabSubAdmins}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                  activeTab === 'roles'
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
              >
                {liveActiveSubAdmins.length}
              </span>
            </button>
          )}

          {canViewAuditBackup && (
            <button
              id="admin-tab-audit-backup"
              type="button"
              onClick={() => {
                refreshAuditLogs();
                setActiveTab('audit_backup');
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                activeTab === 'audit_backup'
                  ? 'bg-[#004AAD] text-white border-white shadow-xs'
                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-white'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>{deskT.tabAuditBackup}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
                  activeTab === 'audit_backup'
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
              >
                {auditRevisions.length}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* CORE ADMINISTRATIVE DESK 1: REGISTERED PARENT DESK */}
      {activeTab === 'parent_desk' && (
        <div className="bg-white rounded-2xl p-6 border-2 border-[#004AAD] shadow-sm space-y-5 animate-fade-in text-[#004AAD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#004AAD] pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#004AAD] text-white border border-white">
                  Ador Intake Authority
                </span>
                <span className="text-xs text-[#004AAD] font-bold">19-Point Intake Registry</span>
              </div>
              <h3 className="text-xl font-black text-[#004AAD] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#004AAD]" />
                <span>{cardTr.registeredParentDeskTitle || 'Registered Parent Desk'}</span>
              </h3>
              <p className="text-xs text-[#004AAD] font-medium mt-0.5">
                {cardTr.registeredParentDeskDesc || 'Review newly registered parents, evaluate diagnostic student intakes, and grant or decline dashboard access.'}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-[#004AAD] text-white border-2 border-white">
                {parentRegistrations.length} {cardTr.totalRegisteredLabel || 'Total Registered'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-[#004AAD] text-white border-2 border-white">
                {parentRegistrations.filter((p: any) => ['verified', 'approved'].includes(String(p.status || '').toLowerCase())).length} {cardTr.statusApprovedBadge || 'Approved'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-white text-[#004AAD] border-2 border-[#004AAD]">
                {parentRegistrations.filter((p: any) => !['verified', 'approved', 'declined', 'rejected'].includes(String(p.status || '').toLowerCase())).length} {cardTr.statusPendingBadge || 'Pending'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-white text-[#004AAD] border-2 border-[#004AAD]">
                {parentRegistrations.filter((p: any) => ['declined', 'rejected'].includes(String(p.status || '').toLowerCase())).length} {cardTr.statusDeclinedBadge || 'Declined'}
              </span>
              <button
                type="button"
                onClick={handleExportParentsCsv}
                className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#004AAD] text-white hover:bg-white hover:text-[#004AAD] border-2 border-white transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
                title="Export Registered Parents to CSV"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{deskT.ExportCsv || 'Export CSV'}</span>
              </button>
            </div>
          </div>

          {parentRegistrations.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-dashed border-[#004AAD] text-[#004AAD] space-y-2">
              <UserCheck className="w-8 h-8 text-[#004AAD] mx-auto" />
              <h4 className="text-sm font-bold text-[#004AAD]">{deskT.noParentRequestsFound}</h4>
              <p className="text-xs max-w-md mx-auto">
                {cardTr.registeredParentDeskDesc}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#004AAD] text-[#004AAD] font-semibold text-xs uppercase tracking-wider">
                    <th className="pb-3 pr-3">{cardTr.thParentStudent || 'Parent & Student'}</th>
                    <th className="pb-3 px-3">{cardTr.thGradeCurriculum || 'Grade & Curriculum'}</th>
                    <th className="pb-3 px-3">{cardTr.thLocationLandmark || 'Location & Landmark'}</th>
                    <th className="pb-3 px-3">{cardTr.uploadedDocsLabel || 'Uploaded Files'}</th>
                    <th className="pb-3 px-3">{cardTr.thContactTelegram || 'Contact & Telegram'}</th>
                    <th className="pb-3 px-3">{cardTr.thStatus || 'Status'}</th>
                    <th className="pb-3 pl-3 text-right">{cardTr.approvalActionsLabel || 'Approval Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004AAD]">
                  {parentRegistrations.map((p: any, idx: number) => {
                    const normStatus = String(p.status || '').trim().toLowerCase();
                    const isApproved = normStatus === 'verified' || normStatus === 'approved';
                    const isDeclined = normStatus === 'declined' || normStatus === 'rejected';
                    const rawParentAvatar =
                      p.profilePictureUrl ||
                      p.avatarUrl ||
                      safeStorage.getItem(`ador_parent_avatar_${p.id}`) ||
                      (p.email ? safeStorage.getItem(`ador_parent_avatar_${String(p.email).trim().toLowerCase()}`) : '') ||
                      getCachedVaultRecord(p.id, 'profilePictureUrl', p.email)?.dataUrl ||
                      '';
                    const parentAvatarUrl = rawParentAvatar.startsWith('vault://')
                      ? getCachedVaultRecord(p.id, 'profilePictureUrl', p.email)?.dataUrl || ''
                      : rawParentAvatar;
                    const parentTimestamp = formatAdminTimestamp(p.registrationDate || p.submittedAt || p.createdAt);
                    const rawParentTranscript = p.studentAcademicTranscriptUrl || '';
                    const resolvedParentTranscript = rawParentTranscript.startsWith('vault://')
                      ? getCachedVaultRecord(p.id, 'studentAcademicTranscriptUrl', p.email)?.dataUrl || ''
                      : rawParentTranscript;
                    const rawParentReceipt = p.receiptScreenshotUrl || '';
                    const resolvedParentReceipt = rawParentReceipt.startsWith('vault://')
                      ? getCachedVaultRecord(p.id, 'receiptScreenshotUrl', p.email)?.dataUrl || ''
                      : rawParentReceipt;
                    const parentDocUrl =
                      resolvedParentTranscript ||
                      resolvedParentReceipt ||
                      getCachedVaultRecord(p.id, 'studentAcademicTranscriptUrl', p.email)?.dataUrl ||
                      getCachedVaultRecord(p.id, 'receiptScreenshotUrl', p.email)?.dataUrl ||
                      `data:image/svg+xml;utf8,${encodeURIComponent(
                        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520"><rect width="800" height="520" fill="#ffffff" stroke="#004AAD" stroke-width="14"/><text x="400" y="120" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#004AAD" text-anchor="middle">ADOR PARENT &amp; STUDENT INTAKE FILE</text><text x="400" y="210" font-family="Arial, sans-serif" font-size="26" font-weight="bold" fill="#004AAD" text-anchor="middle">Parent: ${p.parentFullName}</text><text x="400" y="265" font-family="Arial, sans-serif" font-size="22" fill="#004AAD" text-anchor="middle">Student: ${p.studentFullName} (${Array.isArray(p.studentGradeLevel) ? p.studentGradeLevel.join(', ') : p.studentGradeLevel || 'KG-12'})</text><text x="400" y="335" font-family="Arial, sans-serif" font-size="16" fill="#004AAD" text-anchor="middle">Subcity: ${p.subcity || 'Addis Ababa'} • Contact: ${p.phoneNumber1 || ''}</text></svg>`
                      )}`;
                    const rawGrades = Array.isArray(p.studentGradeLevel)
                      ? p.studentGradeLevel.map((g: string) => getLocalizedGrade(g, language)).join(', ')
                      : getLocalizedGrade(p.studentGradeLevel || 'KG - Secondary', language);
                    return (
                      <tr key={p.id} className="hover:bg-white transition-colors align-top">
                        <td className="py-3.5 pr-3">
                          <div className="flex items-stretch gap-3.5">
                            {parentAvatarUrl && parentAvatarUrl.trim() !== '' ? (
                              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-[#004AAD] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                                <img
                                  src={parentAvatarUrl}
                                  alt={p.parentFullName}
                                  className="w-full h-full object-contain rounded-xl bg-white"
                                />
                              </div>
                            ) : (
                              <UserAvatar
                                avatarUrl=""
                                name={p.parentFullName || 'Parent'}
                                role="parent"
                                size="lg"
                                className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
                              />
                            )}
                            <div className="flex flex-col justify-between py-0.5">
                              <div>
                                <strong className="text-[#004AAD] block text-sm sm:text-base font-black">{getLocalizedPersonName(p.parentFullName, language)}</strong>
                                <span className="text-xs text-[#004AAD] font-bold block mt-0.5">{cardTr.studentLabel || 'Student'}: {getLocalizedPersonName(p.studentFullName, language)}</span>
                              </div>
                              {p.email && (
                                <div className="mt-1.5 px-2 py-1 rounded-lg bg-white border border-[#004AAD] text-[11px] font-black text-[#004AAD] break-all">
                                  ✉ {p.email}
                                </div>
                              )}
                              <span className="text-[10px] text-[#004AAD] font-mono font-bold block mt-1">
                                ID: {formatShortParentId(p.id, idx)}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="font-bold text-[#004AAD] block">
                            {rawGrades}
                          </span>
                          <span className="text-xs text-[#004AAD] block">
                            {getLocalizedSubject(p.requestedSubjects || 'Core Academic Subjects', language)}
                          </span>
                          {p.tutorDaysPerWeek && (
                            <span className="block text-[11px] font-black text-[#004AAD] mt-1 bg-white p-1.5 rounded-lg border border-[#004AAD]">
                              🕒 Schedule: {Array.isArray(p.tutorDaysPerWeek) ? p.tutorDaysPerWeek.join(', ') : p.tutorDaysPerWeek} ({Array.isArray(p.tutorPreferredTimeBlock) ? p.tutorPreferredTimeBlock.join(', ') : p.tutorPreferredTimeBlock || 'Flexible'})
                            </span>
                          )}
                          {p.hourlySubscriptionTier && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">
                              💰 Rate &amp; Plan: {p.hourlySubscriptionTier} {p.yearlyPlanCommitment ? `• ${p.yearlyPlanCommitment}` : ''}
                            </span>
                          )}
                          {p.curriculumTrack && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">
                              {getLocalizedCurriculum(p.curriculumTrack, language)}
                            </span>
                          )}
                          {p.nationalCurriculumGrade && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">National Grade: {p.nationalCurriculumGrade}</span>
                          )}
                          {p.intlCurriculumName && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">Intl: {p.intlCurriculumName} ({p.intlCurriculumGradeText || 'N/A'})</span>
                          )}
                          {p.nationalExamGrade && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">Exam Prep: {p.nationalExamGrade}</span>
                          )}
                          {p.checkpointIntlName && (
                            <span className="block text-[10px] font-bold text-[#004AAD] mt-0.5">Checkpoint: {p.checkpointIntlName} ({p.checkpointGradeText || 'N/A'})</span>
                          )}
                          {Array.isArray(p.specialNeedsTypes) && p.specialNeedsTypes.length > 0 && (
                            <div className="mt-1.5 p-2 rounded-lg bg-white border border-[#004AAD] text-[11px] text-[#004AAD] space-y-0.5">
                              <strong className="font-black">Special Needs Education Support:</strong>
                              <p className="font-medium">{p.specialNeedsTypes.join(', ')}</p>
                              {p.specialNeedsCustomText && (
                                <p className="italic text-[10px]">Note: {p.specialNeedsCustomText}</p>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="font-semibold text-[#004AAD] block">
                            {getLocalizedLocation(p.subcity || 'Addis Ababa', language)}
                          </span>
                          <span className="text-xs text-[#004AAD] block">
                            {getLocalizedLocation(p.specificArea || 'Addis Ababa', language)}
                          </span>
                          {p.landmark && (
                            <span className="text-[11px] text-[#004AAD] block">{p.landmark}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedParentDossier(p)}
                              className="px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] border border-[#004AAD] text-[10px] font-black inline-flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                              title="View Full Parent & Student Intake Details"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Details</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onViewReceipt(parentDocUrl, {
                                  title: `${p.parentFullName} (${p.studentFullName})`,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[10px] font-black inline-flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              <span>{deskT.viewBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDownloadTutorDoc(
                                  parentDocUrl,
                                  `${(p.studentFullName || 'Student').replace(/\s+/g, '_')}_Intake_File`
                                )
                              }
                              className="px-2 py-1 rounded-lg bg-[#004AAD] text-white border border-white text-[10px] font-black inline-flex items-center gap-1 cursor-pointer"
                              title="Download Parent / Student Uploaded File"
                            >
                              <Download className="w-3 h-3" />
                              <span>{deskT.downloadBtn}</span>
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="font-bold text-[#004AAD] text-xs block">Tel: {p.phoneNumber1}</span>
                          {p.phoneNumber2 && <span className="text-xs text-[#004AAD] block">Tel: {p.phoneNumber2}</span>}
                          {p.email && (
                            <span className="text-xs text-[#004AAD] font-black break-all block mt-1 bg-white px-2 py-0.5 rounded border border-[#004AAD]">
                              Email: {p.email}
                            </span>
                          )}
                          {p.telegramUsername && (
                            <span className="text-[11px] text-[#004AAD] font-mono block mt-0.5">
                              TG: {p.telegramUsername}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          {isApproved ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              {cardTr.statusApprovedBadge || getLocalizedStatusPill('Approved', language)}
                            </span>
                          ) : isDeclined ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD]">
                              <X className="w-3.5 h-3.5 text-[#004AAD]" />
                              {cardTr.statusDeclinedBadge || getLocalizedStatusPill('Declined', language)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                              <Clock className="w-3.5 h-3.5 text-[#004AAD]" />
                              {cardTr.statusPendingBadge || getLocalizedStatusPill('Pending Verification', language)}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <div className="flex flex-col items-end gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD] whitespace-nowrap">
                              <Clock className="w-3 h-3 text-[#004AAD]" />
                              <span>{parentTimestamp}</span>
                            </span>
                            <div className="inline-flex items-center gap-2">
                              {/* APPROVE BUTTON (Grants Dashboard Access) */}
                              {onApproveParent && (
                                <button
                                  type="button"
                                  onClick={() => handleParentApprove(p.id)}
                                  disabled={isApproved}
                                  title="Approve parent and grant instant dashboard access"
                                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer ${
                                    isApproved
                                      ? 'bg-white text-[#004AAD] cursor-not-allowed border border-[#004AAD]'
                                      : 'bg-[#004AAD] hover:bg-[#004AAD] text-white shadow-[#004AAD]/20'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{isApproved ? deskT.statusApprovedBadge : deskT.approveBtn}</span>
                                </button>
                              )}

                              {/* DECLINE BUTTON (Blocks Dashboard Access Forever) */}
                              {onDeclineParent && (
                                <button
                                  type="button"
                                  onClick={() => handleParentDecline(p.id)}
                                  disabled={isDeclined}
                                  title="Decline parent and block dashboard access forever"
                                  className={`ador-declined-btn px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer ${
                                    isDeclined
                                      ? 'bg-[#004AAD] text-white border-[1.5px] border-white cursor-not-allowed'
                                      : 'bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[#004AAD] dark:text-white border-[1.5px] border-[#004AAD] dark:border-white shadow-xs'
                                  }`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                  <span>{isDeclined ? deskT.statusDeclinedBadge : deskT.declineBtn}</span>
                                </button>
                              )}

                              {/* PERMANENT DELETE BUTTON WITH CONFIRMATION MODAL */}
                              {onDeleteParent && (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRecord({
                                    type: 'parent',
                                    id: p.id,
                                    label: `Parent Account (${p.parentFullName} - Student: ${p.studentFullName})`
                                  })}
                                  title="Permanently delete parent record"
                                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border border-[#004AAD] transition-colors cursor-pointer flex items-center gap-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{deskT.deleteBtn}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* CORE ADMINISTRATIVE DESK 2: REGISTERED TUTOR DESK */}
      {activeTab === 'tutor_desk' && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border-2 border-[#004AAD] shadow-sm space-y-5 animate-fade-in text-[#004AAD] w-full max-w-full overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#004AAD] pb-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#004AAD] text-white border border-white">
                  Ador Accreditation Authority
                </span>
                <span className="text-xs text-[#004AAD] font-bold">21-Point Academic Accreditation Desk</span>
              </div>
              <h3 className="text-xl font-black text-[#004AAD] flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#004AAD] shrink-0" />
                <span className="truncate">{cardTr.registeredTutorDeskTitle || 'Registered Tutor Desk'}</span>
              </h3>
              <p className="text-xs text-[#004AAD] font-medium mt-0.5">
                {cardTr.registeredTutorDeskDesc || 'Review newly registered tutors, inspect mandatory academic credentials (CGPA, Tempo, Transcript, Entrance Exam, CV, ID), and grant or decline dashboard access.'}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-[#004AAD] text-white border-2 border-white">
                {allTutorsList.length} {cardTr.totalRegisteredLabel || 'Total Tutors'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-[#004AAD] text-white border-2 border-white">
                {allTutorsList.filter(t => t.profileStatus === 'PROFILE_APPROVED' || (t as any).accreditationStatus === 'approved').length} {cardTr.statusApprovedBadge || 'Approved'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-white text-[#004AAD] border-2 border-[#004AAD]">
                {allTutorsList.filter(t => t.profileStatus === 'PENDING_VERIFICATION' && t.membershipStatus !== 'declined').length} {cardTr.statusPendingBadge || 'Pending'}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-white text-[#004AAD] border-2 border-[#004AAD]">
                {allTutorsList.filter(t => t.profileStatus === 'DECLINED' || t.membershipStatus === 'declined').length} {cardTr.statusDeclinedBadge || 'Declined'}
              </span>
            </div>
          </div>

          {allTutorsList.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-dashed border-[#004AAD] text-[#004AAD] space-y-2">
              <GraduationCap className="w-8 h-8 text-[#004AAD] mx-auto" />
              <h4 className="text-sm font-bold text-[#004AAD]">No Registered Tutors in Queue</h4>
              <p className="text-xs max-w-md mx-auto">
                When educators submit their 21-point accreditation form, they will appear here for administrative verification, document review, and approval or decline.
              </p>
            </div>
          ) : (
            <div className="space-y-4 w-full max-w-full">
              {allTutorsList.map((t) => {
                const isFeeVerified = t.membershipStatus === 'verified';
                const isAccreditationApproved = (t as any).accreditationStatus === 'approved' || isFeeVerified;
                const isDeclined = t.membershipStatus === 'declined' || (t as any).accreditationStatus === 'declined';
                const regDetail = tutorRegistrations.find(r => r.id === t.id || r.email?.toLowerCase() === t.email?.toLowerCase());
                const tutorTimestamp = formatAdminTimestamp(regDetail?.registrationDate || t.membershipDate);
                const tutorApp = applications.find(a => a.tutorId === t.id || a.tutorEmail?.toLowerCase() === t.email?.toLowerCase());
                const verificationTierLabel = tutorApp?.serviceFeeChoice === '60_percent_first_month'
                  ? 'Tier: 60% 1st Month'
                  : tutorApp?.serviceFeeChoice === '23_percent_monthly'
                    ? 'Tier: 23% Monthly'
                    : regDetail?.qualificationTier
                      ? `Tier: ${regDetail.qualificationTier} (23% / 60% Eligible)`
                      : 'Tier: Standard 23% Monthly / 60% 1st Mo';
                const tutorAddendums = adminAddendumDocs[t.id] || [];

                return (
                  <div
                    key={t.id}
                    className="rounded-2xl border-2 border-[#004AAD] bg-white p-3.5 sm:p-5 space-y-4 w-full max-w-full overflow-hidden shadow-2xs"
                  >
                    {/* Top Row: Educator Portrait, Qualification & Status */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3.5 w-full min-w-0">
                      <div className="flex flex-col sm:flex-row items-start gap-3.5 min-w-0 flex-1">
                        {(() => {
                          const rawPropTutorForAvatar = tutors.find(
                            (pt) => pt.id === t.id || (pt.email && t.email && pt.email.toLowerCase() === t.email.toLowerCase())
                          ) as any;
                          const rawPropRegForAvatar = tutorRegistrationsProp.find(
                            (pr) => pr.id === t.id || (pr.email && t.email && pr.email.toLowerCase() === t.email.toLowerCase())
                          ) as any;
                          const vaultAvatarFallback =
                            getCachedVaultRecord(t.id, 'profilePhotoUrl', t.email || regDetail?.email)?.dataUrl ||
                            getCachedVaultRecord(t.id, 'profilePictureUrl', t.email || regDetail?.email)?.dataUrl ||
                            getCachedVaultRecord(t.id, 'avatarUrl', t.email || regDetail?.email)?.dataUrl ||
                            '';
                          const rawAvatarCandidates = [
                            (t as any).profilePhotoUrl,
                            t.avatarUrl,
                            (t as any).profilePictureUrl,
                            rawPropTutorForAvatar?.profilePhotoUrl,
                            rawPropTutorForAvatar?.avatarUrl,
                            rawPropTutorForAvatar?.profilePictureUrl,
                            rawPropRegForAvatar?.profilePhotoUrl,
                            rawPropRegForAvatar?.avatarUrl,
                            rawPropRegForAvatar?.profilePictureUrl,
                            (regDetail as any)?.profilePhotoUrl,
                            (regDetail as any)?.avatarUrl,
                            regDetail?.profilePictureUrl,
                            vaultAvatarFallback,
                          ];
                          let resolvedPhotoSrc = '';
                          for (const cand of rawAvatarCandidates) {
                            if (
                              typeof cand === 'string' &&
                              cand.trim() !== '' &&
                              !cand.trim().startsWith('vault://') &&
                              !cand.trim().startsWith('data:image/svg+xml') &&
                              !cand.trim().startsWith('/uploads/')
                            ) {
                              resolvedPhotoSrc = normalizeServerUploadUrl(cand.trim());
                              break;
                            }
                          }
                          return resolvedPhotoSrc ? (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-[#004AAD] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                              <img
                                src={resolvedPhotoSrc}
                                alt={t.name}
                                className="w-full h-full object-cover rounded-xl bg-white"
                                onError={(e) => {
                                  const imgEl = e.currentTarget;
                                  if (
                                    vaultAvatarFallback &&
                                    !vaultAvatarFallback.startsWith('vault://') &&
                                    imgEl.src !== vaultAvatarFallback
                                  ) {
                                    imgEl.src = vaultAvatarFallback;
                                  } else {
                                    imgEl.style.display = 'none';
                                    const parent = imgEl.parentElement;
                                    if (parent && !parent.querySelector('.tutor-avatar-initials-fallback')) {
                                      const span = document.createElement('span');
                                      span.className = 'tutor-avatar-initials-fallback text-[#004AAD] font-black text-2xl';
                                      span.textContent = (t.name || 'T').charAt(0).toUpperCase();
                                      parent.appendChild(span);
                                    }
                                  }
                                }}
                              />
                            </div>
                          ) : (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border-2 border-[#004AAD] text-[#004AAD] font-black text-2xl flex items-center justify-center shrink-0 shadow-xs">
                              {(t.name || 'T').charAt(0).toUpperCase()}
                            </div>
                          );
                        })()}
                        <div className="flex flex-col gap-1 min-w-0 flex-1 w-full">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <strong className="text-[#004AAD] text-sm sm:text-base font-black break-words">
                              {t.name}
                            </strong>
                            <span className="text-[10px] text-[#004AAD] font-mono px-2 py-0.5 rounded bg-white border border-[#004AAD] shrink-0">
                              ID: {t.shortTutorId || t.id}
                            </span>
                          </div>
                          <span className="font-bold text-[#004AAD] block text-xs break-words">
                            {t.education}
                          </span>
                          <span className="text-xs text-[#004AAD] break-words">
                            {Array.isArray(t.specialties) ? t.specialties.slice(0, 3).join(', ') : t.specialties}
                          </span>
                          {regDetail?.city && (
                            <span className="block text-[10px] text-[#004AAD] break-words">
                              {regDetail.city} {regDetail.landmark ? `• ${regDetail.landmark}` : ''}
                            </span>
                          )}
                          <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-white text-[#004AAD] border border-[#004AAD] text-[10px] font-extrabold w-fit max-w-full truncate">
                            {verificationTierLabel}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {isFeeVerified ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                            <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>{cardTr.statusVerifiedMember || getLocalizedStatusPill('Verified', language)}</span>
                          </span>
                        ) : isDeclined ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD]">
                            <X className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                            <span>{cardTr.statusDeclinedBadge || getLocalizedStatusPill('Declined', language)}</span>
                          </span>
                        ) : isAccreditationApproved ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                            <Clock className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>{cardTr.statusApprovedBadge || getLocalizedStatusPill('Approved', language)}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            <Clock className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                            <span>{cardTr.statusPendingBadge || getLocalizedStatusPill('Pending Verification', language)}</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD] whitespace-nowrap">
                          <Clock className="w-3 h-3 text-[#004AAD] shrink-0" />
                          <span>{tutorTimestamp}</span>
                        </span>
                      </div>
                    </div>

                    {/* Middle Section: Responsive Stacked Contact Details & Uploaded Documents */}
                    <div className="flex flex-col xl:grid xl:grid-cols-12 gap-3.5 w-full min-w-0">
                      {/* Contact Details (Stacks cleanly above Uploaded Documents on mobile and narrow viewports) */}
                      <div className="xl:col-span-4 p-3 rounded-xl border border-[#004AAD] bg-white space-y-1.5 w-full min-w-0 overflow-hidden">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#004AAD] block">
                          {cardTr.thContactTelegram || 'Contact & Telegram'}
                        </span>
                        <span className="font-bold text-[#004AAD] text-xs block break-words">
                          Tel: {t.phone}
                        </span>
                        {t.email && (
                          <div className="px-2 py-1 rounded-lg bg-white border border-[#004AAD] text-[11px] font-black text-[#004AAD] break-all w-full min-w-0">
                            ✉ {t.email}
                          </div>
                        )}
                        {regDetail?.telegramUsername && (
                          <span className="text-[11px] text-[#004AAD] font-mono block break-all">
                            TG: {regDetail.telegramUsername}
                          </span>
                        )}
                      </div>

                      {/* Uploaded Documents Section */}
                      <div className="xl:col-span-8 p-3 rounded-xl border border-[#004AAD] bg-white space-y-2 w-full min-w-0 overflow-hidden">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#004AAD] block">
                          {cardTr.uploadedDocsLabel || 'Uploaded Documents'}
                        </span>
                        <div className="flex flex-col gap-1.5 w-full min-w-0">
                          {(() => {
                            const rawPropTutor = tutors.find(
                              (pt) =>
                                pt.id === t.id ||
                                (pt.email && t.email && pt.email.toLowerCase() === t.email.toLowerCase())
                            );
                            const rawPropReg = tutorRegistrationsProp.find(
                              (pr) =>
                                pr.id === t.id ||
                                (pr.email && t.email && pr.email.toLowerCase() === t.email.toLowerCase())
                            );
                            const tutorEmail = t.email || regDetail?.email || rawPropTutor?.email || rawPropReg?.email;

                            const unwrapRealUrlForDesk = (rawCandidate?: string | null, fieldKey?: string): string | undefined => {
                              if (!rawCandidate || typeof rawCandidate !== 'string') return undefined;
                              const trimmed = rawCandidate.trim();
                              if (!trimmed || trimmed.startsWith('data:image/svg+xml')) return undefined;
                              if (trimmed.startsWith('vault://')) {
                                const refPath = trimmed.slice('vault://'.length);
                                const slashIdx = refPath.indexOf('/');
                                if (slashIdx > 0) {
                                  const refId = refPath.slice(0, slashIdx);
                                  const refField = refPath.slice(slashIdx + 1);
                                  const ptrRec = getCachedVaultRecord(refId, refField, tutorEmail);
                                  if (
                                    ptrRec?.dataUrl &&
                                    !ptrRec.dataUrl.startsWith('vault://') &&
                                    !ptrRec.dataUrl.startsWith('data:image/svg+xml') &&
                                    isValidStoredDataUrl(ptrRec.dataUrl)
                                  ) {
                                    return normalizeServerUploadUrl(ptrRec.dataUrl);
                                  }
                                }
                                if (fieldKey) {
                                  const fbRec =
                                    getCachedVaultRecord(t.id, fieldKey, tutorEmail) ||
                                    (regDetail?.id ? getCachedVaultRecord(regDetail.id, fieldKey, tutorEmail) : null);
                                  if (
                                    fbRec?.dataUrl &&
                                    !fbRec.dataUrl.startsWith('vault://') &&
                                    !fbRec.dataUrl.startsWith('data:image/svg+xml') &&
                                    isValidStoredDataUrl(fbRec.dataUrl)
                                  ) {
                                    return normalizeServerUploadUrl(fbRec.dataUrl);
                                  }
                                }
                                return undefined;
                              }
                              if (isValidStoredDataUrl(trimmed)) {
                                return normalizeServerUploadUrl(trimmed);
                              }
                              return undefined;
                            };

                            const extractFileNameFromRealUrl = (fileUrl?: string): string => {
                              if (!fileUrl || fileUrl.startsWith('data:') || fileUrl.startsWith('vault://') || fileUrl.startsWith('blob:')) {
                                return '';
                              }
                              try {
                                const parsed = new URL(
                                  fileUrl,
                                  typeof window !== 'undefined' && window.location?.origin
                                    ? window.location.origin
                                    : 'https://adortutorial.com'
                                );
                                const queryFile = parsed.searchParams.get('file') || parsed.searchParams.get('filename');
                                if (queryFile && queryFile.trim()) {
                                  return decodeURIComponent(queryFile.trim());
                                }
                                const seg = parsed.pathname.split('/').pop() || '';
                                if (seg && seg !== 'admin-ajax.php' && seg !== 'upload') {
                                  return decodeURIComponent(seg);
                                }
                              } catch {
                                const rawSeg = fileUrl.split('?')[0].split('/').pop() || '';
                                if (rawSeg && rawSeg !== 'admin-ajax.php') {
                                  try {
                                    return decodeURIComponent(rawSeg);
                                  } catch {
                                    return rawSeg;
                                  }
                                }
                              }
                              return '';
                            };

                            const slotConfigs = [
                              {
                                field: 'highestTierDocUrl' as const,
                                shortLabel: 'Degree/CGPA',
                                docType: 'Degree / CGPA Document',
                                urlAliases: ['highestTierDocUrl', 'qualificationDocFile', 'qualificationDocUrl', 'degreeDocUrl', 'degreeUrl', 'cgpaUrl', 'qualificationDoc'],
                                nameAliases: ['qualificationDocName', 'highestTierDocName', 'degreeDocName'],
                              },
                              {
                                field: 'tempoUrl' as const,
                                shortLabel: 'Tempo',
                                docType: 'Tempo Certificate',
                                urlAliases: ['tempoUrl', 'tempoDocFile', 'tempoDocUrl', 'tempoDoc'],
                                nameAliases: ['tempoDocName', 'tempoName'],
                              },
                              {
                                field: 'transcriptUrl' as const,
                                shortLabel: 'Transcript',
                                docType: 'Official Academic Transcript',
                                urlAliases: ['transcriptUrl', 'transcriptDocFile', 'transcriptDocUrl', 'studentAcademicTranscriptUrl', 'transcriptDoc'],
                                nameAliases: ['transcriptDocName', 'transcriptName'],
                              },
                              {
                                field: 'entranceExamUrl' as const,
                                shortLabel: 'Entrance Cert',
                                docType: 'National Entrance Exam Certificate',
                                urlAliases: ['entranceExamUrl', 'entranceExamDocFile', 'entranceExamDocUrl', 'entranceCertUrl', 'entranceExamDoc'],
                                nameAliases: ['entranceExamDocName', 'entranceExamName'],
                              },
                              {
                                field: 'cvResumeUrl' as const,
                                shortLabel: 'CV / Resume',
                                docType: 'Curriculum Vitae (CV / Resume)',
                                urlAliases: ['cvResumeUrl', 'cvDocFile', 'cvDocUrl', 'cvUrl', 'resumeUrl', 'cvDoc'],
                                nameAliases: ['cvDocName', 'cvResumeName', 'cvName'],
                              },
                              {
                                field: 'nationalIdUrl' as const,
                                shortLabel: 'Govt ID',
                                docType: 'National / Kebele Government ID',
                                urlAliases: ['nationalIdUrl', 'nationalIdFile', 'nationalIdDocUrl', 'idDocUrl', 'govtIdUrl', 'nationalId'],
                                nameAliases: ['nationalIdName', 'nationalIdDocName'],
                              },
                              {
                                field: 'universityStudentIdUrl' as const,
                                shortLabel: 'Student ID',
                                docType: 'University Student ID Card',
                                urlAliases: ['universityStudentIdUrl', 'studentIdFile', 'studentIdUrl', 'studentId'],
                                nameAliases: ['studentIdName', 'universityStudentIdName'],
                              },
                            ];

                            return slotConfigs
                              .map((docItem) => {
                                const docKey = `${t.id}_${docItem.field}`;
                                const hasOverride = docKey in docUrlOverrides;
                                const overrideVal = docUrlOverrides[docKey];
                                const overrideMeta = docMetaOverrides[docKey];

                                const tTime = Number((t as any).updatedAt || (rawPropTutor as any)?.updatedAt || 0);
                                const rTime = Number((regDetail as any)?.updatedAt || (rawPropReg as any)?.updatedAt || 0);
                                const tDel = Boolean(
                                  (t as any).deletedDocFields?.[docItem.field] ??
                                    (rawPropTutor as any)?.deletedDocFields?.[docItem.field]
                                );
                                const rDel = Boolean(
                                  (regDetail as any)?.deletedDocFields?.[docItem.field] ??
                                    (rawPropReg as any)?.deletedDocFields?.[docItem.field]
                                );
                                const serverDeleted =
                                  tTime >= rTime
                                    ? tDel || (rDel && (t as any).deletedDocFields?.[docItem.field] !== false)
                                    : rDel || (tDel && (regDetail as any)?.deletedDocFields?.[docItem.field] !== false);
                                const isDeleted =
                                  (hasOverride && (overrideVal === '' || overrideVal === null)) ||
                                  (!hasOverride && serverDeleted);

                                const cachedRec =
                                  getCachedVaultRecord(t.id, docItem.field, tutorEmail) ||
                                  (regDetail?.id ? getCachedVaultRecord(regDetail.id, docItem.field, tutorEmail) : null);

                                const metaSources = [
                                  overrideMeta,
                                  ...(tTime >= rTime
                                    ? [
                                        rawPropTutor?.documentMeta?.[docItem.field],
                                        rawPropReg?.documentMeta?.[docItem.field],
                                        t.documentMeta?.[docItem.field],
                                        regDetail?.documentMeta?.[docItem.field],
                                      ]
                                    : [
                                        rawPropReg?.documentMeta?.[docItem.field],
                                        rawPropTutor?.documentMeta?.[docItem.field],
                                        regDetail?.documentMeta?.[docItem.field],
                                        t.documentMeta?.[docItem.field],
                                      ]),
                                ].filter(Boolean) as any[];

                                const metaEntry: any = metaSources[0] || {};

                                const recordSources =
                                  tTime >= rTime
                                    ? [rawPropTutor, t, rawPropReg, regDetail]
                                    : [rawPropReg, regDetail, rawPropTutor, t];

                                const extractedSlot = extractTutorDocumentSlotFromSources({
                                  sources: recordSources,
                                  field: docItem.field,
                                  urlAliases: docItem.urlAliases,
                                  nameAliases: docItem.nameAliases,
                                });

                                const candidateUrls: Array<string | undefined> = [];
                                if (hasOverride && overrideVal) {
                                  candidateUrls.push(unwrapRealUrlForDesk(overrideVal, docItem.field));
                                }
                                for (const u of extractedSlot.urls) {
                                  candidateUrls.push(unwrapRealUrlForDesk(u, docItem.field));
                                }
                                for (const m of metaSources) {
                                  candidateUrls.push(unwrapRealUrlForDesk(m?.url || m?.dataUrl || m?.fileUrl, docItem.field));
                                }
                                candidateUrls.push(unwrapRealUrlForDesk(cachedRec?.dataUrl, docItem.field));

                                const rawStoredUrl = isDeleted
                                  ? undefined
                                  : pickBestDocumentUrl(...candidateUrls) || candidateUrls.find(Boolean);
                                const resolvedUrl =
                                  rawStoredUrl && rawStoredUrl.trim() !== '' && !rawStoredUrl.startsWith('vault://')
                                    ? normalizeServerUploadUrl(rawStoredUrl.trim())
                                    : undefined;

                                const urlDerivedName = extractFileNameFromRealUrl(resolvedUrl);

                                const candidateNames: string[] = [];
                                if (overrideMeta?.name) candidateNames.push(overrideMeta.name);
                                for (const m of metaSources) {
                                  const mName = m?.originalName || m?.fileName || m?.name;
                                  if (mName && typeof mName === 'string' && mName.trim()) {
                                    candidateNames.push(mName.trim());
                                  }
                                }
                                for (const n of extractedSlot.names) {
                                  candidateNames.push(n);
                                }
                                if (cachedRec?.name && cachedRec.name.trim()) {
                                  candidateNames.push(cachedRec.name.trim());
                                }
                                if (urlDerivedName) {
                                  candidateNames.push(urlDerivedName);
                                }

                                const nonSyntheticName = candidateNames.find(
                                  (n) => !isSyntheticMetaName(n, t.id, docItem.field)
                                );
                                const resolvedFileName =
                                  nonSyntheticName ||
                                  urlDerivedName ||
                                  candidateNames[0] ||
                                  `${docItem.shortLabel.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;

                                return {
                                  ...docItem,
                                  url: resolvedUrl,
                                  fileName: resolvedFileName,
                                  isDeleted,
                                  metaEntry: {
                                    ...metaEntry,
                                    type: metaEntry?.type || extractedSlot.type,
                                    size: metaEntry?.size || extractedSlot.size,
                                  },
                                  cachedRec,
                                };
                              })
                              .filter(
                                (docItem) =>
                                  docItem.field !== 'universityStudentIdUrl' ||
                                  Boolean(docItem.url && docItem.url.trim() !== '') ||
                                  Boolean((t as any).deletedDocFields?.universityStudentIdUrl)
                              )
                              .map((docItem) => {
                                const hasActiveFile = Boolean(docItem.url && docItem.url.trim() !== '');
                                const { metaEntry, cachedRec, fileName: originalFileName } = docItem;

                                return (
                                  <div
                                    key={docItem.field}
                                    className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#004AAD] text-[#004AAD] w-full min-w-0 max-w-full overflow-hidden"
                                  >
                                    {hasActiveFile ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveDocumentPreview({
                                            tutorId: t.id,
                                            tutorEmail,
                                            tutorName: t.name,
                                            title: `${t.name} — ${docItem.docType}`,
                                            docType: docItem.docType,
                                            docField: docItem.field,
                                            fileName: originalFileName,
                                            mimeType: metaEntry?.type || cachedRec?.type || 'application/pdf',
                                            fileSize: metaEntry?.size || cachedRec?.size,
                                            url: docItem.url!,
                                          })
                                        }
                                        className="inline-flex items-center gap-1.5 text-[10px] font-black text-[#004AAD] hover:underline cursor-pointer min-w-0 max-w-full flex-1 overflow-hidden text-left"
                                        title={`View ${docItem.docType} (${originalFileName})`}
                                      >
                                        <Eye className="w-3 h-3 shrink-0 text-[#004AAD]" />
                                        <span className="truncate block min-w-0">
                                          {docItem.shortLabel}: {originalFileName}
                                        </span>
                                      </button>
                                    ) : (
                                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#004AAD] min-w-0 max-w-full flex-1 overflow-hidden text-left">
                                        <FileText className="w-3 h-3 shrink-0 text-[#004AAD]" />
                                        <span className="truncate block min-w-0">
                                          {docItem.shortLabel}: No file uploaded yet
                                        </span>
                                      </span>
                                    )}
                                    <div className="flex flex-wrap items-center gap-1 w-full sm:w-auto min-w-0">
                                      {hasActiveFile && (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setActiveDocumentPreview({
                                                tutorId: t.id,
                                                tutorEmail,
                                                tutorName: t.name,
                                                title: `${t.name} — ${docItem.docType}`,
                                                docType: docItem.docType,
                                                docField: docItem.field,
                                                fileName: originalFileName,
                                                mimeType: metaEntry?.type || cachedRec?.type || 'application/pdf',
                                                fileSize: metaEntry?.size || cachedRec?.size,
                                                url: docItem.url!,
                                              })
                                            }
                                            className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[9px] font-bold cursor-pointer shrink-0"
                                            title={`View ${originalFileName}`}
                                          >
                                            {deskT.viewBtn}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleDownloadTutorDoc(docItem.url!, originalFileName, {
                                                tutorId: t.id,
                                                tutorEmail,
                                                tutorName: t.name,
                                                docField: docItem.field,
                                                docType: docItem.docType,
                                              })
                                            }
                                            className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                            title={`Download ${originalFileName}`}
                                          >
                                            {deskT.downloadBtn}
                                          </button>
                                        </>
                                      )}
                                      <label
                                        className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                        title={hasActiveFile ? `Replace ${docItem.docType}` : `Upload ${docItem.docType}`}
                                      >
                                        <span>{hasActiveFile ? deskT.replaceBtn : 'Upload File'}</span>
                                        <input
                                          type="file"
                                          accept=".pdf,application/pdf,image/*"
                                          className="hidden"
                                          onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                              handleReplaceTutorDoc(t.id, docItem.field, e.target.files[0], e.target);
                                            }
                                          }}
                                        />
                                      </label>
                                      {hasActiveFile && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setConfirmDeleteTutorDoc({
                                              tutorId: t.id,
                                              field: docItem.field,
                                              label: `${t.name} — ${originalFileName}`,
                                            })
                                          }
                                          className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                          title={`Delete ${originalFileName}`}
                                        >
                                          {deskT.deleteBtn}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              });
                          })()}

                          {tutorAddendums.map((addDoc) => {
                            const addFileName = addDoc.title.toLowerCase().endsWith('.pdf')
                              ? addDoc.title
                              : `${addDoc.title}.pdf`;
                            return (
                              <div
                                key={addDoc.id}
                                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#004AAD] text-[#004AAD] w-full min-w-0 max-w-full overflow-hidden"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveDocumentPreview({
                                      tutorId: t.id,
                                      tutorEmail: t.email,
                                      tutorName: t.name,
                                      title: `${t.name} — ${addDoc.title}`,
                                      docType: 'Admin Addendum Document',
                                      fileName: addFileName,
                                      url: addDoc.url,
                                    })
                                  }
                                  className="inline-flex items-center gap-1.5 text-[10px] font-black text-[#004AAD] hover:underline cursor-pointer min-w-0 max-w-full flex-1 overflow-hidden text-left"
                                  title={`View ${addDoc.title}`}
                                >
                                  <Eye className="w-3 h-3 shrink-0 text-[#004AAD]" />
                                  <span className="truncate block min-w-0">
                                    Addendum: {addDoc.title}
                                  </span>
                                </button>
                                <div className="flex flex-wrap items-center gap-1 w-full sm:w-auto min-w-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveDocumentPreview({
                                        tutorId: t.id,
                                        tutorEmail: t.email,
                                        tutorName: t.name,
                                        title: `${t.name} — ${addDoc.title}`,
                                        docType: 'Admin Addendum Document',
                                        fileName: addFileName,
                                        url: addDoc.url,
                                      })
                                    }
                                    className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[9px] font-bold cursor-pointer shrink-0"
                                    title={`View ${addDoc.title}`}
                                  >
                                    {deskT.viewBtn}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDownloadTutorDoc(addDoc.url, addFileName, {
                                        tutorId: t.id,
                                        tutorEmail: t.email,
                                        tutorName: t.name,
                                        docType: 'Admin Addendum Document',
                                      })
                                    }
                                    className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                    title={`Download ${addDoc.title}`}
                                  >
                                    {deskT.downloadBtn}
                                  </button>
                                  <label
                                    className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                    title={`Replace ${addDoc.title}`}
                                  >
                                    <span>{deskT.replaceBtn}</span>
                                    <input
                                      type="file"
                                      accept=".pdf,application/pdf,image/*"
                                      className="hidden"
                                      onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                          handleReplaceAdminAddendum(t.id, t.name, addDoc.id, e.target.files[0], e.target);
                                        }
                                      }}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteAdminAddendum(t.id, t.name, addDoc.id, addDoc.title)}
                                    className="px-2 py-0.5 rounded bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border border-[#004AAD] text-[9px] font-bold cursor-pointer transition-colors shrink-0"
                                    title={`Delete ${addDoc.title}`}
                                  >
                                    {deskT.deleteBtn}
                                  </button>
                                </div>
                              </div>
                            );
                          })}

                          <div className="flex flex-wrap items-center gap-1.5 pt-1 w-full min-w-0">
                            <label
                              className="px-2 py-0.5 rounded bg-white hover:bg-white text-[#004AAD] border border-[#004AAD] text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                              title="Upload New Administrative Addendum or Revised PDF to Tutor Record"
                            >
                              <FilePlus className="w-3 h-3 text-[#004AAD] shrink-0" />
                              <span>{deskT.addAddendumBtn}</span>
                              <input
                                type="file"
                                accept=".pdf,application/pdf"
                                className="hidden"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleUploadAdminAddendum(t.id, t.name, e.target.files[0], e.target);
                                  }
                                }}
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => setSelectedTutorDossier({ tutor: t, reg: regDetail })}
                              className="px-2.5 py-0.5 rounded bg-[#004AAD] text-white border border-white text-[10px] font-black inline-flex items-center gap-1 cursor-pointer shrink-0"
                              title="Open Full File Explorer & Document CRUD Modal (View, Download, Replace, Delete)"
                            >
                              <Folder className="w-3 h-3 shrink-0" />
                              <span>{deskT.manageFilesBtn}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Approval & Administrative Actions */}
                    <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[#004AAD] w-full min-w-0">
                      <button
                        type="button"
                        onClick={() => setSelectedTutorDossier({ tutor: t, reg: regDetail })}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white text-[#004AAD] hover:bg-[#004AAD] hover:text-white border-2 border-[#004AAD] transition-colors cursor-pointer flex items-center gap-1"
                        title="Inspect & Manage All Uploaded Documents (View, Download, Replace, Delete)"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>{deskT.filesBtn}</span>
                      </button>

                      {/* APPROVE BUTTON (Approves Registration Profile & Routes Tutor to 500 ETB Membership Fee Verification Desk) */}
                      {onApproveTutor && (
                        <button
                          type="button"
                          onClick={() => handleTutorApprove(t.id)}
                          disabled={isAccreditationApproved}
                          title="Approve tutor registration and route tutor to 500 ETB Membership Fee Verification Desk"
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer ${
                            isAccreditationApproved
                              ? 'bg-white text-[#004AAD] cursor-not-allowed border border-[#004AAD]'
                              : 'bg-[#004AAD] hover:bg-[#004AAD] text-white shadow-[#004AAD]/20'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          <span>{isAccreditationApproved ? deskT.statusApprovedBadge : deskT.approveBtn}</span>
                        </button>
                      )}

                      {/* DECLINE BUTTON (Blocks Workspace Access Forever) */}
                      {onDeclineTutor && (
                        <button
                          type="button"
                          onClick={() => handleTutorDecline(t.id)}
                          disabled={isDeclined}
                          title="Decline tutor and block workspace access forever"
                          className={`ador-declined-btn px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer ${
                            isDeclined
                              ? 'bg-[#004AAD] text-white border-[1.5px] border-white cursor-not-allowed'
                              : 'bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[#004AAD] dark:text-white border-[1.5px] border-[#004AAD] dark:border-white shadow-xs'
                          }`}
                        >
                          <X className="w-3.5 h-3.5 shrink-0" />
                          <span>{isDeclined ? deskT.statusDeclinedBadge : deskT.declineBtn}</span>
                        </button>
                      )}

                      {/* PERMANENT DELETE BUTTON WITH CONFIRMATION MODAL */}
                      {onDeleteTutor && (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRecord({
                            type: 'tutor',
                            id: t.id,
                            label: `Tutor Account & Placement Profile (${t.name})`
                          })}
                          title="Permanently delete tutor record"
                          className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border border-[#004AAD] transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{deskT.deleteBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      {activeTab === 'payments' && (
        <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-4 sm:p-6 border-2 border-[#004AAD] dark:border-white shadow-sm space-y-4 w-full max-w-full overflow-hidden text-[#004AAD] dark:text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">{cardTr.deskParentPaymentsTitle}</h3>
              <p className="text-xs text-[#004AAD] dark:text-white">
                {cardTr.deskParentPaymentsDesc}
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#004AAD] text-white border border-white self-start sm:self-auto">
              {payments.length} {extraTr.badgeTotalRecords || 'Total Records'}
            </span>
          </div>

          {/* MOBILE VIEW (< 768px / md:hidden): Responsive Vertical Cards (#004AAD & #FFFFFF Only) */}
          <div className="md:hidden space-y-3 w-full">
            {payments.map((pay) => {
              const isApproved = pay.status === 'approved';
              const isPending = pay.status === 'pending';

              return (
                <div
                  key={pay.id}
                  className="w-full rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] p-4 shadow-2xs space-y-3 text-[#004AAD] dark:text-white"
                >
                  {/* 1. Top Row: Parent & Student Name on left; Status Badge on right */}
                  <div className="flex items-start justify-between gap-2 border-b border-[#004AAD] dark:border-white pb-2.5">
                    <div className="min-w-0">
                      <strong className="text-[#004AAD] dark:text-white block text-sm font-bold truncate">
                        {getLocalizedPersonName(pay.parentName, language)}
                      </strong>
                      <span className="text-xs text-[#004AAD] dark:text-white block truncate">
                        {cardTr.studentLabel || 'Student'}: {getLocalizedPersonName(pay.studentName, language)}
                      </span>
                    </div>
                    <div className="shrink-0">
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white whitespace-nowrap">
                          <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                          <span>{cardTr.statusApproved || 'Approved'}</span>
                        </span>
                      ) : isPending ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD] whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                          <span>{cardTr.statusPending || 'Pending'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD] whitespace-nowrap">
                          <XCircle className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                          <span>{cardTr.statusRejected || 'Declined'}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 2. Middle Details: Month & Fee Type, Amount, Method & Ref, Receipt Screenshot */}
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white whitespace-nowrap">
                        {getLocalizedMonth(pay.month, language)}
                      </span>
                      <span className="text-sm font-extrabold text-[#004AAD] dark:text-white whitespace-nowrap">
                        {pay.amount.toLocaleString()} ETB
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-white dark:bg-[#004AAD] px-3 py-2 rounded-lg border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white">
                      <div className="min-w-0">
                        <span className="text-[11px] text-[#004AAD] dark:text-white block">{cardTr.thMethodRef || (language === 'am' ? 'ዘዴ እና መለያ ቁጥር' : 'Method & Reference')}</span>
                        <span className="font-bold text-[#004AAD] dark:text-white">{pay.method}</span>{' '}
                        <code className="text-[11px] font-mono text-[#004AAD] dark:text-white font-bold">{pay.reference}</code>
                      </div>

                      <div className="shrink-0">
                        {pay.screenshotUrl && pay.screenshotUrl.trim() !== '' ? (
                          <button
                            type="button"
                            onClick={() =>
                              onViewReceipt(pay.screenshotUrl, {
                                payerOrStudent: `${getLocalizedPersonName(pay.parentName, language)} (${getLocalizedPersonName(pay.studentName, language)})`,
                                amount: pay.amount,
                                method: pay.method,
                                reference: pay.reference,
                                monthOrPurpose: getLocalizedMonth(pay.month, language),
                                status: pay.status,
                              })
                            }
                            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#004AAD] text-white border border-white transition-colors cursor-pointer shadow-2xs"
                          >
                            <img
                              src={pay.screenshotUrl}
                              alt="Receipt thumb"
                              width={32}
                              height={32}
                              className="w-8 h-8 object-cover rounded border border-white shrink-0"
                            />
                            <span className="text-xs font-bold text-white whitespace-nowrap">
                              {cardTr.btnExpand || 'Expand 🔍'}
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs text-[#004AAD] dark:text-white italic">
                            {cardTr.noReceiptYet || 'No Receipt Yet'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 3. Bottom Action Footer: Approve, Decline, Delete */}
                  <div className="mt-3 pt-2.5 border-t border-[#004AAD] dark:border-white flex items-center justify-between gap-2 w-full">
                    <button
                      type="button"
                      onClick={() => handlePaymentAction(pay.id, 'approved')}
                      disabled={isApproved}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border-[1.5px] transition-colors shadow-2xs text-center whitespace-nowrap ${
                        isApproved
                          ? 'bg-white text-[#004AAD] border-[#004AAD] cursor-not-allowed'
                          : 'text-white bg-[#004AAD] hover:bg-[#004AAD] border-white cursor-pointer'
                      }`}
                    >
                      {isApproved ? `✓ ${cardTr.statusApproved || 'Approved'}` : `✔ ${cardTr.btnApprove || 'Approve'}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePaymentAction(pay.id, 'rejected')}
                      disabled={pay.status === 'rejected'}
                      className={`ador-declined-btn flex-1 py-2 px-3 rounded-lg text-xs font-bold border-[1.5px] transition-colors text-center whitespace-nowrap ${
                        pay.status === 'rejected'
                          ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                          : 'text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-[#004AAD] dark:border-white cursor-pointer'
                      }`}
                    >
                      {pay.status === 'rejected' ? `✖ ${cardTr.statusRejected || 'Declined'}` : `✖ ${cardTr.btnReject || 'Decline'}`}
                    </button>
                    {onDeleteParent && (
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteRecord({
                            type: 'payment',
                            id: pay.id,
                            label: `Parent Tuition Payment (${pay.parentName} - ${pay.studentName}, ${pay.amount.toLocaleString()} ETB)`,
                          })
                        }
                        title="Delete Parent Tuition Payment Record"
                        className="py-2 px-3 rounded-lg text-xs font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-[1.5px] border-[#004AAD] dark:border-white transition-colors flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{deskT.deleteBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* DESKTOP & TABLET VIEW (md:block): Unlocked Horizontal Scroll Table (#004AAD & #FFFFFF Only) */}
          <div className="hidden md:block w-full overflow-hidden rounded-xl border-2 border-[#004AAD] dark:border-white">
            <div className="w-full overflow-x-auto scrollbar-thin">
              <table className="min-w-[800px] w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-bold text-xs uppercase tracking-wider">
                    <th className="py-3 pl-4 pr-3 whitespace-nowrap">{cardTr.thParentStudent || 'Parent & Student'}</th>
                    <th className="py-3 px-3 whitespace-nowrap">{cardTr.thSelectedMonth || 'Month & Amount'}</th>
                    <th className="py-3 px-3 whitespace-nowrap">{cardTr.thMethodRef || 'Method & Ref'}</th>
                    <th className="py-3 px-3 whitespace-nowrap">{cardTr.thReceiptScreenshot || 'Receipt Screenshot'}</th>
                    <th className="py-3 px-3 whitespace-nowrap">{cardTr.thStatus || 'Status'}</th>
                    <th className="py-3 pl-3 pr-4 text-right whitespace-nowrap">{cardTr.thActions || 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004AAD] dark:divide-white">
                  {payments.map((pay) => {
                    const isApproved = pay.status === 'approved';
                    const isPending = pay.status === 'pending';

                    return (
                      <tr key={pay.id} className="hover:bg-white transition-colors">
                        <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                          <strong className="text-[#004AAD] dark:text-white block text-xs sm:text-sm">{getLocalizedPersonName(pay.parentName, language)}</strong>
                          <span className="text-xs text-[#004AAD] dark:text-white">{cardTr.studentLabel || 'Student'}: {getLocalizedPersonName(pay.studentName, language)}</span>
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white whitespace-nowrap inline-block">
                            {getLocalizedMonth(pay.month, language)}
                          </span>
                          <span className="block text-xs font-bold text-[#004AAD] dark:text-white mt-1">
                            {pay.amount.toLocaleString()} ETB
                          </span>
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <span className="font-bold text-[#004AAD] dark:text-white text-xs block">{pay.method}</span>
                          <code className="text-[11px] font-mono text-[#004AAD] dark:text-white">{pay.reference}</code>
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          {pay.screenshotUrl && pay.screenshotUrl.trim() !== '' ? (
                            <button
                              type="button"
                              onClick={() => onViewReceipt(pay.screenshotUrl, {
                                payerOrStudent: `${getLocalizedPersonName(pay.parentName, language)} (${getLocalizedPersonName(pay.studentName, language)})`,
                                amount: pay.amount,
                                method: pay.method,
                                reference: pay.reference,
                                monthOrPurpose: getLocalizedMonth(pay.month, language),
                                status: pay.status,
                              })}
                              className="flex items-center gap-2 group p-1 rounded-lg hover:bg-white transition-colors cursor-pointer"
                            >
                              <img
                                src={pay.screenshotUrl}
                                alt="Receipt thumb"
                                width={40}
                                height={40}
                                className="w-10 h-10 object-cover rounded-md border border-[#004AAD] dark:border-white"
                              />
                              <span className="text-xs font-bold text-[#004AAD] dark:text-white group-hover:underline whitespace-nowrap">
                                {cardTr.btnExpand || 'Expand 🔍'}
                              </span>
                            </button>
                          ) : (
                            <span className="text-xs text-[#004AAD] dark:text-white whitespace-nowrap">
                              {cardTr.noReceiptYet || 'No Receipt Yet'}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          {isApproved ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white whitespace-nowrap">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white inline mr-1" /> {cardTr.statusApproved || 'Approved'}
                            </span>
                          ) : isPending ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD] whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5 text-[#004AAD] inline mr-1" /> {cardTr.statusPending || 'Pending'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD] whitespace-nowrap">
                              <XCircle className="w-3.5 h-3.5 text-[#004AAD] inline mr-1" /> {cardTr.statusRejected || 'Declined'}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handlePaymentAction(pay.id, 'approved')}
                              disabled={isApproved}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors shadow-2xs whitespace-nowrap ${
                                isApproved
                                  ? 'bg-white text-[#004AAD] border-[#004AAD] cursor-not-allowed'
                                  : 'text-white bg-[#004AAD] hover:bg-[#004AAD] border-white cursor-pointer'
                              }`}
                            >
                              {isApproved ? `✓ ${cardTr.statusApproved || 'Approved'}` : `✔ ${cardTr.btnApprove || 'Approve'}`}
                            </button>
                            <button
                              type="button"
                              onClick={() => handlePaymentAction(pay.id, 'rejected')}
                              disabled={pay.status === 'rejected'}
                              className={`ador-declined-btn px-2.5 py-1 rounded-lg text-xs font-bold border-[1.5px] transition-colors whitespace-nowrap ${
                                pay.status === 'rejected'
                                  ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                                  : 'text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-[#004AAD] dark:border-white cursor-pointer'
                              }`}
                            >
                              {pay.status === 'rejected' ? `✖ ${cardTr.statusRejected || 'Declined'}` : `✖ ${cardTr.btnReject || 'Decline'}`}
                            </button>
                            {onDeleteParent && (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRecord({
                                  type: 'payment',
                                  id: pay.id,
                                  label: `Parent Tuition Payment (${pay.parentName} - ${pay.studentName}, ${pay.amount.toLocaleString()} ETB)`
                                })}
                                title="Delete Parent Tuition Payment Record"
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-2 border-[#004AAD] dark:border-white transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{deskT.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TUTOR 500 ETB MEMBERSHIP DESK */}
      {activeTab === 'membership' && (
        <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-4 text-[#004AAD]">
          <div>
            <h3 className="text-lg font-bold text-[#004AAD]">{cardTr.deskTutorsTitle}</h3>
            <p className="text-xs text-[#004AAD]">
              {cardTr.deskTutorsDesc}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#004AAD] text-[#004AAD] font-semibold text-xs uppercase tracking-wider">
                  <th className="pb-3 pr-2">{cardTr.thTutorPhone || 'Tutor Name & Contact'}</th>
                  <th className="pb-3 px-2">{cardTr.thMethodRef || 'Method & Ref'}</th>
                  <th className="pb-3 px-2">{cardTr.thFeeReceipt || '500 ETB Receipt'}</th>
                  <th className="pb-3 px-2">{cardTr.thStatus || 'Status'}</th>
                  <th className="pb-3 pl-2 text-right">{cardTr.thActions || 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#004AAD]">
                {allTutorsList.map((t) => {
                  const isVerified = t.membershipStatus === 'verified';
                  const isPending = t.membershipStatus === 'pending_verification';
                  const reg = tutorRegistrations.find(r => r.id === t.id || (r.email && t.email && r.email.toLowerCase() === t.email.toLowerCase()));

                  return (
                    <tr key={t.id} className="hover:bg-white transition-colors">
                      <td className="py-3.5 pr-2">
                        <div className="flex items-stretch gap-3">
                          <UserAvatar
                            avatarUrl={t.avatarUrl}
                            name={getLocalizedPersonName(t.name, language)}
                            role="tutor"
                            size="lg"
                            className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
                          />
                          <div className="flex flex-col justify-between py-0.5">
                            <strong className="text-[#004AAD] block text-xs sm:text-sm font-black">{getLocalizedPersonName(t.name, language)}</strong>
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] block">
                              ID: {t.shortTutorId || formatShortTutorId(t.id)}
                            </span>
                            <span className="text-xs font-black text-[#004AAD] break-all block bg-white px-2 py-0.5 rounded border border-[#004AAD] my-1">
                              ✉ {t.email}
                            </span>
                            <span className="text-[11px] font-bold text-[#004AAD] block">Tel: {t.phone}</span>
                            <span className="text-[10px] text-[#004AAD] font-semibold">{t.education}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="font-medium text-[#004AAD] text-xs block">{t.membershipMethod || 'CBE (1000164108035 — Frehiwot Sisay)'}</span>
                        <code className="text-[11px] font-mono text-[#004AAD]">{t.membershipReference || '-'}</code>
                      </td>
                      <td className="py-3.5 px-2">
                        {t.membershipReceiptUrl && t.membershipReceiptUrl.trim() !== '' ? (
                          <button
                            onClick={() => onViewReceipt(t.membershipReceiptUrl!, {
                              payerOrStudent: getLocalizedPersonName(t.name, language),
                              amount: 500,
                              method: t.membershipMethod,
                              reference: t.membershipReference,
                              monthOrPurpose: 'Tutor 500 ETB Membership',
                              status: t.membershipStatus,
                            })}
                            className="flex items-center gap-2 group p-1 rounded-lg hover:bg-white"
                          >
                            <img
                              src={t.membershipReceiptUrl}
                              alt="Receipt thumb"
                              className="w-10 h-10 object-cover rounded-md border border-[#004AAD]"
                            />
                            <span className="text-xs font-bold text-[#004AAD] group-hover:underline">
                              {cardTr.btnExpand || 'Expand 🔍'}
                            </span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-bold text-[#004AAD]">
                            No file uploaded yet
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-2">
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                            <CheckCircle2 className="w-3.5 h-3.5 text-white" /> {cardTr.statusVerifiedMember || 'Approved (Dashboard Unlocked)'}
                          </span>
                        ) : t.membershipStatus === 'declined' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD]">
                            <XCircle className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusDeclinedBadge || 'Declined (Blocked)'}
                          </span>
                        ) : isPending ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            <Clock className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusUnderReview || 'Pending Review (Dashboard Locked)'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#004AAD] border border-[#004AAD]">
                            {cardTr.statusUnpaid || 'Awaiting 500 ETB Receipt'}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 pl-2 text-right">
                        <div className="flex flex-col items-end gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD] whitespace-nowrap">
                            <Clock className="w-3 h-3 text-[#004AAD]" />
                            <span>{formatAdminTimestamp(t.membershipDate || reg?.registrationDate)}</span>
                          </span>
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedTutorDossier({ tutor: t, reg })}
                              title="Inspect candidate qualifications, uploaded certificates, and academic profile"
                              className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#004AAD]" />
                              <span>{deskT.inspectDiffBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMembershipAction(t.id, 'verified')}
                              disabled={isVerified}
                              title="Approve tutor 500 ETB receipt and unlock operational dashboard"
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-2xs ${
                                isVerified 
                                  ? 'bg-white text-[#004AAD] border border-[#004AAD] cursor-default'
                                  : 'text-white bg-[#004AAD] hover:bg-[#004AAD] cursor-pointer'
                              }`}
                            >
                              {isVerified
                                ? `✓ ${deskT.statusApprovedBadge}`
                                : `✔ ${deskT.approve500EtbBtn}`}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleTutorDecline(t.id)}
                              disabled={t.membershipStatus === 'declined'}
                              title="Decline tutor and block workspace access"
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                                t.membershipStatus === 'declined'
                                  ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                                  : 'text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border-[#004AAD] cursor-pointer'
                              }`}
                            >
                              {t.membershipStatus === 'declined'
                                ? `✖ ${deskT.statusDeclinedBadge}`
                                : `✖ ${deskT.declineBtn}`}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMembershipAction(t.id, 'unpaid')}
                              title="Revoke / Lock tutor dashboard"
                              className="px-2 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors cursor-pointer"
                            >
                              {deskT.rejectBtn}
                            </button>
                            {onDeleteTutor && (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRecord({
                                  type: 'tutor',
                                  id: t.id,
                                  label: `Tutor Placement & Membership Record (${t.name})`
                                })}
                                title="Delete tutor when leaving organization"
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-all cursor-pointer flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{deskT.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: TUTOR JOB PLACEMENT SERVICE FEES (60% Downpayment vs 23% Monthly) */}
      {activeTab === 'service fees' && (
        <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm space-y-4 text-[#004AAD] dark:text-white">
          <div>
            <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">
              {cardTr.deskServiceFeesTitle}
            </h3>
            <p className="text-xs text-[#004AAD] dark:text-white">
              {cardTr.deskServiceFeesDesc}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white font-semibold text-xs uppercase tracking-wider">
                  <th className="pb-3 pr-2">{cardTr.thJobTutor || 'Job Title & Tutor'}</th>
                  <th className="pb-3 px-2">{cardTr.thServiceFeeOption || 'Chosen Payment Plan (60% / 23%)'}</th>
                  <th className="pb-3 px-2">{cardTr.thMethodRef || 'Method & Ref'}</th>
                  <th className="pb-3 px-2">{cardTr.thReceiptProof || 'Receipt Proof'}</th>
                  <th className="pb-3 px-2">{cardTr.thStatus || 'Contract Status'}</th>
                  <th className="pb-3 pl-2 text-right">{cardTr.thActions || 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#004AAD] dark:divide-white">
                {applications
                  .filter(app => app.status === 'approved')
                  .map((app) => {
                    const isApproved = app.serviceFeeStatus === 'approved';
                    const isPending = app.serviceFeeStatus === 'pending_verification';
                    const matchedJob = jobs.find(
                      j =>
                        String(j.id) === String(app.jobId) ||
                        (j.title && app.jobTitle && j.title.toLowerCase().trim() === app.jobTitle.toLowerCase().trim())
                    );
                    const placementFee =
                      matchedJob?.monthlyEstimate && matchedJob.monthlyEstimate > 0
                        ? matchedJob.monthlyEstimate
                        : 8000;
                    const fee60 = Math.round(placementFee * 0.60);
                    const fee23 = Math.round(placementFee * 0.23);

                    return (
                      <tr key={app.id} className="transition-colors">
                        <td className="py-3.5 pr-2">
                          <strong className="text-[#004AAD] dark:text-white block">{app.jobTitle}</strong>
                          <span className="text-xs text-[#004AAD] dark:text-white block">
                            {cardTr.tutorLabel || 'Tutor'}: {getLocalizedPersonName(app.tutorName, language)}
                          </span>
                          <span className="text-[11px] font-bold text-[#004AAD] dark:text-white">
                            Placement Fee: {placementFee.toLocaleString()} ETB/mo
                          </span>
                        </td>
                        <td className="py-3.5 px-2">
                          {app.serviceFeeChoice === '60_percent_first_month' ? (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                                {cardTr.option1Downpayment || 'Option 1: 60% Downpayment'}
                              </span>
                              <span className="block text-xs font-black text-[#004AAD] dark:text-white">
                                {fee60.toLocaleString()} ETB (60% of {placementFee.toLocaleString()} ETB)
                              </span>
                            </div>
                          ) : app.serviceFeeChoice === '23_percent_monthly' ? (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                                {cardTr.option2Monthly || 'Option 2: 23% Monthly'}
                              </span>
                              <span className="block text-xs font-black text-[#004AAD] dark:text-white">
                                {fee23.toLocaleString()} ETB/mo (23% of {placementFee.toLocaleString()} ETB)
                              </span>
                            </div>
                          ) : (
                            <div className="space-y-0.5">
                              <span className="text-xs text-[#004AAD] dark:text-white italic block">{cardTr.pendingTutorChoice || 'Pending Tutor Choice'}</span>
                              <span className="text-[11px] font-semibold text-[#004AAD] dark:text-white block">
                                60%: {fee60.toLocaleString()} ETB | 23%: {fee23.toLocaleString()} ETB/mo
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="font-medium text-[#004AAD] dark:text-white text-xs block">{app.serviceFeeMethod || '-'}</span>
                          <code className="text-[11px] font-mono text-[#004AAD] dark:text-white">{app.serviceFeeReference || '-'}</code>
                        </td>
                        <td className="py-3.5 px-2">
                          {app.serviceFeeReceiptUrl && app.serviceFeeReceiptUrl.trim() !== '' ? (
                            <button
                              onClick={() => onViewReceipt(app.serviceFeeReceiptUrl!, {
                                payerOrStudent: getLocalizedPersonName(app.tutorName, language),
                                amount: app.serviceFeeChoice === '60_percent_first_month' ? `${fee60.toLocaleString()} ETB` : `${fee23.toLocaleString()} ETB`,
                                method: app.serviceFeeMethod,
                                reference: app.serviceFeeReference,
                                monthOrPurpose: app.serviceFeeChoice === '60_percent_first_month' ? '60% Placement Downpayment' : '23% Monthly Payment Plan',
                                status: app.serviceFeeStatus,
                              })}
                              className="flex items-center gap-2 group p-1 rounded-lg cursor-pointer"
                            >
                              <img
                                src={app.serviceFeeReceiptUrl}
                                alt="Receipt thumb"
                                className="w-10 h-10 object-cover rounded-md border border-[#004AAD] dark:border-white"
                              />
                              <span className="text-xs font-bold text-[#004AAD] dark:text-white underline">
                                {cardTr.btnExpand || 'Expand 🔍'}
                              </span>
                            </button>
                          ) : (
                            <span className="text-xs text-[#004AAD] dark:text-white">{cardTr.noReceiptYet || 'No Receipt Yet'}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          {isApproved ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" /> {cardTr.statusContractActive || 'Contract Active'}
                            </span>
                          ) : app.serviceFeeStatus === 'rejected' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border-2 border-[#004AAD]">
                              <XCircle className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusRejected || 'Rejected'}
                            </span>
                          ) : isPending ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                              <Clock className="w-3.5 h-3.5" /> {cardTr.statusUnderReview || 'Under Verification'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white">
                              {cardTr.statusUnpaid || 'Unpaid'}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleServiceFeeAction(app.id, 'approved')}
                              disabled={isApproved}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors shadow-2xs ${
                                isApproved
                                  ? 'bg-white text-[#004AAD] border-[#004AAD] cursor-not-allowed'
                                  : 'text-white dark:text-[#004AAD] bg-[#004AAD] dark:bg-white border-[#004AAD] dark:border-white cursor-pointer'
                              }`}
                            >
                              {isApproved ? `✓ ${cardTr.statusApproved || 'Approved'}` : `✔ ${cardTr.btnApprove || 'Approve'}`}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleServiceFeeAction(app.id, 'rejected')}
                              disabled={app.serviceFeeStatus === 'rejected'}
                              className={`ador-declined-btn px-2.5 py-1 rounded-lg text-xs font-bold border-[1.5px] transition-colors ${
                                app.serviceFeeStatus === 'rejected'
                                  ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                                  : 'text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] border-[#004AAD] dark:border-white cursor-pointer'
                              }`}
                            >
                              {app.serviceFeeStatus === 'rejected' ? `✖ ${cardTr.statusRejected || 'Rejected'}` : `✖ ${cardTr.btnReject || 'Reject'}`}
                            </button>
                            {onDeleteApplication && (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRecord({
                                  type: 'service fee',
                                  id: app.id,
                                  label: `Tutor Placement Payment (${app.tutorName} - ${app.jobTitle})`
                                })}
                                title="Delete Tutor Placement Payment Record"
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{deskT.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: MONTHLY REPORTS & LIVE PARENT FEEDBACK */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-4 text-[#004AAD]">
          <div>
            <h3 className="text-lg font-bold text-[#004AAD]">
              {cardTr.deskReportsTitle}
            </h3>
            <p className="text-xs text-[#004AAD]">
              {cardTr.deskReportsDesc}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#004AAD] text-[#004AAD] font-semibold text-xs uppercase tracking-wider">
                  <th className="pb-3 pr-2">{cardTr.thTutorStudent || 'Tutor & Student'}</th>
                  <th className="pb-3 px-2">{cardTr.thMonthHours || 'Month & Hours'}</th>
                  <th className="pb-3 px-2">{cardTr.thEvaluationSummary || 'Evaluation Summary'}</th>
                  <th className="pb-3 px-2">{cardTr.thAdminStatus || 'Admin Status'}</th>
                  <th className="pb-3 px-2">{cardTr.thParentDecision || 'Parent Decision'}</th>
                  <th className="pb-3 pl-2 text-right">{cardTr.thActions || 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#004AAD]">
                {reports.map((rep) => {
                  const isApprovedForParent = rep.status === 'approved_for_parent' || rep.status === 'dispatched_to_parent';
                  const isDeclinedByAdmin = rep.status === 'rejected' || (rep.status as string) === 'declined';
                  const isAccepted = rep.parentDecision === 'accepted';
                  const isDeclined = rep.parentDecision === 'declined';
                  const isPendingParent = rep.parentDecision === 'pending';

                  return (
                    <tr key={rep.id} className="hover:bg-white transition-colors">
                      <td className="py-3.5 pr-2">
                        <strong className="text-[#004AAD] block">{getLocalizedPersonName(rep.tutorName, language)}</strong>
                        <span className="text-xs text-[#004AAD]">{cardTr.studentLabel || 'Student'}: {getLocalizedPersonName(rep.studentName, language)}</span>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="font-semibold text-[#004AAD] text-xs block">{getLocalizedMonth(rep.month, language)}</span>
                        <span className="text-xs text-[#004AAD]">{rep.totalHours} hrs &bull; {getLocalizedScore(rep.overallScore, language)}</span>
                      </td>
                      <td 
                        className="py-3.5 px-2 max-w-sm cursor-pointer group"
                        onClick={() => toggleReportExpand(rep.id)}
                        title="Click to expand/collapse full report evaluation"
                      >
                        <div className="space-y-1">
                          <p className={`text-xs text-[#004AAD] leading-relaxed ${expandedReportIds.has(rep.id) ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
                            <strong className="text-[#004AAD] block font-semibold">{cardTr.strengthsLabel || 'Strengths & Topics'}:</strong>
                            {rep.strengths}
                          </p>
                          {expandedReportIds.has(rep.id) && rep.improvements && (
                            <div className="pt-2 mt-1 border-t border-[#004AAD] text-xs text-[#004AAD] whitespace-pre-line leading-relaxed">
                              <strong className="text-[#004AAD] block font-semibold">{cardTr.areasForGrowthLabel || 'Areas for Growth'}:</strong>
                              {rep.improvements}
                            </div>
                          )}
                          <div className="flex items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleReportExpand(rep.id);
                              }}
                              className="text-[11px] font-bold text-[#004AAD] hover:text-[#004AAD] underline"
                            >
                              {expandedReportIds.has(rep.id) ? cardTr.collapseReport : cardTr.readFullReport}
                            </button>
                            <span className="text-[#004AAD]">&bull;</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedReportToRead(rep);
                              }}
                              className="text-[11px] font-bold text-[#004AAD] hover:underline inline-flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              <span>{cardTr.openInDialog || 'Open in Dialog'}</span>
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-2">
                        {isApprovedForParent ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" />
                            {cardTr.statusDispatchedParent || 'Dispatched to Parent'}
                          </span>
                        ) : isDeclinedByAdmin ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            <XCircle className="w-3.5 h-3.5 text-[#004AAD]" />
                            {deskT.statusDeclinedBadge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            {cardTr.statusPendingAdmin || 'Pending Admin Review'}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-2">
                        {isAccepted && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusAcceptedParent || 'Accepted by Parent'}
                          </span>
                        )}
                        {isDeclined && (
                          <div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#004AAD] border border-[#004AAD]">
                              <XCircle className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusDeclinedParent || 'Declined by Parent'}
                            </span>
                            {rep.parentFeedback && (
                              <p className="text-[11px] text-[#004AAD] mt-1 italic line-clamp-1">
                                "{rep.parentFeedback}"
                              </p>
                            )}
                          </div>
                        )}
                        {isPendingParent && isApprovedForParent && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#004AAD] border border-[#004AAD]">
                            <Clock className="w-3.5 h-3.5" /> {cardTr.statusAwaitingParent || 'Awaiting Parent'}
                          </span>
                        )}
                        {!isApprovedForParent && (
                          <span className="text-xs text-[#004AAD]">-</span>
                        )}
                      </td>
                      <td className="py-3.5 pl-2 text-right">
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedReportToRead(rep)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors shadow-2xs cursor-pointer"
                            title="Read complete evaluation report"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#004AAD]" />
                            <span>{cardTr.readFullReport}</span>
                          </button>

                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <label className="sr-only" htmlFor={`select-dispatch-parent-${rep.id}`}>
                              Select Parent to Dispatch To
                            </label>
                            <select
                              id={`select-dispatch-parent-${rep.id}`}
                              aria-label="Select Parent to Dispatch To"
                              value={resolveDefaultTargetParentIdForReport(rep)}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSelectedDispatchParentByReportId((prev) => ({
                                  ...prev,
                                  [rep.id]: val,
                                }));
                              }}
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] max-w-[260px] truncate cursor-pointer"
                              title="Select Parent to Dispatch To"
                            >
                              <option value="">Select Parent to Dispatch To...</option>
                              {parentRegistrations.map((p: any, pIdx: number) => {
                                const pName = p.parentFullName || p.name || 'Registered Parent';
                                const pShortId = formatShortParentId(p.id, pIdx);
                                const pContact = [p.phoneNumber1 || p.phone, p.email]
                                  .filter(Boolean)
                                  .join(' / ');
                                return (
                                  <option key={p.id} value={p.id}>
                                    {pName} (ID: {pShortId}){pContact ? ` — ${pContact}` : ''}
                                  </option>
                                );
                              })}
                            </select>

                            <button
                              type="button"
                              onClick={() =>
                                handleReportApprove(
                                  rep.id,
                                  resolveDefaultTargetParentIdForReport(rep)
                                )
                              }
                              className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                            >
                              ✔ {!isApprovedForParent
                                ? cardTr.btnApproveSendParent || 'Dispatch Report'
                                : 'Re-Dispatch to Parent'}
                            </button>
                          </div>

                          {!isApprovedForParent && !isDeclinedByAdmin && (
                            <button
                              onClick={() => handleReportDecline(rep.id)}
                              className="ador-declined-btn px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-[1.5px] border-[#004AAD] dark:border-white transition-colors shadow-2xs cursor-pointer"
                              title="Decline report and request tutor revision"
                            >
                              ✖ {deskT.declineBtn}
                            </button>
                          )}

                          {isApprovedForParent && (
                            <span className="text-xs text-[#004AAD] font-bold">
                              {cardTr.dispatchedBadge || 'Dispatched'}
                              {(rep as any).targetParentName
                                ? ` → ${(rep as any).targetParentName}`
                                : ''}
                            </span>
                          )}
                          {onDeleteReport && (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteRecord({
                                type: 'report',
                                id: rep.id,
                                label: `Monthly Academic Report (${rep.studentName} - ${rep.month})`
                              })}
                              title="Delete Monthly Academic Report"
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{deskT.deleteBtn}</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: DAILY SUBMITTED TUTOR ATTENDANCE & PERFORMANCE REPORTS (Requirement 6) */}
      {activeTab === 'daily_reports' && canViewDailyReports && (
        <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-5 text-[#004AAD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                  {admTr.dailyReportsHeaderBadge}
                </span>
                <span className="text-xs text-[#004AAD] font-medium">Real-time Session Logs</span>
              </div>
              <h3 className="text-lg font-bold text-[#004AAD] mt-1">
                {admTr.dailyReportsHeaderTitle}
              </h3>
              <p className="text-xs text-[#004AAD]">
                {admTr.dailyReportsHeaderDesc}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#004AAD]">{admTr.filterLabel}</span>
              {(['all', 'pending', 'verified'] as const).map(flt => (
                <button
                  key={flt}
                  onClick={() => setDailyStatusFilter(flt)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    dailyStatusFilter === flt
                      ? 'bg-[#004AAD] text-white shadow-2xs'
                      : 'bg-white hover:bg-white text-[#004AAD]'
                  }`}
                >
                  {flt === 'all' ? admTr.filterAllDaily : flt === 'pending' ? admTr.filterUnverified : admTr.filterVerified}
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar for Daily Reports */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#004AAD] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={admTr.searchDailyPlaceholder}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#004AAD] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
            />
          </div>

          {/* Daily Reports Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#004AAD] text-[#004AAD] font-semibold text-xs uppercase tracking-wider">
                  <th className="pb-3 pr-2">{admTr.colStudentParent}</th>
                  <th className="pb-3 px-2">{admTr.colDateHours}</th>
                  <th className="pb-3 px-2">{admTr.colSubjectTopic}</th>
                  <th className="pb-3 px-2">{admTr.colStrengthsGrowth}</th>
                  <th className="pb-3 px-2">{admTr.colSessionProof}</th>
                  <th className="pb-3 px-2">{admTr.colStatus}</th>
                  <th className="pb-3 pl-2 text-right">{admTr.colVerificationAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#004AAD]">
                {dailyReports
                  .filter(l => {
                    if (dailyStatusFilter === 'pending') return l.status !== 'verified';
                    if (dailyStatusFilter === 'verified') return l.status === 'verified';
                    return true;
                  })
                  .filter(l => {
                    if (!searchTerm.trim()) return true;
                    const q = searchTerm.toLowerCase();
                    return (
                      (l.studentName && l.studentName.toLowerCase().includes(q)) ||
                      (l.parentEmail && l.parentEmail.toLowerCase().includes(q)) ||
                      (l.tutorName && l.tutorName.toLowerCase().includes(q)) ||
                      (l.subject && l.subject.toLowerCase().includes(q))
                    );
                  })
                  .map(log => {
                    const isVerified = log.status === 'verified';
                    return (
                      <tr key={log.id} className="hover:bg-white transition-colors">
                        <td className="py-3.5 pr-2">
                          <strong className="text-[#004AAD] block font-bold">
                            {getLocalizedPersonName(log.studentName, language)}
                          </strong>
                          <span className="text-[11px] text-[#004AAD] block">{log.parentEmail}</span>
                          {log.tutorName && (
                            <span className="text-[10px] font-semibold text-[#004AAD] block mt-0.5">
                              {admTr.labelTutorPrefix} {getLocalizedPersonName(log.tutorName, language)}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="font-semibold text-[#004AAD] text-xs block flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#004AAD]" />
                            {log.date}
                          </span>
                          <span className="text-xs text-[#004AAD] font-bold mt-0.5 block">
                            {log.hours} {admTr.labelHoursTutored}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 max-w-xs">
                          <span className="font-bold text-[#004AAD] text-xs block">
                            {getLocalizedSubject(log.subject, language)}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 max-w-sm">
                          <div className="space-y-1">
                            {log.strengths && (
                              <p className="text-xs text-[#004AAD]">
                                <span className="font-bold text-[#004AAD]">{admTr.labelStrengths}</span> {log.strengths}
                              </p>
                            )}
                            {log.improvements && (
                              <p className="text-xs text-[#004AAD]">
                                <span className="font-bold text-[#004AAD]">{admTr.labelGrowth}</span> {log.improvements}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-2">
                          {log.screenshotUrl ? (
                            <button
                              onClick={() => setActiveDailyScreenshot({
                                url: log.screenshotUrl,
                                title: `${admTr.modalProofTitle} - ${log.subject}`,
                                student: log.studentName,
                              })}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors cursor-pointer"
                              title="Click to view full attendance photo"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#004AAD]" />
                              <span>{admTr.btnViewProof}</span>
                            </button>
                          ) : (
                            <span className="text-xs text-[#004AAD]">{admTr.labelNoImage}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          {isVerified ? (
                            <span key="status-verified" className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" />
                              <span>{admTr.badgeVerified}</span>
                            </span>
                          ) : log.status === 'rejected' ? (
                            <div key="status-rejected" className="space-y-1">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#004AAD] text-white border border-white">
                                <XCircle className="w-3.5 h-3.5 text-white" />
                                <span>{deskT.statusDeclinedBadge}</span>
                              </span>
                              {log.rejectionReason && (
                                <p className="text-[11px] font-bold text-[#004AAD] bg-white p-1.5 rounded-lg border border-[#004AAD]">
                                  {log.rejectionReason}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span key="status-pending" className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                              <Clock className="w-3.5 h-3.5 text-[#004AAD]" />
                              <span>{admTr.badgePendingReview}</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleVerifyDailyReport(log.id)}
                              disabled={isVerified}
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-2xs active:opacity-75 ${
                                isVerified
                                  ? 'bg-white text-[#004AAD] border border-[#004AAD] cursor-default'
                                  : 'text-white bg-[#004AAD] hover:bg-[#004AAD] cursor-pointer'
                              }`}
                            >
                              <span>{isVerified ? admTr.btnVerifiedDone : admTr.btnVerifySession}</span>
                            </button>
                            {log.status !== 'rejected' ? (
                              <button
                                type="button"
                                onClick={() => handleRejectDailyReport(log)}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border border-[#004AAD] transition-colors cursor-pointer active:opacity-75"
                              >
                                <span>{deskT.declineBtn}</span>
                              </button>
                            ) : null}
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteRecord({
                                type: 'daily_report',
                                id: log.id,
                                label: `Daily Report (${log.studentName} - ${log.date})`
                              })}
                              title="Delete Daily Report"
                              className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{deskT.deleteBtn}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: PARENT MESSAGE QUERIES & COORDINATION DESK (Requirement 7) */}
      {activeTab === 'inquiries' && canViewInquiries && (
        <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-5 text-[#004AAD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                  {admTr.parentQueriesBadgeHelpdesk}
                </span>
                <span className="text-xs text-[#004AAD] font-medium">{admTr.parentQueriesBadgeDirect}</span>
              </div>
              <h3 className="text-lg font-bold text-[#004AAD] mt-1">
                {admTr.parentQueriesHeaderTitle}
              </h3>
              <p className="text-xs text-[#004AAD]">
                {admTr.parentQueriesHeaderDesc}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#004AAD]">{admTr.filterLabel}</span>
              {(['all', 'new', 'resolved'] as const).map(flt => (
                <button
                  key={flt}
                  onClick={() => setInquiryStatusFilter(flt)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    inquiryStatusFilter === flt
                      ? 'bg-[#004AAD] text-white shadow-2xs'
                      : 'bg-white hover:bg-white text-[#004AAD]'
                  }`}
                >
                  {flt === 'all' ? admTr.filterAllQueries : flt === 'new' ? admTr.filterPendingQueries : admTr.filterResolvedQueries}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#004AAD] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={admTr.searchQueriesPlaceholder}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#004AAD] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
            />
          </div>

          {/* Parent Inquiries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parentInquiries
              .filter(i => {
                if (inquiryStatusFilter === 'new') return i.status !== 'resolved';
                if (inquiryStatusFilter === 'resolved') return i.status === 'resolved';
                return true;
              })
              .filter(i => {
                if (!searchTerm.trim()) return true;
                const q = searchTerm.toLowerCase();
                return (
                  (i.parentName && i.parentName.toLowerCase().includes(q)) ||
                  (i.parentEmail && i.parentEmail.toLowerCase().includes(q)) ||
                  (i.subject && i.subject.toLowerCase().includes(q)) ||
                  (i.message && i.message.toLowerCase().includes(q))
                );
              })
              .map(inq => {
                const isResolved = inq.status === 'resolved';
                return (
                  <div
                    key={inq.id}
                    className={`rounded-2xl p-5 border-2 transition-all flex flex-col justify-between ${
                      isResolved
                        ? 'border-[#004AAD] bg-white text-[#004AAD]'
                        : 'border-[#004AAD] bg-white shadow-xs text-[#004AAD]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#004AAD]">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                          {inq.subject || admTr.defaultInquirySubject}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-black text-[#004AAD] bg-white px-2 py-0.5 rounded-md border border-[#004AAD]">
                          <Clock className="w-3.5 h-3.5 text-[#004AAD]" />
                          <span>{formatAdminTimestamp(inq.date)}</span>
                        </div>
                      </div>

                      <div className="pt-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-[#004AAD] text-sm">
                            {getLocalizedPersonName(inq.parentName, language)}
                          </h4>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                            isResolved
                              ? 'bg-white text-[#004AAD] border-[#004AAD]'
                              : 'bg-[#004AAD] text-white border-white'
                          }`}>
                            {isResolved ? admTr.badgeResolved : admTr.badgePendingAction}
                          </span>
                        </div>
                        <p className="text-xs text-[#004AAD]">
                          {admTr.labelParentContact} <strong>{inq.parentEmail}</strong>
                          {inq.parentPhone && <span> &bull; {inq.parentPhone}</span>}
                        </p>
                      </div>

                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-[#004AAD] text-xs text-[#004AAD] leading-relaxed whitespace-pre-line">
                        {inq.message}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#004AAD] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${inq.parentEmail}?subject=${encodeURIComponent('Ador Tutorial Center: ' + inq.subject)}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-white text-[#004AAD] border-2 border-[#004AAD] text-xs font-bold transition-all"
                          title="Send direct email response"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#004AAD]" />
                          <span>{admTr.btnEmailParent}</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleToggleInquiryStatus(inq.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                            isResolved
                              ? 'bg-white hover:bg-white text-[#004AAD] border border-[#004AAD]'
                              : 'bg-[#004AAD] hover:bg-[#004AAD] text-white'
                          }`}
                        >
                          {isResolved ? admTr.btnReopenQuery : admTr.btnMarkResolved}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRecord({
                            type: 'inquiry',
                            id: inq.id,
                            label: `Parent Query (${inq.parentName} - ${inq.subject || 'Inquiry'})`
                          })}
                          title="Delete Parent Query"
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{deskT.deleteBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB: PARENTS REQUESTING TUTOR DESK (Requirement 3) */}
      {activeTab === 'parent_requests' && (
        <div className="bg-white rounded-2xl p-6 border-2 border-[#004AAD] shadow-sm space-y-5 text-[#004AAD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#004AAD] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#004AAD] text-white border border-white">
                  {deskT.tabParentRequests}
                </span>
                <span className="text-xs text-[#004AAD] font-bold">
                  {parentTutoringRequests.length} ({parentTutoringRequests.filter(r => r.status !== 'assigned').length} {deskT.statusPendingReview})
                </span>
              </div>
              <h3 className="text-lg font-black text-[#004AAD] mt-1">
                {deskT.parentRequestsTitle}
              </h3>
              <p className="text-xs text-[#004AAD] font-medium">
                {deskT.parentRequestsSubtitle}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={handleExportRequestsCsv}
                className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#004AAD] text-white hover:bg-white hover:text-[#004AAD] border-2 border-[#004AAD] transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
                title="Export Parent Tutoring Requests to CSV"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{deskT.ExportCsv || 'Export CSV'}</span>
              </button>
            </div>
          </div>

          {parentTutoringRequests.length === 0 ? (
            <div className="py-12 text-center bg-white rounded-2xl border-2 border-dashed border-[#004AAD] text-[#004AAD]">
              <GraduationCap className="w-10 h-10 mx-auto mb-2 text-[#004AAD]" />
              <p className="text-sm font-black">
                {deskT.noParentRequestsFound}
              </p>
              <p className="text-xs font-semibold mt-1">
                {deskT.parentRequestsSubtitle}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-full">
              {parentTutoringRequests.map((req) => {
                const isAssigned = req.status === 'assigned';
                return (
                  <div
                    key={req.id}
                    className="rounded-2xl p-5 border-2 border-[#004AAD] bg-white shadow-xs flex flex-col justify-between space-y-4 text-[#004AAD] w-full max-w-full min-w-0 overflow-hidden"
                  >
                    <div className="space-y-3 min-w-0">
                      <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#004AAD]">
                        <div className="min-w-0">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#004AAD] text-white inline-block max-w-full truncate">
                            {getLocalizedCurriculum(req.curriculum || 'National Ethiopian Curriculum', language)}
                          </span>
                          <h4 className="text-base font-black text-[#004AAD] mt-1.5 break-words">
                            {deskT.colStudentAcademicNeed}: {getLocalizedPersonName(req.studentName, language)} ({getLocalizedGrade(req.grade || req.gradeLevel, language)})
                          </h4>
                          <p className="text-xs font-bold text-[#004AAD] mt-0.5 break-all">
                            {deskT.colParentGuardian}: {getLocalizedPersonName(req.parentName, language)} &bull; Email: {req.parentEmail}
                            {req.parentPhone ? ` • Tel: ${req.parentPhone}` : ''}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD]">
                            <Clock className="w-3 h-3 text-[#004AAD]" />
                            <span>{formatAdminTimestamp(req.submittedAt)}</span>
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-black border shrink-0 ${
                              isAssigned
                                ? 'bg-[#004AAD] text-white border-white'
                                : 'bg-white text-[#004AAD] border-[#004AAD]'
                            }`}
                          >
                            {isAssigned
                              ? `✓ ${deskT.statusApprovedMatched}`
                              : deskT.statusPendingReview}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-white p-3 rounded-xl border border-[#004AAD]">
                        <div className="min-w-0">
                          <span className="font-black uppercase text-[10px] block">{deskT.colStudentAcademicNeed}:</span>
                          <span className="font-bold break-words">{getLocalizedSubject(req.subjects, language)}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="font-black uppercase text-[10px] block">{deskT.preferredLabel}:</span>
                          <span className="font-bold break-words">{getLocalizedSchedule(req.preferredSchedule || req.schedule || '3 Days/Week', language)}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="font-black uppercase text-[10px] block">{deskT.colPreferencesLocation}:</span>
                          <span className="font-bold break-words">{getLocalizedLocation(req.location || 'Addis Ababa', language)}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="font-black uppercase text-[10px] block">{deskT.colSubmittedAt}:</span>
                          <span className="font-bold break-words">
                            {req.budget ? `${Number(req.budget).toLocaleString()} ETB/mo` : 'Standard'} &bull; {getLocalizedDate(req.submittedAt, language)}
                          </span>
                        </div>

                       {/* Curriculum Tracks & Exact Grades */}
                       <div className="p-3 rounded-xl bg-white border border-[#004AAD]/40 space-y-1.5 text-xs">
                         <span className="font-black text-[#004AAD] block text-[10px] uppercase tracking-wider">
                           Curriculum Tracks &amp; Exact Grades:
                         </span>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#004AAD]">
                           {(req.nationalCurriculumGrade || req.gradeLevel) && (
                             <div><strong>National Curriculum Grade:</strong> {req.nationalCurriculumGrade || req.gradeLevel}</div>
                           )}
                           {(req.intlCurriculumName || req.internationalCurriculum) && (
                             <div><strong>International Curriculum:</strong> {req.intlCurriculumName || req.internationalCurriculum} ({req.intlCurriculumGradeText || req.internationalGrades || 'N/A'})</div>
                           )}
                           {req.nationalExamGrade && (
                             <div><strong>National Exam Prep:</strong> {req.nationalExamGrade}</div>
                           )}
                           {(req.checkpointIntlName || req.checkpointGradeText || req.internationalExamGrade) && (
                             <div><strong>Checkpoint Prep:</strong> {req.checkpointIntlName || 'International'} ({req.checkpointGradeText || req.internationalExamGrade || 'N/A'})</div>
                           )}
                         </div>
                       </div>

                       {req.customUnlistedServiceText && (
                         <div className="p-2.5 rounded-xl border border-[#004AAD] text-xs font-medium bg-white break-words">
                           <strong className="font-black">Other Service Not Listed:</strong> {req.customUnlistedServiceText}
                         </div>
                       )}
                      </div>

                      {Array.isArray(req.specialNeedsTypes) && req.specialNeedsTypes.length > 0 && (
                        <div className="p-2.5 rounded-xl border border-[#004AAD] text-xs font-medium bg-white break-words space-y-0.5">
                          <strong className="font-black">Special Needs Education Support:</strong>
                          <p className="font-medium">{req.specialNeedsTypes.join(', ')}</p>
                          {req.specialNeedsCustomText && (
                            <p className="italic text-[10px]">Note: {req.specialNeedsCustomText}</p>
                          )}
                        </div>
                      )}

                      {(req.notes || req.additionalNotes) && (
                        <div className="p-2.5 rounded-xl border border-[#004AAD] text-xs font-medium bg-white break-words">
                          <strong className="font-black">{deskT.colPreferencesLocation}:</strong> {req.notes || req.additionalNotes}
                        </div>
                      )}

                      {isAssigned && req.assignedTutorName && (
                        <div className="p-3 rounded-xl bg-[#004AAD] text-white border border-white text-xs space-y-0.5">
                          <div className="font-black uppercase tracking-wider text-[10px]">
                            {deskT.assignedToLabel}
                          </div>
                          <div className="font-black text-sm">{req.assignedTutorName}</div>
                          {req.assignedTutorEmail && (
                            <div className="font-semibold text-[11px] break-all">{req.assignedTutorEmail} {req.assignedTutorPhone ? `• ${req.assignedTutorPhone}` : ''}</div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#004AAD] space-y-2.5 w-full max-w-full min-w-0">
                      <label className="block text-[11px] font-black uppercase tracking-wider text-[#004AAD]">
                        {isAssigned ? deskT.assignAnotherTutorBtn : deskT.assignTutorBtn}
                      </label>
                      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 w-full max-w-full min-w-0">
                        <select
                          value={selectedEducatorByRequestId[req.id] || req.assignedTutorId || ''}
                          onChange={(e) =>
                            setSelectedEducatorByRequestId((prev) => ({
                              ...prev,
                              [req.id]: e.target.value,
                            }))
                          }
                          className="w-full sm:flex-1 max-w-full min-w-0 truncate px-3 py-2 rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] text-xs font-bold focus:outline-none"
                        >
                          <option value="">
                            -- {deskT.assignTutorBtn} ({allTutorsList.length}) --
                          </option>
                          {allTutorsList.map((tutor) => (
                            <option key={tutor.id} value={tutor.id}>
                              {tutor.name} ({tutor.shortTutorId || tutor.id}) — {(tutor.specialties || []).slice(0, 2).join(', ') || 'All Subjects'}
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleAssignEducatorToRequest(req.id)}
                            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#004AAD] text-white border-2 border-[#004AAD] text-xs font-black cursor-pointer active:opacity-75 shrink-0"
                          >
                            {isAssigned ? deskT.assignAnotherTutorBtn : deskT.assignTutorBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteParentRequest(req.id)}
                            className="px-3 py-2 rounded-xl bg-white text-[#004AAD] border-2 border-[#004AAD] text-xs font-black cursor-pointer active:opacity-75 shrink-0 flex items-center justify-center gap-1"
                            title="Delete Request"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{deskT.deleteBtn}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB: RESIGNED TUTORS DESK (Requirement 4) */}
      {activeTab === 'resigned_tutors' && (
        <div className="bg-white rounded-2xl p-6 border-2 border-[#004AAD] shadow-sm space-y-5 text-[#004AAD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#004AAD] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#004AAD] text-white border border-white">
                  {deskT.tabResignedTutors}
                </span>
                <span className="text-xs text-[#004AAD] font-bold">
                  {tutorResignations.length} {deskT.totalResignationsLabel}
                </span>
              </div>
              <h3 className="text-lg font-black text-[#004AAD] mt-1">
                {deskT.resignedTutorsTitle}
              </h3>
              <p className="text-xs text-[#004AAD] font-medium">
                {deskT.resignedTutorsSubtitle}
              </p>
            </div>
          </div>

          {tutorResignations.length === 0 ? (
            <div className="py-12 text-center bg-white rounded-2xl border-2 border-dashed border-[#004AAD] text-[#004AAD]">
              <Briefcase className="w-10 h-10 mx-auto mb-2 text-[#004AAD]" />
              <p className="text-sm font-black">
                {deskT.noResignationRequestsFound}
              </p>
              <p className="text-xs font-semibold mt-1">
                {deskT.resignedTutorsSubtitle}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#004AAD] text-[#004AAD] font-black text-xs uppercase tracking-wider">
                    <th className="py-3 pr-3">{deskT.colTutorIdentity}</th>
                    <th className="py-3 px-3">{deskT.colStudentAcademicNeed}</th>
                    <th className="py-3 px-3">{deskT.colSubmittedDate}</th>
                    <th className="py-3 px-3">{deskT.colReasonFinalLessonDate}</th>
                    <th className="py-3 px-3">{deskT.colStatus}</th>
                    <th className="py-3 pl-3 text-right">{deskT.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004AAD]">
                  {tutorResignations.map((res) => (
                    <tr key={res.id} className="bg-white">
                      <td className="py-3.5 pr-3">
                        <strong className="font-black text-[#004AAD] block">{res.tutorName}</strong>
                        <span className="text-xs font-semibold text-[#004AAD] block">{res.tutorEmail}</span>
                        {res.tutorPhone && (
                          <span className="text-[11px] font-medium text-[#004AAD] block">{res.tutorPhone}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3">
                        <strong className="font-black text-[#004AAD] block">{res.studentName || res.placementLabel}</strong>
                        {res.jobTitle && (
                          <span className="text-xs font-semibold text-[#004AAD] block">{res.jobTitle}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-xs text-[#004AAD]">
                        {res.submittedAt}
                      </td>
                      <td className="py-3.5 px-3 max-w-md">
                        <div className="p-2.5 rounded-xl border border-[#004AAD] bg-white text-xs font-semibold text-[#004AAD] whitespace-pre-line">
                          {res.reason}
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black border ${
                            res.status === 'acknowledged'
                              ? 'bg-white text-[#004AAD] border-[#004AAD]'
                              : 'bg-[#004AAD] text-white border-white'
                          }`}
                        >
                          {res.status === 'acknowledged'
                            ? `✓ ${deskT.approvedClearedLabel}`
                            : `● ${deskT.pendingReviewLabel}`}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {res.status !== 'acknowledged' && (
                            <button
                              type="button"
                              onClick={() => handleAcknowledgeResignation(res.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#004AAD] text-white text-xs font-black cursor-pointer active:opacity-75"
                            >
                              {deskT.approveClearanceBtn}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteResignation(res.id)}
                            className="px-2.5 py-1.5 rounded-lg bg-white text-[#004AAD] border border-[#004AAD] text-xs font-black cursor-pointer active:opacity-75 flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{deskT.deleteBtn}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: TUTORING JOBS & APPLICATIONS */}
      {activeTab === 'jobs' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-4 text-[#004AAD] w-full max-w-full overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[#004AAD]">{cardTr.deskJobsTitle}</h3>
                <p className="text-xs text-[#004AAD]">
                  {cardTr.deskJobsDesc}
                </p>
              </div>
              <button
                onClick={onOpenNewJobModal}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-xs transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{cardTr.btnPostOpening || 'Post New Job Opening'}</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#004AAD] text-[#004AAD] font-semibold text-xs uppercase tracking-wider">
                    <th className="pb-3 pr-2">{cardTr.thJobOpening || 'Job Opening'}</th>
                    <th className="pb-3 px-2">{cardTr.thApplicantTutor || 'Applicant Tutor'}</th>
                    <th className="pb-3 px-2">{cardTr.thCoverNote || 'Cover Note'}</th>
                    <th className="pb-3 px-2">{cardTr.thStatus || 'Status'}</th>
                    <th className="pb-3 pl-2 text-right">{cardTr.thActions || 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004AAD]">
                  {applications.map((app, appIdx) => {
                    const isApproved = app.status === 'approved';
                    const isDeclined = app.status === 'declined';
                    const isPending = app.status === 'pending';
                    const matchedJob = jobs.find(j => String(j.id) === String(app.jobId));
                    const locJob = matchedJob ? getLocalizedJob(matchedJob, language) : null;
                    const shortAppJobId = formatShortJobId(app.jobId, appIdx);

                    return (
                      <tr key={app.id} className="hover:bg-white transition-colors">
                        <td className="py-3.5 pr-2">
                          <strong className="text-[#004AAD] block">{locJob ? locJob.title : app.jobTitle}</strong>
                          <span className="text-xs text-[#004AAD] font-mono font-bold">Job ID: {shortAppJobId} &bull; App #{app.id}</span>
                        </td>
                        <td className="py-3.5 px-2">
                          <strong className="text-[#004AAD] block">{getLocalizedPersonName(app.tutorName, language)}</strong>
                          <span className="text-xs font-black text-[#004AAD] break-all block">✉ {app.tutorEmail}</span>
                          {app.tutorPhone && <span className="text-[11px] font-bold text-[#004AAD] block">Tel: {app.tutorPhone}</span>}
                        </td>
                        <td className="py-3.5 px-2 max-w-xs">
                          <p className="text-xs text-[#004AAD] line-clamp-2">{app.coverNote}</p>
                        </td>
                        <td className="py-3.5 px-2">
                          {isApproved ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusAcceptedJob || 'Accepted for Job'}
                            </span>
                          ) : isDeclined ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#004AAD] border border-[#004AAD]">
                              <XCircle className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusDeclined || 'Declined'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                              <Clock className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusPendingReview || 'Pending Review'}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <div className="flex flex-col items-end gap-1.5">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD] whitespace-nowrap">
                              <Clock className="w-3 h-3 text-[#004AAD]" />
                              <span>{formatAdminTimestamp(app.appliedDate)}</span>
                            </span>
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleAppAction(app.id, 'approved')}
                                disabled={isApproved}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors shadow-2xs ${
                                  isApproved
                                    ? 'bg-white text-[#004AAD] border border-[#004AAD] cursor-not-allowed'
                                    : 'text-white bg-[#004AAD] hover:bg-[#004AAD] cursor-pointer'
                                }`}
                              >
                                {isApproved ? `✓ ${cardTr.statusAcceptedJob || 'Accepted'}` : `✔ ${cardTr.btnAcceptTutor || 'Accept Tutor'}`}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAppAction(app.id, 'declined')}
                                disabled={isDeclined}
                                className={`ador-declined-btn px-2.5 py-1 rounded-lg text-xs font-bold border-[1.5px] transition-colors ${
                                  isDeclined
                                    ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                                    : 'text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] hover:bg-[#004AAD] hover:text-white border-[#004AAD] dark:border-white cursor-pointer'
                                }`}
                              >
                                {isDeclined ? `✖ ${cardTr.statusDeclined || 'Declined'}` : `✖ ${cardTr.btnDecline || 'Decline'}`}
                              </button>
                              {onDeleteApplication && (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRecord({
                                    type: 'application',
                                    id: app.id,
                                    label: `Job Application (${app.tutorName} for ${app.jobTitle})`
                                  })}
                                  title="Delete Job Application"
                                  className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{deskT.deleteBtn}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Current Active Job Postings List with Update & Delete Controls (Requirement 6: Manual Job Deletion / Archive Control Only) */}
          {(() => {
            const isJobAssigned = (j: TutoringJob) =>
              j.status === 'assigned' || j.isClosed === true;
            const seenDisplayIds = new Set<string>();
            const uniqueAdminJobs = jobs.filter((j) => {
              if (!j || !j.id || seenDisplayIds.has(String(j.id))) return false;
              seenDisplayIds.add(String(j.id));
              return true;
            });
            const activeOpenJobs = uniqueAdminJobs.filter((j) => !isJobAssigned(j) && j.status !== 'closed');
            const displayedJobs = uniqueAdminJobs.filter((j) => {
              if (jobStatusFilter === 'assigned') return isJobAssigned(j);
              if (jobStatusFilter === 'closed') return j.status === 'closed';
              if (jobStatusFilter === 'all') return true;
              return !isJobAssigned(j) && j.status === 'open';
            });

            return (
              <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm space-y-4 text-[#004AAD]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#004AAD]">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-[#004AAD]">
                        {cardTr.currentJobOpenings || deskT.activeJobPostingsTitle} ({activeOpenJobs.length})
                      </h4>
                    </div>
                    <p className="text-xs text-[#004AAD] mt-0.5">
                      {deskT.activeJobPostingsTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Status Filter */}
                    <select
                      value={jobStatusFilter}
                      onChange={(e) => setJobStatusFilter(e.target.value as any)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-[#004AAD] bg-white text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                    >
                      <option value="open">{deskT.statusOpen} ({activeOpenJobs.length})</option>
                      <option value="all">{deskT.allStatus} ({activeOpenJobs.length})</option>
                      <option value="assigned">{deskT.statusAssigned} ({jobs.filter((j) => isJobAssigned(j)).length})</option>
                      <option value="closed">{deskT.statusClosed} ({jobs.filter((j) => j.status === 'closed').length})</option>
                    </select>

                    {canPostJobs && (
                      <button
                        onClick={onOpenNewJobModal}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> <span>{deskT.postJobToBoardBtn}</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedJobs.length === 0 ? (
                    <div className="col-span-full py-10 text-center bg-white rounded-xl border border-dashed border-[#004AAD] text-[#004AAD] text-xs font-semibold">
                      {deskT.noAuditEventsMatch}
                    </div>
                  ) : (
                    displayedJobs.map((job, jobIdx) => {
                    const locJob = getLocalizedJob(job, language);
                    const shortJobId = formatShortJobId(job.id, jobIdx);
                    const statusColor = 
                      job.status === 'open'
                        ? 'bg-[#004AAD] text-white border-white'
                        : job.status === 'assigned'
                        ? 'bg-white text-[#004AAD] border-[#004AAD]'
                        : 'bg-white text-[#004AAD] border-[#004AAD]';
                    const statusLabel = 
                      job.status === 'open'
                        ? `● ${deskT.statusOpen}`
                        : job.status === 'assigned'
                        ? `● ${deskT.statusAssigned}`
                        : `● ${deskT.statusClosed}`;

                    return (
                      <div key={job.id} className="job-board-card p-4 bg-white hover:bg-white rounded-xl border-2 border-[#004AAD] transition-all flex flex-col justify-between shadow-xs text-[#004AAD]">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-black font-mono bg-[#004AAD] text-white border border-white">
                                ID: {shortJobId}
                              </span>
                              <span className="job-card-badge px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-white text-[#004AAD] border border-[#004AAD]">
                                {locJob.grade}
                              </span>
                              <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${statusColor}`}>
                                {statusLabel}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-black text-[#004AAD]">
                                <Clock className="w-3 h-3 text-[#004AAD]" />
                                <span>{formatAdminTimestamp(job.postedDate)}</span>
                              </span>
                              <span className="job-card-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold text-[#004AAD] bg-white border border-[#004AAD]">
                                {locJob.rate}
                              </span>
                            </div>
                          </div>

                          <h5
                            className="job-card-title font-extrabold text-[#004AAD] text-sm sm:text-base leading-snug"
                          >
                            {locJob.title}
                          </h5>
                          {locJob.subject && (
                            <p className="text-xs font-medium text-[#004AAD] mt-1">
                              📚 {locJob.subject}
                            </p>
                          )}
                          <div className="text-xs text-[#004AAD] mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                              <span>{locJob.location}</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                              <span>{locJob.schedule}</span>
                            </span>
                            <span className="font-bold text-[#004AAD]">
                              {deskT.genderPreferenceLabel}: {getLocalizedGenderPreference(job.genderPreference || 'Both / No Preference', language)}
                            </span>
                          </div>

                          {job.description && (
                            <p className="text-xs text-[#004AAD] mt-2 line-clamp-2 italic bg-white p-2 rounded-lg border border-[#004AAD]">
                              "{job.description}"
                            </p>
                          )}
                        </div>

                        {/* Card Footer: Management Action Toolbar */}
                        <div className="pt-3 mt-3 border-t border-[#004AAD] flex items-center justify-between">
                          <span className="text-[11px] text-[#004AAD] font-mono font-bold">
                            ID: {shortJobId}
                          </span>

                          {canManageJobs ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  const nextStatus = job.status === 'open' ? 'assigned' : 'open';
                                  onUpdateJob?.({
                                    ...job,
                                    status: nextStatus,
                                    isClosed: nextStatus !== 'open',
                                  });
                                  showToast(
                                    'info',
                                    nextStatus === 'assigned'
                                      ? `Job "${job.title}" marked as Filled / Archived.`
                                      : `Job "${job.title}" reopened on public & tutor boards.`,
                                    nextStatus === 'assigned' ? 'Job Filled / Archived' : 'Job Reopened'
                                  );
                                }}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#004AAD] border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer active:opacity-75"
                                title="Toggle Filled / Archived status"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>
                                  {job.status === 'open' ? deskT.statusAssigned : deskT.statusOpen}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStartEditJob(job)}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer active:opacity-75"
                                title="Update Job Opening"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>{deskT.updateBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeletingJob(job)}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer active:opacity-75"
                                title="Delete Job Opening"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{deskT.deleteBtn}</span>
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#004AAD] italic">
                              -
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
              )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB 6: SUB-ADMIN ROLE ASSIGNMENT & PRIVACY ISOLATION BOARD */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          
          {/* Board Overview Card */}
          <div className="bg-white rounded-2xl p-6 border border-[#004AAD] shadow-sm text-[#004AAD]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#004AAD]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="p-1 rounded-md bg-white text-[#004AAD] text-xs font-bold flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> {govTr.accessGovernanceTag}
                  </span>
                  <span className="text-xs text-[#004AAD] font-medium">{govTr.rbacSubtitle}</span>
                </div>
                <h3 className="text-xl font-black text-[#004AAD]">
                  {govTr.deskRolesTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#004AAD] mt-1 max-w-3xl leading-relaxed">
                  {govTr.deskRolesDesc}
                </p>
              </div>

              {canAssignRoles ? (
                <button
                  onClick={handleOpenAddSubAdmin}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#004AAD] hover:bg-[#004AAD] text-white transition-all shadow-sm flex items-center justify-center shrink-0 self-start sm:self-center cursor-pointer"
                >
                  <span>{govTr.provisionNewSubAdminBtn}</span>
                </button>
              ) : (
                <div className="px-3 py-2 rounded-xl bg-white border border-[#004AAD] text-[#004AAD] text-xs font-semibold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>{govTr.readOnlyNotice}</span>
                </div>
              )}
            </div>

            {/* Sub-Admin Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
              <div className="p-3 bg-white rounded-xl border border-[#004AAD] text-[#004AAD]">
                <p className="text-xs font-semibold text-[#004AAD]">{govTr.authorizedStaff}</p>
                <p className="text-xl font-black text-[#004AAD]">{subAdmins.length}</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#004AAD] text-[#004AAD]">
                <p className="text-xs font-semibold text-[#004AAD]">{govTr.activeSubAdmins}</p>
                <p className="text-xl font-black text-[#004AAD]">
                  {subAdmins.filter(s => s.status === 'active').length}
                </p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#004AAD] text-[#004AAD]">
                <p className="text-xs font-semibold text-[#004AAD]">{govTr.academicAndTutors}</p>
                <p className="text-xl font-black text-[#004AAD]">
                  {subAdmins.filter(s => s.designation === 'academic_coordinator').length}
                </p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#004AAD] text-[#004AAD]">
                <p className="text-xs font-semibold text-[#004AAD]">{govTr.financeAndAccounts}</p>
                <p className="text-xl font-black text-[#004AAD]">
                  {subAdmins.filter(s => s.designation === 'finance_officer').length}
                </p>
              </div>
            </div>
          </div>

          {/* Sub-Admin Directory & Permissions Matrix */}
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-white dark:bg-[#004AAD] p-4 rounded-2xl border border-[#004AAD] dark:border-white">
              <h4 className="text-base font-bold text-[#004AAD] dark:text-white">
                {govTr.staffRosterTitle} ({subAdmins.length})
              </h4>
              <span className="text-xs font-semibold text-[#004AAD] dark:text-white">
                {govTr.privacyNotice}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {subAdmins.map((admin) => {
                const isFounder = admin.id === 'admin-super-1';
                const isActive = admin.status === 'active';
                const displayRole = (admin.role === 'other' || admin.designation === 'other')
                  ? (admin.customRoleTitle || admin.roleTitle)
                  : getLocalizedRoleName(admin.roleTitle || admin.designation, language);

                return (
                  <div 
                    key={admin.id} 
                    className={`p-5 rounded-2xl border transition-all bg-white shadow-xs text-[#004AAD] ${
                      isActive 
                        ? 'border-[#004AAD]' 
                        : 'border-[#004AAD] opacity-85'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#004AAD] text-white border border-white">
                            {displayRole}
                          </span>
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 ${
                            isActive ? 'bg-white text-[#004AAD]' : 'bg-white text-[#004AAD] border border-[#004AAD]'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#004AAD] text-white' : 'bg-[#004AAD] text-white'}`} />
                            {isActive ? govTr.activeStatus : govTr.suspendedStatus}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <UserAvatar
                            avatarUrl={admin.avatarUrl}
                            name={getLocalizedPersonName(admin.name, language)}
                            role={admin.designation === 'super_admin' ? 'admin' : 'subadmin'}
                            size="sm"
                          />
                          <div>
                            <h5 className="font-black text-[#004AAD] text-base flex items-center gap-1.5">
                              {getLocalizedPersonName(admin.name, language)}
                              {isFounder && (
                                <span className="text-[10px] text-[#004AAD] bg-white border border-[#004AAD] px-1.5 py-0.2 rounded font-bold">
                                  {govTr.founderBadge}
                                </span>
                              )}
                            </h5>
                            <p className="text-xs text-[#004AAD] mt-0.5">
                              ✉ {admin.email} &bull; Tel: {admin.phone}
                              {admin.city ? ` • 📍 ${getLocalizedLocation(`${admin.subcity ? admin.subcity + ', ' : ''}${admin.city}`, language)}` : ''}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Controls */}
                      {canAssignRoles && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditSubAdmin(admin)}
                            className="p-1.5 rounded-lg text-[#004AAD] hover:text-[#004AAD] hover:bg-white transition-colors"
                            title={govTr.editSubAdminTitle}
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          {!isFounder && (
                            <>
                              <button
                                onClick={() => handleToggleSubAdminStatus(admin.id)}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  isActive 
                                    ? 'text-[#004AAD] hover:bg-white' 
                                    : 'text-[#004AAD] hover:bg-white'
                                }`}
                                title={isActive ? govTr.suspendSubAdminTitle : govTr.activateSubAdminTitle}
                              >
                                {isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                              </button>

                              <button
                                onClick={() => handleDeleteSubAdmin(admin.id)}
                                className="p-1.5 rounded-lg text-[#004AAD] hover:text-[#004AAD] hover:bg-white transition-colors"
                                title={govTr.revokeSubAdminTitle}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Permissions Matrix */}
                    <div className="pt-3 border-t border-[#004AAD] space-y-1.5">
                      <p className="text-[11px] font-bold text-[#004AAD] uppercase tracking-wider">
                        {govTr.configuredScopeTitle}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 text-xs">
                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canVerifyPayments ? 'bg-white text-[#004AAD] font-semibold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canVerifyPayments ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permParentPayments}</span>
                        </div>

                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canVerifyTutors ? 'bg-white text-[#004AAD] font-semibold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canVerifyTutors ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permTutorVetting}</span>
                        </div>

                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canPostJobs ? 'bg-white text-[#004AAD] font-semibold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canPostJobs ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permPostJobs}</span>
                        </div>

                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canApproveReports ? 'bg-white text-[#004AAD] font-semibold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canApproveReports ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permApproveReports}</span>
                        </div>

                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canManageApplications ? 'bg-white text-[#004AAD] font-semibold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canManageApplications ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permManageApps}</span>
                        </div>

                        <div className={`flex items-center gap-1.5 p-1.5 rounded-lg ${
                          admin.permissions.canAssignRoles ? 'bg-white text-[#004AAD] font-bold' : 'bg-white text-[#004AAD]'
                        }`}>
                          {admin.permissions.canAssignRoles ? <Check className="w-3.5 h-3.5 text-[#004AAD]" /> : <span className="w-3.5 text-center text-[#004AAD] font-mono">-</span>}
                          <span>{govTr.permAssignRoles}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 text-[10px] text-[#004AAD] flex items-center justify-between border-t border-[#004AAD]">
                      <span>{govTr.addedLabel} {getLocalizedDate(admin.addedAt, language)}</span>
                      <span>{govTr.statusLabel} {isActive ? govTr.activeStatus : govTr.suspendedStatus}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* TAB: TUTOR MONTHLY PAYOUTS & RECEIPTS DESK */}
      {activeTab === 'payouts' && (
        <div className="space-y-6">
          {/* Top Form: Disburse Payout & Attach Receipt */}
          <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm animate-multi-up text-[#004AAD] dark:text-white">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#004AAD] dark:border-white">
              <div>
                <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">
                  {extraTr.deskPayoutsTitle}
                </h3>
                <p className="text-xs font-medium text-[#004AAD] dark:text-white mt-1">
                  {extraTr.deskPayoutsDesc}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border border-[#004AAD] dark:border-white">
                {extraTr.centralDisbursementDesk}
              </span>
            </div>

            <form onSubmit={handleSendPayoutSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tutor Selection Dropdown + Search */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white">
                      {extraTr.selectTutorLabel || 'Select Accredited Tutor'} <span className="font-bold ml-1">*</span>
                    </label>
                  </div>
                  <select
                    value={payoutTutorId}
                    onChange={(e) => {
                      const id = e.target.value;
                      if (id === '__manual__') {
                        setPayoutTutorId('__manual__');
                      } else {
                        handleSelectPayoutTutor(id);
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none mb-2"
                  >
                    <option value="" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">-- Choose Tutor from Roster (Auto-Calculates Rate) --</option>
                    {allTutorsList.map((t) => {
                      const rate = (t as TutorProfile).hourlyRate || 500;
                      return (
                        <option key={t.id} value={t.id} className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">
                          {getLocalizedPersonName(t.name, language)} — Rate: {rate} ETB/hr ({(rate * 16).toLocaleString()} ETB/mo)
                        </option>
                      );
                    })}
                    <option value="__manual__" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">Other / Type Custom Tutor Name Below</option>
                  </select>

                  <input
                    type="text"
                    list="accredited-tutor-roster-list"
                    required
                    value={manualTutorName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setManualTutorName(val);
                      const matched = allTutorsList.find(
                        t => t.name.toLowerCase() === val.trim().toLowerCase()
                      );
                      if (matched) {
                        handleSelectPayoutTutor(matched.id);
                      } else {
                        setPayoutTutorId('__manual__');
                      }
                    }}
                    placeholder="Or type tutor full name directly..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#004AAD] dark:border-white text-xs font-bold text-[#004AAD] dark:text-white placeholder:text-[#004AAD]/70 dark:placeholder:text-white/80 bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                  <datalist id="accredited-tutor-roster-list">
                    {allTutorsList.map((t) => (
                      <option key={t.id} value={getLocalizedPersonName(t.name, language)}>
                        {(t.specialties || (t as any).subjects || []).slice(0, 2).join(', ')}
                      </option>
                    ))}
                  </datalist>
                </div>

                {/* Explicit Job Occupation / Student Placement Selector (Requirement 11) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    Select Job Occupation / Active Student Placement <span className="font-bold ml-1">*</span>
                  </label>
                  <select
                    value={selectedPayoutPlacementId}
                    onChange={(e) => {
                      const pid = e.target.value;
                      setSelectedPayoutPlacementId(pid);
                      const chosen = tutorActivePlacements.find(p => p.id === pid);
                      if (chosen) {
                        applySelectedPlacementToPayout(manualTutorName || 'Selected Tutor', chosen);
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#004AAD] dark:border-white text-sm font-bold text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none mb-2"
                  >
                    <option value="" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">-- Select Specific Job Occupation / Student Placement ({tutorActivePlacements.length} Available) --</option>
                    {tutorActivePlacements.map((p) => (
                      <option key={p.id} value={p.id} className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">
                        {p.jobTitle} • {p.studentName} — {p.rateDescription}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] font-semibold text-[#004AAD] dark:text-white">
                    Choosing a job occupation/placement dynamically calculates the tutor&apos;s payout amount and populates the student &amp; hours below.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.assignedStudentLabel} <span className="font-bold ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    value={payoutStudentName}
                    onChange={(e) => setPayoutStudentName(e.target.value)}
                    required
                    placeholder="Enter assigned student name and grade"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white placeholder:text-[#004AAD]/70 dark:placeholder:text-white/80 bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                {/* Tutoring Month */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.tutoringMonthLabel} <span className="font-bold ml-1">*</span>
                  </label>
                  <select
                    value={payoutMonth}
                    onChange={(e) => setPayoutMonth(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  >
                    <option value="First Month (Meskerem)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('First Month (Meskerem / Month 1)', language)}</option>
                    <option value="Second Month (Tikimt)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Second Month (Tikimt / Month 2)', language)}</option>
                    <option value="Third Month (Hidar)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Third Month (Hidar / Month 3)', language)}</option>
                    <option value="Fourth Month (Tahsas)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Fourth Month (Tahsas / Month 4)', language)}</option>
                    <option value="Fifth Month (Tir)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Fifth Month (Tir / Month 5)', language)}</option>
                    <option value="Sixth Month (Yekatit)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Sixth Month (Yekatit / Month 6)', language)}</option>
                    <option value="Seventh Month (Megabit)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Seventh Month (Megabit / Month 7)', language)}</option>
                    <option value="Eighth Month (Miyazya)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Eighth Month (Miyazya / Month 8)', language)}</option>
                    <option value="Ninth Month (Ginbot)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Ninth Month (Ginbot / Month 9)', language)}</option>
                    <option value="Tenth Month (Sene)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Tenth Month (Sene / Month 10)', language)}</option>
                    <option value="Eleventh Month (Hamle)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Eleventh Month (Hamle / Month 11)', language)}</option>
                    <option value="Twelfth Month (Nehasie)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">{getLocalizedMonth('Twelfth Month (Nehasie / Month 12)', language)}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Teaching Hours */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.completedHoursLabel} <span className="font-bold ml-1">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={payoutHours}
                    onChange={(e) => {
                      const hrs = e.target.value;
                      setPayoutHours(hrs);
                      const targetTutor = allTutorsList.find(t => t.id === payoutTutorId);
                      const rate = (targetTutor as TutorProfile | undefined)?.hourlyRate || 500;
                      const numHrs = parseInt(hrs, 10);
                      if (!isNaN(numHrs) && numHrs > 0) {
                        setPayoutAmount(String(numHrs * rate));
                      }
                    }}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                {/* Net Payout Amount */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.payoutAmountLabel} (Dynamic Rate Calculated) <span className="font-bold ml-1">*</span>
                  </label>
                  <input
                    type="number"
                    min="100"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    required
                    placeholder="e.g. 8000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-black text-[#004AAD] dark:text-white placeholder:text-[#004AAD]/70 dark:placeholder:text-white/80 bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.paymentMethodLabel} <span className="font-bold ml-1">*</span>
                  </label>
                  <select
                    value={payoutMethod}
                    onChange={(e) => setPayoutMethod(e.target.value as any)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-sm font-semibold text-[#004AAD] dark:text-white focus:outline-none"
                  >
                    <option value="Commercial Bank of Ethiopia (CBE)" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">Commercial Bank of Ethiopia (CBE 1000164108035 — Frehiwot Sisay)</option>
                    <option value="Telebirr" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">Telebirr (+251 961 173 718 — Frehiwot Sisay)</option>
                    <option value="Bank of Abyssinia" className="bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">Bank of Abyssinia (247891072 — Frehiwot Sisay)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Transaction Ref */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    {extraTr.transactionRefLabel}
                  </label>
                  <input
                    type="text"
                    value={payoutReference}
                    onChange={(e) => setPayoutReference(e.target.value)}
                    placeholder="e.g. TXN-TB-982143"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white placeholder:text-[#004AAD]/70 dark:placeholder:text-white/80 bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>

                {/* Admin Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white mb-1.5">
                    Disbursement Note / Message to Tutor
                  </label>
                  <input
                    type="text"
                    value={payoutNotes}
                    onChange={(e) => setPayoutNotes(e.target.value)}
                    placeholder="e.g. Monthly salary disbursed for Meskerem. Great work!"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#004AAD] dark:border-white text-sm font-medium text-[#004AAD] dark:text-white placeholder:text-[#004AAD]/70 dark:placeholder:text-white/80 bg-white dark:bg-[#004AAD] focus:outline-none"
                  />
                </div>
              </div>

              {/* Receipt Screenshot Upload / Attachment */}
              <div className="p-4 rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white">
                <div className="mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] dark:text-white">
                    {extraTr.receiptScreenshotLabel} <span className="text-[#004AAD] dark:text-white font-bold ml-1">*</span>
                  </label>
                </div>
                <p className="text-xs text-[#004AAD] dark:text-white mb-3">
                  {extraTr.payoutScreenshotHint}
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        compressFileToDataUrl(file, 800, 800, 0.75).then((result) => {
                          setPayoutScreenshotUrl(result);
                          showToast('info', 'Receipt screenshot uploaded!');
                        });
                      }
                    }}
                    className="block w-full text-xs text-[#004AAD] dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border file:border-[#004AAD] dark:file:border-white file:text-xs file:font-bold file:bg-[#004AAD] dark:file:bg-white file:text-white dark:file:text-[#004AAD] cursor-pointer"
                  />

                  {payoutScreenshotUrl && payoutScreenshotUrl.trim() !== '' && (
                    <div className="flex items-center gap-3 shrink-0 bg-white p-2 rounded-xl border border-[#004AAD] shadow-xs text-[#004AAD] dark:text-[#004AAD]">
                      <img
                        src={payoutScreenshotUrl}
                        alt="Receipt preview"
                        className="w-14 h-14 object-cover rounded-lg border border-[#004AAD]"
                      />
                      <div className="text-xs text-[#004AAD] dark:text-[#004AAD]">
                        <span className="font-bold text-[#004AAD] dark:text-[#004AAD] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" /> Receipt Attached
                        </span>
                        <button
                          type="button"
                          onClick={() => onViewReceipt(payoutScreenshotUrl, { title: 'Tutor Payout Receipt Preview' })}
                          className="text-[#004AAD] dark:text-[#004AAD] font-bold hover:underline block text-[11px] mt-0.5 cursor-pointer"
                        >
                          Preview Full Slip
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={isSendingPayout}
                  className="px-6 py-3 rounded-xl text-sm font-bold text-white dark:text-[#004AAD] bg-[#004AAD] dark:bg-white border-2 border-[#004AAD] dark:border-white shadow-md active:scale-[0.99] transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSendingPayout ? 'Sending Voucher...' : extraTr.disbursePayoutBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Bottom Table: Disbursed Monthly Payments History */}
          <div className="bg-white dark:bg-[#004AAD] rounded-2xl p-6 border-2 border-[#004AAD] dark:border-white shadow-sm space-y-4 text-[#004AAD] dark:text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#004AAD] dark:text-white">Sent Monthly Payouts &amp; Receipts History</h3>
                <p className="text-xs font-medium text-[#004AAD] dark:text-white">
                  Record of all monthly salaries sent to tutors with attached payment proof receipts.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#004AAD] dark:bg-white text-white dark:text-[#004AAD] border border-[#004AAD] dark:border-white">
                {payouts.length} {extraTr.badgeOfficialDisbursements || 'Disbursed'}
              </span>
            </div>

            {payouts.length === 0 ? (
              <div className="text-center py-12 text-[#004AAD] dark:text-white">
                <CreditCard className="w-10 h-10 mx-auto mb-2 text-[#004AAD] dark:text-white" />
                <p className="text-sm font-bold text-[#004AAD] dark:text-white">No monthly payouts sent yet.</p>
                <p className="text-xs text-[#004AAD] dark:text-white">Use the form above to disburse monthly tutor salary and attach receipts.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white font-bold text-xs uppercase tracking-wider">
                      <th className="pb-3 pr-2 text-[#004AAD] dark:text-white">{cardTr.thRecipientTutor || 'Recipient Tutor'}</th>
                      <th className="pb-3 px-2 text-[#004AAD] dark:text-white">{cardTr.thStudentMonth || 'Student & Month'}</th>
                      <th className="pb-3 px-2 text-[#004AAD] dark:text-white">{cardTr.thHoursAmount || 'Hours & Amount'}</th>
                      <th className="pb-3 px-2 text-[#004AAD] dark:text-white">{cardTr.thDisbursementChannel || 'Disbursement Channel'}</th>
                      <th className="pb-3 px-2 text-[#004AAD] dark:text-white">{cardTr.thDisbursedDate || 'Disbursed Date'}</th>
                      <th className="pb-3 pl-2 text-right text-[#004AAD] dark:text-white">{cardTr.thReceiptScreenshot || 'Receipt Screenshot'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#004AAD] dark:divide-white">
                    {payouts.map((p) => (
                      <tr key={p.id} className="bg-white dark:bg-[#004AAD] hover:bg-white dark:hover:bg-[#004AAD] transition-colors text-[#004AAD] dark:text-white">
                        <td className="py-3.5 pr-2">
                          <strong className="text-[#004AAD] dark:text-white block">{getLocalizedPersonName(p.tutorName, language)}</strong>
                          <span className="text-xs text-[#004AAD] dark:text-white">{p.tutorEmail}</span>
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="font-semibold text-[#004AAD] dark:text-white text-xs block">{getLocalizedPersonName(p.studentName, language)}</span>
                          <span className="text-xs text-[#004AAD] dark:text-white">{getLocalizedMonth(p.month, language)}</span>
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="font-bold text-[#004AAD] dark:text-white text-xs block">
                            {p.amount.toLocaleString()} ETB
                          </span>
                          <span className="text-xs text-[#004AAD] dark:text-white">{p.teachingHours} {cardTr.totalHoursLabel || 'Hours Completed'}</span>
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="font-medium text-[#004AAD] dark:text-white text-xs block">{p.method}</span>
                          <span className="text-[11px] text-[#004AAD] dark:text-white font-mono">Ref: {p.reference}</span>
                        </td>
                        <td className="py-3.5 px-2 text-xs text-[#004AAD] dark:text-white">
                          {getLocalizedDate(p.disbursedDate, language)}
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => onViewReceipt(p.receiptScreenshotUrl, {
                                title: `Payout Receipt - ${getLocalizedPersonName(p.tutorName, language)}`,
                                amount: `${p.amount.toLocaleString()} ETB`,
                                date: p.disbursedDate,
                                reference: p.reference,
                                notes: `Disbursement for ${getLocalizedMonth(p.month, language)} (${p.teachingHours} hrs tutored). ${p.notes || ''}`
                              })}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#004AAD]" />
                              <span>{cardTr.btnViewReceipt || 'View Receipt'}</span>
                            </button>
                            {onDeletePayout && (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRecord({
                                  type: 'payout',
                                  id: p.id,
                                  label: `Tutor Payout & Receipt (${p.tutorName} - ${p.month})`
                                })}
                                title="Delete Tutor Payout & Receipt Record"
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-[#004AAD]" />
                                <span>{deskT.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROVISION / EDIT SUB-ADMIN MODAL */}
      {isSubAdminModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#004AAD]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg max-h-[85vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-[#004AAD] overflow-hidden animate-fade-in my-auto text-[#004AAD]">
            
            {/* Modal Header (#004AAD Brand Color) */}
            <div className="bg-[#004AAD] text-white p-5 relative shrink-0">
              <button
                type="button"
                onClick={() => setIsSubAdminModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-50 p-2 rounded-full text-white hover:text-white hover:bg-[#004AAD] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 mb-1 pr-8">
                <ShieldCheck className="w-5 h-5 text-white" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  {editingSubAdminId ? govTr.modifyAccessRightsTitle : govTr.staffDelegationTitle}
                </span>
              </div>
              <h3 className="text-xl font-black text-white">
                {editingSubAdminId ? govTr.editSubAdminTitle : govTr.provisionSubAdminTitle}
              </h3>
              <p className="text-xs text-white mt-1">
                {govTr.subAdminModalSubtitle}
              </p>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveSubAdmin} autoComplete="off" className="p-5 space-y-3.5 overflow-y-auto flex-1 min-h-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] mb-1">
                    {govTr.staffFullNameLabel} <span className="text-[#004AAD] font-bold ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="ador_staff_full_name"
                    autoComplete="off"
                    required
                    value={subAdminForm.name}
                    onChange={e => setSubAdminForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder={
                      language === 'am' ? 'ለምሳሌ፦ ዶ/ር አሉላ ከበደ' :
                      language === 'om' ? 'Fkn., Dr. Alulaa Kabbadaa' :
                      language === 'ti' ? 'ንኣብነት፦ ዶ/ር ኣሉላ ከበደ' :
                      'e.g., Dr. Alula Kebede'
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004AAD] mb-1">
                    {govTr.staffEmailLabel} <span className="text-[#004AAD] font-bold ml-1">*</span>
                  </label>
                  <input
                    type="email"
                    name="ador_staff_email_independent"
                    autoComplete="off"
                    data-lpignore="true"
                    data-form-type="other"
                    required
                    value={subAdminForm.email}
                    onChange={e => setSubAdminForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder={
                      language === 'am' ? 'ኢሜይል (staff@adortutorial.com)' :
                      language === 'om' ? 'Iimeelii (staff@adortutorial.com)' :
                      language === 'ti' ? 'ኢመይል (staff@adortutorial.com)' :
                      'staff@adortutorial.com'
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] mb-1">
                    {govTr.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={subAdminForm.phone}
                    onChange={e => setSubAdminForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder={
                      language === 'am' ? 'ስልክ ቁጥር (0911XXXXXX / +251 91...)' :
                      language === 'om' ? 'Lakkoofsa Bilbilaa (0911XXXXXX)' :
                      language === 'ti' ? 'ቁፅሪ ስልኪ (0911XXXXXX)' :
                      '0911XXXXXX or +251 91 123 4567'
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004AAD] mb-1">
                    {authTr.telegramLabel}
                  </label>
                  <input
                    type="text"
                    value={subAdminForm.telegramUsername}
                    onChange={e => setSubAdminForm(prev => ({ ...prev, telegramUsername: e.target.value }))}
                    placeholder={
                      language === 'am' ? '@የቴሌግራም_መለያ' :
                      language === 'om' ? '@maqaa_telegram' :
                      language === 'ti' ? '@ናይ_ቴሌግራም_ሽም' :
                      '@staff_handle'
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
              </div>

              {/* Adaptive Ethiopian Location Fields */}
              <div className="p-3 rounded-xl bg-white border border-[#004AAD] space-y-3 text-[#004AAD]">
                <div className="text-xs font-bold text-[#004AAD] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#004AAD]" />
                  <span>{authTr.adminLocationSection}</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {authTr.adminCityLabel}
                    </label>
                    <select
                      value={subAdminForm.city}
                      onChange={e => {
                        const newCity = e.target.value;
                        const subcities = getSubcitiesForCity(newCity);
                        setSubAdminForm(prev => ({
                          ...prev,
                          city: newCity,
                          subcity: newCity === 'Other' ? 'Other' : (subcities[0] || ''),
                          specificArea: '',
                          landmark: '',
                        }));
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white font-medium text-[#004AAD]"
                    >
                      {ETHIOPIAN_CITIES.map(c => (
                        <option key={c} value={c}>{getLocalizedLocation(c, language)}</option>
                      ))}
                      <option value="Other">
                        {language === 'am' ? 'ሌላ (Other)' : language === 'om' ? 'Kan biroo (Other)' : language === 'ti' ? 'ካልእ (Other)' : 'Other / Custom City'}
                      </option>
                    </select>
                    {subAdminForm.city === 'Other' && (
                      <input
                        type="text"
                        value={subAdminForm.customCity || ''}
                        onChange={e => setSubAdminForm(prev => ({ ...prev, customCity: e.target.value }))}
                        placeholder={
                          language === 'am' ? 'ከተማ ወይም ክልል ያስገቡ' :
                          language === 'om' ? 'Magaalaa ykn naannoo galchaa' :
                          language === 'ti' ? 'ከተማ ወይ ክልል የእትዉ' :
                          'Enter custom city / region'
                        }
                        className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {authTr.adminSubcityLabel}
                    </label>
                    <select
                      value={subAdminForm.subcity}
                      onChange={e => setSubAdminForm(prev => ({ ...prev, subcity: e.target.value }))}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white font-medium text-[#004AAD]"
                    >
                      {getSubcitiesForCity(subAdminForm.city).map(sc => (
                        <option key={sc} value={sc}>{getLocalizedLocation(sc, language)}</option>
                      ))}
                      <option value="Other">
                        {language === 'am' ? 'ሌላ (Other)' : language === 'om' ? 'Kan biroo (Other)' : language === 'ti' ? 'ካልእ (Other)' : 'Other / Custom Sub-city'}
                      </option>
                    </select>
                    {subAdminForm.subcity === 'Other' && (
                      <input
                        type="text"
                        value={subAdminForm.customSubcity || ''}
                        onChange={e => setSubAdminForm(prev => ({ ...prev, customSubcity: e.target.value }))}
                        placeholder={
                          language === 'am' ? 'ክፍለ ከተማ ወይም ዞን ያስገቡ' :
                          language === 'om' ? 'Kutaa magaalaa ykn godina galchaa' :
                          language === 'ti' ? 'ክፍለ ከተማ ወይ ዞባ የእትዉ' :
                          'Enter custom sub-city / zone'
                        }
                        className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                      />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {authTr.adminAreaLabel}
                    </label>
                    <select
                      value={getAreasForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).includes(subAdminForm.specificArea) ? subAdminForm.specificArea : (subAdminForm.specificArea ? 'Other' : '')}
                      onChange={e => {
                        const val = e.target.value;
                        setSubAdminForm(prev => ({
                          ...prev,
                          specificArea: val,
                          customSpecificArea: val === 'Other' ? prev.customSpecificArea : undefined,
                        }));
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                    >
                      <option value="">
                        {language === 'am' ? 'ልዩ ቦታ ይምረጡ...' : language === 'om' ? 'Naannoo addaa filadhaa...' : language === 'ti' ? 'ፍሉይ ቦታ ይምረፁ...' : 'Select Specific Area...'}
                      </option>
                      {getAreasForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).map(a => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                      <option value="Other">
                        {language === 'am' ? 'ሌላ / አዲስ አካባቢ...' : language === 'om' ? 'Kan biroo / Naannoo haaraa...' : language === 'ti' ? 'ካልእ / ሓዱሽ ከባቢ...' : 'Other / Custom Area...'}
                      </option>
                    </select>
                    {(subAdminForm.specificArea === 'Other' || (!getAreasForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).includes(subAdminForm.specificArea) && subAdminForm.specificArea !== '')) && (
                      <input
                        type="text"
                        value={subAdminForm.customSpecificArea ?? (subAdminForm.specificArea === 'Other' ? '' : subAdminForm.specificArea)}
                        onChange={e => setSubAdminForm(prev => ({ ...prev, customSpecificArea: e.target.value, specificArea: 'Other' }))}
                        placeholder={
                          language === 'am' ? 'ልዩ ቦታ / ሰፈር ያስገቡ' :
                          language === 'om' ? 'Naannoo addaa galchaa' :
                          language === 'ti' ? 'ፍሉይ ቦታ / ገዛውቲ የእትዉ' :
                          'Enter specific area / neighborhood'
                        }
                        className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {authTr.adminLandmarkLabel}
                    </label>
                    <select
                      value={getLandmarksForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).includes(subAdminForm.landmark) ? subAdminForm.landmark : (subAdminForm.landmark ? 'Other' : '')}
                      onChange={e => {
                        const val = e.target.value;
                        setSubAdminForm(prev => ({
                          ...prev,
                          landmark: val,
                          customLandmark: val === 'Other' ? prev.customLandmark : undefined,
                        }));
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                    >
                      <option value="">
                        {language === 'am' ? 'ልዩ ምልክት ይምረጡ...' : language === 'om' ? 'Mallattoo addaa filadhaa...' : language === 'ti' ? 'ፍሉይ ምልክት ይምረፁ...' : 'Select Landmark...'}
                      </option>
                      {getLandmarksForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).map(lm => (
                        <option key={lm} value={lm}>{lm}</option>
                      ))}
                      <option value="Other">
                        {language === 'am' ? 'ሌላ / አዲስ ምልክት...' : language === 'om' ? 'Kan biroo / Mallattoo haaraa...' : language === 'ti' ? 'ካልእ / ሓዱሽ ምልክት...' : 'Other / Custom Landmark...'}
                      </option>
                    </select>
                    {(subAdminForm.landmark === 'Other' || (!getLandmarksForCityAndSubcity(subAdminForm.city, subAdminForm.subcity).includes(subAdminForm.landmark) && subAdminForm.landmark !== '')) && (
                      <input
                        type="text"
                        value={subAdminForm.customLandmark ?? (subAdminForm.landmark === 'Other' ? '' : subAdminForm.landmark)}
                        onChange={e => setSubAdminForm(prev => ({ ...prev, customLandmark: e.target.value, landmark: 'Other' }))}
                        placeholder={
                          language === 'am' ? 'ታዋቂ ምልክት / ቦታ ያስገቡ' :
                          language === 'om' ? 'Mallattoo beekamaa galchaa' :
                          language === 'ti' ? 'ፍሉጥ ምልክት / ቦታ የእትዉ' :
                          'Enter landmark / prominent place'
                        }
                        className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {govTr.rolePresetLabel}
                </label>
                  <select
                    value={subAdminForm.designation}
                    onChange={e => {
                      const des = e.target.value as AdminDesignation;
                      let title = 'Sub-Admin';
                      let perms: AdminPermissions = {
                        canVerifyPayments: false,
                        canVerifyTutors: false,
                        canPostJobs: false,
                        canApproveReports: false,
                        canManageApplications: false,
                        canAssignRoles: false,
                      };

                      if (des === 'academic_coordinator') {
                        title = 'Academic Director & Curriculum Matcher';
                        perms = {
                          canVerifyPayments: false,
                          canVerifyTutors: true,
                          canPostJobs: true,
                          canApproveReports: true,
                          canManageApplications: true,
                          canAssignRoles: false,
                        };
                      } else if (des === 'finance_officer') {
                        title = 'Finance & Bank Verification Officer';
                        perms = {
                          canVerifyPayments: true,
                          canVerifyTutors: false,
                          canPostJobs: false,
                          canApproveReports: false,
                          canManageApplications: false,
                          canAssignRoles: false,
                        };
                      } else if (des === 'counselor') {
                        title = 'Student & Parent Academic Counselor';
                        perms = {
                          canVerifyPayments: false,
                          canVerifyTutors: false,
                          canPostJobs: false,
                          canApproveReports: true,
                          canManageApplications: false,
                          canAssignRoles: false,
                        };
                      } else if (des === 'operations_manager') {
                        title = 'Operations & Job Postings Manager';
                        perms = {
                          canVerifyPayments: false,
                          canVerifyTutors: true,
                          canPostJobs: true,
                          canApproveReports: false,
                          canManageApplications: true,
                          canAssignRoles: false,
                        };
                      } else if (des === 'super_admin') {
                        title = 'Super Administrator';
                        perms = {
                          canVerifyPayments: true,
                          canVerifyTutors: true,
                          canPostJobs: true,
                          canApproveReports: true,
                          canManageApplications: true,
                          canAssignRoles: true,
                        };
                      } else if (des === 'other') {
                        title = subAdminForm.customRoleTitle || 'Custom Administrator';
                        perms = {
                          canVerifyPayments: true,
                          canVerifyTutors: true,
                          canPostJobs: true,
                          canApproveReports: true,
                          canManageApplications: true,
                          canAssignRoles: false,
                        };
                      }

                      setSubAdminForm(prev => ({
                        ...prev,
                        email: prev.email, // Explicitly preserve user-entered email on role change
                        designation: des,
                        roleTitle: title,
                        permissions: perms,
                      }));
                    }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                  >
                    <option value="academic_coordinator">{govTr.presetAcademic}</option>
                    <option value="finance_officer">{govTr.presetFinance}</option>
                    <option value="counselor">{govTr.presetCounselor}</option>
                    <option value="operations_manager">{govTr.presetOperations}</option>
                    <option value="super_admin">{govTr.presetSuperAdmin}</option>
                    <option value="other">
                      {deskT.customRoleTitleLabel}
                    </option>
                  </select>
                  {subAdminForm.designation === 'other' && (
                    <input
                      type="text"
                      value={subAdminForm.customRoleTitle || ''}
                      onChange={e => setSubAdminForm(prev => ({ ...prev, customRoleTitle: e.target.value }))}
                      placeholder={deskT.customRoleTitlePlaceholder}
                      className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD]"
                    />
                  )}
                </div>

              {/* Granular Permissions Checkboxes */}
              <div className="bg-white p-4 rounded-xl border border-[#004AAD] space-y-3 text-[#004AAD]">
                <label className="block text-xs font-bold text-[#004AAD] uppercase tracking-wider">
                  {govTr.granularSwitchesTitle}
                </label>

                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subAdminForm.permissions.canVerifyPayments}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canVerifyPayments: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4"
                    />
                    <span><strong>{govTr.permParentPayments}:</strong> {govTr.permParentPaymentsDesc}</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subAdminForm.permissions.canVerifyTutors}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canVerifyTutors: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4"
                    />
                    <span><strong>{govTr.permTutorVetting}:</strong> {govTr.permTutorVettingDesc}</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subAdminForm.permissions.canPostJobs}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canPostJobs: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4"
                    />
                    <span><strong>{govTr.permPostJobs}:</strong> {govTr.permPostJobsDesc}</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subAdminForm.permissions.canApproveReports}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canApproveReports: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4"
                    />
                    <span><strong>{govTr.permApproveReports}:</strong> {govTr.permApproveReportsDesc}</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subAdminForm.permissions.canManageApplications}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canManageApplications: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4"
                    />
                    <span><strong>{govTr.permManageApps}:</strong> {govTr.permManageAppsDesc}</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-[#004AAD] cursor-pointer">
                    <input
                      type="checkbox"
                      disabled={!isSuperAdmin}
                      checked={subAdminForm.permissions.canAssignRoles}
                      onChange={e => setSubAdminForm(prev => ({
                        ...prev,
                        permissions: { ...prev.permissions, canAssignRoles: e.target.checked }
                      }))}
                      className="rounded text-[#004AAD] focus:ring-[#004AAD] w-4 h-4 disabled:opacity-50"
                    />
                    <span><strong>{govTr.permAssignRoles}:</strong> {govTr.permAssignRolesDesc}</span>
                  </label>
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#004AAD]">
                <button
                  type="button"
                  onClick={() => setIsSubAdminModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#004AAD] hover:bg-white transition-colors"
                >
                  {govTr.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#004AAD] hover:bg-[#004AAD] text-white transition-colors shadow-xs cursor-pointer"
                >
                  {editingSubAdminId ? govTr.saveAccessRightsBtn : govTr.authorizeSubAdminBtn}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* CORE ADMINISTRATIVE DESK: RECOVERY, AUDIT LOG & VERSION-CONTROL BACKUP SYSTEM */}
      {activeTab === 'audit_backup' && (
        <Suspense fallback={<div className="py-12 text-center font-bold text-[#004AAD]">Loading Audit & Recovery Table...</div>}>
          <AuditRecoverySection
            auditRevisions={auditRevisions}
            trashVaultItems={trashVaultItems}
            auditSubView={auditSubView}
            setAuditSubView={setAuditSubView}
            auditFilterType={auditFilterType}
            setAuditFilterType={setAuditFilterType}
            selectedAuditDiff={selectedAuditDiff}
            setSelectedAuditDiff={setSelectedAuditDiff}
            deskT={deskT}
            effectiveUser={effectiveUser}
            currentDesignation={currentDesignation}
            onRestoreAuditState={onRestoreAuditState}
            refreshAuditLogs={refreshAuditLogs}
            showToast={showToast}
          />
        </Suspense>
      )}

      {/* READ FULL REPORT MODAL (Requirement 1 & 9) */}
      {selectedReportToRead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#004AAD]/80 backdrop-blur-sm">
          <div className="relative flex flex-col w-full max-w-3xl sm:max-w-4xl h-[90vh] max-h-[90vh] bg-white rounded-2xl shadow-2xl border-2 border-[#004AAD] overflow-hidden animate-fade-in text-[#004AAD]">
            {/* Sticky Header with Pinned Top-Right Circular Close Button */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#004AAD] text-white border-b border-white shrink-0 gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <BookOpen className="w-4 h-4 text-white shrink-0" />
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider truncate">
                    {cardTr.deskReportsTitle}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white truncate">
                  {cardTr.deskReportsDesc}
                </h3>
                <p className="text-xs text-white truncate">
                  {getLocalizedMonth(selectedReportToRead.month, language)} &bull; {cardTr.tutorLabel} {getLocalizedPersonName(selectedReportToRead.tutorName, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReportToRead(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white transition cursor-pointer shrink-0 ml-auto"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Meta Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white rounded-xl border border-[#004AAD] text-xs text-[#004AAD]">
                <div>
                  <span className="text-[#004AAD] block uppercase font-bold text-[10px]">{cardTr.studentLabel}</span>
                  <strong className="text-[#004AAD] text-sm">{getLocalizedPersonName(selectedReportToRead.studentName, language)}</strong>
                </div>
                <div>
                  <span className="text-[#004AAD] block uppercase font-bold text-[10px]">{cardTr.tutorLabel}</span>
                  <strong className="text-[#004AAD] text-sm">{getLocalizedPersonName(selectedReportToRead.tutorName, language)}</strong>
                </div>
                <div>
                  <span className="text-[#004AAD] block uppercase font-bold text-[10px]">{cardTr.thHours}</span>
                  <span className="px-2 py-0.5 rounded-md bg-white text-[#004AAD] font-extrabold text-xs inline-block mt-0.5">
                    {selectedReportToRead.totalHours} {cardTr.hoursSuffix}
                  </span>
                </div>
                <div>
                  <span className="text-[#004AAD] block uppercase font-bold text-[10px]">{cardTr.thAcademicRating}</span>
                  <strong className="text-[#004AAD] text-sm">{getLocalizedScore(selectedReportToRead.overallScore, language)}</strong>
                </div>
              </div>

              {/* Status Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border bg-white text-[#004AAD]">
                <div className="text-xs">
                  <span className="text-[#004AAD] font-medium">{cardTr.thAdminStatus}: </span>
                  {selectedReportToRead.status === 'approved_for_parent' ? (
                    <span className="font-bold text-[#004AAD]">{cardTr.statusDispatchedParent}</span>
                  ) : (
                    <span className="font-bold text-[#004AAD]">{cardTr.statusPendingAdmin}</span>
                  )}
                </div>

                <div className="text-xs">
                  <span className="text-[#004AAD] font-medium">{cardTr.thParentSignoff}: </span>
                  {selectedReportToRead.parentDecision === 'accepted' ? (
                    <span className="font-bold text-[#004AAD] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusAcceptedParent}
                    </span>
                  ) : selectedReportToRead.parentDecision === 'declined' ? (
                    <span className="font-bold text-[#004AAD] inline-flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5 text-[#004AAD]" /> {cardTr.statusDeclinedParent}
                    </span>
                  ) : (
                    <span className="text-[#004AAD] font-medium">{cardTr.statusAwaitingParent}</span>
                  )}
                </div>
              </div>

              {/* Section 1: Topics Covered & Academic Strengths */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#004AAD] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004AAD]" />
                  {cardTr.strengthsLabel}
                </h4>
                <div className="p-4 rounded-xl bg-white border border-[#004AAD] text-xs sm:text-sm text-[#004AAD] leading-relaxed whitespace-pre-line">
                  {selectedReportToRead.strengths}
                </div>
              </div>

              {/* Section 2: Identified Weaknesses & Next Month Strategic Plan */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#004AAD] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#004AAD]" />
                  {cardTr.improvementsLabel}
                </h4>
                <div className="p-4 rounded-xl bg-white border border-[#004AAD] text-xs sm:text-sm text-[#004AAD] leading-relaxed whitespace-pre-line">
                  {selectedReportToRead.improvements}
                </div>
              </div>

              {/* Official 7-Page Monthly Report PDF & Tutor Uploaded File */}
              <div className="p-4 rounded-xl bg-white border border-[#004AAD] space-y-3 text-[#004AAD]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-[#004AAD] flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-[#004AAD]" />
                      <span>{selectedReportToRead.reportPdfFileName || 'Monthly Report.pdf'}</span>
                    </h5>
                    <p className="text-[11px] text-[#004AAD] mt-0.5">
                      {selectedReportToRead.reportPdfFileSizeMb 
                        ? `${selectedReportToRead.reportPdfFileSizeMb}` 
                        : cardTr.deskReportsTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setReportForPdfModal(selectedReportToRead)}
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-white text-[#004AAD] text-xs font-bold border border-[#004AAD] flex items-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{deskT.viewBtn}</span>
                    </button>
                    <a
                      href={selectedReportToRead.reportPdfUrl || './Monthly Report.pdf'}
                      download={selectedReportToRead.reportPdfFileName || 'Monthly Report.pdf'}
                      className="px-3.5 py-1.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{deskT.downloadBtn}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Parent Feedback (if any) */}
              {selectedReportToRead.parentFeedback && (
                <div className="p-3.5 rounded-xl bg-white border border-[#004AAD] text-xs text-[#004AAD]">
                  <strong className="text-[#004AAD] block mb-1">{cardTr.thParentSignoff}:</strong>
                  <p className="text-[#004AAD] italic">"{selectedReportToRead.parentFeedback}"</p>
                </div>
              )}
            </div>

            {/* Sticky Footer Buttons */}
            <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#004AAD] text-white border-t border-white shrink-0">
              <button
                type="button"
                onClick={() => setSelectedReportToRead(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white transition-colors cursor-pointer"
              >
                {deskT.closeBtn}
              </button>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {selectedReportToRead.status !== 'approved_for_parent' &&
                  selectedReportToRead.status !== 'dispatched_to_parent' && (
                    <button
                      type="button"
                      onClick={() => {
                        handleReportDecline(selectedReportToRead.id);
                        setSelectedReportToRead(null);
                      }}
                      className="ador-declined-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#004AAD] hover:bg-white hover:text-[#004AAD] border-[1.5px] border-white transition-colors shadow-2xs cursor-pointer"
                    >
                      ✖ {deskT.declineBtn}
                    </button>
                  )}

                <select
                  aria-label="Select Parent to Dispatch To"
                  value={resolveDefaultTargetParentIdForReport(selectedReportToRead)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedDispatchParentByReportId((prev) => ({
                      ...prev,
                      [selectedReportToRead.id]: val,
                    }));
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white border border-white focus:outline-none max-w-[260px] truncate cursor-pointer"
                  title="Select Parent to Dispatch To"
                >
                  <option value="">Select Parent to Dispatch To...</option>
                  {parentRegistrations.map((p: any, pIdx: number) => {
                    const pName = p.parentFullName || p.name || 'Registered Parent';
                    const pShortId = formatShortParentId(p.id, pIdx);
                    const pContact = [p.phoneNumber1 || p.phone, p.email]
                      .filter(Boolean)
                      .join(' / ');
                    return (
                      <option key={p.id} value={p.id}>
                        {pName} (ID: {pShortId}){pContact ? ` — ${pContact}` : ''}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const targetPid = resolveDefaultTargetParentIdForReport(selectedReportToRead);
                    if (parentRegistrations.length > 0 && !targetPid) {
                      handleReportApprove(selectedReportToRead.id, '');
                      return;
                    }
                    handleReportApprove(selectedReportToRead.id, targetPid);
                    setSelectedReportToRead(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {selectedReportToRead.status !== 'approved_for_parent' &&
                    selectedReportToRead.status !== 'dispatched_to_parent'
                      ? deskT.approveBtn
                      : 'Re-Dispatch to Parent'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7-Page Monthly Report PDF Modal for Admin */}
      {reportForPdfModal && (
        <Suspense fallback={null}>
          <MonthlyReportPdfModal
            isOpen={Boolean(reportForPdfModal)}
            onClose={() => setReportForPdfModal(null)}
            report={reportForPdfModal}
            tutorName={reportForPdfModal.tutorName}
            language={language}
          />
        </Suspense>
      )}

      {/* Change Password Modal for Admin */}
      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        userEmail={effectiveUser.email || currentUser.email}
        userRole="admin"
        language={language}
        onSuccessToast={(msg) => showToast('success', msg, 'Password Updated')}
      />

      {/* Functional Change Email Modal for Admin */}
      {isChangeEmailOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="bg-white dark:bg-[#004AAD] w-full max-w-md max-h-[85vh] flex flex-col rounded-2xl shadow-2xl border border-[#004AAD] dark:border-white overflow-hidden text-[#004AAD] dark:text-white my-auto">
            {/* Header - Strictly #004AAD Brand Blue with standardized top-4 right-4 close button */}
            <div className="px-6 py-4 bg-[#004AAD] text-white flex items-center justify-between relative shrink-0">
              <div className="flex items-center gap-2.5 pr-8">
                <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white flex items-center justify-center text-white">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Change Administrator Email</h3>
                  <p className="text-[11px] text-white">{effectiveUser.email || currentUser.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChangeEmailOpen(false)}
                aria-label="Close Change Email modal"
                className="absolute top-4 right-4 z-50 p-2 rounded-full text-white hover:text-white hover:bg-[#004AAD] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 min-h-0">
              {emailChangeSuccess ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white text-[#004AAD] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-[#004AAD] dark:text-white">
                    Administrator Email Updated
                  </h4>
                  <p className="text-xs text-[#004AAD] dark:text-white">
                    Your active administrator email has been updated to <strong className="font-mono text-[#004AAD] dark:text-white">{newAdminEmail.trim().toLowerCase()}</strong> and persisted across your account session.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsChangeEmailOpen(false)}
                    className="mt-3 px-5 py-2 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs shadow-xs cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAdminEmailSubmit} className="space-y-3.5">
                  {emailChangeError && (
                    <div className="p-3 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{emailChangeError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                      Current Email Address
                    </label>
                    <input
                      type="email"
                      disabled
                      value={effectiveUser.email || currentUser.email}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] font-mono cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                      New Email Address <span className="text-[#004AAD] dark:text-white">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={newAdminEmail}
                      onChange={e => {
                        setNewAdminEmail(e.target.value);
                        if (emailChangeError) setEmailChangeError('');
                      }}
                      placeholder="Enter new administrator email..."
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                      Confirm New Email Address <span className="text-[#004AAD] dark:text-white">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={confirmAdminEmail}
                      onChange={e => {
                        setConfirmAdminEmail(e.target.value);
                        if (emailChangeError) setEmailChangeError('');
                      }}
                      placeholder="Re-enter new administrator email..."
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                      Current Password (Verification) <span className="text-[#004AAD] dark:text-white">*</span>
                    </label>
                    <input
                      type="password"
                      required
                      value={emailChangeCurrentPass}
                      onChange={e => {
                        setEmailChangeCurrentPass(e.target.value);
                        if (emailChangeError) setEmailChangeError('');
                      }}
                      placeholder="Enter your current password to confirm"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsChangeEmailOpen(false)}
                      className="px-4 py-2 text-xs font-semibold text-[#004AAD] dark:text-white hover:bg-white dark:hover:bg-[#004AAD] rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] rounded-xl shadow-xs cursor-pointer"
                    >
                      Save New Email
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit / Update Job Opening Modal (Admin & Academic Sub-Admin) */}
      {editingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#004AAD] overflow-hidden flex flex-col max-h-[85vh] text-[#004AAD]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#004AAD] bg-white relative text-[#004AAD]">
              <div className="pr-8">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-[#004AAD]">
                    {deskT.updateBtn} — {deskT.jobBoardHeading}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-white text-[#004AAD]">
                    {editingJob.id}
                  </span>
                </div>
                <p className="text-xs text-[#004AAD] mt-0.5">
                  {`${editingJob.postedDate} • ${deskT.jobBoardSub}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingJob(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-50 p-2 rounded-full text-[#004AAD] hover:text-[#004AAD] hover:bg-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveJobUpdate} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                  {deskT.jobTitleLabel} <span className="text-[#004AAD] font-bold">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editJobForm.title}
                  onChange={(e) => setEditJobForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder={deskT.jobTitlePlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.gradeLevelLabel} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editJobForm.grade}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, grade: e.target.value }))}
                    placeholder={deskT.gradeLevelPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.subjectLabel} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editJobForm.subject}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder={deskT.subjectPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.locationAreaLabel} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editJobForm.location}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, location: e.target.value }))}
                    placeholder={deskT.locationAreaPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.scheduleDaysLabel} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editJobForm.schedule}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, schedule: e.target.value }))}
                    placeholder={deskT.scheduleDaysPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD]">
                      {deskT.hourlyRateScaleLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => setEditJobForm(prev => ({ ...prev, rate: 'Per Company Scale' }))}
                      className="text-[10px] text-[#004AAD] hover:underline font-bold"
                    >
                      {deskT.useCompanyScaleBtn}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={editJobForm.rate}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, rate: e.target.value }))}
                    placeholder={deskT.hourlyRatePlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                  <div className="flex items-center gap-1 mt-1 flex-wrap">
                    {['350 ETB/hour', '450 ETB/hour', '550 ETB/hour'].map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setEditJobForm(prev => ({ ...prev, rate: r }))}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-white hover:bg-white text-[#004AAD] hover:text-[#004AAD] font-semibold border border-[#004AAD]"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.tutorsNeededLabel} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    required
                    value={editJobForm.tutorsNeeded}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, tutorsNeeded: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none font-bold text-[#004AAD]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                    {deskT.colStatus} <span className="text-[#004AAD] font-bold">*</span>
                  </label>
                  <select
                    value={editJobForm.status}
                    onChange={(e) => setEditJobForm(prev => ({ ...prev, status: e.target.value as any }))}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none bg-white font-semibold text-[#004AAD]"
                  >
                    <option value="open">{deskT.statusOpen}</option>
                    <option value="assigned">{deskT.statusAssigned}</option>
                    <option value="closed">{deskT.statusClosed}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                  {deskT.jobDescriptionLabel}
                </label>
                <textarea
                  rows={3}
                  value={editJobForm.description}
                  onChange={(e) => setEditJobForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder={deskT.jobDescriptionPlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                  {deskT.specificRequirementsLabel}
                </label>
                <input
                  type="text"
                  value={editJobForm.requirements}
                  onChange={(e) => setEditJobForm(prev => ({ ...prev, requirements: e.target.value }))}
                  placeholder={deskT.specificRequirementsPlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#004AAD] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                  className="px-4 py-2 text-xs font-bold text-[#004AAD] hover:bg-white rounded-xl transition-colors cursor-pointer"
                >
                  {deskT.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{deskT.updateBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Job Confirmation Modal (Admin & Academic Sub-Admin) */}
      {deletingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#004AAD] overflow-hidden p-6 text-center animate-fade-in text-[#004AAD]">
            <div className="w-14 h-14 rounded-full bg-white text-[#004AAD] flex items-center justify-center mx-auto mb-4 border border-[#004AAD] shadow-xs">
              <Trash2 className="w-7 h-7" />
            </div>

            <h3 className="text-lg font-black text-[#004AAD]">
              {deskT.deletePermanentlyBtn}
            </h3>
            <p className="text-xs text-[#004AAD] mt-1">
              {deskT.jobBoardSub}
            </p>

            <div className="my-4 p-3.5 bg-white rounded-xl border border-[#004AAD] text-left text-xs space-y-1 text-[#004AAD]">
              <p className="font-bold text-[#004AAD]">{getLocalizedSubject(deletingJob.title, language)}</p>
              <p className="text-[#004AAD]">
                <span className="font-semibold">{deskT.gradeLevelLabel}:</span> {getLocalizedGrade(deletingJob.grade, language)}
              </p>
              <p className="text-[#004AAD]">
                <span className="font-semibold">{deskT.locationAreaLabel}:</span> {getLocalizedLocation(deletingJob.location, language)}
              </p>
              <p className="text-[#004AAD]">
                <span className="font-semibold">{deskT.hourlyRateScaleLabel}:</span> {deletingJob.rate}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeletingJob(null)}
                className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white transition-colors cursor-pointer"
              >
                {deskT.cancelBtn}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteJob}
                className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{deskT.deleteBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daily Attendance Screenshot Modal (Requirement 6) */}
      {activeDailyScreenshot && activeDailyScreenshot.url && activeDailyScreenshot.url.trim() !== '' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#004AAD]/80 backdrop-blur-xs overscroll-contain animate-fade-in"
          onClick={() => setActiveDailyScreenshot(null)}
        >
          <div
            className="app-modal-container relative w-full max-w-2xl bg-[#004AAD] rounded-2xl shadow-2xl border border-white overflow-hidden animate-fade-in text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#004AAD] border-b border-white shrink-0 gap-2 relative text-white">
              <div className="min-w-0">
                <h4 className="font-bold text-white text-xs sm:text-sm truncate">{activeDailyScreenshot.title}</h4>
                <p className="text-[11px] text-white truncate">{admTr.modalStudentPrefix} {activeDailyScreenshot.student}</p>
              </div>
              <div className="flex items-center gap-2 ml-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveDailyScreenshot(null)}
                  aria-label="Close Modal"
                  className="monthly-report-exit-btn w-7 h-7 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
            <div className="p-3 sm:p-4 space-y-3">
              <div className="w-full min-h-[280px] max-h-[50vh] bg-white rounded-xl border border-[#004AAD] p-2 flex items-center justify-center overflow-auto text-[#004AAD]">
                <img
                  src={activeDailyScreenshot.url}
                  alt="Daily session proof of Ethiopian student academic lesson"
                  data-prompt="Daily session proof of Ethiopian student academic lesson with handwritten exercises and problem solving"
                  className="max-h-[45vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveDailyScreenshot(null)}
                  className="ador-report-download-btn px-4 py-2 rounded-xl bg-white hover:bg-white text-[#004AAD] font-black text-xs shadow-sm cursor-pointer"
                >
                  {admTr.modalCloseBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Candidate Tutor Dossier & Verification Documents Review Modal */}
      {selectedTutorDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#004AAD]/80 backdrop-blur-xs animate-fade-in overflow-hidden overscroll-contain">
          <div className="app-modal-container relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#004AAD] overflow-hidden my-auto max-h-[90vh] h-fit flex flex-col text-[#004AAD]">
            
            {/* Modal Header — Centered Vertical Stack with Top-Right Snapped 'X' Close Button */}
            <div className="bg-[#004AAD] text-white p-4 sm:p-5 shrink-0 relative border-b border-white">
              <button
                type="button"
                onClick={() => setSelectedTutorDossier(null)}
                className="monthly-report-exit-btn absolute top-3.5 right-3.5 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition border border-white cursor-pointer"
                title="Close Dossier"
                aria-label="Close Dossier"
              >
                <X className="w-4 h-4 text-white" />
              </button>

              <div className="flex flex-col items-center justify-center text-center gap-3">
                {/* 1. Top: Large-Format Uncropped Tutor Profile Image */}
                {(selectedTutorDossier.tutor.avatarUrl || selectedTutorDossier.reg?.profilePictureUrl) ? (
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-2 border-white bg-white p-1.5 shadow-lg shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={(selectedTutorDossier.tutor.avatarUrl || selectedTutorDossier.reg?.profilePictureUrl)!}
                      alt={getLocalizedPersonName(selectedTutorDossier.tutor.name, language)}
                      className="w-full h-full object-contain rounded-xl bg-white"
                    />
                  </div>
                ) : (
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-2 border-white bg-[#004AAD] text-white flex items-center justify-center text-2xl font-black shadow-lg shrink-0">
                    {getLocalizedPersonName(selectedTutorDossier.tutor.name, language)
                      .trim()
                      .split(/\s+/)
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase() || 'AT'}
                  </div>
                )}

                {/* 2. Middle: Status Badge Directly Below Profile Photo */}
                {selectedTutorDossier.tutor.membershipStatus === 'verified' ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#004AAD] text-white border border-white shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>{cardTr.statusVerifiedMember}</span>
                  </span>
                ) : selectedTutorDossier.tutor.membershipStatus === 'declined' ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-white text-[#004AAD] border-2 border-white shadow-sm">
                    <XCircle className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                    <span>{cardTr.statusDeclinedBadge}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#004AAD] text-white border border-white shadow-sm">
                    <Clock className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>{cardTr.statusPendingBadge}</span>
                  </span>
                )}

                {/* 3. Bottom: Tutor Name, Contact Info & Registration ID */}
                <div className="space-y-1 max-w-xl">
                  <h3 className="text-lg sm:text-xl font-black text-white leading-snug break-words">
                    {getLocalizedPersonName(selectedTutorDossier.tutor.name, language)}
                  </h3>
                  <p className="text-xs text-white font-semibold leading-relaxed">
                    Phone: {selectedTutorDossier.tutor.phone} &bull; ID: {formatShortTutorId(selectedTutorDossier.tutor.id)}
                  </p>
                  <p className="text-xs text-white font-medium break-all">
                    {selectedTutorDossier.tutor.email}
                    {selectedTutorDossier.reg?.telegramUsername
                      ? ` • Telegram: @${selectedTutorDossier.reg.telegramUsername.replace(/^@/, '')}`
                      : ''}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="app-modal-body p-4 sm:p-5 overflow-y-auto space-y-5 text-[#004AAD] text-xs sm:text-sm">
              
              {/* 1. Academic Credentials & Qualifications */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#004AAD] space-y-3 text-[#004AAD]">
                <div className="flex items-center gap-2 text-[#004AAD] font-bold text-sm">
                  <GraduationCap className="w-4 h-4 text-[#004AAD]" />
                  <span>Academic Qualifications & Degree Tier</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                    <span className="text-[#004AAD] block text-[11px] font-medium">Qualification Tier</span>
                    <strong className="text-[#004AAD] text-sm font-bold">
                      {selectedTutorDossier.reg?.qualificationTier || selectedTutorDossier.tutor.education || 'BSc/BA'}
                    </strong>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                    <span className="text-[#004AAD] block text-[11px] font-medium">Field of Study</span>
                    <strong className="text-[#004AAD] text-sm font-bold">
                      {selectedTutorDossier.reg?.fieldOfStudy || 'Mathematics & Science'}
                    </strong>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                    <span className="text-[#004AAD] block text-[11px] font-medium">Experience Level</span>
                    <strong className="text-[#004AAD] text-sm font-bold">
                      {selectedTutorDossier.reg?.yearsOfExperience || '2-4 Years'} Experience
                    </strong>
                  </div>
                  {selectedTutorDossier.reg?.studentAcademicYear && (
                    <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                      <span className="text-[#004AAD] block text-[11px] font-medium">Student Year</span>
                      <strong className="text-[#004AAD] font-semibold">{selectedTutorDossier.reg.studentAcademicYear}</strong>
                    </div>
                  )}
                  {selectedTutorDossier.reg?.gender && (
                    <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                      <span className="text-[#004AAD] block text-[11px] font-medium">Gender</span>
                      <strong className="text-[#004AAD] font-semibold">{selectedTutorDossier.reg.gender}</strong>
                    </div>
                  )}
                  {selectedTutorDossier.reg?.religion && (
                    <div className="bg-white p-3 rounded-xl border border-[#004AAD] text-[#004AAD]">
                      <span className="text-[#004AAD] block text-[11px] font-medium">Faith / Background</span>
                      <strong className="text-[#004AAD] font-semibold">{selectedTutorDossier.reg.religion}</strong>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. Teaching Preferences & Curricula */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#004AAD] space-y-3 text-[#004AAD]">
                <div className="flex items-center gap-2 text-[#004AAD] font-bold text-sm">
                  <BookOpen className="w-4 h-4 text-[#004AAD]" />
                  <span>Teaching Specialties, Curriculum & Locations</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div>
                    <span className="text-[#004AAD] font-medium block mb-1">Subject & Grade Preferences:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(selectedTutorDossier.reg?.tutorTeachingPreferences || selectedTutorDossier.tutor.specialties || ['General Tutoring']).map((pref, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-white text-[#004AAD] border border-[#004AAD] font-semibold text-[11px]">
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedTutorDossier.reg?.preferredLocations && selectedTutorDossier.reg.preferredLocations.length > 0 && (
                    <div>
                      <span className="text-[#004AAD] font-medium block mb-1">Preferred Tutoring Locations:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTutorDossier.reg.preferredLocations.map((loc, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md bg-white text-[#004AAD] text-[11px] flex items-center gap-1 font-medium">
                            <MapPin className="w-3 h-3 text-[#004AAD]" /> {loc}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTutorDossier.reg?.internationalCurriculums && selectedTutorDossier.reg.internationalCurriculums.length > 0 && (
                    <div>
                      <span className="text-[#004AAD] font-medium block mb-1">International Curricula Mastery:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTutorDossier.reg.internationalCurriculums.map((c, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md bg-white text-[#004AAD] border border-[#004AAD] text-[11px] font-semibold">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Uploaded Official Documents & Certificates */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#004AAD] font-bold text-sm">
                    <FileText className="w-4 h-4 text-[#004AAD]" />
                    <span>Official Verification Documents & Certificates</span>
                  </div>
                  <span className="text-xs text-[#004AAD]">Click any document to inspect full preview</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {([
                    {
                      field: 'highestTierDocUrl' as const,
                      defaultTitle: 'Degree / Diploma Cert',
                      subtitle: 'Highest tier qualification certificate',
                      docType: 'Degree Certificate',
                      icon: Award,
                    },
                    {
                      field: 'tempoUrl' as const,
                      defaultTitle: 'Tempo / Graduation Letter',
                      subtitle: 'Temporary certificate of completion',
                      docType: 'Tempo',
                      icon: FileText,
                    },
                    {
                      field: 'transcriptUrl' as const,
                      defaultTitle: 'Official Transcript',
                      subtitle: 'Detailed university grade breakdown',
                      docType: 'Transcript',
                      icon: GraduationCap,
                    },
                    {
                      field: 'entranceExamUrl' as const,
                      defaultTitle: 'National Exam Scorecard',
                      subtitle: 'Grade 12 university entrance results',
                      docType: 'Exam Scorecard',
                      icon: Award,
                    },
                    {
                      field: 'cvResumeUrl' as const,
                      defaultTitle: 'CV & Professional Resume',
                      subtitle: 'Pedagogical experience & track record',
                      docType: 'CV/Resume',
                      icon: Briefcase,
                    },
                    {
                      field: 'nationalIdUrl' as const,
                      defaultTitle: 'National / Kebele ID',
                      subtitle: 'Government issued citizenship identity',
                      docType: 'National ID',
                      icon: ShieldCheck,
                    },
                    {
                      field: 'universityStudentIdUrl' as const,
                      defaultTitle: 'University Student ID',
                      subtitle: 'Official university campus identification',
                      docType: 'University ID',
                      icon: GraduationCap,
                    },
                  ]).map((docMeta) => {
                    const tutorId = selectedTutorDossier.tutor.id;
                    const tutorEmail = selectedTutorDossier.tutor.email || selectedTutorDossier.reg?.email;
                    const tutorName = selectedTutorDossier.tutor.name || selectedTutorDossier.reg?.fullName || 'Registered Tutor';
                    const docKey = `${tutorId}_${docMeta.field}`;
                    const hasOverride = docKey in docUrlOverrides;
                    const overrideVal = docUrlOverrides[docKey];
                    const tTime = Number((selectedTutorDossier.tutor as any).updatedAt || 0);
                    const rTime = Number((selectedTutorDossier.reg as any)?.updatedAt || 0);
                    const tDel = Boolean((selectedTutorDossier.tutor as any).deletedDocFields?.[docMeta.field]);
                    const rDel = Boolean((selectedTutorDossier.reg as any)?.deletedDocFields?.[docMeta.field]);
                    const serverDeleted =
                      tTime >= rTime
                        ? tDel || (rDel && (selectedTutorDossier.tutor as any).deletedDocFields?.[docMeta.field] !== false)
                        : rDel || (tDel && (selectedTutorDossier.reg as any)?.deletedDocFields?.[docMeta.field] !== false);
                    const isDeleted =
                      (hasOverride && (overrideVal === '' || overrideVal === null)) ||
                      (!hasOverride && serverDeleted);
                    const dossierSlot = extractTutorDocumentSlotFromSources({
                      sources:
                        tTime >= rTime
                          ? [selectedTutorDossier.tutor, selectedTutorDossier.reg]
                          : [selectedTutorDossier.reg, selectedTutorDossier.tutor],
                      field: docMeta.field,
                    });
                    const explicitOriginalName =
                      docMetaOverrides[docKey]?.name ||
                      (tTime >= rTime
                        ? selectedTutorDossier.tutor.documentMeta?.[docMeta.field]?.name ||
                          selectedTutorDossier.reg?.documentMeta?.[docMeta.field]?.name
                        : selectedTutorDossier.reg?.documentMeta?.[docMeta.field]?.name ||
                          selectedTutorDossier.tutor.documentMeta?.[docMeta.field]?.name) ||
                      dossierSlot.names[0];
                    const candidateRawUrl = isDeleted
                      ? undefined
                      : pickBestDocumentUrl(overrideVal, ...dossierSlot.urls);
                    const hasGenuineOrStoredDoc =
                      !isDeleted &&
                      Boolean(candidateRawUrl && candidateRawUrl.trim() !== '');

                    const resolvedRecord = hasGenuineOrStoredDoc
                      ? resolveTutorDocumentFileRecord({
                          tutorId,
                          tutorEmail,
                          tutorName,
                          docField: docMeta.field,
                          docTitle: `${tutorName} — ${docMeta.defaultTitle}`,
                          docType: docMeta.docType,
                          rawUrl: candidateRawUrl,
                          explicitFileName: explicitOriginalName,
                          preferFormat: 'pdf',
                        })
                      : null;

                    const docUrl = resolvedRecord?.dataUrl && resolvedRecord.dataUrl.trim() !== '' ? resolvedRecord.dataUrl : undefined;
                    const displayTitle = customDocTitles[docKey] || docMeta.defaultTitle;
                    const IconComp = docMeta.icon;

                    return (
                      <div
                        key={docMeta.field}
                        className="p-3.5 rounded-2xl border border-[#004AAD] bg-white hover:border-[#004AAD] transition-all flex flex-col justify-between gap-2.5 shadow-2xs text-[#004AAD]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <div className="flex items-center gap-1.5 text-[#004AAD] font-bold text-xs">
                              <IconComp className="w-4 h-4 text-[#004AAD] shrink-0" />
                              <span className="truncate">{displayTitle}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setRenamingDocKey(docKey);
                                setRenameDocInput(displayTitle);
                              }}
                              title="Rename Document"
                              className="p-1 rounded-lg text-[#004AAD] hover:text-[#004AAD] hover:bg-white transition-colors cursor-pointer"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </div>

                          {renamingDocKey === docKey ? (
                            <div className="flex items-center gap-1 my-1.5">
                              <input
                                type="text"
                                value={renameDocInput}
                                onChange={(e) => setRenameDocInput(e.target.value)}
                                className="w-full px-2 py-1 text-[11px] rounded-lg border border-[#004AAD] focus:outline-none focus:ring-1 focus:ring-[#004AAD]"
                                placeholder="New document name..."
                              />
                              <button
                                type="button"
                                onClick={() => handleSaveDocRename(docKey)}
                                className="px-2 py-1 rounded-lg bg-[#004AAD] text-white text-[10px] font-bold cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setRenamingDocKey(null)}
                                className="px-1.5 py-1 rounded-lg bg-white text-[#004AAD] text-[10px] font-bold cursor-pointer"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <p className="text-[11px] text-[#004AAD] mb-1 truncate">
                              {docUrl && resolvedRecord?.name ? `${resolvedRecord.name} • ${docMeta.subtitle}` : docMeta.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          {docUrl && resolvedRecord ? (
                            <>
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveDocumentPreview({
                                      title: `${tutorName} — ${displayTitle}`,
                                      url: docUrl,
                                      docType: docMeta.docType,
                                      tutorId,
                                      tutorEmail,
                                      tutorName,
                                      fileName: resolvedRecord.name || `${displayTitle}.pdf`,
                                      mimeType: resolvedRecord.type,
                                      fileSize: resolvedRecord.size,
                                      docField: docMeta.field,
                                    })
                                  }
                                  className="py-1.5 px-2.5 rounded-xl bg-[#004AAD] text-white hover:bg-[#004AAD] font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>{deskT.viewBtn}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDownloadTutorDoc(
                                      docUrl,
                                      resolvedRecord.name || `${displayTitle}.pdf`,
                                      {
                                        tutorId,
                                        tutorEmail,
                                        tutorName,
                                        docField: docMeta.field,
                                        docType: docMeta.docType,
                                      }
                                    )
                                  }
                                  className="py-1.5 px-2.5 rounded-xl bg-white text-[#004AAD] hover:bg-white border border-[#004AAD] font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Download className="w-3 h-3" />
                                  <span>{deskT.downloadBtn}</span>
                                </button>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                <label className="py-1 px-2 rounded-lg bg-white hover:bg-white text-[#004AAD] border border-[#004AAD] font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer">
                                  <Upload className="w-3 h-3 text-[#004AAD]" />
                                  <span>{deskT.replaceBtn}</span>
                                  <input
                                    type="file"
                                    accept=".pdf,application/pdf,image/*"
                                    required
                                    className="hidden"
                                    onChange={(e) => {
                                      if (e.target.files && e.target.files[0]) {
                                        handleReplaceTutorDoc(tutorId, docMeta.field, e.target.files[0], e.target);
                                      }
                                    }}
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDeleteTutorDoc({
                                      tutorId,
                                      field: docMeta.field,
                                      label: `${tutorName} — ${displayTitle}`,
                                    })
                                  }
                                  title="Delete document from tutor dossier and server storage"
                                  className="ador-delete-btn py-1 px-2 rounded-lg bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border-[1.5px] border-[#004AAD] font-bold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>{deskT.deleteBtn}</span>
                                </button>
                              </div>
                            </>
                          ) : (
                            <div className="flex items-center justify-between gap-2 pt-1">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#004AAD] text-[10px] font-bold text-[#004AAD]">
                                No file uploaded yet
                              </span>
                              <label className="py-1 px-2.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white border border-[#004AAD] font-bold text-[10px] flex items-center gap-1 transition-colors cursor-pointer">
                                <Upload className="w-3 h-3" />
                                <span>Upload File</span>
                                <input
                                  type="file"
                                  accept=".pdf,application/pdf,image/*"
                                  required
                                  className="hidden"
                                  onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      handleReplaceTutorDoc(tutorId, docMeta.field, e.target.files[0], e.target);
                                    }
                                  }}
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3b. Administrative Addendums CRUD */}
                <div className="mt-4 p-4 rounded-2xl border-2 border-[#004AAD] bg-white space-y-3 text-[#004AAD]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h5 className="text-xs sm:text-sm font-black text-[#004AAD] flex items-center gap-1.5">
                        <FilePlus className="w-4 h-4 text-[#004AAD]" />
                        <span>Additional Tutor Documents &amp; Admin Addendums (Create / Upload / Delete)</span>
                      </h5>
                      <p className="text-[11px] text-[#004AAD]">
                        Upload administrative addendums, revised PDFs, or verification records directly to {selectedTutorDossier.tutor.name}&apos;s profile.
                      </p>
                    </div>
                    <label className="px-3 py-1.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Addendum / PDF</span>
                      <input
                        type="file"
                        accept=".pdf,application/pdf,image/*"
                        required
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleUploadAdminAddendum(
                              selectedTutorDossier.tutor.id,
                              selectedTutorDossier.tutor.name,
                              e.target.files[0],
                              e.target
                            );
                          }
                        }}
                      />
                    </label>
                  </div>

                  {(adminAddendumDocs[selectedTutorDossier.tutor.id] || []).length === 0 ? (
                    <div className="p-3 rounded-xl border border-[#004AAD] bg-white flex items-center justify-between gap-2 text-[#004AAD]">
                      <span className="text-xs font-bold text-[#004AAD]">No additional addendum files uploaded yet</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(adminAddendumDocs[selectedTutorDossier.tutor.id] || []).map((addDoc) => (
                        <div
                          key={addDoc.id}
                          className="p-3 rounded-xl border border-[#004AAD] bg-white flex items-center justify-between gap-2 text-[#004AAD]"
                        >
                          <div className="min-w-0">
                            <strong className="text-xs font-bold text-[#004AAD] block truncate">
                              {addDoc.title}
                            </strong>
                            <span className="text-[10px] text-[#004AAD] font-mono">
                              Uploaded: {addDoc.uploadedAt}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveDocumentPreview({
                                  tutorId: selectedTutorDossier.tutor.id,
                                  title: `${selectedTutorDossier.tutor.name} — ${addDoc.title}`,
                                  docType: 'Administrative Addendum',
                                  fileName: `${addDoc.title}.pdf`,
                                  url: addDoc.url,
                                })
                              }
                              className="px-2.5 py-1 rounded-lg bg-[#004AAD] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              <span>View</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDownloadTutorDoc(addDoc.url, `${addDoc.title}.pdf`, {
                                  tutorId: selectedTutorDossier.tutor.id,
                                  tutorEmail: selectedTutorDossier.tutor.email,
                                  tutorName: selectedTutorDossier.tutor.name,
                                  docType: 'Administrative Addendum',
                                })
                              }
                              className="px-2 py-1 rounded-lg bg-white text-[#004AAD] border border-[#004AAD] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                              title="Download addendum"
                            >
                              <Download className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteAdminAddendum(
                                  selectedTutorDossier.tutor.id,
                                  selectedTutorDossier.tutor.name,
                                  addDoc.id,
                                  addDoc.title
                                )
                              }
                              title="Delete administrative addendum"
                              className="ador-delete-btn px-2 py-1 rounded-lg bg-white hover:bg-[#004AAD] text-[#004AAD] hover:text-white border-[1.5px] border-[#004AAD] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Personal Cover Letter Statement */}
              {(selectedTutorDossier.tutor.coverLetterText || selectedTutorDossier.reg?.coverLetterText) && (
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#004AAD] space-y-2 text-[#004AAD]">
                  <div className="flex items-center gap-2 text-[#004AAD] font-bold text-sm">
                    <MessageSquare className="w-4 h-4 text-[#004AAD]" />
                    <span>Candidate Motivation & Pedagogical Statement</span>
                  </div>
                  <p className="text-xs text-[#004AAD] leading-relaxed italic bg-white p-3.5 rounded-xl border border-[#004AAD]">
                    "{selectedTutorDossier.tutor.coverLetterText || selectedTutorDossier.reg?.coverLetterText}"
                  </p>
                </div>
              )}

              {/* 5. 500 ETB Membership Payment Status */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#004AAD] flex items-center justify-between flex-wrap gap-3 text-[#004AAD]">
                <div>
                  <h4 className="font-bold text-[#004AAD] text-xs sm:text-sm">500 ETB Membership Desk Fee</h4>
                  <p className="text-xs text-[#004AAD]">
                    Method: <span className="font-semibold">{selectedTutorDossier.tutor.membershipMethod || 'Commercial Bank of Ethiopia'}</span> &bull; 
                    Ref: <code className="font-mono">{selectedTutorDossier.tutor.membershipReference || 'N/A'}</code>
                  </p>
                </div>
                {selectedTutorDossier.tutor.membershipReceiptUrl && (
                  <button
                    type="button"
                    onClick={() => onViewReceipt(selectedTutorDossier.tutor.membershipReceiptUrl!, {
                      payerOrStudent: getLocalizedPersonName(selectedTutorDossier.tutor.name, language),
                      amount: 500,
                      method: selectedTutorDossier.tutor.membershipMethod,
                      reference: selectedTutorDossier.tutor.membershipReference,
                      monthOrPurpose: 'Tutor 500 ETB Membership',
                      status: selectedTutorDossier.tutor.membershipStatus,
                    })}
                    className="px-3 py-1.5 rounded-xl bg-white text-[#004AAD] border border-[#004AAD] font-bold text-xs hover:bg-white transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#004AAD]" />
                    <span>View 500 ETB Receipt</span>
                  </button>
                )}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#004AAD] shrink-0 flex items-center justify-between gap-3 flex-wrap text-[#004AAD]">
              <button
                type="button"
                onClick={() => setSelectedTutorDossier(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors cursor-pointer"
              >
                {deskT.closeBtn}
              </button>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    handleTutorDecline(selectedTutorDossier.tutor.id);
                  }}
                  disabled={selectedTutorDossier.tutor.membershipStatus === 'declined'}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    selectedTutorDossier.tutor.membershipStatus === 'declined'
                      ? 'bg-[#004AAD] text-white border-white cursor-not-allowed'
                      : 'text-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white border-[#004AAD] cursor-pointer'
                  }`}
                >
                  {selectedTutorDossier.tutor.membershipStatus === 'declined' ? `✖ ${cardTr.statusDeclinedBadge}` : `✖ ${deskT.declineBtn}`}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleMembershipAction(selectedTutorDossier.tutor.id, 'unpaid');
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] transition-colors cursor-pointer"
                >
                  {cardTr.btnLock}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleTutorApprove(selectedTutorDossier.tutor.id);
                  }}
                  disabled={
                    selectedTutorDossier.tutor.membershipStatus === 'verified' ||
                    (selectedTutorDossier.tutor as any).accreditationStatus === 'approved' ||
                    selectedTutorDossier.reg?.status === 'approved'
                  }
                  className={`px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 ${
                    selectedTutorDossier.tutor.membershipStatus === 'verified' ||
                    (selectedTutorDossier.tutor as any).accreditationStatus === 'approved' ||
                    selectedTutorDossier.reg?.status === 'approved'
                      ? 'bg-white text-[#004AAD] border border-[#004AAD] cursor-default'
                      : 'bg-[#004AAD] hover:bg-[#004AAD] text-white cursor-pointer'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {selectedTutorDossier.tutor.membershipStatus === 'verified'
                      ? `✓ ${cardTr.statusVerifiedMember}`
                      : (selectedTutorDossier.tutor as any).accreditationStatus === 'approved' ||
                        selectedTutorDossier.reg?.status === 'approved'
                      ? `✓ ${getLocalizedStatusPill('Approved', language)}`
                      : `✔ ${deskT.approveBtn}`}
                  </span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Parent & Student Intake Details Dossier Modal */}
      {selectedParentDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#004AAD]/80 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl border-2 border-[#004AAD] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl text-[#004AAD] overflow-hidden animate-fade-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b-2 border-[#004AAD] bg-[#004AAD] text-white">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white text-[#004AAD]">
                  Parent &amp; Student Intake Dossier
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-1">
                  {selectedParentDossier.parentFullName} ({selectedParentDossier.studentFullName})
                </h3>
                <p className="text-xs text-white/90">
                  ID: {selectedParentDossier.id} &bull; Submitted: {formatAdminTimestamp(selectedParentDossier.registrationDate || selectedParentDossier.submittedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedParentDossier(null)}
                className="w-8 h-8 rounded-xl bg-white text-[#004AAD] font-black hover:bg-white/90 flex items-center justify-center cursor-pointer transition-colors"
                title="Close Modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* Section 1: Contact & Personal Info */}
              <div className="p-4 rounded-xl border border-[#004AAD] bg-white space-y-3">
                <h4 className="font-black text-xs uppercase tracking-wider text-[#004AAD] border-b border-[#004AAD]/20 pb-1">
                  1. Contact &amp; Personal Profile
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Parent Full Name:</span>
                    <span className="font-black text-[#004AAD]">{selectedParentDossier.parentFullName}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Student Full Name:</span>
                    <span className="font-black text-[#004AAD]">{selectedParentDossier.studentFullName}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Email:</span>
                    <span className="font-semibold text-[#004AAD] break-all">{selectedParentDossier.email}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Primary Phone:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.phoneNumber1}</span>
                  </div>
                  {selectedParentDossier.phoneNumber2 && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">Secondary Phone:</span>
                      <span className="font-semibold text-[#004AAD]">{selectedParentDossier.phoneNumber2}</span>
                    </div>
                  )}
                  {selectedParentDossier.telegramUsername && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">Telegram Username:</span>
                      <span className="font-semibold text-[#004AAD]">@{selectedParentDossier.telegramUsername.replace(/^@/, '')}</span>
                    </div>
                  )}
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Location:</span>
                    <span className="font-semibold text-[#004AAD]">
                      {selectedParentDossier.city}, {selectedParentDossier.subcity}, {selectedParentDossier.specificArea}
                      {selectedParentDossier.landmark ? ` (Near ${selectedParentDossier.landmark})` : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Section 2: Academic Requirements */}
              <div className="p-4 rounded-xl border border-[#004AAD] bg-white space-y-3">
                <h4 className="font-black text-xs uppercase tracking-wider text-[#004AAD] border-b border-[#004AAD]/20 pb-1">
                  2. Academic Requirements &amp; School
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Grade Level:</span>
                    <span className="font-black text-[#004AAD]">
                      {Array.isArray(selectedParentDossier.studentGradeLevel) ? selectedParentDossier.studentGradeLevel.join(', ') : selectedParentDossier.studentGradeLevel}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Current School:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.studentCurrentSchool || 'N/A'}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Requested Subjects:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.requestedSubjects}</span>
                  </div>
                  {selectedParentDossier.nationalCurriculumGrade && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">National Curriculum Grade:</span>
                      <span className="font-semibold text-[#004AAD]">{selectedParentDossier.nationalCurriculumGrade}</span>
                    </div>
                  )}
                  {selectedParentDossier.intlCurriculumName && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">International Curriculum:</span>
                      <span className="font-semibold text-[#004AAD]">{selectedParentDossier.intlCurriculumName} ({selectedParentDossier.intlCurriculumGradeText || 'N/A'})</span>
                    </div>
                  )}
                  {selectedParentDossier.nationalExamGrade && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">National Exam Prep:</span>
                      <span className="font-semibold text-[#004AAD]">{selectedParentDossier.nationalExamGrade}</span>
                    </div>
                  )}
                  {selectedParentDossier.checkpointIntlName && (
                    <div>
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">Checkpoint Exam Prep:</span>
                      <span className="font-semibold text-[#004AAD]">{selectedParentDossier.checkpointIntlName} ({selectedParentDossier.checkpointGradeText || 'N/A'})</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Section 3: REQUESTED SERVICES & DETAILED SPECIFICATIONS */}
              <div className="p-4 rounded-xl border-2 border-[#004AAD] bg-white space-y-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#004AAD]/20 pb-1.5">
                  <h4 className="font-black text-xs uppercase tracking-wider text-[#004AAD]">
                    3. Requested Services &amp; Detailed Specifications
                  </h4>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase bg-[#004AAD] text-white">
                    {Array.isArray(selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices) && (selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices).length > 0
                      ? `${(selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices).length} Service Items`
                      : 'General'}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Curriculum Tracks & Exact Grades */}
                  <div className="p-3 rounded-xl bg-white border border-[#004AAD]/40 space-y-2">
                    <span className="font-black text-[#004AAD] block text-[11px] uppercase tracking-wider">
                      Curriculum Tracks &amp; Exact Grades:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#004AAD]">
                      {selectedParentDossier.nationalCurriculumGrade && (
                        <div><strong>National Curriculum Grade:</strong> {selectedParentDossier.nationalCurriculumGrade}</div>
                      )}
                      {selectedParentDossier.intlCurriculumName && (
                        <div><strong>International Curriculum:</strong> {selectedParentDossier.intlCurriculumName} ({selectedParentDossier.intlCurriculumGradeText || 'N/A'})</div>
                      )}
                      {selectedParentDossier.nationalExamGrade && (
                        <div><strong>National Exam Prep:</strong> {selectedParentDossier.nationalExamGrade}</div>
                      )}
                      {selectedParentDossier.checkpointIntlName && (
                        <div><strong>Checkpoint Prep:</strong> {selectedParentDossier.checkpointIntlName} ({selectedParentDossier.checkpointGradeText || 'N/A'})</div>
                      )}
                    </div>
                  </div>

                  {/* Selected Service Categories & Sub-Items (Language-Pure) */}
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80 mb-1.5">
                      Selected Service Categories &amp; Sub-Items:
                    </span>
                    {Array.isArray(selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices) && (selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices).length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {(selectedParentDossier.tutorProgramSubscription || selectedParentDossier.selectedServices).map((subItem: string, sIdx: number) => {
                          const localizedLabel = getLocalizedSubItemText(subItem, language as any);
                          return (
                            <span
                              key={sIdx}
                              className="px-2.5 py-1 rounded-lg bg-[#004AAD] text-white text-xs font-bold shadow-2xs"
                            >
                              {localizedLabel}
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-xs text-[#004AAD]/80 font-medium italic">No specific sub-items recorded.</p>
                    )}
                  </div>

                  {selectedParentDossier.customLanguageText && (
                    <div className="p-2.5 rounded-lg bg-white border border-[#004AAD]/60 text-xs">
                      <span className="font-black text-[#004AAD] block text-[10px] uppercase tracking-wider mb-0.5">
                        Custom Specified Language / Other Language:
                      </span>
                      <p className="font-medium text-[#004AAD] italic">&quot;{selectedParentDossier.customLanguageText}&quot;</p>
                    </div>
                  )}

                  {selectedParentDossier.customUnlistedServiceText && (
                    <div className="p-2.5 rounded-lg bg-white border border-[#004AAD]/60 text-xs">
                      <span className="font-black text-[#004AAD] block text-[10px] uppercase tracking-wider mb-0.5">
                        Other Service Not Listed (Please specify):
                      </span>
                      <p className="font-medium text-[#004AAD] italic">&quot;{selectedParentDossier.customUnlistedServiceText}&quot;</p>
                    </div>
                  )}

                  {/* Special Needs & Accessibility Support (Distinct Sub-Block) */}
                  {Array.isArray(selectedParentDossier.specialNeedsTypes) && selectedParentDossier.specialNeedsTypes.length > 0 && (
                    <div className="pt-3 border-t border-[#004AAD]/30 space-y-2">
                      <span className="font-black text-xs uppercase tracking-wider text-[#004AAD] block">
                        Special Needs &amp; Accessibility Support:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedParentDossier.specialNeedsTypes.map((type: string, tIdx: number) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg bg-[#004AAD]/90 text-white text-xs font-bold shadow-2xs"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                      {selectedParentDossier.specialNeedsCustomText && (
                        <p className="font-medium text-[#004AAD] italic text-xs mt-1">
                          Special Needs Notes: &quot;{selectedParentDossier.specialNeedsCustomText}&quot;
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Section 4: Schedule, Commitment & Payment */}
              <div className="p-4 rounded-xl border border-[#004AAD] bg-white space-y-3">
                <h4 className="font-black text-xs uppercase tracking-wider text-[#004AAD] border-b border-[#004AAD]/20 pb-1">
                  4. Schedule, Commitment &amp; Verification
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Days Per Week:</span>
                    <span className="font-semibold text-[#004AAD]">
                      {Array.isArray(selectedParentDossier.tutorDaysPerWeek) ? selectedParentDossier.tutorDaysPerWeek.join(', ') : selectedParentDossier.tutorDaysPerWeek}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Time Block:</span>
                    <span className="font-semibold text-[#004AAD]">
                      {Array.isArray(selectedParentDossier.tutorPreferredTimeBlock) ? selectedParentDossier.tutorPreferredTimeBlock.join(', ') : selectedParentDossier.tutorPreferredTimeBlock}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Hourly Subscription:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.hourlySubscriptionTier}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Yearly Commitment:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.yearlyPlanCommitment}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Payment Method:</span>
                    <span className="font-semibold text-[#004AAD]">{selectedParentDossier.paymentMethod || 'Commercial Bank of Ethiopia'}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[11px] block text-[#004AAD]/80">Transaction Reference:</span>
                    <span className="font-mono font-bold text-[#004AAD]">{selectedParentDossier.transactionReference || 'N/A'}</span>
                  </div>
                  {selectedParentDossier.additionalNotes && (
                    <div className="sm:col-span-2">
                      <span className="font-bold text-[11px] block text-[#004AAD]/80">Additional Notes:</span>
                      <span className="font-medium text-[#004AAD] italic">&quot;{selectedParentDossier.additionalNotes}&quot;</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t-2 border-[#004AAD] bg-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#004AAD]">
                  Status: <strong className="font-black uppercase">{selectedParentDossier.status || 'PENDING'}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedParentDossier(null)}
                  className="px-4 py-2 rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] font-bold text-xs hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Full Preview Modal — Client-Safe In-App Document & Image Viewer (Zero Chrome Blocks) */}
      {activeDocumentPreview && (() => {
        const resolvedActiveFile = resolveTutorDocumentFileRecord({
          tutorId: activeDocumentPreview.tutorId,
          tutorEmail: activeDocumentPreview.tutorEmail,
          tutorName:
            activeDocumentPreview.tutorName ||
            (activeDocumentPreview.title.includes('—')
              ? activeDocumentPreview.title.split('—')[0].trim()
              : 'Registered Tutor'),
          docField: activeDocumentPreview.docField,
          docTitle: activeDocumentPreview.title,
          docType: activeDocumentPreview.docType,
          rawUrl: activeDocumentPreview.url,
          explicitFileName: activeDocumentPreview.fileName,
          preferFormat: 'pdf',
        });

        const previewUrl =
          (resolvedActiveFile.dataUrl && resolvedActiveFile.dataUrl.trim() !== ''
            ? resolvedActiveFile.dataUrl
            : activeDocumentPreview.url) || '';
        const previewFileName =
          (activeDocumentPreview.fileName && activeDocumentPreview.fileName.trim() !== ''
            ? activeDocumentPreview.fileName.trim()
            : resolvedActiveFile.name) || 'Document.pdf';
        const previewMimeType = activeDocumentPreview.mimeType || resolvedActiveFile.type;
        const previewFileSize = activeDocumentPreview.fileSize || resolvedActiveFile.size;

        return (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-2 sm:p-4 bg-[#004AAD]/80 backdrop-blur-sm overflow-hidden overscroll-contain animate-fade-in">
            <div className="app-modal-container flex flex-col w-full max-w-4xl max-h-[90vh] h-fit bg-[#004AAD] border border-white rounded-2xl overflow-hidden shadow-2xl text-white">
              {/* Header (Sticky / Fixed at top — Right Close Button Snapped to Far Edge via ml-auto) */}
              <div className="w-full flex items-center justify-between px-3 py-2 bg-[#004AAD] border-b border-white shrink-0 relative text-white">
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <div className="min-w-0">
                    <h4 className="font-black text-white text-xs sm:text-sm truncate">
                      {activeDocumentPreview.title}
                    </h4>
                    <span className="block text-[10px] sm:text-[11px] text-white font-bold truncate">
                      {activeDocumentPreview.docType || 'Official Academic Credential'} • {previewFileName}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-auto shrink-0">
                  {previewUrl && !previewUrl.startsWith('vault://') && (
                    <a
                      href={normalizeServerUploadUrl(previewUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-white text-[#004AAD] border border-white text-[10px] sm:text-xs font-black flex items-center gap-1 cursor-pointer"
                      title="Open Document in New Tab"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
                      <span>Open in New Tab</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveDocumentPreview(null)}
                    aria-label="Close File Preview"
                    className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 ml-1 cursor-pointer"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Body / Viewer (Single Scrollable Viewport inside SafeDocumentViewer — Zero Dead Space) */}
              <div className="app-modal-body !pb-0 w-full min-h-0 flex flex-col overflow-hidden bg-[#004AAD] text-white">
                <Suspense fallback={<div className="p-8 text-center text-white"><div className="w-8 h-8 border-2 border-white border-t-white rounded-full animate-spin mx-auto mb-2" />Loading document viewer...</div>}>
                  <SafeDocumentViewer
                    url={previewUrl}
                    title={activeDocumentPreview.title}
                    fileName={previewFileName}
                    mimeType={previewMimeType}
                    fileSize={previewFileSize}
                    tutorName={activeDocumentPreview.tutorName}
                    docType={activeDocumentPreview.docType}
                    uploadedAt={resolvedActiveFile.uploadedAt}
                    onDownload={() =>
                      handleDownloadTutorDoc(previewUrl, previewFileName, {
                        tutorId: activeDocumentPreview.tutorId,
                        tutorEmail: activeDocumentPreview.tutorEmail,
                        tutorName: activeDocumentPreview.tutorName,
                        docField: activeDocumentPreview.docField,
                        docType: activeDocumentPreview.docType,
                      })
                    }
                  />
                </Suspense>
              </div>

              {/* CRUD Action Footer (Sticky / Pinned at bottom) */}
              <div className="flex-shrink-0 border-t border-white p-3 bg-[#004AAD] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs text-white">
                <span className="text-white font-bold text-[11px] truncate hidden md:inline-block">
                  Ador Official Academic Document Record — Admin CRUD Vault
                </span>
                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {activeDocumentPreview.tutorId && activeDocumentPreview.docField && (
                    <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
                      <label className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white font-bold transition-colors cursor-pointer text-center">
                        <Upload className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{deskT.replaceBtn}</span>
                        <input
                          type="file"
                          accept=".pdf,application/pdf,image/*"
                          required
                          className="hidden"
                          onChange={(e) => {
                            if (
                              e.target.files &&
                              e.target.files[0] &&
                              activeDocumentPreview.tutorId &&
                              activeDocumentPreview.docField
                            ) {
                              handleReplaceTutorDoc(
                                activeDocumentPreview.tutorId,
                                activeDocumentPreview.docField,
                                e.target.files[0],
                                e.target
                              );
                            }
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          if (activeDocumentPreview.tutorId && activeDocumentPreview.docField) {
                            setConfirmDeleteTutorDoc({
                              tutorId: activeDocumentPreview.tutorId,
                              field: activeDocumentPreview.docField,
                              label: activeDocumentPreview.title,
                            });
                          }
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white font-bold transition-colors cursor-pointer text-center"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{deskT.deleteBtn}</span>
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadTutorDoc(previewUrl, previewFileName, {
                        tutorId: activeDocumentPreview.tutorId,
                        tutorEmail: activeDocumentPreview.tutorEmail,
                        tutorName: activeDocumentPreview.tutorName,
                        docField: activeDocumentPreview.docField,
                        docType: activeDocumentPreview.docType,
                      })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white font-bold transition-colors cursor-pointer shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>{deskT.downloadBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Confirmation Dialog for Deleting a Tutor Document */}
      {confirmDeleteTutorDoc && (
        <div className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border-2 border-[#004AAD] overflow-hidden p-6 space-y-5 text-[#004AAD]">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#004AAD] text-white flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-base font-black text-[#004AAD]">
                  {deskT.deleteBtn}
                </h4>
                <p className="text-xs text-[#004AAD] mt-1 leading-relaxed">
                  <strong>{confirmDeleteTutorDoc.label}</strong>
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteTutorDoc(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white border-2 border-[#004AAD] cursor-pointer"
              >
                {deskT.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDeleteTutorDoc(
                    confirmDeleteTutorDoc.tutorId,
                    confirmDeleteTutorDoc.field,
                    confirmDeleteTutorDoc.label
                  )
                }
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#004AAD] border-2 border-white cursor-pointer"
              >
                {deskT.confirmBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified Secure Deletion Confirmation Modal (Center-Locked in Active Viewport) */}
      {confirmDeleteRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#004AAD] overflow-hidden p-6 space-y-5 text-[#004AAD]">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#004AAD] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-black text-[#004AAD]">
                  {deskT.deletePermanentlyBtn}
                </h4>
                <p className="text-xs text-[#004AAD] mt-1 leading-relaxed">
                  <strong className="text-[#004AAD]">{confirmDeleteRecord.label}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#004AAD]">
              <button
                type="button"
                onClick={() => setConfirmDeleteRecord(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#004AAD] bg-white hover:bg-white transition-colors cursor-pointer"
              >
                {deskT.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  const { type, id } = confirmDeleteRecord;
                  if (type === 'payment' || type === 'parent') {
                    onDeleteParent?.(id);
                  } else if (type === 'tutor') {
                    onDeleteTutor?.(id);
                  } else if (type === 'service fee' || type === 'application') {
                    onDeleteApplication?.(id);
                  } else if (type === 'report') {
                    onDeleteReport?.(id);
                  } else if (type === 'daily_report') {
                    handleDeleteDailyReport(id);
                  } else if (type === 'inquiry') {
                    handleDeleteInquiry(id);
                  } else if (type === 'payout') {
                    onDeletePayout?.(id);
                  }
                  setConfirmDeleteRecord(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{deskT.confirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daily Attendance Rejection Reason Modal */}
      {rejectAttendanceModalLog && (
        <div
          className="fixed inset-0 z-50 bg-[#004AAD]/80 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs animate-fade-in"
          onClick={() => setRejectAttendanceModalLog(null)}
        >
          <div
            className="app-modal-container bg-white rounded-2xl max-w-md w-full overflow-hidden border-2 border-[#004AAD] shadow-2xl text-[#004AAD]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between px-4 py-3 bg-[#004AAD] text-white border-b border-white">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-white" />
                <span>{deskT.declineBtn} — {admTr.tabDailyReports}</span>
              </h4>
              <button
                type="button"
                onClick={() => setRejectAttendanceModalLog(null)}
                className="w-7 h-7 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmRejectDailyReport} className="p-5 space-y-4">
              <p className="text-xs text-[#004AAD] leading-relaxed">
                <strong>{rejectAttendanceModalLog.studentName}</strong> ({rejectAttendanceModalLog.date})
              </p>
              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {deskT.declineBtn} <span className="font-bold">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={rejectionReasonText}
                  onChange={(e) => setRejectionReasonText(e.target.value)}
                  placeholder="..."
                  className="w-full p-2.5 rounded-xl border-2 border-[#004AAD] text-xs focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRejectAttendanceModalLog(null)}
                  className="px-3.5 py-1.5 rounded-xl border border-[#004AAD] text-xs font-bold text-[#004AAD] hover:bg-white cursor-pointer"
                >
                  {deskT.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  {deskT.confirmBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
