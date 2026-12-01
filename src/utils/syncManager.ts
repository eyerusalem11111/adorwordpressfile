// Multi-Tab & Real-Time Cross-Device Synchronization Utility
// Uses BroadcastChannel API + Server-Sent Events (SSE) + Unified REST Database Sync
import { safeStorage } from './safeStorage';
import { getCachedVaultRecord, saveFileRecordToVault, uploadBinaryFileToServer } from './documentVaultDb';

export interface SyncEventPayload {
  key: string;
  value: any;
  timestamp: number;
}

type SyncEventCallback = (event: SyncEventPayload) => void;

const DOC_URL_FIELDS = [
  'highestTierDocUrl',
  'tempoUrl',
  'transcriptUrl',
  'entranceExamUrl',
  'cvResumeUrl',
  'nationalIdUrl',
  'universityStudentIdUrl',
  'studentAcademicTranscriptUrl',
  'receiptScreenshotUrl',
  'screenshotUrl',
  'membershipReceiptUrl',
  'serviceFeeReceiptUrl',
  'reportPdfUrl',
  'profilePhotoUrl',
  'profilePictureUrl',
  'avatarUrl',
];

const rehydrateVaultPointersInItem = (item: any): any => {
  if (!item || typeof item !== 'object') return item;
  let mutated = false;
  const copy: Record<string, any> = { ...item };
  const ownerId = String(item.id || '').trim();
  const ownerEmail = item.email || item.parentEmail || item.tutorEmail;
  const deletedDocs = copy.deletedDocFields && typeof copy.deletedDocFields === 'object' ? copy.deletedDocFields : {};

  for (const field of DOC_URL_FIELDS) {
    if (deletedDocs[field] === true) {
      if (copy[field] !== '') {
        copy[field] = '';
        mutated = true;
      }
      continue;
    }
    const val = copy[field];
    if (
      typeof val === 'string' &&
      val.startsWith('data:') &&
      !val.startsWith('data:image/svg+xml') &&
      val.length > 2048 &&
      ownerId
    ) {
      const isPdf = val.startsWith('data:application/pdf');
      const ext = isPdf ? 'pdf' : 'png';
      const mime = isPdf ? 'application/pdf' : 'image/png';
      const fileName = copy.documentMeta?.[field]?.name || `${ownerId}_${field}.${ext}`;
      saveFileRecordToVault(
        ownerId,
        field,
        {
          name: fileName,
          type: mime,
          size: Math.round((val.length * 3) / 4),
          dataUrl: val,
          uploadedAt: copy.documentMeta?.[field]?.uploadedAt || new Date().toISOString(),
          tutorId: ownerId,
          tutorEmail: ownerEmail,
          docField: field,
        },
        ownerEmail
      ).catch(() => {});
      copy.documentMeta = {
        ...(copy.documentMeta && typeof copy.documentMeta === 'object' ? copy.documentMeta : {}),
        [field]: {
          ...(copy.documentMeta?.[field] || {}),
          id: `${ownerId}_${field}`,
          name: fileName,
          type: mime,
          status: item.status || 'Attached',
        },
      };
      mutated = true;
    } else if (typeof val === 'string' && val.startsWith('vault://')) {
      const cached = getCachedVaultRecord(ownerId, field, ownerEmail);
      if (cached?.dataUrl && !cached.dataUrl.startsWith('vault://')) {
        copy[field] = cached.dataUrl;
        mutated = true;
      } else {
        copy[field] = '';
        mutated = true;
      }
    }
  }
  return mutated ? copy : item;
};

const rehydrateVaultPointersInList = (list: any[]): any[] => {
  if (!Array.isArray(list)) return list;
  let anyChanged = false;
  const result = list.map((item) => {
    const next = rehydrateVaultPointersInItem(item);
    if (next !== item) anyChanged = true;
    return next;
  });
  return anyChanged ? result : list;
};

const STORAGE_KEY_TO_STATE_PROP: Record<string, string> = {
  ador_payments: 'payments',
  ador_tutors: 'tutors',
  ador_jobs: 'jobs',
  ador_applications: 'applications',
  ador_reports: 'reports',
  ador_parent_registrations: 'parents',
  ador_tutor_registrations: 'tutorRegistrations',
  ador_subadmins: 'subAdmins',
  ador_tutor_payouts: 'payouts',
  ador_daily_attendance_logs: 'dailyAttendanceLogs',
  ador_parent_tutoring_requests: 'parentTutorRequests',
  ador_parent_inquiries: 'parentInquiries',
  ador_tutor_resignations: 'tutorResignations',
  ador_audit_log_revisions: 'auditHistory',
  ador_soft_trash_vault: 'trashVault',
};

const STATE_PROP_TO_STORAGE_KEY: Record<string, string> = Object.entries(
  STORAGE_KEY_TO_STATE_PROP
).reduce((acc, [storageKey, prop]) => {
  acc[prop] = storageKey;
  return acc;
}, {} as Record<string, string>);

export const resolveSameOriginWpEndpoint = (configuredUrl: unknown, fallbackRelativePath: string): string => {
  if (typeof window === 'undefined' || !window.location?.origin) {
    return fallbackRelativePath;
  }
  const origin = window.location.origin;
  if (typeof configuredUrl === 'string' && configuredUrl.trim()) {
    try {
      const parsed = new URL(configuredUrl.trim(), origin);
      if (parsed.pathname && parsed.pathname !== '/') {
        return `${parsed.pathname}${parsed.search}`;
      }
    } catch {
      // Fall through to fallbackRelativePath
    }
  }
  return fallbackRelativePath;
};

export const getRestEndpoints = (): {
  restUrl: string;
  ajaxUrl: string;
  stateUrl: string;
  syncUrl: string;
  uploadUrl: string;
  credUrl: string;
  deleteItemUrl: string;
  deleteAuditUrl: string;
  sseUrl: string;
  headers: Record<string, string>;
} => {
  let wpConfig = typeof window !== 'undefined' ? (window as any).ADOR_WP_CONFIG : null;
  if (!wpConfig && typeof document !== 'undefined') {
    const wpConfigMeta = document.querySelector('meta[name="ador-wp-config"]');
    const rawConfig = wpConfigMeta?.getAttribute('content');
    if (rawConfig) {
      try {
        wpConfig = JSON.parse(rawConfig);
        (window as any).ADOR_WP_CONFIG = wpConfig;
      } catch {
        // Ignore malformed meta tag
      }
    }
  }
  const baseRest = resolveSameOriginWpEndpoint(wpConfig?.restUrl, '/wp-json/adortutorial/v1/').replace(/\/?$/, '/');
  const ajaxUrl = resolveSameOriginWpEndpoint(wpConfig?.ajaxUrl, '/wp-admin/admin-ajax.php');
  if (wpConfig) {
    wpConfig.restUrl = baseRest;
    wpConfig.ajaxUrl = ajaxUrl;
  }
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  return {
    restUrl: baseRest,
    ajaxUrl,
    stateUrl: `${baseRest}sync`,
    syncUrl: `${baseRest}sync`,
    uploadUrl: `${baseRest}upload`,
    credUrl: `${baseRest}credentials`,
    deleteItemUrl: `${baseRest}delete-item`,
    deleteAuditUrl: `${baseRest}delete-audit`,
    sseUrl: '/api/events',
    headers,
  };
};

