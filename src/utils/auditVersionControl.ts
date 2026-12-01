import { safeStorage } from './safeStorage';
import { syncManager } from './syncManager';

export type AuditActionType =
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'RESTORE'
  | 'FILE_REPLACE'
  | 'FILE_DELETE'
  | 'STATUS_CHANGE'
  | 'RECORD_CREATED'
  | 'RECORD_UPDATED'
  | 'PROFILE_MODIFIED'
  | 'ROLE_APPROVED'
  | 'ROLE_DECLINED'
  | 'FILE_UPLOADED'
  | 'FILE_RENAMED'
  | 'FILE_REPLACED'
  | 'FILE_DELETED'
  | 'ITEM_SOFT_TRASHED'
  | 'ITEM_RESTORED'
  | 'SNAPSHOT_ROLLBACK'
  | 'SYSTEM_BACKUP';

export type AuditCollectionKey =
  | 'tutor'
  | 'tutors'
  | 'tutorRegistrations'
  | 'parent'
  | 'parents'
  | 'payment'
  | 'payments'
  | 'job'
  | 'jobs'
  | 'application'
  | 'applications'
  | 'report'
  | 'reports'
  | 'dailyReports'
  | 'payout'
  | 'payouts'
  | 'subAdmins'
  | 'file'
  | 'files'
  | 'system';

export interface AuditRevisionEntry {
  id: string;
  commit_hash: string;
  timestamp: string;
  unix_time: number;
  action_type: string;
  collection: string;
  entity_type: string;
  target_id: string;
  entity_id: string;
  target_label: string;
  entity_label: string;
  summary: string;
  author_id: string;
  author_name: string;
  author_role: string;
  ip_address: string;
  previous_state: any;
  new_state: any;
  is_trashed_item?: boolean;
  restored?: boolean;
  restored_at?: string | null;
}

export interface TrashedRecordItem {
  trash_id: string;
  commit_hash: string;
  deleted_at: string;
  collection: string;
  entity_type: string;
  record_id: string;
  entity_id: string;
  record_label: string;
  entity_label: string;
  deleted_by: string;
  deleted_by_role: string;
  payload: any;
}

const AUDIT_STORAGE_KEY = 'ador_audit_log_revisions';
const TRASH_STORAGE_KEY = 'ador_soft_trash_vault';

function generateCommitHash(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  for (let i = 0, ch; i < seed.length; i++) {
    ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const combined = (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  const randSuffix = Math.random().toString(16).substring(2, 6);
  return (combined + randSuffix).slice(0, 7).toLowerCase();
}

const SEED_AUDIT_ENTRIES: AuditRevisionEntry[] = [];

function normalizeRevisionEntry(entry: any): AuditRevisionEntry {
  const entityType = entry.entity_type || entry.collection || 'system';
  const entityId = entry.entity_id || entry.target_id || 'record';
  const entityLabel = entry.entity_label || entry.target_label || entityId;
  return {
    id: entry.id || `rev-${Date.now()}`,
    commit_hash: entry.commit_hash || '7a9d3f1',
    timestamp: entry.timestamp || new Date().toISOString(),
    unix_time: entry.unix_time || Date.now(),
    action_type: entry.action_type || 'UPDATE',
    collection: entityType,
    entity_type: entityType,
    target_id: entityId,
    entity_id: entityId,
    target_label: entityLabel,
    entity_label: entityLabel,
    summary: entry.summary || '',
    author_id: entry.author_id || 'admin-1',
    author_name: entry.author_name || 'Super Administrator',
    author_role: entry.author_role || 'super_admin',
    ip_address: entry.ip_address || '196.188.240.18',
    previous_state: entry.previous_state ?? null,
    new_state: entry.new_state ?? null,
    is_trashed_item: Boolean(entry.is_trashed_item),
    restored: Boolean(entry.restored || entry.restored_at),
    restored_at: entry.restored_at || null,
  };
}

export function getAuditLogEntries(): AuditRevisionEntry[] {
  try {
    const raw = safeStorage.getItem(AUDIT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .filter(
            (e: any) =>
              e && !['rev-init-101', 'rev-init-102', 'rev-init-103'].includes(String(e.id))
          )
          .map(normalizeRevisionEntry);
      }
    }
  } catch (e) {
    console.warn('Failed to parse audit log:', e);
  }
  return SEED_AUDIT_ENTRIES;
}

export const getAuditRevisionLog = getAuditLogEntries;

export function getTrashedRecords(): TrashedRecordItem[] {
  try {
    const raw = safeStorage.getItem(TRASH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item: any) => ({
          trash_id: item.trash_id || `trash-${Date.now()}`,
          commit_hash: item.commit_hash || '8c1e4a2',
          deleted_at: item.deleted_at || new Date().toISOString(),
          collection: item.collection || item.entity_type || 'tutor',
          entity_type: item.entity_type || item.collection || 'tutor',
          record_id: item.record_id || item.entity_id || '',
          entity_id: item.entity_id || item.record_id || '',
          record_label: item.record_label || item.entity_label || '',
          entity_label: item.entity_label || item.record_label || '',
          deleted_by: item.deleted_by || 'Super Admin',
          deleted_by_role: item.deleted_by_role || 'super_admin',
          payload: item.payload ?? null,
        }));
      }
    }
  } catch (e) {
    console.warn('Failed to parse trash vault:', e);
  }
  return [];
}

