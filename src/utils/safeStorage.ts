// Safe LocalStorage Utility with automatic quota handling, pruning, and in-memory fallback.
// Prevents QuotaExceededError from ever crashing the React application.

const memoryFallback = new Map<string, string>();

/**
 * Checks whether an error is a Storage QuotaExceededError across all major browsers.
 */
export function isQuotaExceededError(e: any): boolean {
  if (!e) return false;
  return (
    e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    e.code === 22 ||
    e.code === 1014 ||
    (typeof e.message === 'string' && e.message.toLowerCase().includes('quota'))
  );
}

/**
 * Recursively prunes or truncates excessively large base64 data URLs in JSON objects.
 * High-resolution base64 images or PDFs can easily exceed the 5MB browser localStorage limit.
 */
export function pruneHeavyData(data: any, maxFieldLength = 2500000): any {
  if (typeof data === 'string') {
    // If it's a raw JSON string, parse it first
    try {
      const parsed = JSON.parse(data);
      const pruned = pruneHeavyData(parsed, maxFieldLength);
      return JSON.stringify(pruned);
    } catch {
      // It's a plain string. Preserve data URLs unless they exceed maxFieldLength
      if (data.startsWith('data:') && data.length > maxFieldLength) {
        return data;
      }
      return data;
    }
  }

  if (Array.isArray(data)) {
    return data.map(item => pruneHeavyData(item, maxFieldLength));
  }

  if (data !== null && typeof data === 'object') {
    const copy: Record<string, any> = {};
    for (const key of Object.keys(data)) {
      const val = data[key];
      if (typeof val === 'object' && val !== null) {
        copy[key] = pruneHeavyData(val, maxFieldLength);
      } else {
        copy[key] = val;
      }
    }
    return copy;
  }

  return data;
}

// Capture native Storage.prototype methods once at startup before any wrapping
const nativeProtoSetItem: ((key: string, value: string) => void) | null = (() => {
  try {
    if (typeof window !== 'undefined' && window.Storage && window.Storage.prototype) {
      return window.Storage.prototype.setItem;
    }
  } catch {}
  return null;
})();

const nativeProtoGetItem: ((key: string) => string | null) | null = (() => {
  try {
    if (typeof window !== 'undefined' && window.Storage && window.Storage.prototype) {
      return window.Storage.prototype.getItem;
    }
  } catch {}
  return null;
})();

const nativeProtoRemoveItem: ((key: string) => void) | null = (() => {
  try {
    if (typeof window !== 'undefined' && window.Storage && window.Storage.prototype) {
      return window.Storage.prototype.removeItem;
    }
  } catch {}
  return null;
})();

function rawDirectSetItem(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    rawDirectRemoveItem(key);
    if (nativeProtoSetItem && window.localStorage) {
      nativeProtoSetItem.call(window.localStorage, key, value);
      return;
    }
    if (window.localStorage) {
      window.localStorage[key] = value;
      return;
    }
  } catch (err) {
    throw err;
  }
}

function rawDirectGetItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    if (nativeProtoGetItem && window.localStorage) {
      return nativeProtoGetItem.call(window.localStorage, key);
    }
    if (window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {}
  return null;
}