export async function uploadDataUrlToServer(dataUrl: string, fileNameHint?: string): Promise<string> {
  if (
    !dataUrl ||
    typeof dataUrl !== 'string' ||
    !dataUrl.startsWith('data:') ||
    dataUrl.startsWith('data:image/svg+xml') ||
    dataUrl.length < 256 ||
    typeof window === 'undefined'
  ) {
    return dataUrl;
  }
  try {
    // Convert data: URL to binary Blob and upload via FormData (uploadBinaryFileToServer) first
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx !== -1) {
      const header = dataUrl.slice(0, commaIdx);
      const b64 = dataUrl.slice(commaIdx + 1);
      const mimeMatch = header.match(/^data:([^;]+);base64$/i);
      if (mimeMatch) {
        const mime = mimeMatch[1].toLowerCase();
        const ext = mime.includes('pdf')
          ? 'pdf'
          : mime.includes('png')
          ? 'png'
          : mime.includes('webp')
          ? 'webp'
          : 'jpg';
        const binStr = atob(b64);
        const bytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i++) {
          bytes[i] = binStr.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: mime });
        const uploaded = await uploadBinaryFileToServer(
          blob,
          fileNameHint || `ador_doc_${Date.now()}.${ext}`
        );
        if (uploaded.url && !uploaded.url.startsWith('blob:') && !uploaded.url.startsWith('data:')) {
          return uploaded.url;
        }
      }
    }

    const { uploadUrl, headers } = getRestEndpoints();
    const body = JSON.stringify({ dataUrl });
    let res = await fetch(uploadUrl, { method: 'POST', headers, body, credentials: 'same-origin' }).catch(() => null);
    if ((!res || !res.ok) && uploadUrl !== '/api/upload') {
      res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        credentials: 'same-origin',
      }).catch(() => null);
    }
    if (res && res.ok) {
      const data = await res.json();
      const inner = data?.data && typeof data.data === 'object' ? data.data : data;
      if (inner && typeof inner.url === 'string' && inner.url.trim()) {
        const cleanUrl = inner.url.trim().split('?')[0];
        return `${cleanUrl}?v=${Date.now()}`;
      }
    }
  } catch {
    // Fallback to inline dataUrl
  }
  return dataUrl;
}

const isServerUploadUrl = (val: unknown): boolean =>
  typeof val === 'string' &&
  !val.startsWith('/uploads/') &&
  (val.startsWith('/api/uploads/') ||
    val.startsWith('/wp-json/ador/v1/uploads/') ||
    val.startsWith('/wp-json/adortutorial/v1/uploads/') ||
    val.includes('/wp-content/uploads/') ||
    val.includes('/ador-portal-uploads/') ||
    val.includes('action=ador_stream_upload') ||
    val.startsWith('https://') ||
    val.startsWith('http://'));

const isGenuineBinaryDataUrl = (val: unknown): val is string =>
  typeof val === 'string' &&
  (isServerUploadUrl(val) ||
    val.startsWith('data:application/pdf') ||
    val.startsWith('data:application/octet-stream') ||
    (val.startsWith('data:image/') && !val.startsWith('data:image/svg+xml')));

const isPlaceholderSvgUrl = (val: unknown): boolean =>
  typeof val === 'string' &&
  (val.startsWith('data:image/svg+xml') || val.startsWith('/uploads/'));

const mergeRecordPreservingDataUrls = (older: any, newer: any): any => {
  const merged: Record<string, any> = { ...older, ...newer };
  const olderTime = Number(older?.updatedAt || 0);
  const newerTime = Number(newer?.updatedAt || 0);
  const mergedDeletedDocs: Record<string, boolean> = {
    ...(older?.deletedDocFields && typeof older.deletedDocFields === 'object' ? older.deletedDocFields : {}),
    ...(newer?.deletedDocFields && typeof newer.deletedDocFields === 'object' ? newer.deletedDocFields : {}),
  };
  if (Object.keys(mergedDeletedDocs).length > 0) {
    merged.deletedDocFields = mergedDeletedDocs;
  }
  for (const k of Object.keys(older || {})) {
    const oldVal = older[k];
    const newVal = newer[k];
    if (mergedDeletedDocs[k] === true) {
      if (isGenuineBinaryDataUrl(newVal) && newer?.deletedDocFields?.[k] === false) {
        merged.deletedDocFields[k] = false;
        merged[k] = newVal;
      } else {
        merged[k] = '';
      }
      continue;
    }
    // If older already holds a compact server-side upload URL and newer has a heavy inline data: URL with the same or older timestamp, keep the compact server URL
    if (
      isServerUploadUrl(oldVal) &&
      typeof newVal === 'string' &&
      newVal.startsWith('data:') &&
      newVal.length > 256 &&
      newerTime <= olderTime
    ) {
      merged[k] = oldVal;
    } else if (isGenuineBinaryDataUrl(oldVal) && !isGenuineBinaryDataUrl(newVal)) {
      if (newerTime >= olderTime && k in newer && (newVal === '' || newVal === null) && newer?.deletedDocFields?.[k]) {
        merged[k] = '';
      } else {
        merged[k] = oldVal;
      }
    } else if (
      typeof oldVal === 'string' &&
      oldVal.startsWith('data:') &&
      !isPlaceholderSvgUrl(oldVal) &&
      (!newVal ||
        (typeof newVal === 'string' &&
          (newVal.startsWith('vault://') || isPlaceholderSvgUrl(newVal))))
    ) {
      merged[k] = oldVal;
    } else if (isPlaceholderSvgUrl(merged[k])) {
      merged[k] = '';
    }
  }

  // Keep profilePhotoUrl, avatarUrl, and profilePictureUrl strictly synchronized to the best non-placeholder photo
  const pickValidPhoto = (rec: any): string => {
    for (const c of [rec?.profilePhotoUrl, rec?.profilePictureUrl, rec?.avatarUrl]) {
      if (typeof c === 'string' && c.trim() !== '' && !isPlaceholderSvgUrl(c.trim())) {
        return c.trim();
      }
    }
    return '';
  };
  const newerAvatar = pickValidPhoto(newer);
  const olderAvatar = pickValidPhoto(older);
  const bestAvatar = newerTime >= olderTime ? (newerAvatar || olderAvatar) : (olderAvatar || newerAvatar);
  if (bestAvatar) {
    if ('profilePhotoUrl' in merged || 'profilePictureUrl' in merged || 'avatarUrl' in merged) {
      merged.profilePhotoUrl = bestAvatar;
      merged.profilePictureUrl = bestAvatar;
      merged.avatarUrl = bestAvatar;
    }
  }
  if (older?.documents || newer?.documents) {
    merged.documents = {
      ...(older?.documents && typeof older.documents === 'object' ? older.documents : {}),
      ...(newer?.documents && typeof newer.documents === 'object' ? newer.documents : {}),
    };
  }
  if (older?.documentMeta || newer?.documentMeta) {
    merged.documentMeta = {
      ...(older?.documentMeta && typeof older.documentMeta === 'object' ? older.documentMeta : {}),
      ...(newer?.documentMeta && typeof newer.documentMeta === 'object' ? newer.documentMeta : {}),
    };
  }

  return merged;
};