export const getTrashVaultItems = getTrashedRecords;

export function recordAuditMutation(params: {
  actionType?: string;
  action_type?: string;
  entityType?: string;
  collection?: string;
  entityId?: string;
  target_id?: string;
  entityLabel?: string;
  target_label?: string;
  summary: string;
  authorId?: string;
  authorName?: string;
  author_name?: string;
  authorRole?: string;
  author_role?: string;
  ip_address?: string;
  previousState?: any;
  previous_state?: any;
  newState?: any;
  new_state?: any;
  add_to_trash?: boolean;
}): AuditRevisionEntry {
  const nowIso = new Date().toISOString();
  const actionType = params.actionType || params.action_type || 'UPDATE';
  const entityType = params.entityType || params.collection || 'system';
  const entityId = params.entityId || params.target_id || `id-${Date.now()}`;
  const entityLabel = params.entityLabel || params.target_label || entityId;
  const authorName = params.authorName || params.author_name || 'Super Administrator';
  const authorRole = params.authorRole || params.author_role || 'super_admin';
  const previousState = params.previousState !== undefined ? params.previousState : (params.previous_state ?? null);
  const newState = params.newState !== undefined ? params.newState : (params.new_state ?? null);
  const shouldTrash = Boolean(params.add_to_trash || actionType === 'DELETE' || actionType === 'FILE_DELETE');

  const commitHash = generateCommitHash(`${entityType}:${entityId}:${nowIso}:${actionType}`);

  const newEntry: AuditRevisionEntry = {
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    commit_hash: commitHash,
    timestamp: nowIso,
    unix_time: Date.now(),
    action_type: actionType,
    collection: entityType,
    entity_type: entityType,
    target_id: entityId,
    entity_id: entityId,
    target_label: entityLabel,
    entity_label: entityLabel,
    summary: params.summary,
    author_id: params.authorId || 'admin-1',
    author_name: authorName,
    author_role: authorRole,
    ip_address: params.ip_address || '196.188.240.18',
    previous_state: previousState,
    new_state: newState,
    is_trashed_item: shouldTrash,
    restored: false,
    restored_at: null,
  };

  const currentLog = getAuditLogEntries();
  const updatedLog = [newEntry, ...currentLog].slice(0, 250);
  safeStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updatedLog));
  syncManager.broadcast(AUDIT_STORAGE_KEY, updatedLog);

  if (shouldTrash && previousState) {
    const currentTrash = getTrashedRecords();
    const trashItem: TrashedRecordItem = {
      trash_id: `trash-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      commit_hash: commitHash,
      deleted_at: nowIso,
      collection: entityType,
      entity_type: entityType,
      record_id: entityId,
      entity_id: entityId,
      record_label: entityLabel,
      entity_label: entityLabel,
      deleted_by: authorName,
      deleted_by_role: authorRole,
      payload: previousState,
    };
    const updatedTrash = [trashItem, ...currentTrash.filter(t => t.entity_id !== entityId)];
    safeStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(updatedTrash));
    syncManager.broadcast(TRASH_STORAGE_KEY, updatedTrash);
  }

  try {
    const wpConfig = (window as any).ADOR_WP_CONFIG;
    if (wpConfig?.restUrl || wpConfig?.nonce) {
      const baseRest = window.location?.origin ? `${window.location.origin}/wp-json/adortutorial/v1/` : String(wpConfig.restUrl || '').replace(/\/?$/, '/');
      fetch(`${baseRest}audit-log`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          ...(wpConfig.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {}),
        },
        body: JSON.stringify(newEntry),
      }).catch(() => {});
    }
  } catch {
    // Non-blocking fallback
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ador_audit_updated'));
  }

  return newEntry;
}

export function removeRecordFromTrashVault(trashIdOrRecordId: string): TrashedRecordItem | null {
  const currentTrash = getTrashedRecords();
  const target = currentTrash.find(
    t => t.trash_id === trashIdOrRecordId || t.record_id === trashIdOrRecordId || t.entity_id === trashIdOrRecordId
  );
  if (!target) return null;
  const remaining = currentTrash.filter(
    t => t.trash_id !== trashIdOrRecordId && t.record_id !== trashIdOrRecordId && t.entity_id !== trashIdOrRecordId
  );
  safeStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(remaining));
  syncManager.broadcast(TRASH_STORAGE_KEY, remaining);
  return target;
}

export function markAuditRevisionRestored(commitHashOrId: string): void {
  const currentLog = getAuditLogEntries();
  const nowIso = new Date().toISOString();
  const updated = currentLog.map(entry =>
    entry.id === commitHashOrId || entry.commit_hash === commitHashOrId
      ? { ...entry, restored: true, restored_at: nowIso }
      : entry
  );
  safeStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updated));
  syncManager.broadcast(AUDIT_STORAGE_KEY, updated);

  try {
    const wpConfig = (window as any).ADOR_WP_CONFIG;
    if (wpConfig?.restUrl || wpConfig?.nonce) {
      const baseRest = window.location?.origin ? `${window.location.origin}/wp-json/adortutorial/v1/` : String(wpConfig.restUrl || '').replace(/\/?$/, '/');
      fetch(`${baseRest}restore`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          ...(wpConfig.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {}),
        },
        body: JSON.stringify({ commit_hash: commitHashOrId }),
      }).catch(() => {});
    }
  } catch {
    // Non-blocking
  }
}

export function deleteAuditRevisionPermanently(commitHashOrId: string): void {
  const target = String(commitHashOrId || '').trim();
  if (!target) return;

  const currentLog = getAuditLogEntries();
  const updatedLog = currentLog.filter(
    (entry) => entry.id !== target && entry.commit_hash !== target
  );
  safeStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updatedLog));
  syncManager.broadcast(AUDIT_STORAGE_KEY, updatedLog);

  const currentTrash = getTrashedRecords();
  const updatedTrash = currentTrash.filter(
    (item) => item.trash_id !== target && item.commit_hash !== target
  );
  safeStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(updatedTrash));
  syncManager.broadcast(TRASH_STORAGE_KEY, updatedTrash);

  try {
    const wpConfig = (window as any).ADOR_WP_CONFIG;
    const baseRest = (wpConfig?.restUrl || wpConfig?.nonce) && window.location?.origin
      ? `${window.location.origin}/wp-json/adortutorial/v1/`
      : wpConfig?.restUrl
        ? String(wpConfig.restUrl).replace(/\/?$/, '/')
        : '';
    const url = baseRest ? `${baseRest}delete-audit` : '/api/delete-audit';
    fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(wpConfig?.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {}),
      },
      body: JSON.stringify({ id: target, commit_hash: target, trash_id: target }),
    }).catch(() => {});
  } catch {
    // Non-blocking
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ador_audit_updated'));
  }
}

export function deleteTrashItemPermanently(trashIdOrCommitHash: string): void {
  const target = String(trashIdOrCommitHash || '').trim();
  if (!target) return;

  const currentTrash = getTrashedRecords();
  const matchedTrash = currentTrash.find(
    (item) =>
      item.trash_id === target ||
      item.commit_hash === target ||
      item.record_id === target ||
      item.entity_id === target
  );
  const updatedTrash = currentTrash.filter(
    (item) =>
      item.trash_id !== target &&
      item.commit_hash !== target &&
      item.record_id !== target &&
      item.entity_id !== target
  );
  safeStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(updatedTrash));
  syncManager.broadcast(TRASH_STORAGE_KEY, updatedTrash);

  // Also remove any associated soft-trash audit revision commit so it cannot resurrect
  const currentLog = getAuditLogEntries();
  const updatedLog = currentLog.filter(
    (entry) =>
      entry.id !== target &&
      entry.commit_hash !== target &&
      (!matchedTrash || entry.commit_hash !== matchedTrash.commit_hash)
  );
  safeStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updatedLog));
  syncManager.broadcast(AUDIT_STORAGE_KEY, updatedLog);

  try {
    const wpConfig = (window as any).ADOR_WP_CONFIG;
    const baseRest = (wpConfig?.restUrl || wpConfig?.nonce) && window.location?.origin
      ? `${window.location.origin}/wp-json/adortutorial/v1/`
      : wpConfig?.restUrl
        ? String(wpConfig.restUrl).replace(/\/?$/, '/')
        : '';
    const url = baseRest ? `${baseRest}delete-audit` : '/api/delete-audit';
    fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(wpConfig?.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {}),
      },
      body: JSON.stringify({
        trash_id: target,
        commit_hash: matchedTrash?.commit_hash || target,
        id: matchedTrash?.entity_id || target,
      }),
    }).catch(() => {});
  } catch {
    // Non-blocking
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ador_audit_updated'));
  }
}

export async function syncAuditLogFromWordPress(): Promise<AuditRevisionEntry[] | null> {
  try {
    const wpConfig = (window as any).ADOR_WP_CONFIG;
    if (!wpConfig?.restUrl && !wpConfig?.nonce) return null;
    const baseRest = window.location?.origin ? `${window.location.origin}/wp-json/adortutorial/v1/` : String(wpConfig.restUrl || '').replace(/\/?$/, '/');
    const res = await fetch(`${baseRest}audit-log`, {
      credentials: 'same-origin',
      headers: wpConfig.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {},
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && Array.isArray(data.revisions)) {
      const normalized = data.revisions.map(normalizeRevisionEntry);
      safeStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }
  } catch {
    // Offline or standalone preview mode
  }
  return null;
}
