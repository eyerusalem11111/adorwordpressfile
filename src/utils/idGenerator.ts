import { safeStorage } from './safeStorage';

/**
 * Sequential ID Generator & Normalizer for Jobs, Tutors, and Parents
 * - Jobs: job001, job002, job003, ...
 * - Tutors: AT0001, AT0002, AT0003, ...
 * - Parents: AO0001, AO0002, AO0003, ...
 *
 * Backed by centralized auto-incrementing counters with scan fallback.
 */

const TUTOR_COUNTER_KEY = 'ador_tutor_seq_counter';
const PARENT_COUNTER_KEY = 'ador_parent_seq_counter';
const JOB_COUNTER_KEY = 'ador_job_seq_counter';

/**
 * Sanitizes job titles to fix common typos (e.g. "Tutorinng" -> "Tutoring").
 */
export function sanitizeJobTitle(title: string | undefined | null): string {
  if (!title) return '';
  return String(title)
    .replace(/\bTutorinng\b/gi, (match) =>
      match[0] === 'T' ? 'Tutoring' : 'tutoring'
    )
    .replace(/tutorin+g/gi, (match) =>
      match[0] === 'T' ? 'Tutoring' : 'tutoring'
    )
    .trim();
}

/**
 * Scans existing stored tutors to find the highest sequential integer.
 */
function scanHighestTutorIndex(): number {
  let highest = 0;
  try {
    const rawTutors = safeStorage.getItem('ador_tutors');
    const rawRegs = safeStorage.getItem('ador_tutor_registrations');
    const combined: any[] = [];
    if (rawTutors) {
      const parsed = JSON.parse(rawTutors);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }
    if (rawRegs) {
      const parsed = JSON.parse(rawRegs);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }

    for (const item of combined) {
      if (!item || !item.id) continue;
      const match = String(item.id).match(/^AT[-_]?(\d+)$/i);
      if (match) {
        const val = parseInt(match[1], 10);
        if (!isNaN(val) && val < 10000 && val > highest) highest = val;
      }
    }
  } catch {}
  return highest;
}

/**
 * Scans existing stored parents to find the highest sequential integer.
 */
function scanHighestParentIndex(): number {
  let highest = 0;
  try {
    const rawParents = safeStorage.getItem('ador_parent_registrations');
    const combined: any[] = [];
    if (rawParents) {
      const parsed = JSON.parse(rawParents);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }

    for (const item of combined) {
      if (!item || !item.id) continue;
      const match = String(item.id).match(/^(?:AO|AP)[-_]?(\d+)$/i);
      if (match) {
        const val = parseInt(match[1], 10);
        if (!isNaN(val) && val < 10000 && val > highest) highest = val;
      }
    }
  } catch {}
  return highest;
}

/**
 * Scans existing stored jobs to find the highest sequential integer.
 */
function scanHighestJobIndex(): number {
  let highest = 4; // Initial 4 jobs: job001..job004
  try {
    const rawJobs = safeStorage.getItem('ador_jobs');
    if (rawJobs) {
      const parsed = JSON.parse(rawJobs);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (!item || !item.id) continue;
          const match = String(item.id).match(/^job[-_]?(\d+)$/i);
          if (match) {
            const val = parseInt(match[1], 10);
            if (!isNaN(val) && val < 10000 && val > highest) {
              highest = val > 100 && val < 200 ? val - 100 : val;
            }
          }
        }
      }
    }
  } catch {}
  return highest;
}

/**
 * Generates sequential Tutor ID: AT0001, AT0002, AT0003, ...
 */
export function getNextTutorId(): string {
  let currentCount = 0;
  try {
    const stored = safeStorage.getItem(TUTOR_COUNTER_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) currentCount = parsed;
    }
  } catch {}

  const highestFound = scanHighestTutorIndex();
  const seqNum = Math.max(currentCount, highestFound) + 1;

  try {
    safeStorage.setItem(TUTOR_COUNTER_KEY, String(seqNum));
  } catch {}

  return `AT${String(seqNum).padStart(4, '0')}`;
}

/**
 * Returns deterministic or existing Tutor ID bound strictly to the educator's email address.
 */
export function buildEmailBoundTutorId(email: string | undefined | null): string {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) {
    return getNextTutorId();
  }
  try {
    const rawTutors = safeStorage.getItem('ador_tutors');
    const rawRegs = safeStorage.getItem('ador_tutor_registrations');
    const combined: any[] = [];
    if (rawTutors) {
      const parsed = JSON.parse(rawTutors);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }
    if (rawRegs) {
      const parsed = JSON.parse(rawRegs);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }
    const found = combined.find(item => item && String(item.email || '').trim().toLowerCase() === clean);
    if (found && found.id) {
      return formatShortTutorId(found.id);
    }
  } catch {}
  return getNextTutorId();
}

/**
 * Returns deterministic or existing Parent ID bound strictly to the parent's email address.
 */
export function buildEmailBoundParentId(email: string | undefined | null): string {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) {
    return getNextParentId();
  }
  try {
    const rawParents = safeStorage.getItem('ador_parent_registrations');
    const combined: any[] = [];
    if (rawParents) {
      const parsed = JSON.parse(rawParents);
      if (Array.isArray(parsed)) combined.push(...parsed);
    }
    const found = combined.find(item => item && String(item.email || '').trim().toLowerCase() === clean);
    if (found && found.id) {
      return formatShortParentId(found.id);
    }
  } catch {}
  return getNextParentId();
}