const SYNC_BLOCKED_MOCK_EMAILS = new Set([
  'tutor03@gmail.com',
  'tutor0@gmail.com',
  'sarah.j@example.com',
  'david.c@example.com',
  'elena.r@example.com',
]);

const getItemEmailIdentity = (item: any): string => {
  if (!item || typeof item !== 'object') return '';
  if (item.jobId || item.parentId || item.tutorId) return '';
  const idStr = String(item.id || '').trim().toLowerCase();
  if (
    idStr.startsWith('req-') ||
    idStr.startsWith('pay-') ||
    idStr.startsWith('app-') ||
    idStr.startsWith('rep-') ||
    idStr.startsWith('inq-')
  ) {
    return '';
  }
  const isTutorOrParentAccount =
    item.specialties !== undefined ||
    item.qualificationTier !== undefined ||
    item.profileStatus !== undefined ||
    item.accreditationStatus !== undefined ||
    item.role === 'tutor' ||
    item.role === 'parent' ||
    item.parentFullName !== undefined;
  if (
    !isTutorOrParentAccount &&
    (item.amount !== undefined ||
      item.totalHours !== undefined ||
      item.teachingHours !== undefined ||
      item.hours !== undefined ||
      item.message !== undefined ||
      item.reason !== undefined)
  ) {
    return '';
  }
  const em = String(item.email || item.parentEmail || item.tutorEmail || '').trim().toLowerCase();
  if (!em || em === 'parent@adortutorial.com' || em === 'tutor@adortutorial.com') return '';
  return em;
};

const isBlockedMockItem = (item: any): boolean => {
  if (!item || typeof item !== 'object') return false;
  const anyEmail = String(item.email || item.parentEmail || item.tutorEmail || '').trim().toLowerCase();
  if (anyEmail && SYNC_BLOCKED_MOCK_EMAILS.has(anyEmail)) return true;
  const idStr = String(item.id || item.tutorId || '').trim().toLowerCase();
  if (idStr === 'tutor03' || idStr === 'tutor0' || idStr === 'tutor03@gmail.com') return true;
  return false;
};

const buildDecollidedId = (baseKey: string, email: string): string => {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) % 8999;
  }
  const suffix = String(1000 + Math.abs(hash)).padStart(4, '0');
  if (/^AT/i.test(baseKey)) return `AT${suffix}`;
  if (/^AP/i.test(baseKey)) return `AP${suffix}`;
  return `${baseKey}-${suffix}`;
};

const mergeArraysById = (
  remoteList: any[],
  localList: any[],
  deletedIds: Record<string, number> = {}
): any[] => {
  const safeRemote = Array.isArray(remoteList) ? remoteList : [];
  const safeLocal = Array.isArray(localList) ? localList : [];
  const map = new Map<string, any>();

  const insertOrMerge = (rawItem: any, isIncomingRemote: boolean) => {
    if (!rawItem || typeof rawItem !== 'object') return;
    if (isBlockedMockItem(rawItem)) return;
    let key = String(
      rawItem.id || rawItem.trashId || rawItem.trash_id || rawItem.commitHash || rawItem.commit_hash || rawItem.email || ''
    ).trim();
    if (!key) return;

    const delAt = deletedIds[key] || 0;
    const itemTime = Number(rawItem.restoredAt || rawItem.updatedAt || 0);
    if (delAt > 0 && itemTime <= delAt) return;

    const incomingEmail = getItemEmailIdentity(rawItem);
    const isSuperAdminRecord =
      key === 'admin-super-1' ||
      String(rawItem.designation || '').toLowerCase() === 'super_admin' ||
      String(rawItem.role || '').toLowerCase() === 'super_admin';

    if (isSuperAdminRecord) {
      key = 'admin-super-1';
    } else if (incomingEmail) {
      // Check if this exact user email already exists in the map under a canonical/de-collided ID
      for (const [existingKey, existingVal] of map.entries()) {
        if (getItemEmailIdentity(existingVal) === incomingEmail) {
          key = existingKey;
          break;
        }
      }
    }

    const prev = map.get(key);
    if (!prev) {
      map.set(key, rawItem.id === key ? rawItem : { ...rawItem, id: key });
      return;
    }

    const prevEmail = getItemEmailIdentity(prev);
    // De-collide if two distinct users (different emails) were assigned the same sequential ID (e.g. AT001 or AP001) on different devices
    if (!isSuperAdminRecord && prevEmail && incomingEmail && prevEmail !== incomingEmail) {
      const newKey = buildDecollidedId(key, incomingEmail);
      const decollidedItem = { ...rawItem, id: newKey };
      map.set(newKey, decollidedItem);
      return;
    }

    const prevTime = Number(prev.updatedAt || 0);
    const incTime = Number(rawItem.updatedAt || 0);
    let mergedItem: any;
    if (isIncomingRemote) {
      if (prevTime > incTime) {
        mergedItem = mergeRecordPreservingDataUrls(rawItem, prev);
      } else {
        mergedItem = mergeRecordPreservingDataUrls(prev, rawItem);
      }
    } else {
      if (incTime >= prevTime) {
        mergedItem = mergeRecordPreservingDataUrls(prev, rawItem);
      } else {
        mergedItem = mergeRecordPreservingDataUrls(rawItem, prev);
      }
    }
    if (mergedItem && mergedItem.id && mergedItem.id !== key) {
      mergedItem = { ...mergedItem, id: key };
    }
    map.set(key, mergedItem);
  };

  for (const item of safeRemote) {
    insertOrMerge(item, true);
  }
  for (const item of safeLocal) {
    insertOrMerge(item, false);
  }

  const getRecordSortTimestamp = (rec: any): number => {
    if (!rec || typeof rec !== 'object') return 0;
    const cAt = Number(rec.createdAt || 0);
    const uAt = Number(rec.updatedAt || 0);
    let sAt = 0;
    if (typeof rec.submittedAt === 'string' && rec.submittedAt) {
      const parsed = Date.parse(rec.submittedAt);
      if (!Number.isNaN(parsed)) sAt = parsed;
    }
    return Math.max(cAt, uAt, sAt);
  };

  return Array.from(map.values()).sort((a, b) => getRecordSortTimestamp(b) - getRecordSortTimestamp(a));
};