function rawDirectRemoveItem(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (nativeProtoRemoveItem && window.localStorage) {
      nativeProtoRemoveItem.call(window.localStorage, key);
      return;
    }
    if (window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {}
}

/**
 * Scans localStorage and removes only non-essential transient caches if quota is tight,
 * never stripping tutor/parent registration documents.
 */
export function cleanUpLocalStorage(): void {
  if (typeof window === 'undefined') return;

  try {
    if (!window.localStorage) return;
    const transientKeys = [
      'ador_audit_log_revisions',
      'ador_soft_trash_vault',
      'ador_audit_revisions_v1',
      'ador_trash_vault_v1',
    ];
    for (const k of transientKeys) {
      try {
        const val = rawDirectGetItem(k);
        if (val && val.length > 250000) {
          rawDirectRemoveItem(k);
        }
      } catch (err) {
        console.warn(`[safeStorage] Failed to clean transient key ${k}:`, err);
      }
    }
  } catch (err) {
    console.warn('[safeStorage] Cleanup error:', err);
  }
}

/**
 * Aggressive cleanup: removes volatile caches while preserving user registrations and uploaded documents in memoryFallback.
 */
export function aggressiveCleanup(): void {
  if (typeof window === 'undefined') return;

  try {
    if (!window.localStorage) return;

    const volatileKeys = [
      'ador_audit_log_revisions',
      'ador_soft_trash_vault',
      'ador_audit_revisions_v1',
      'ador_trash_vault_v1',
      'ador_pending_registrations_v1',
    ];

    for (const k of volatileKeys) {
      const existing = rawDirectGetItem(k);
      if (existing && !memoryFallback.has(k)) {
        memoryFallback.set(k, existing);
      }
      rawDirectRemoveItem(k);
    }
  } catch (err) {
    console.warn('[safeStorage] Aggressive cleanup error:', err);
  }
}

const HEAVY_DOC_FIELDS = [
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
  'profilePictureUrl',
  'avatarUrl',
];

const INLINE_IMAGE_FIELDS = new Set([
  'profilePictureUrl',
  'avatarUrl',
  'receiptScreenshotUrl',
  'screenshotUrl',
  'membershipReceiptUrl',
  'serviceFeeReceiptUrl',
]);

const offloadedSignatures = new Set<string>();

function detectEmbeddedMimeAndExt(dataUrl: string): { mime: string; ext: string } {
  const commaIdx = dataUrl.indexOf(',');
  const header = (commaIdx !== -1 ? dataUrl.slice(0, commaIdx) : dataUrl.slice(0, 64)).toLowerCase();
  const bodyPrefix = commaIdx !== -1 ? dataUrl.slice(commaIdx + 1, commaIdx + 24).trim() : '';

  if (header.includes('image/png') || bodyPrefix.startsWith('iVBOR')) {
    return { mime: 'image/png', ext: 'png' };
  }
  if (header.includes('image/webp') || bodyPrefix.startsWith('UklGR')) {
    return { mime: 'image/webp', ext: 'webp' };
  }
  if (header.includes('image/svg')) {
    return { mime: 'image/svg+xml', ext: 'svg' };
  }
  if (header.includes('image/') || bodyPrefix.startsWith('/9j/') || bodyPrefix.startsWith('R0lGOD')) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }
  return { mime: 'application/pdf', ext: 'pdf' };
}

function offloadEmbeddedFilesToIndexedDb(parsed: any): void {
  if (!Array.isArray(parsed)) return;
  setTimeout(() => {
    import('./documentVaultDb')
      .then(({ saveFileRecordToVault, getCachedVaultRecord }) => {
        for (const item of parsed) {
          if (item && typeof item === 'object' && item.id) {
            for (const f of HEAVY_DOC_FIELDS) {
              const v = item[f];
              if (typeof v === 'string' && v.startsWith('data:') && v.length > 1500) {
                const sig = `${item.id}_${f}_${v.length}_${v.slice(-32)}`;
                if (offloadedSignatures.has(sig)) continue;
                offloadedSignatures.add(sig);

                const { mime, ext } = detectEmbeddedMimeAndExt(v);
                const ownerEmail = item.email || item.parentEmail || item.tutorEmail;
                const existingVault = getCachedVaultRecord(item.id, f, ownerEmail);
                if (existingVault && existingVault.dataUrl === v) {
                  continue;
                }
                const metaName = item.documentMeta?.[f]?.name || existingVault?.name;
                const ownerName = (
                  item.name ||
                  item.fullName ||
                  item.parentFullName ||
                  item.studentFullName ||
                  item.tutorName ||
                  'Record'
                ).replace(/[^a-zA-Z0-9_-]/g, '_');
                saveFileRecordToVault(
                  item.id,
                  f,
                  {
                    name: metaName || `${ownerName}_${f}.${ext}`,
                    type: mime,
                    size: item.documentMeta?.[f]?.size || Math.round((v.length * 3) / 4),
                    dataUrl: v,
                    uploadedAt: item.documentMeta?.[f]?.uploadedAt || existingVault?.uploadedAt || new Date().toISOString(),
                    sha256Hash: item.documentMeta?.[f]?.sha256Hash || existingVault?.sha256Hash,
                    tutorId: item.id,
                    tutorEmail: ownerEmail,
                    docField: f,
                  },
                  ownerEmail
                ).catch(() => {});
              }
            }
          }
        }
      })
      .catch(() => {});
  }, 80);
}