/**
 * Normalizes any Tutor ID into AT0001 format.
 */
export function formatShortTutorId(id: string | undefined | null, fallbackIndex?: number): string {
  if (!id) {
    const seq = (fallbackIndex ?? 0) + 1;
    return `AT${String(seq).padStart(4, '0')}`;
  }
  const clean = String(id).trim();
  const atMatch = clean.match(/^AT[-_]?(\d+)$/i);
  if (atMatch) {
    const rawDigits = atMatch[1];
    const num = parseInt(rawDigits, 10);
    if (!isNaN(num)) {
      return `AT${String(num).padStart(4, '0')}`;
    }
  }
  const legacyMatch = clean.match(/^(?:tutor|tut)[-_]?(\d+)$/i);
  if (legacyMatch) {
    const rawDigits = legacyMatch[1];
    const num = parseInt(rawDigits, 10);
    if (!isNaN(num)) {
      return `AT${String(num).padStart(4, '0')}`;
    }
  }
  const seq = (fallbackIndex ?? 0) + 1;
  return `AT${String(seq).padStart(4, '0')}`;
}

/**
 * Generates sequential Parent ID: AO0001, AO0002, AO0003, ...
 */
export function getNextParentId(): string {
  let currentCount = 0;
  try {
    const stored = safeStorage.getItem(PARENT_COUNTER_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) currentCount = parsed;
    }
  } catch {}

  const highestFound = scanHighestParentIndex();
  const seqNum = Math.max(currentCount, highestFound) + 1;

  try {
    safeStorage.setItem(PARENT_COUNTER_KEY, String(seqNum));
  } catch {}

  return `AO${String(seqNum).padStart(4, '0')}`;
}

/**
 * Normalizes any Parent ID into AO0001 format.
 */
export function formatShortParentId(id: string | undefined | null, fallbackIndex?: number): string {
  if (!id) {
    const seq = (fallbackIndex ?? 0) + 1;
    return `AO${String(seq).padStart(4, '0')}`;
  }
  const clean = String(id).trim();
  const aoMatch = clean.match(/^(?:AO|AP)[-_]?(\d+)$/i);
  if (aoMatch) {
    const rawDigits = aoMatch[1];
    const num = parseInt(rawDigits, 10);
    if (!isNaN(num)) {
      return `AO${String(num).padStart(4, '0')}`;
    }
  }
  const legacyMatch = clean.match(/^parent[-_]?(\d+)$/i);
  if (legacyMatch) {
    const rawDigits = legacyMatch[1];
    const num = parseInt(rawDigits, 10);
    if (!isNaN(num)) {
      return `AO${String(num).padStart(4, '0')}`;
    }
  }
  const seq = (fallbackIndex ?? 0) + 1;
  return `AO${String(seq).padStart(4, '0')}`;
}

/**
 * Generates the next sequential Job ID: job001, job002, job003, ...
 */
export function getNextJobId(existingJobs?: { id: string }[]): string {
  let currentCount = 0;
  try {
    const stored = safeStorage.getItem(JOB_COUNTER_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) currentCount = parsed;
    }
  } catch {}

  let highestInList = 0;
  if (Array.isArray(existingJobs)) {
    for (let i = 0; i < existingJobs.length; i++) {
      const id = String(existingJobs[i]?.id || '');
      const m = id.match(/^job[-_]?(\d+)$/i);
      if (m) {
        const num = parseInt(m[1], 10);
        if (!isNaN(num) && num < 10000) {
          const normalized = num > 100 && num < 200 ? num - 100 : num;
          if (normalized > highestInList) highestInList = normalized;
        }
      }
    }
  }

  const highestFound = Math.max(scanHighestJobIndex(), highestInList, existingJobs ? existingJobs.length : 0);
  const nextNum = Math.max(currentCount, highestFound) + 1;

  try {
    safeStorage.setItem(JOB_COUNTER_KEY, String(nextNum));
  } catch {}

  const padded = String(nextNum).padStart(3, '0');
  return `job${padded}`;
}

/**
 * Normalizes any Job ID (including legacy job-101 or timestamp IDs) into clean sequential format job001, job002, etc.
 */
export function formatShortJobId(id: string | undefined | null, fallbackIndex?: number): string {
  if (!id) {
    return `job${String((fallbackIndex ?? 0) + 1).padStart(3, '0')}`;
  }
  const clean = String(id).trim();
  if (/^job\d{3,4}$/i.test(clean)) {
    return clean.toLowerCase();
  }
  const legacyMatch = clean.match(/^job[-_](\d+)$/i);
  if (legacyMatch) {
    const num = parseInt(legacyMatch[1], 10);
    if (!isNaN(num)) {
      if (num > 100 && num < 200) {
        return `job${String(num - 100).padStart(3, '0')}`;
      }
      if (num < 1000) {
        return `job${String(num).padStart(3, '0')}`;
      }
    }
  }
  if (typeof fallbackIndex === 'number' && fallbackIndex >= 0) {
    return `job${String(fallbackIndex + 1).padStart(3, '0')}`;
  }
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 999;
  }
  return `job${String(Math.max(1, hash)).padStart(3, '0')}`;
}