class CrossTabSyncManager {
  private channel: BroadcastChannel | null = null;
  private listeners: Set<SyncEventCallback> = new Set();
  private readonly channelName = 'ador_realtime_sync_channel';
  private lastBroadcastHash: Map<string, string> = new Map();
  private lastServerPulledHash: Map<string, string> = new Map();
  private sseSource: EventSource | null = null;
  private pullInFlight = false;
  private pullAbortController: AbortController | null = null;
  private pendingPullRequested = false;
  private hasInitialPullCompleted = false;
  private lastServerRevision = 0;
  private lastPullCompletedAt = 0;
  private readonly clientId = `client-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  private pushDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingPushPayload: Record<string, any> = {};
  private inFlightPushPayload: Record<string, any> = {};
  private deletedIds: Record<string, number> = {};
  private pollIntervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel(this.channelName);
        this.channel.onmessage = (event) => {
          if (event.data && event.data.type === 'STATE_UPDATE') {
            this.notifyListeners(event.data.key, event.data.value);
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel initialization failed, falling back to storage events:', e);
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (event) => {
        if (event.key && event.newValue) {
          try {
            const parsed = JSON.parse(event.key && event.newValue ? event.newValue : 'null');
            if (parsed !== null) {
              this.notifyListeners(event.key, parsed);
            }
          } catch {
            // Ignore non-JSON storage items
          }
        }
      });

      // Immediate uncached revalidation on visibilitychange, window focus, pageshow, and network reconnect
      const handleVisibilityOrFocusRevalidate = () => {
        if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
        this.pullUnifiedStateFromServer(true);
      };
      window.addEventListener('focus', handleVisibilityOrFocusRevalidate);
      window.addEventListener('pageshow', handleVisibilityOrFocusRevalidate);
      window.addEventListener('online', handleVisibilityOrFocusRevalidate);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', handleVisibilityOrFocusRevalidate);
      }

      // Initial uncached fetch on mount/startup
      setTimeout(() => {
        this.pullUnifiedStateFromServer(true);
      }, 0);

      // Lightweight 4-second background cross-device polling interval
      this.pollIntervalId = setInterval(() => {
        if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
        this.pullUnifiedStateFromServer(true);
      }, 4000);

      this.initRealtimeStream();
    }
  }

  private initRealtimeStream() {
    if (typeof window === 'undefined' || typeof EventSource === 'undefined') return;
    try {
      const { sseUrl } = getRestEndpoints();
      this.sseSource = new EventSource(sseUrl);

      this.sseSource.addEventListener('connected', (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data || '{}');
          if (!this.hasInitialPullCompleted || (data.lastUpdated && data.lastUpdated > this.lastServerRevision)) {
            this.pullUnifiedStateFromServer(true);
          }
        } catch {
          this.pullUnifiedStateFromServer(true);
        }
      });

      const handleRemoteMutationEvent = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data || '{}');
          if (data.sourceClientId && data.sourceClientId === this.clientId) {
            return;
          }
          this.pullUnifiedStateFromServer(true);
        } catch {
          this.pullUnifiedStateFromServer(true);
        }
      };

      this.sseSource.addEventListener('state_updated', handleRemoteMutationEvent);
      this.sseSource.addEventListener('USER_REGISTERED', handleRemoteMutationEvent);
      this.sseSource.addEventListener('DESK_STATE_UPDATED', handleRemoteMutationEvent);

      this.sseSource.addEventListener('credentials_updated', () => {
        this.pullUnifiedStateFromServer(true);
      });

      this.sseSource.onerror = () => {
        // EventSource automatically reconnects; 4-second polling also covers WordPress PHP hosts
      };
    } catch {
      // Fallback when SSE is not supported by host
    }
  }

  public isHydrated(): boolean {
    return this.hasInitialPullCompleted;
  }

  public async pullUnifiedStateFromServer(force = false): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    if (!force && this.hasInitialPullCompleted && Date.now() - this.lastPullCompletedAt < 350) {
      return false;
    }
    if (this.pullInFlight) {
      if (force) {
        this.pendingPullRequested = true;
      }
      return false;
    }
    this.pullInFlight = true;
    const isFirstPull = !this.hasInitialPullCompleted;
    const abortController = typeof AbortController !== 'undefined' ? new AbortController() : null;
    this.pullAbortController = abortController;
    try {
      const { restUrl, syncUrl, ajaxUrl, headers } = getRestEndpoints();
      const cb = Date.now();
      const getCandidates: Array<{ url: string; reqHeaders: Record<string, string> }> = [
        {
          url: `${syncUrl}${syncUrl.includes('?') ? '&' : '?'}t=${cb}`,
          reqHeaders: headers,
        },
        {
          url: `${restUrl}state?t=${cb}`,
          reqHeaders: { 'Content-Type': 'application/json' },
        },
      ];
      if (ajaxUrl) {
        getCandidates.push({
          url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_mutation&t=${cb}`,
          reqHeaders: { 'Content-Type': 'application/json' },
        });
        getCandidates.push({
          url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_get_state&t=${cb}`,
          reqHeaders: { 'Content-Type': 'application/json' },
        });
      }
      getCandidates.push({
        url: `/api/state?t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/json' },
      });

      let res: Response | null = null;
      let rawData: any = null;
      for (const cand of getCandidates) {
        if (abortController?.signal.aborted) break;
        const candidateRes = await fetch(cand.url, {
          method: 'GET',
          headers: cand.reqHeaders,
          cache: 'no-store',
          credentials: 'same-origin',
          signal: abortController?.signal,
        }).catch(() => null);
        if (candidateRes && candidateRes.ok) {
          const parsed = await candidateRes.json().catch(() => null);
          if (parsed && typeof parsed === 'object') {
            res = candidateRes;
            rawData = parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data) ? parsed.data : parsed;
            break;
          }
        }
      }
      if (!res || !rawData || abortController?.signal.aborted) return false;

      const data = rawData;
      this.lastPullCompletedAt = Date.now();

      if (data.unchanged === true) {
        return true;
      }

      this.hasInitialPullCompleted = true;
      this.applyAuthoritativeServerState(data, isFirstPull || force);
      return true;
    } catch {
      return false;
    } finally {
      this.pullInFlight = false;
      this.pullAbortController = null;
      if (this.pendingPullRequested) {
        this.pendingPullRequested = false;
        this.pullUnifiedStateFromServer(true);
      }
    }
  }

  private applyAuthoritativeServerState(rawData: any, forceWrite = false): void {
    if (!rawData || typeof rawData !== 'object') return;
    const baseData = rawData.data && typeof rawData.data === 'object' && !Array.isArray(rawData.data) ? rawData.data : rawData;
    const central =
      baseData.centralRecords && typeof baseData.centralRecords === 'object' ? baseData.centralRecords : {};
    const data = { ...central, ...baseData };

    if (typeof data.lastUpdated === 'number') {
      this.lastServerRevision = data.lastUpdated;
    }

    if (data.deletedIds && typeof data.deletedIds === 'object') {
      this.deletedIds = { ...this.deletedIds, ...data.deletedIds };
    }

    // Normalize requests alias -> parentTutorRequests
    if (Array.isArray(data.requests) && !Array.isArray(data.parentTutorRequests)) {
      data.parentTutorRequests = data.requests;
    }

    // 1. Synchronize credentials registry into localStorage so desktop & mobile share the exact same password truth
    if (data.credentials && typeof data.credentials === 'object') {
      for (const [rawEmail, cred] of Object.entries(data.credentials)) {
        const cleanEmail = String(rawEmail || '').trim().toLowerCase();
        const c = cred as any;
        if (cleanEmail && c && typeof c.password === 'string' && c.password.trim()) {
          try {
            localStorage.setItem(`ador_password_${cleanEmail}`, c.password.trim());
            if (c.role) {
              localStorage.setItem(`ador_user_role_${cleanEmail}`, String(c.role));
            }
          } catch {
            // Ignore quota errors
          }
        }
      }
    }

    let anyStorageMutated = false;

    try {
      safeStorage.removeItem('ador_doc_url_overrides');
    } catch {}

    if (Array.isArray(data.parentRegistrations) && !Array.isArray(data.parents)) {
      data.parents = data.parentRegistrations;
    }

    for (const [stateProp, storageKey] of Object.entries(STORAGE_KEY_TO_STATE_PROP).map(([sk, sp]) => [sp, sk])) {
      const remoteList = data[stateProp];
      if (Array.isArray(remoteList)) {
        const currentLocalRaw = safeStorage.getItem(storageKey);

        const filterDeleted = (arr: any[]) =>
          arr.filter((item) => {
            if (!item || typeof item !== 'object') return false;
            if (isBlockedMockItem(item)) return false;
            const key = String(item?.id || item?.trashId || item?.trash_id || item?.commitHash || item?.commit_hash || '').trim();
            const pId = String(item?.parentId || '').trim();
            const delAt = (key && this.deletedIds[key]) || (pId && this.deletedIds[pId]) || 0;
            const itemTime = Number(item?.restoredAt || item?.updatedAt || 0);
            return !(delAt > 0 && itemTime <= delAt);
          });

        const cleanRemote = filterDeleted(remoteList);

        let localArr: any[] = [];
        if (currentLocalRaw) {
          try {
            const parsedLocal = JSON.parse(currentLocalRaw);
            if (Array.isArray(parsedLocal)) {
              localArr = rehydrateVaultPointersInList(filterDeleted(parsedLocal));
            }
          } catch {
            localArr = [];
          }
        }

        const pendingItems = Array.isArray(this.pendingPushPayload[stateProp])
          ? rehydrateVaultPointersInList(filterDeleted(this.pendingPushPayload[stateProp]))
          : [];
        const inFlightItems = Array.isArray(this.inFlightPushPayload[stateProp])
          ? rehydrateVaultPointersInList(filterDeleted(this.inFlightPushPayload[stateProp]))
          : [];
        const combinedLocalAndPending = [...localArr, ...inFlightItems, ...pendingItems];

        const nextList =
          combinedLocalAndPending.length > 0
            ? mergeArraysById(cleanRemote, combinedLocalAndPending, this.deletedIds)
            : mergeArraysById(cleanRemote, [], this.deletedIds);

        // If local storage holds genuine user records that are not yet on the server, push them up automatically
        if (nextList.length > cleanRemote.length) {
          this.queueServerPush(storageKey, nextList);
        }

        const serialized = JSON.stringify(nextList);
        const prevPulled = this.lastServerPulledHash.get(storageKey);
        this.lastServerPulledHash.set(storageKey, serialized);

        if (currentLocalRaw !== serialized || prevPulled !== serialized || forceWrite) {
          this.lastBroadcastHash.set(storageKey, serialized);
          safeStorage.setItem(storageKey, serialized);
          this.notifyListeners(storageKey, nextList);
          anyStorageMutated = true;
          if (storageKey === 'ador_audit_log_revisions' || storageKey === 'ador_soft_trash_vault') {
            window.dispatchEvent(new CustomEvent('ador_audit_updated'));
          }
        }
      }
    }

    if (Array.isArray(data.parents) || Array.isArray(data.tutorRegistrations)) {
      const syncedParentsRaw = safeStorage.getItem('ador_parent_registrations');
      const syncedTutorRegsRaw = safeStorage.getItem('ador_tutor_registrations');
      const syncedParents = syncedParentsRaw ? JSON.parse(syncedParentsRaw) : (Array.isArray(data.parents) ? data.parents : []);
      const syncedTutorRegs = syncedTutorRegsRaw ? JSON.parse(syncedTutorRegsRaw) : (Array.isArray(data.tutorRegistrations) ? data.tutorRegistrations : []);
      const combinedPending = [
        ...(Array.isArray(syncedParents) ? syncedParents.map((p: any) => ({ ...p, role: 'parent' })) : []),
        ...(Array.isArray(syncedTutorRegs) ? syncedTutorRegs.map((t: any) => ({ ...t, role: 'tutor' })) : []),
      ];
      const pendingJson = JSON.stringify(combinedPending);
      if (safeStorage.getItem('ador_pending_registrations_v1') !== pendingJson) {
        safeStorage.setItem('ador_pending_registrations_v1', pendingJson);
        anyStorageMutated = true;
      }
    }

    if (anyStorageMutated) {
      window.dispatchEvent(new Event('ador_storage_updated'));
    }
  }

  private async compactCollectionItemsForServer(items: any[]): Promise<any[]> {
    const rehydrated = rehydrateVaultPointersInList(items);
    return Promise.all(
      rehydrated.map(async (item) => {
        if (!item || typeof item !== 'object') return item;
        let itemCopy: Record<string, any> | null = null;
        for (const field of DOC_URL_FIELDS) {
          const val = item[field];
          if (
            typeof val === 'string' &&
            val.startsWith('data:') &&
            !val.startsWith('data:image/svg+xml') &&
            val.length > 512
          ) {
            if (!itemCopy) itemCopy = { ...item };
            const fileName =
              itemCopy.documentMeta?.[field]?.name ||
              `${itemCopy.id || 'record'}_${field}.${val.startsWith('data:application/pdf') ? 'pdf' : 'jpg'}`;
            const uploadedUrl = await uploadDataUrlToServer(val, fileName);
            if (uploadedUrl && !uploadedUrl.startsWith('blob:')) {
              itemCopy[field] = uploadedUrl;
              if (itemCopy.documents && typeof itemCopy.documents === 'object') {
                itemCopy.documents = { ...itemCopy.documents, [field]: uploadedUrl };
              }
              if (field === 'profilePhotoUrl' || field === 'profilePictureUrl' || field === 'avatarUrl') {
                itemCopy.profilePhotoUrl = uploadedUrl;
                itemCopy.profilePictureUrl = uploadedUrl;
                itemCopy.avatarUrl = uploadedUrl;
              }
            }
          } else if (
            typeof val === 'string' &&
            val &&
            !val.startsWith('data:') &&
            item.documents &&
            typeof item.documents === 'object' &&
            typeof item.documents[field] === 'string' &&
            item.documents[field].startsWith('data:')
          ) {
            if (!itemCopy) itemCopy = { ...item };
            itemCopy.documents = { ...itemCopy.documents, [field]: val };
          }
        }

        const activeRef = itemCopy || item;
        if (activeRef.documents && typeof activeRef.documents === 'object') {
          for (const [docKey, docVal] of Object.entries(activeRef.documents)) {
            if (
              typeof docVal === 'string' &&
              docVal.startsWith('data:') &&
              !docVal.startsWith('data:image/svg+xml') &&
              docVal.length > 512
            ) {
              if (!itemCopy) itemCopy = { ...item };
              const topVal = itemCopy[docKey];
              if (typeof topVal === 'string' && topVal && !topVal.startsWith('data:') && !topVal.startsWith('blob:')) {
                itemCopy.documents = { ...itemCopy.documents, [docKey]: topVal };
              } else {
                const fileName =
                  itemCopy.documentMeta?.[docKey]?.name ||
                  `${itemCopy.id || 'record'}_${docKey}.${docVal.startsWith('data:application/pdf') ? 'pdf' : 'jpg'}`;
                const uploadedUrl = await uploadDataUrlToServer(docVal, fileName);
                if (uploadedUrl && !uploadedUrl.startsWith('blob:')) {
                  itemCopy[docKey] = uploadedUrl;
                  itemCopy.documents = { ...itemCopy.documents, [docKey]: uploadedUrl };
                }
              }
            }
          }
        }

        const metaSource = (itemCopy || item).documentMeta;
        if (metaSource && typeof metaSource === 'object') {
          let metaCloned: Record<string, any> | null = null;
          for (const [mKey, mVal] of Object.entries(metaSource)) {
            if (mVal && typeof mVal === 'object' && 'dataUrl' in (mVal as any)) {
              if (!metaCloned) metaCloned = { ...metaSource };
              const restMeta = { ...(mVal as any) };
              delete restMeta.dataUrl;
              metaCloned[mKey] = restMeta;
            }
          }
          if (metaCloned) {
            if (!itemCopy) itemCopy = { ...item };
            itemCopy.documentMeta = metaCloned;
          }
        }

        return itemCopy || item;
      })
    );
  }

  /**
   * Sends a synchronous POST mutation to the centralized WordPress `/wp-json/adortutorial/v1/sync`,
   * `/wp-admin/admin-ajax.php?action=ador_sync_mutation`, or `/api/state` database endpoint,
   * reads response.status, response.statusText, and response.text(), and immediately hydrates the returned state.
   */
  public async commitStateMutationToServer(payload: Record<string, any>): Promise<any> {
    if (typeof window === 'undefined') {
      throw new Error('Cannot commit database mutation outside of a browser environment.');
    }

    if (this.pushDebounceTimer) {
      clearTimeout(this.pushDebounceTimer);
      this.pushDebounceTimer = null;
    }

    const preparedPayload: Record<string, any> = {
      _clientId: this.clientId,
    };
    for (const [k, v] of Object.entries(payload)) {
      if (Array.isArray(v)) {
        preparedPayload[k] = await this.compactCollectionItemsForServer(v);
      } else {
        preparedPayload[k] = v;
      }
    }

    const { restUrl, syncUrl, ajaxUrl, headers } = getRestEndpoints();
    const cb = Date.now();
    const bodyStr = JSON.stringify(preparedPayload);

    const candidateEndpoints: Array<{ url: string; reqHeaders: Record<string, string>; body: string | URLSearchParams }> = [
      {
        url: `${syncUrl}${syncUrl.includes('?') ? '&' : '?'}t=${cb}`,
        reqHeaders: headers,
        body: bodyStr,
      },
      {
        url: `${restUrl}state?t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/json' },
        body: bodyStr,
      },
      {
        url: `/api/state?t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/json' },
        body: bodyStr,
      },
    ];
    if (ajaxUrl) {
      candidateEndpoints.push({
        url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_mutation&t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/json' },
        body: bodyStr,
      });
      candidateEndpoints.push({
        url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_state&t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/json' },
        body: bodyStr,
      });
      const formParams = new URLSearchParams();
      formParams.set('action', 'ador_sync_mutation');
      formParams.set('payload', bodyStr);
      candidateEndpoints.push({
        url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_mutation&t=${cb}`,
        reqHeaders: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
        body: formParams.toString(),
      });
    }

    let lastHttpFailureMessage = '';
    let lastNetworkFailureMessage = '';

    for (const candidate of candidateEndpoints) {
      try {
        const res = await fetch(candidate.url, {
          method: 'POST',
          headers: candidate.reqHeaders,
          body: candidate.body,
          cache: 'no-store',
          credentials: 'same-origin',
        });

        const status = res.status;
        const statusText = res.statusText || '';
        const rawBodyText = await res.text().catch(() => '');

        let resData: any = null;
        if (rawBodyText) {
          try {
            resData = JSON.parse(rawBodyText);
          } catch {
            resData = null;
          }
        }

        const cleanBodySnippet = rawBodyText
          ? rawBodyText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240)
          : '';

        if (!res.ok) {
          const code = resData?.code || '';
          const serverMsg =
            resData?.message ||
            resData?.error ||
            resData?.data?.message ||
            cleanBodySnippet ||
            statusText ||
            'Request failed';
          const statusLabel = `HTTP ${status}${statusText ? ` ${statusText}` : ''}`;
          const formattedError =
            (status === 401 || status === 403) && (code === 'rest_cookie_invalid_nonce' || /nonce/i.test(serverMsg))
              ? `${statusLabel} (${code || 'Invalid Nonce'} at ${candidate.url}): ${serverMsg}`
              : `${statusLabel} (${candidate.url}): ${serverMsg}`;
          console.error(`[SyncManager] Database save failed -> ${formattedError}`, {
            url: candidate.url,
            status,
            statusText,
            responseBody: rawBodyText.slice(0, 1000),
          });
          lastHttpFailureMessage = formattedError;
          continue;
        }

        const isConfirmed =
          Boolean(resData) &&
          typeof resData === 'object' &&
          (resData.success === true || resData.status === 'synchronized' || resData.data?.success === true);

        if (!isConfirmed) {
          const statusLabel = `HTTP ${status}${statusText ? ` ${statusText}` : ''}`;
          const errDetail =
            resData?.message ||
            resData?.error ||
            resData?.data?.message ||
            (cleanBodySnippet
              ? `${statusLabel} (${candidate.url}): ${cleanBodySnippet}`
              : `${statusLabel} (${candidate.url}): Server did not return a valid JSON save confirmation (success: true).`);
          console.error(`[SyncManager] Unconfirmed response from ${candidate.url}:`, {
            status,
            statusText,
            responseBody: rawBodyText.slice(0, 1000),
          });
          lastHttpFailureMessage = errDetail;
          continue;
        }

        this.hasInitialPullCompleted = true;
        this.applyAuthoritativeServerState(resData, true);
        return resData;
      } catch (err: any) {
        const msg = err?.message || String(err || 'Unknown fetch error');
        console.error(`[SyncManager] Fetch exception for ${candidate.url}:`, err);
        lastNetworkFailureMessage = `Fetch Error (${candidate.url}): ${msg}`;
      }
    }

    throw new Error(
      lastHttpFailureMessage ||
        lastNetworkFailureMessage ||
        'HTTP 500: Unable to reach the backend database endpoint.'
    );
  }

  public async deleteItemOnServer(collectionOrStorageKey: string, id: string): Promise<void> {
    const cleanId = String(id || '').trim();
    if (!cleanId || typeof window === 'undefined') return;
    const stateProp = STORAGE_KEY_TO_STATE_PROP[collectionOrStorageKey] || collectionOrStorageKey;
    const now = Date.now();

    const { deleteItemUrl, ajaxUrl, headers } = getRestEndpoints();
    const body = JSON.stringify({ collection: stateProp, id: cleanId });
    const candidateEndpoints: Array<{ url: string; reqHeaders: Record<string, string> }> = [
      {
        url: `${deleteItemUrl}${deleteItemUrl.includes('?') ? '&' : '?'}t=${now}`,
        reqHeaders: headers,
      },
    ];
    if (ajaxUrl) {
      candidateEndpoints.push({
        url: `${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_admin_delete_item&t=${now}`,
        reqHeaders: { 'Content-Type': 'application/json' },
      });
    }
    if (deleteItemUrl !== '/api/delete-item') {
      candidateEndpoints.push({
        url: `/api/delete-item?t=${now}`,
        reqHeaders: { 'Content-Type': 'application/json' },
      });
    }

    let lastHttpFailure = '';
    let lastNetworkFailure = '';
    let confirmed = false;

    for (const candidate of candidateEndpoints) {
      try {
        const res = await fetch(candidate.url, {
          method: 'POST',
          headers: candidate.reqHeaders,
          body,
          cache: 'no-store',
          credentials: 'same-origin',
        });
        const status = res.status;
        const statusText = res.statusText || '';
        const rawBodyText = await res.text().catch(() => '');
        let resData: any = null;
        if (rawBodyText) {
          try {
            resData = JSON.parse(rawBodyText);
          } catch {
            resData = null;
          }
        }
        if (
          res.ok &&
          resData &&
          (resData.success === true || resData.status === 'deleted' || resData.data?.success === true)
        ) {
          confirmed = true;
          if (typeof resData.lastUpdated === 'number') {
            this.lastServerRevision = resData.lastUpdated;
          }
          break;
        }
        const cleanSnippet = rawBodyText
          ? rawBodyText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240)
          : '';
        lastHttpFailure =
          resData?.message ||
          resData?.error ||
          resData?.data?.message ||
          `HTTP ${status}${statusText ? ` ${statusText}` : ''} (${candidate.url}): ${cleanSnippet || 'Server rejected deletion.'}`;
        console.error(`[SyncManager] Delete failed -> ${lastHttpFailure}`);
      } catch (err: any) {
        lastNetworkFailure = `Fetch Error (${candidate.url}): ${err?.message || 'Unable to reach server'}`;
      }
    }

    if (!confirmed) {
      throw new Error(lastHttpFailure || lastNetworkFailure || 'Unable to delete record from the backend database.');
    }

    this.deletedIds[cleanId] = now;
    if (!this.pendingPushPayload.deletedIds) {
      this.pendingPushPayload.deletedIds = {};
    }
    this.pendingPushPayload.deletedIds[cleanId] = now;
  }

  private async executePendingServerPush(): Promise<void> {
    if (this.pushDebounceTimer) {
      clearTimeout(this.pushDebounceTimer);
      this.pushDebounceTimer = null;
    }
    if (Object.keys(this.pendingPushPayload).length === 0) return;

    const rawPending = { ...this.pendingPushPayload };
    this.inFlightPushPayload = {
      ...this.inFlightPushPayload,
      ...rawPending,
    };
    this.pendingPushPayload = {};
    try {
      const payloadToPush: Record<string, any> = {
        _clientId: this.clientId,
      };
      for (const [k, v] of Object.entries(rawPending)) {
        if (Array.isArray(v)) {
          payloadToPush[k] = await this.compactCollectionItemsForServer(v);
        } else {
          payloadToPush[k] = v;
        }
      }

      const { syncUrl, ajaxUrl, headers } = getRestEndpoints();
      const cb = Date.now();
      const bodyStr = JSON.stringify(payloadToPush);
      let res = await fetch(`${syncUrl}${syncUrl.includes('?') ? '&' : '?'}t=${cb}`, {
        method: 'POST',
        headers,
        body: bodyStr,
        cache: 'no-store',
        credentials: 'same-origin',
      }).catch(() => null);
      if ((!res || !res.ok) && syncUrl !== '/api/state') {
        res = await fetch(`/api/state?t=${cb}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: bodyStr,
          cache: 'no-store',
          credentials: 'same-origin',
        }).catch(() => null);
      }
      if ((!res || !res.ok) && ajaxUrl) {
        res = await fetch(`${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_mutation&t=${cb}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: bodyStr,
          cache: 'no-store',
          credentials: 'same-origin',
        }).catch(() => null);
      }
      if ((!res || !res.ok) && ajaxUrl) {
        res = await fetch(`${ajaxUrl}${ajaxUrl.includes('?') ? '&' : '?'}action=ador_sync_state&t=${cb}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: bodyStr,
          cache: 'no-store',
          credentials: 'same-origin',
        }).catch(() => null);
      }
      if (res && res.ok) {
        try {
          const rawText = await res.text();
          const resData = rawText ? JSON.parse(rawText) : null;
          if (resData && typeof resData === 'object') {
            this.inFlightPushPayload = {};
            this.applyAuthoritativeServerState(resData, false);
          }
        } catch {
          // Ignore JSON parse errors
        }
      }
    } catch {
      // Non-blocking network fallback
    } finally {
      this.inFlightPushPayload = {};
    }
  }

  public async flushNow(): Promise<void> {
    await this.executePendingServerPush();
  }

  private queueServerPush(storageKey: string, value: any) {
    const stateProp = STORAGE_KEY_TO_STATE_PROP[storageKey];
    if (!stateProp || typeof window === 'undefined') return;

    this.pendingPushPayload[stateProp] = Array.isArray(value)
      ? rehydrateVaultPointersInList(value)
      : value;

    if (this.pushDebounceTimer) {
      clearTimeout(this.pushDebounceTimer);
    }

    this.pushDebounceTimer = setTimeout(() => {
      this.executePendingServerPush();
    }, 10);
  }

  public broadcast(key: string, value: any, syncToBackend = true) {
    let serialized = '';
    try {
      serialized = JSON.stringify(value);
      if (this.lastBroadcastHash.get(key) === serialized) {
        return;
      }
      this.lastBroadcastHash.set(key, serialized);
    } catch {
      // Continue if serialization check fails
    }

    // Notify in-tab listeners immediately so React state in App.tsx and active portals stays in lockstep
    this.notifyListeners(key, value);

    if (this.channel) {
      try {
        this.channel.postMessage({
          type: 'STATE_UPDATE',
          key,
          value,
          timestamp: Date.now(),
        });
      } catch {
        // Ignore cloning errors
      }
    }

    // Route every local mutation (any state differing from what was pulled from the server) directly to WordPress
    const differsFromServer = !serialized || serialized !== this.lastServerPulledHash.get(key);
    if (syncToBackend || (this.hasInitialPullCompleted && differsFromServer)) {
      this.queueServerPush(key, value);
    }
  }

  public subscribe(callback: SyncEventCallback): () => void {
    this.listeners.add(callback);
    if (typeof window !== 'undefined' && Date.now() - this.lastPullCompletedAt > 1000) {
      this.pullUnifiedStateFromServer(true);
    }
    return () => {
      this.listeners.delete(callback);
    };
  }

  private pendingNotifications: Map<string, any> = new Map();
  private notifyTimeout: ReturnType<typeof setTimeout> | null = null;

  private notifyListeners(key: string, value: any) {
    try {
      this.lastBroadcastHash.set(key, JSON.stringify(value));
    } catch {
      // Ignore
    }

    this.pendingNotifications.set(key, value);

    if (this.notifyTimeout) {
      clearTimeout(this.notifyTimeout);
    }

    this.notifyTimeout = setTimeout(() => {
      const entries = Array.from(this.pendingNotifications.entries());
      this.pendingNotifications.clear();
      this.notifyTimeout = null;

      const now = Date.now();
      entries.forEach(([k, v]) => {
        this.listeners.forEach((listener) => {
          try {
            listener({ key: k, value: v, timestamp: now });
          } catch (e) {
            console.error('Error in sync listener:', e);
          }
        });
      });
    }, 25);
  }
}