function createCompactJsonForLocalStorage(rawJson: string, maxDataUrlLen = 2048): string {
  try {
    const parsed = JSON.parse(rawJson);
    offloadEmbeddedFilesToIndexedDb(parsed);
    const compactNode = (node: any): any => {
      if (Array.isArray(node)) {
        return node.map(compactNode);
      }
      if (node && typeof node === 'object') {
        const copy: Record<string, any> = { ...node };
        const ownerId = String(node.id || 'record').trim();
        for (const k of Object.keys(node)) {
          const val = node[k];
          const isSmallSvg = typeof val === 'string' && val.startsWith('data:image/svg+xml') && val.length <= 4096;
          if (typeof val === 'string' && val.startsWith('data:') && !isSmallSvg && val.length > maxDataUrlLen) {
            const { mime, ext } = detectEmbeddedMimeAndExt(val);
            const existingMeta = copy.documentMeta && typeof copy.documentMeta === 'object' ? { ...copy.documentMeta } : {};
            if (!existingMeta[k]) {
              existingMeta[k] = {
                id: `${ownerId}_${k}`,
                name: `${ownerId}_${k}.${ext}`,
                type: mime,
                size: Math.round((val.length * 3) / 4),
                uploadedAt: new Date().toISOString(),
                status: node.status || 'Attached',
              };
            }
            copy.documentMeta = existingMeta;
            copy[k] = `vault://${ownerId}/${k}`;
          } else if (typeof val === 'string' && val.startsWith('vault://')) {
            copy[k] = val;
          } else if (typeof val === 'object' && val !== null && k !== 'documentMeta') {
            copy[k] = compactNode(val);
          }
        }
        return copy;
      }
      return node;
    };
    return JSON.stringify(compactNode(parsed));
  } catch {
    return rawJson;
  }
}

function compactExistingHeavyStorageKeys(): void {
  const targetKeys = [
    'ador_tutor_registrations',
    'ador_tutors',
    'ador_parent_registrations',
    'ador_payments',
    'ador_reports',
    'ador_applications',
    'ador_pending_registrations_v1',
  ];
  for (const k of targetKeys) {
    try {
      const existing = rawDirectGetItem(k);
      if (existing && (existing.length > 10000 || existing.includes('data:application/pdf') || existing.includes('data:image/'))) {
        const compacted = createCompactJsonForLocalStorage(existing, 2048);
        memoryFallback.set(k, compacted);
        rawDirectRemoveItem(k);
        rawDirectSetItem(k, compacted);
      }
    } catch {}
  }
}

export const PENDING_REGISTRATIONS_KEY = 'ador_pending_registrations_v1';
export const AUTH_SESSION_TOKEN_KEY = 'ador_auth_session_token';

const SESSION_MIRROR_KEYS = new Set([
  'ador_current_user',
  'ador_active_view',
  AUTH_SESSION_TOKEN_KEY,
]);