export const syncManager = new CrossTabSyncManager();

/**
 * Persists user credentials to both localStorage and the unified server database
 * so the exact same password works across desktop, mobile, and tablet devices.
 */
export async function syncCredentialsToServer(params: {
  email: string;
  password: string;
  role?: string;
  name?: string;
  previousEmail?: string;
}): Promise<void> {
  const cleanEmail = String(params.email || '').trim().toLowerCase();
  const cleanPass = String(params.password || '').trim();
  const cleanPrev = String(params.previousEmail || '').trim().toLowerCase();
  if (!cleanEmail || !cleanPass) return;

  try {
    if (cleanPrev && cleanPrev !== cleanEmail) {
      localStorage.removeItem(`ador_password_${cleanPrev}`);
      localStorage.removeItem(`ador_user_role_${cleanPrev}`);
    }
    localStorage.setItem(`ador_password_${cleanEmail}`, cleanPass);
    if (params.role) {
      localStorage.setItem(`ador_user_role_${cleanEmail}`, params.role);
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const { credUrl, headers } = getRestEndpoints();
    const body = JSON.stringify({
      email: cleanEmail,
      password: cleanPass,
      role: params.role || 'user',
      name: params.name || '',
      previousEmail: cleanPrev || undefined,
    });
    const useKeepalive = body.length < 60000;
    const res = await fetch(credUrl, { method: 'POST', headers, body, credentials: 'same-origin', keepalive: useKeepalive }).catch(() => null);
    if ((!res || !res.ok) && credUrl !== '/api/auth/credentials') {
      await fetch('/api/auth/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        credentials: 'same-origin',
        keepalive: useKeepalive,
      }).catch(() => null);
    }
  } catch {
    // Offline fallback
  }
}

/**
 * Persists the active authenticated user session with a long-lived token across localStorage,
 * sessionStorage, cookies, and the centralized server session store so browser refreshes never lose session state.
 */
export async function syncSessionToServer(user: any, activeView?: string): Promise<void> {
  if (!user || typeof user !== 'object' || !user.role || user.role === 'guest' || typeof window === 'undefined') {
    return;
  }
  let token = safeStorage.getItem('ador_auth_session_token') || '';
  if (!token) {
    token = `ador-sess-${user.role}-${user.id || 'u'}-${Date.now().toString(36)}`;
    safeStorage.setItem('ador_auth_session_token', token);
  }
  try {
    const { restUrl, headers } = getRestEndpoints();
    const sessionUrl = restUrl ? `${restUrl}session` : '/api/auth/session';
    const body = JSON.stringify({
      token,
      user,
      activeView: activeView || user.role,
    });
    await fetch(sessionUrl, {
      method: 'POST',
      headers,
      body,
      credentials: 'same-origin',
      keepalive: body.length < 60000,
    }).catch(() => null);
  } catch {
    // Non-blocking fallback
  }
}

export async function clearSessionOnServer(): Promise<void> {
  if (typeof window === 'undefined') return;
  const token = safeStorage.getItem('ador_auth_session_token') || '';
  safeStorage.removeItem('ador_auth_session_token');
  try {
    const { restUrl, headers } = getRestEndpoints();
    const sessionUrl = restUrl ? `${restUrl}session` : '/api/auth/session';
    await fetch(sessionUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ token, clear: true }),
      credentials: 'same-origin',
      keepalive: true,
    }).catch(() => null);
  } catch {}
}