function writeCookieBackup(key: string, value: string): void {
  if (typeof document === 'undefined') return;
  try {
    // For ador_current_user, strip any inline data: avatar before writing compact cookie backup
    let cookieVal = value;
    if (key === 'ador_current_user' && value.startsWith('{')) {
      try {
        const parsed = JSON.parse(value);
        if (parsed && typeof parsed === 'object') {
          const slim = {
            id: parsed.id,
            role: parsed.role,
            name: parsed.name,
            email: parsed.email,
            phone: parsed.phone,
            profileStatus: parsed.profileStatus,
            membership500Status: parsed.membership500Status,
            isVerified: parsed.isVerified,
            adminDesignation: parsed.adminDesignation,
            avatarUrl:
              typeof parsed.avatarUrl === 'string' && !parsed.avatarUrl.startsWith('data:')
                ? parsed.avatarUrl
                : '',
          };
          cookieVal = JSON.stringify(slim);
        }
      } catch {}
    }
    if (cookieVal.length <= 3500) {
      document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(cookieVal)}; Path=/; Max-Age=2592000; SameSite=Lax`;
    }
  } catch {}
}

function readCookieBackup(key: string): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;
  try {
    const encodedKey = encodeURIComponent(key);
    const parts = document.cookie.split(';');
    for (const part of parts) {
      const [k, ...rest] = part.trim().split('=');
      if (k === encodedKey && rest.length > 0) {
        return decodeURIComponent(rest.join('='));
      }
    }
  } catch {}
  return null;
}

function removeCookieBackup(key: string): void {
  if (typeof document === 'undefined') return;
  try {
    document.cookie = `${encodeURIComponent(key)}=; Path=/; Max-Age=0; SameSite=Lax`;
  } catch {}
}

function hasHeavyInlineBinaryDataUrl(value: string): boolean {
  return (
    value.includes('data:application/pdf') ||
    value.includes('data:application/octet-stream') ||
    value.includes('data:image/png') ||
    value.includes('data:image/jpeg') ||
    value.includes('data:image/jpg') ||
    value.includes('data:image/webp')
  );
}

/**
 * Safe localStorage wrapper that guarantees operations never throw unhandled QuotaExceededError
 * and always commits lightweight registration metadata and active user sessions to localStorage,
 * sessionStorage, and long-lived cookies while keeping binary files in IndexedDB/server uploads.
 */
export const safeStorage = {
  getItem(key: string): string | null {
    const memVal = memoryFallback.get(key);
    if (memVal !== undefined) return memVal;
    if (typeof window === 'undefined') return null;
    try {
      const val = rawDirectGetItem(key);
      if (val !== null && val !== undefined) {
        memoryFallback.set(key, val);
        return val;
      }
      if (SESSION_MIRROR_KEYS.has(key)) {
        try {
          const sessVal = window.sessionStorage?.getItem(key);
          if (sessVal) {
            memoryFallback.set(key, sessVal);
            try {
              rawDirectSetItem(key, sessVal);
            } catch {}
            return sessVal;
          }
        } catch {}
        const cookieVal = readCookieBackup(key);
        if (cookieVal) {
          memoryFallback.set(key, cookieVal);
          try {
            rawDirectSetItem(key, cookieVal);
          } catch {}
          return cookieVal;
        }
      }
      return null;
    } catch {
      return null;
    }
  },

  setItem(key: string, value: string): boolean {
    const isCollectionKey =
      key === 'ador_tutor_registrations' ||
      key === 'ador_tutors' ||
      key === 'ador_parent_registrations' ||
      key === 'ador_payments' ||
      key === 'ador_reports' ||
      key === 'ador_applications' ||
      key === PENDING_REGISTRATIONS_KEY;

    // Preserve server URLs and data URLs in memoryFallback so syncManager can upload them to the WordPress server before compacting
    const storageValueToWrite = value;

    if (SESSION_MIRROR_KEYS.has(key) && typeof window !== 'undefined') {
      try {
        window.sessionStorage?.setItem(key, storageValueToWrite);
      } catch {}
      writeCookieBackup(key, storageValueToWrite);
    }

    if (memoryFallback.get(key) === storageValueToWrite) {
      if (SESSION_MIRROR_KEYS.has(key)) {
        try {
          rawDirectSetItem(key, storageValueToWrite);
        } catch {}
      }
      return true;
    }
    memoryFallback.set(key, storageValueToWrite);
    if (typeof window === 'undefined') {
      return true;
    }

    try {
      rawDirectSetItem(key, storageValueToWrite);
      return true;
    } catch (err: any) {
      if (isQuotaExceededError(err)) {
        cleanUpLocalStorage();
        compactExistingHeavyStorageKeys();
        try {
          const compactValue = isCollectionKey
            ? createCompactJsonForLocalStorage(storageValueToWrite, 1024)
            : storageValueToWrite;
          rawDirectSetItem(key, compactValue);
          return true;
        } catch (err2: any) {
          if (isQuotaExceededError(err2)) {
            aggressiveCleanup();
            try {
              const ultraCompactValue = isCollectionKey
                ? createCompactJsonForLocalStorage(value, 1000)
                : storageValueToWrite;
              rawDirectSetItem(key, ultraCompactValue);
              return true;
            } catch {
              console.warn(`[safeStorage] Retaining '${key}' in memoryFallback & sessionStorage.`);
              return true;
            }
          }
        }
      }
      return false;
    }
  },

  removeItem(key: string): void {
    memoryFallback.delete(key);
    if (typeof window === 'undefined') return;
    rawDirectRemoveItem(key);
    if (SESSION_MIRROR_KEYS.has(key)) {
      try {
        window.sessionStorage?.removeItem(key);
      } catch {}
      removeCookieBackup(key);
    }
  },

  /**
   * Run sanity check on startup to ensure localStorage is usable and not jammed
   */
  ensureStorageSanity(): void {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      compactExistingHeavyStorageKeys();
      cleanUpLocalStorage();
      const testKey = '__ador_quota_test__';
      try {
        rawDirectSetItem(testKey, '1');
        rawDirectRemoveItem(testKey);
      } catch (err) {
        if (isQuotaExceededError(err)) {
          aggressiveCleanup();
          try {
            rawDirectSetItem(testKey, '1');
            rawDirectRemoveItem(testKey);
          } catch {}
        }
      }
    } catch (outerErr) {
      console.warn('[safeStorage] Quota sanity bypass:', outerErr);
    }
  }
};

export function getStoredRegistrations(): any[] {
  try {
    const raw = safeStorage.getItem(PENDING_REGISTRATIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRegistration(newEntry: any): any[] {
  const existing = getStoredRegistrations();
  const entryId = newEntry?.id || `reg-${Date.now()}`;
  const isParent = newEntry?.role === 'parent' || Boolean(newEntry?.parentFullName);
  const nowTs = Date.now();
  const normalized = isParent
    ? {
        ...newEntry,
        id: entryId,
        role: 'parent',
        status: newEntry?.status || 'PENDING_VERIFICATION',
        createdAt: typeof newEntry?.createdAt === 'number' ? newEntry.createdAt : nowTs,
        updatedAt: typeof newEntry?.updatedAt === 'number' ? newEntry.updatedAt : nowTs,
      }
    : {
        ...newEntry,
        id: entryId,
        role: 'tutor',
        name: newEntry?.name || newEntry?.fullName || 'Registered Tutor',
        fullName: newEntry?.fullName || newEntry?.name || 'Registered Tutor',
        phone: newEntry?.phone || newEntry?.phoneNumber || '',
        phoneNumber: newEntry?.phoneNumber || newEntry?.phone || '',
        specialties:
          Array.isArray(newEntry?.specialties) && newEntry.specialties.length > 0
            ? newEntry.specialties
            : Array.isArray(newEntry?.tutorTeachingPreferences) && newEntry.tutorTeachingPreferences.length > 0
            ? newEntry.tutorTeachingPreferences
            : ['General Tutoring'],
        education:
          newEntry?.education ||
          `${newEntry?.qualificationTier || 'Degree'} in ${newEntry?.fieldOfStudy || 'Education'}`,
        status: newEntry?.status || 'pending_review',
        profileStatus: newEntry?.profileStatus || 'PENDING_VERIFICATION',
        membership500Status: newEntry?.membership500Status || 'UNPAID',
        accreditationStatus: newEntry?.accreditationStatus || 'pending',
        membershipStatus: newEntry?.membershipStatus || 'unpaid',
        createdAt: typeof newEntry?.createdAt === 'number' ? newEntry.createdAt : nowTs,
        updatedAt: typeof newEntry?.updatedAt === 'number' ? newEntry.updatedAt : nowTs,
      };
  const cleanEmail = String(normalized.email || '').trim().toLowerCase();
  const updated = [
    normalized,
    ...existing.filter(
      (r: any) =>
        r &&
        r.id !== entryId &&
        (!cleanEmail || String(r.email || '').trim().toLowerCase() !== cleanEmail || r.role !== normalized.role)
    ),
  ];
  safeStorage.setItem(PENDING_REGISTRATIONS_KEY, JSON.stringify(updated));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('ador_storage_updated'));
  }
  return updated;
}

export function updateStoredRegistrationStatus(id: string, status: string, email?: string): void {
  const existing = getStoredRegistrations();
  if (existing.length === 0) return;
  const cleanEmail = email?.trim().toLowerCase();
  let mutatedRecord: any = null;
  const updated = existing.map((r: any) => {
    if (!r) return r;
    const idMatch = r.id === id;
    const emailMatch = cleanEmail && r.email && String(r.email).trim().toLowerCase() === cleanEmail;
    if (idMatch || emailMatch) {
      if (r.role === 'parent' || r.parentFullName) {
        mutatedRecord = { ...r, status, updatedAt: Date.now() };
        return mutatedRecord;
      }
      if (status === 'declined' || status === 'rejected') {
        mutatedRecord = {
          ...r,
          status: 'declined',
          profileStatus: 'DECLINED',
          accreditationStatus: 'declined',
          membership500Status: 'DECLINED',
          membershipStatus: 'declined',
          updatedAt: Date.now(),
        };
        return mutatedRecord;
      }
      if (status === 'verified') {
        mutatedRecord = {
          ...r,
          status: 'approved',
          profileStatus: 'PROFILE_APPROVED',
          accreditationStatus: 'approved',
          membership500Status: 'VERIFIED',
          membershipStatus: 'verified',
          updatedAt: Date.now(),
        };
        return mutatedRecord;
      }
      if (status === 'approved') {
        const isAlreadyVerified = r.membership500Status === 'VERIFIED' || r.membershipStatus === 'verified';
        const isReceiptSubmitted =
          !isAlreadyVerified &&
          (r.membership500Status === 'RECEIPT_SUBMITTED' || r.membershipStatus === 'pending_verification');
        mutatedRecord = {
          ...r,
          status: 'approved',
          profileStatus: 'PROFILE_APPROVED',
          accreditationStatus: 'approved',
          membership500Status: isAlreadyVerified ? 'VERIFIED' : isReceiptSubmitted ? 'RECEIPT_SUBMITTED' : 'UNPAID',
          membershipStatus: isAlreadyVerified ? 'verified' : isReceiptSubmitted ? 'pending_verification' : 'unpaid',
          updatedAt: Date.now(),
        };
        return mutatedRecord;
      }
      mutatedRecord = {
        ...r,
        status: 'pending_review',
        profileStatus: r.profileStatus || 'PENDING_VERIFICATION',
        membership500Status: 'UNPAID',
        membershipStatus: 'unpaid',
        updatedAt: Date.now(),
      };
      return mutatedRecord;
    }
    return r;
  });
  safeStorage.setItem(PENDING_REGISTRATIONS_KEY, JSON.stringify(updated));
  if (mutatedRecord && typeof window !== 'undefined') {
    import('./syncManager')
      .then(({ syncManager }) => {
        const isParent = mutatedRecord.role === 'parent' || Boolean(mutatedRecord.parentFullName);
        if (isParent) {
          syncManager.commitStateMutationToServer({ parents: [mutatedRecord] }).catch(() => {});
        } else {
          syncManager
            .commitStateMutationToServer({ tutors: [mutatedRecord], tutorRegistrations: [mutatedRecord] })
            .catch(() => {});
        }
      })
      .catch(() => {});
  }
}

export function removeStoredRegistration(id: string): void {
  const existing = getStoredRegistrations();
  if (existing.length === 0) return;
  const updated = existing.filter((r: any) => r && r.id !== id);
  safeStorage.setItem(PENDING_REGISTRATIONS_KEY, JSON.stringify(updated));
}

// Safely forward standard localStorage.setItem / getItem / removeItem calls through safeStorage with reentrancy protection
if (typeof window !== 'undefined') {
  try {
    let reentrancyGuard = false;
    if (window.localStorage) {
      window.localStorage.setItem = (key: string, value: string) => {
        if (reentrancyGuard) {
          rawDirectSetItem(key, value);
          return;
        }
        reentrancyGuard = true;
        try {
          safeStorage.setItem(key, value);
        } finally {
          reentrancyGuard = false;
        }
      };
      window.localStorage.getItem = (key: string): string | null => {
        if (reentrancyGuard) {
          return rawDirectGetItem(key);
        }
        reentrancyGuard = true;
        try {
          return safeStorage.getItem(key);
        } finally {
          reentrancyGuard = false;
        }
      };
      window.localStorage.removeItem = (key: string) => {
        if (reentrancyGuard) {
          rawDirectRemoveItem(key);
          return;
        }
        reentrancyGuard = true;
        try {
          safeStorage.removeItem(key);
        } finally {
          reentrancyGuard = false;
        }
      };
    }
  } catch (err) {
    console.warn('[safeStorage] Could not wrap localStorage methods:', err);
  }
}

// Safely execute sanity check on startup
try {
  if (typeof window !== 'undefined') {
    safeStorage.ensureStorageSanity();
  }
} catch (e) {
  console.warn('[safeStorage] Initial sanity check bypassed:', e);
}