/**
 * Fetches the authoritative credential record from the unified server database
 * before verifying sign-in so mobile and desktop never diverge.
 */
export async function fetchServerCredential(email: string): Promise<{
  email: string;
  password: string;
  role: string;
  name?: string;
} | null> {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail) return null;

  try {
    const { credUrl, headers } = getRestEndpoints();
    const cb = Date.now();
    const queryUrl = `${credUrl}${credUrl.includes('?') ? '&' : '?'}email=${encodeURIComponent(cleanEmail)}&_cb=${cb}`;
    let res = await fetch(queryUrl, { method: 'GET', headers, cache: 'no-store', credentials: 'same-origin' }).catch(() => null);
    if ((!res || !res.ok) && credUrl !== '/api/auth/credentials') {
      res = await fetch(`/api/auth/credentials?email=${encodeURIComponent(cleanEmail)}&_cb=${cb}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        credentials: 'same-origin',
      }).catch(() => null);
    }
    if (res && res.ok) {
      const data = await res.json();
      if (data?.credential && typeof data.credential.password === 'string') {
        try {
          localStorage.setItem(`ador_password_${cleanEmail}`, data.credential.password);
          if (data.credential.role) {
            localStorage.setItem(`ador_user_role_${cleanEmail}`, data.credential.role);
          }
        } catch {
          // Ignore
        }
        return data.credential;
      }
    }
  } catch {
    // Offline fallback
  }
  return null;
}
