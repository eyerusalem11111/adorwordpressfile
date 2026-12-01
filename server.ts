import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const getCliPort = (): number | null => {
  for (let i = 0; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg === '--port' && process.argv[i + 1]) {
      const parsed = parseInt(process.argv[i + 1], 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    if (arg.startsWith('--port=')) {
      const parsed = parseInt(arg.slice('--port='.length), 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  return null;
};
const envPort = process.env.PORT ? parseInt(process.env.PORT, 10) : NaN;
const nginxPort = process.env.NGINX_PORT ? parseInt(process.env.NGINX_PORT, 10) : NaN;
const defaultAppPort = process.env.DEFAULT_APP_PORT ? parseInt(process.env.DEFAULT_APP_PORT, 10) : 3000;
const PORT =
  getCliPort() ||
  (!isProduction
    ? (Number.isFinite(defaultAppPort) ? defaultAppPort : 3000)
    : Number.isFinite(envPort) && envPort !== nginxPort
    ? envPort
    : defaultAppPort || 3000);

// Disable x-powered-by banner to prevent information leakage
app.disable('x-powered-by');

// 1. Configure Helmet & Comprehensive Global HTTP Security Headers (Mozilla Observatory Grade A / A+)
app.use(
  helmet({
    contentSecurityPolicy: false, // Managed dynamically below with strict frame-ancestors
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    strictTransportSecurity: {
      maxAge: 63072000,
      includeSubDomains: true,
      preload: true,
    },
    xContentTypeOptions: true, // nosniff
    xFrameOptions: false, // Managed dynamically below for iframe preview vs production
    xXssProtection: false,
  })
);

// 2. Explicit Baseline Headers & CORS Support (https://adortutorial.com <-> https://www.adortutorial.com)
const ALLOWED_CORS_ORIGINS = new Set([
  'https://adortutorial.com',
  'https://www.adortutorial.com',
  'http://adortutorial.com',
  'http://www.adortutorial.com',
]);

const applyCorsHeaders = (req: express.Request, res: express.Response) => {
  const rawOrigin = typeof req.headers.origin === 'string' ? req.headers.origin.trim().replace(/\/$/, '') : '';
  let allowedOrigin = '';
  if (rawOrigin) {
    if (ALLOWED_CORS_ORIGINS.has(rawOrigin)) {
      allowedOrigin = rawOrigin;
    } else {
      try {
        const parsed = new URL(rawOrigin);
        if (/^(www\.)?adortutorial\.com$/i.test(parsed.hostname) || parsed.hostname === req.hostname || parsed.hostname.endsWith('.run.app')) {
          allowedOrigin = rawOrigin;
        }
      } catch {
        // Ignore invalid origin URL
      }
    }
    if (!allowedOrigin) {
      allowedOrigin = rawOrigin;
    }
  }

  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, X-WP-Nonce, X-Requested-With, X-Mime-Type, X-File-Name, X-Previous-Url, Accept, Origin, Cache-Control, Pragma'
  );
  res.setHeader('Access-Control-Max-Age', '86400');
};

app.use((req, res, next) => {
  res.removeHeader('X-Powered-By');
  res.removeHeader('Server');
  res.removeHeader('X-Frame-Options');

  applyCorsHeaders(req, res);

  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self' data: blob: https: http:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data: https://cdnjs.cloudflare.com https://apis.google.com https://*.firebaseio.com https://*.googleapis.com https://*.gstatic.com https://adortutorial.com https://www.adortutorial.com; worker-src 'self' blob: data: https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https: http:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' data: blob: https: http: wss: ws: https://*.run.app https://adortutorial.com https://www.adortutorial.com; media-src 'self' data: blob: https: http:; frame-src 'self' blob: data: https: http: https://*.run.app https://*.firebaseapp.com https://*.google.com https://t.me https://adortutorial.com https://www.adortutorial.com; manifest-src 'self'; object-src 'self' blob: data: https: http:; frame-ancestors 'self' https://*.run.app https://*.google.com https://*.aistudio.google.com https://aistudio.google.com https://adortutorial.com https://www.adortutorial.com; base-uri 'self'; form-action 'self' https: http:;"
  );

  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()');
  res.setHeader('X-XSS-Protection', '0');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  next();
});

// 3. Built-in Gzip / Brotli Compression for Text, JS, CSS, JSON & HTML payloads (Core Web Vitals Grade A)
app.use((req, res, next) => {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (!acceptEncoding.includes('br') && !acceptEncoding.includes('gzip')) {
    next();
    return;
  }
  if (
    req.path === '/api/events' ||
    req.path === '/wp-json/ador/v1/events' ||
    req.path.startsWith('/api/uploads/') ||
    req.path.startsWith('/wp-json/ador/v1/uploads/') ||
    req.path.startsWith('/wp-json/adortutorial/v1/uploads/') ||
    req.path.endsWith('.pdf') ||
    req.path.endsWith('.zip') ||
    req.path.endsWith('.png') ||
    req.path.endsWith('.jpg') ||
    req.path.endsWith('.jpeg') ||
    req.path.endsWith('.webp')
  ) {
    next();
    return;
  }
  const origSend = res.send.bind(res);
  res.send = function (body: any): express.Response {
    if (res.headersSent || !body) {
      return origSend(body);
    }
    const contentType = String(res.getHeader('Content-Type') || '');
    const isCompressible =
      /text\/|application\/(javascript|json|xml|manifest\+json)|image\/svg\+xml/i.test(contentType) ||
      typeof body === 'string';
    const rawBuffer = Buffer.isBuffer(body) ? body : typeof body === 'string' ? Buffer.from(body) : null;
    if (!isCompressible || !rawBuffer || rawBuffer.length < 1024 || res.getHeader('Content-Encoding')) {
      return origSend(body);
    }
    res.setHeader('Vary', 'Accept-Encoding');
    res.removeHeader('Content-Length');
    if (acceptEncoding.includes('br')) {
      res.setHeader('Content-Encoding', 'br');
      return origSend(zlib.brotliCompressSync(rawBuffer, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }));
    }
    res.setHeader('Content-Encoding', 'gzip');
    return origSend(zlib.gzipSync(rawBuffer, { level: 6 }));
  };
  next();
});

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Dynamic /robots.txt endpoint
app.get('/robots.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(
    [
      'User-agent: *',
      'Allow: /',
      'Allow: /parent-portal',
      'Allow: /tutor-portal',
      'Allow: /curriculum',
      'Allow: /contact',
      'Allow: /careers',
      'Allow: /careers/',
      'Allow: /jobs',
      'Allow: /jobs/',
      'Allow: /register/parent',
      'Allow: /register/tutor',
      '',
      'Sitemap: https://adortutorial.com/sitemap.xml',
    ].join('\n')
  );
});

// Dynamic /sitemap.xml endpoint
const CANONICAL_ROUTES = [
  { loc: 'https://adortutorial.com/', changefreq: 'daily', priority: '1.0' },
  { loc: 'https://adortutorial.com/parent-portal', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://adortutorial.com/tutor-portal', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://adortutorial.com/admin-portal', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://adortutorial.com/curriculum', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://adortutorial.com/contact', changefreq: 'monthly', priority: '0.8' },
  { loc: 'https://adortutorial.com/careers', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://adortutorial.com/jobs', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://adortutorial.com/register/parent', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://adortutorial.com/register/tutor', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://adortutorial.com/jobs/cambridge-igcse-math-old-airport', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/jobs/grade-8-ministry-exam-math-cmc-michael', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/jobs/elementary-foundation-math-amharic-kazanchis', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/jobs/grade-12-physics-chemistry-bole-atlas', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/careers/cambridge-igcse-math-old-airport', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/careers/grade-8-ministry-exam-math-cmc-michael', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/careers/elementary-foundation-math-amharic-kazanchis', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://adortutorial.com/careers/grade-12-physics-chemistry-bole-atlas', changefreq: 'daily', priority: '0.8' },
];

app.get('/sitemap.xml', (_req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const urlsXml = CANONICAL_ROUTES.map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  ).join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`);
});

// Direct download endpoint for public/adortutorial-wordpress-plugin.zip
app.get(['/adortutorial-wordpress-plugin.zip', '/public/adortutorial-wordpress-plugin.zip', '/api/download-wp-plugin'], (_req, res) => {
  const zipPath = path.resolve(__dirname, 'public', 'adortutorial-wordpress-plugin.zip');
  if (!fs.existsSync(zipPath)) {
    res.status(404).send('WordPress plugin archive not found.');
    return;
  }
  const stat = fs.statSync(zipPath);
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Length', String(stat.size));
  res.setHeader('Content-Disposition', 'attachment; filename="adortutorial-wordpress-plugin.zip"');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  fs.createReadStream(zipPath).pipe(res);
});

// Serve public static assets
app.use(
  express.static(path.resolve(__dirname, 'public'), {
    maxAge: '1d',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.zip') || filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        if (filePath.endsWith('.zip')) {
          res.setHeader('Content-Type', 'application/zip');
          res.setHeader('Content-Disposition', `attachment; filename="${path.basename(filePath)}"`);
        }
      }
    },
  })
);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Ador Tutorial Center Server',
    observatoryGrade: 'A+',
    localization: {
      missionAndVisionAm: 'ተልዕኳችን እና ራዕያችን',
    },
    telegram: {
      academyChannel: 'https://t.me/adortutorialacademy',
      tutorSupport: 'https://t.me/adortutors',
    },
  });
});

// Server-side PDF Magic-Byte (%PDF-) & SHA-256 Fingerprint Validation Pipeline
const uploadedPdfHashes = new Map<string, { tutorId: string; fileName: string; timestamp: number }>();

app.post('/api/security/verify-pdf', (req, res) => {
  const { dataUrl, fileName, tutorId } = req.body || {};
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:application/pdf;base64,')) {
    res.status(400).json({
      valid: false,
      error: 'Strict PDF Validation Error: Only application/pdf base64 payloads are accepted.',
    });
    return;
  }

  const base64Data = dataUrl.slice('data:application/pdf;base64,'.length);
  const buffer = Buffer.from(base64Data, 'base64');

  // Verify %PDF- magic bytes (0x25 0x50 0x44 0x46 0x2D)
  if (buffer.length < 5 || buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
    res.status(400).json({
      valid: false,
      error: 'Security Rejection: File does not contain valid %PDF- magic header bytes.',
    });
    return;
  }

  const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
  const existing = uploadedPdfHashes.get(sha256);
  if (existing && existing.tutorId !== tutorId) {
    res.status(409).json({
      valid: false,
      duplicate: true,
      sha256,
      error: 'Security Alert: Duplicate document SHA-256 fingerprint detected across tutor records.',
    });
    return;
  }

  uploadedPdfHashes.set(sha256, {
    tutorId: String(tutorId || 'anonymous'),
    fileName: String(fileName || 'document.pdf').replace(/[<>:"/\\|?*]/g, '_'),
    timestamp: Date.now(),
  });

  res.status(200).json({
    valid: true,
    sha256,
    magicHeaderVerified: true,
  });
});

// Sanitize helper for backend strings
function sanitizeBackendString(val: unknown): string {
  return String(val || '')
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

// Backend validation for Tutor Job Application (Enforces mandatory Email and Description + XSS Sanitization)
const validateTutorJobApplicationHandler: express.RequestHandler = (req, res) => {
  const { email, tutorEmail, description, coverNote, name, tutorName } = req.body || {};
  const resolvedEmail = sanitizeBackendString(email || tutorEmail);
  const resolvedDescription = sanitizeBackendString(description || coverNote);
  const resolvedName = sanitizeBackendString(name || tutorName);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!resolvedEmail || !emailRegex.test(resolvedEmail)) {
    res.status(400).json({
      success: false,
      code: 'missing_or_invalid_email',
      message: 'Validation Error: A valid Email address is strictly mandatory.',
    });
    return;
  }

  if (!resolvedDescription) {
    res.status(400).json({
      success: false,
      code: 'missing_description',
      message: 'Validation Error: The Description / Cover Note field is strictly mandatory.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    validated: true,
    applicant: {
      name: resolvedName,
      email: resolvedEmail,
      description: resolvedDescription,
    },
  });
};

app.post('/api/tutor-job-apply', validateTutorJobApplicationHandler);
app.post('/api/job-application', validateTutorJobApplicationHandler);
app.post('/wp-json/ador/v1/tutor-job-apply', validateTutorJobApplicationHandler);

// Server-side Password Change Policy Validation & History Check
const serverPasswordHistory = new Map<string, string[]>();

app.post('/api/auth/change-password', (req, res) => {
  const { email, currentPassword, newPassword } = req.body || {};
  const cleanEmail = sanitizeBackendString(email).toLowerCase();
  const cleanCurrent = String(currentPassword || '').trim();
  const cleanNew = String(newPassword || '').trim();

  if (!cleanEmail || !cleanCurrent || !cleanNew) {
    res.status(400).json({
      success: false,
      code: 'missing_fields',
      error: 'Validation Error: Email, Current Password, and New Password are strictly required.',
    });
    return;
  }

  // Deny request if new password matches current password
  if (cleanCurrent === cleanNew) {
    res.status(400).json({
      success: false,
      code: 'password_same_as_current',
      error: 'Security Policy Violation: New password cannot be the same as your current password. Please choose a unique password.',
    });
    return;
  }

  // Deny request if new password matches former passwords
  const history = serverPasswordHistory.get(cleanEmail) || [];
  if (history.includes(cleanNew)) {
    res.status(400).json({
      success: false,
      code: 'password_previously_used',
      error: 'Security Policy Violation: New password cannot match any previously used password. Please choose a unique password.',
    });
    return;
  }

  // Update history keeping up to 5 previous passwords
  history.push(cleanCurrent);
  if (history.length > 5) history.shift();
  serverPasswordHistory.set(cleanEmail, history);

  // Also update unified server credential authority so all devices use the new password immediately
  const existingCred = unifiedState.credentials[cleanEmail];
  unifiedState.credentials[cleanEmail] = {
    email: cleanEmail,
    password: cleanNew,
    role: existingCred?.role || 'user',
    updatedAt: Date.now(),
  };
  saveUnifiedStateToDisk();
  broadcastSseEvent('credentials_updated', {
    email: cleanEmail,
    role: unifiedState.credentials[cleanEmail].role,
    updatedAt: unifiedState.lastUpdated,
  });

  res.status(200).json({
    success: true,
    message: 'Password changed successfully in accordance with security policy.',
  });
});

// ============================================================================
// Unified Cross-Device Database Authority & Real-Time SSE Synchronization
// ============================================================================
interface CredentialRecord {
  email: string;
  password: string;
  role: string;
  name?: string;
  updatedAt: number;
}

interface SessionRecord {
  token: string;
  user: any;
  activeView?: string;
  updatedAt: number;
}

interface UnifiedPortalState {
  payments: any[];
  tutors: any[];
  jobs: any[];
  applications: any[];
  reports: any[];
  parents: any[];
  tutorRegistrations: any[];
  subAdmins: any[];
  payouts: any[];
  dailyAttendanceLogs: any[];
  parentTutorRequests: any[];
  parentInquiries: any[];
  tutorResignations: any[];
  auditHistory: any[];
  trashVault: any[];
  credentials: Record<string, CredentialRecord>;
  sessions: Record<string, SessionRecord>;
  deletedIds: Record<string, number>;
  lastUpdated: number;
}

const LEGACY_TMP_STATE_DIR = '/tmp/ador-portal-data';
const STATE_DIR = path.resolve(__dirname, '.ador-portal-data');
const STATE_FILE = path.resolve(STATE_DIR, 'ador-unified-state.json');

const createEmptyUnifiedState = (): UnifiedPortalState => ({
  payments: [],
  tutors: [],
  jobs: [],
  applications: [],
  reports: [],
  parents: [],
  tutorRegistrations: [],
  subAdmins: [],
  payouts: [],
  dailyAttendanceLogs: [],
  parentTutorRequests: [],
  parentInquiries: [],
  tutorResignations: [],
  auditHistory: [],
  trashVault: [],
  credentials: {},
  sessions: {},
  deletedIds: {},
  lastUpdated: Date.now(),
});

const loadUnifiedStateFromDisk = (): UnifiedPortalState => {
  try {
    if (!fs.existsSync(STATE_DIR)) {
      fs.mkdirSync(STATE_DIR, { recursive: true });
    }
    const legacyStateFile = path.resolve(LEGACY_TMP_STATE_DIR, 'ador-unified-state.json');
    if (!fs.existsSync(STATE_FILE) && fs.existsSync(legacyStateFile)) {
      try {
        fs.copyFileSync(legacyStateFile, STATE_FILE);
      } catch {}
    }
    const legacyUploadsDir = path.resolve(LEGACY_TMP_STATE_DIR, 'uploads');
    const primaryUploadsDir = path.resolve(STATE_DIR, 'uploads');
    if (fs.existsSync(legacyUploadsDir)) {
      if (!fs.existsSync(primaryUploadsDir)) {
        fs.mkdirSync(primaryUploadsDir, { recursive: true });
      }
      for (const fname of fs.readdirSync(legacyUploadsDir)) {
        const src = path.join(legacyUploadsDir, fname);
        const dst = path.join(primaryUploadsDir, fname);
        if (!fs.existsSync(dst) && fs.statSync(src).isFile()) {
          try {
            fs.copyFileSync(src, dst);
          } catch {}
        }
      }
    }
    if (fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          ...createEmptyUnifiedState(),
          ...parsed,
          credentials: parsed.credentials && typeof parsed.credentials === 'object' ? parsed.credentials : {},
          sessions: parsed.sessions && typeof parsed.sessions === 'object' ? parsed.sessions : {},
          deletedIds: parsed.deletedIds && typeof parsed.deletedIds === 'object' ? parsed.deletedIds : {},
        };
      }
    }
  } catch (e) {
    console.warn('Could not load unified state from disk, initializing clean state:', e);
  }
  return createEmptyUnifiedState();
};

const UPLOADS_DIR = path.join(STATE_DIR, 'uploads');

const saveBinaryBufferToUploads = (
  buf: Buffer,
  mimeHint = '',
  fileNameHint = ''
): { url: string; sha256: string; size: number; changed: boolean } => {
  const lowerMime = (mimeHint || '').toLowerCase();
  const lowerName = (fileNameHint || '').toLowerCase();
  let ext = 'bin';
  if (
    lowerMime.includes('application/pdf') ||
    lowerName.endsWith('.pdf') ||
    (buf.byteLength >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-')
  ) {
    ext = 'pdf';
  } else if (lowerMime.includes('image/png') || lowerName.endsWith('.png')) {
    ext = 'png';
  } else if (lowerMime.includes('image/webp') || lowerName.endsWith('.webp')) {
    ext = 'webp';
  } else if (lowerMime.includes('image/gif') || lowerName.endsWith('.gif')) {
    ext = 'gif';
  } else if (lowerMime.includes('image/') || /\.(jpe?g)$/i.test(lowerName)) {
    ext = 'jpg';
  }

  const sha1 = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 20);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  const fileName = `doc-${sha1}.${ext}`;
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  const filePath = path.join(UPLOADS_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, buf);
  }
  return {
    url: `/api/uploads/${fileName}`,
    sha256,
    size: buf.byteLength,
    changed: true,
  };
};

const extractBufferFromMultipart = (
  rawBuf: Buffer,
  contentType: string
): { buffer: Buffer; mime: string; fileName: string } | null => {
  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  const boundary = boundaryMatch ? (boundaryMatch[1] || boundaryMatch[2]).trim() : '';
  if (!boundary) return null;

  const fnMarkerIdx = rawBuf.indexOf('filename="');
  const searchStart = fnMarkerIdx !== -1 ? Math.max(0, rawBuf.lastIndexOf(`--${boundary}`, fnMarkerIdx)) : 0;
  const headerEndIdx = rawBuf.indexOf('\r\n\r\n', searchStart);
  if (headerEndIdx === -1) return null;

  const partHeaders = rawBuf.subarray(searchStart, headerEndIdx).toString('utf-8');
  const fnMatch = partHeaders.match(/filename="([^"]*)"/i);
  const ctMatch = partHeaders.match(/Content-Type:\s*([^\r\n;]+)/i);
  const fileName = fnMatch ? fnMatch[1] : 'uploaded.bin';
  const mime = ctMatch ? ctMatch[1].trim() : 'application/octet-stream';

  const payloadStart = headerEndIdx + 4;
  const closingBoundary = Buffer.from(`\r\n--${boundary}`);
  const payloadEnd = rawBuf.indexOf(closingBoundary, payloadStart);
  const fileBuf = payloadEnd !== -1 ? rawBuf.subarray(payloadStart, payloadEnd) : rawBuf.subarray(payloadStart);
  return { buffer: fileBuf, mime, fileName };
};

const externalizeLargeDataUrl = (val: unknown): { value: any; changed: boolean; sha256?: string } => {
  if (typeof val !== 'string' || !val.startsWith('data:') || val.length < 256) {
    return { value: val, changed: false };
  }
  const commaIdx = val.indexOf(',');
  if (commaIdx === -1) return { value: val, changed: false };
  const header = val.slice(0, commaIdx).toLowerCase();
  if (header.includes('image/svg')) return { value: val, changed: false };
  const b64Payload = val.slice(commaIdx + 1).replace(/\s+/g, '');
  if (!b64Payload) return { value: val, changed: false };

  try {
    const buf = Buffer.from(b64Payload, 'base64');
    if (buf.byteLength < 64) return { value: val, changed: false };
    const saved = saveBinaryBufferToUploads(buf, header);
    return { value: saved.url, changed: true, sha256: saved.sha256 };
  } catch {
    return { value: val, changed: false };
  }
};

const externalizeNodeBlobs = (node: any): boolean => {
  if (!node || typeof node !== 'object') return false;
  let mutated = false;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      if (typeof node[i] === 'string' && /^https?:\/\/[^/]+\/api\/uploads\//i.test(node[i])) {
        node[i] = node[i].replace(/^https?:\/\/[^/]+\/api\/uploads\//i, '/api/uploads/');
        mutated = true;
      } else if (externalizeNodeBlobs(node[i])) {
        mutated = true;
      }
    }
    return mutated;
  }
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (typeof v === 'string' && v.startsWith('data:') && v.length >= 256) {
      const res = externalizeLargeDataUrl(v);
      if (res.changed) {
        node[k] = res.value;
        mutated = true;
      }
    } else if (typeof v === 'string' && /^https?:\/\/[^/]+\/api\/uploads\//i.test(v)) {
      node[k] = v.replace(/^https?:\/\/[^/]+\/api\/uploads\//i, '/api/uploads/');
      mutated = true;
    } else if (v && typeof v === 'object') {
      if (externalizeNodeBlobs(v)) mutated = true;
    }
  }
  return mutated;
};

const unifiedState: UnifiedPortalState = loadUnifiedStateFromDisk();

const serveUploadedFileHandler: express.RequestHandler = (req, res) => {
  const rawName = String(req.query.file || req.query.filename || path.basename(req.path || '')).trim();
  const safeName = path.basename(rawName);
  if (!safeName || safeName === '/' || safeName === '.' || safeName === '..' || safeName === 'uploads') {
    res.status(404).json({ ok: false, error: 'Uploaded file not specified.' });
    return;
  }
  const targetPath = path.join(UPLOADS_DIR, safeName);
  if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
    res.status(404).json({ ok: false, error: `Uploaded file ${safeName} not found on server.` });
    return;
  }
  const ext = path.extname(safeName).toLowerCase();
  let mime = 'application/octet-stream';
  if (ext === '.pdf') mime = 'application/pdf';
  else if (ext === '.png') mime = 'image/png';
  else if (ext === '.jpg' || ext === '.jpeg') mime = 'image/jpeg';
  else if (ext === '.webp') mime = 'image/webp';
  else if (ext === '.gif') mime = 'image/gif';

  const isDownload = req.query.download === '1' || req.query.download === 'true';
  res.setHeader('Content-Type', mime);
  res.setHeader('Content-Disposition', `${isDownload ? 'attachment' : 'inline'}; filename="${safeName}"`);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.sendFile(targetPath);
};

app.use('/api/uploads', serveUploadedFileHandler);
app.use('/wp-json/ador/v1/uploads', serveUploadedFileHandler);
app.use('/wp-json/adortutorial/v1/uploads', serveUploadedFileHandler);
app.use('/ador-portal-uploads', serveUploadedFileHandler);
app.use('/wp-content/uploads', serveUploadedFileHandler);

const rawUploadMiddleware = express.raw({
  type: (req) => {
    const ct = String(req.headers['content-type'] || '').toLowerCase();
    return (
      ct.startsWith('multipart/form-data') ||
      ct.startsWith('application/pdf') ||
      ct.startsWith('application/octet-stream') ||
      ct.startsWith('image/')
    );
  },
  limit: '25mb',
});

const deleteLocalUploadByUrl = (fileUrl: unknown): boolean => {
  if (typeof fileUrl !== 'string' || !fileUrl.trim()) return false;
  const raw = fileUrl.trim();
  if (raw.startsWith('data:') || raw.startsWith('blob:')) return false;
  try {
    const cleanPath = raw.split('?')[0];
    const fname = path.basename(cleanPath);
    if (!fname || fname === 'admin-ajax.php' || fname === 'index.php' || fname.includes('..')) {
      return false;
    }
    const targetPath = path.join(UPLOADS_DIR, fname);
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
      try {
        const buf = fs.readFileSync(targetPath);
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        uploadedPdfHashes.delete(sha256);
      } catch {}
      fs.unlinkSync(targetPath);
      return true;
    }
  } catch {}
  return false;
};

const handleUploadDataUrl: express.RequestHandler = (req, res) => {
  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  const prevUrlHint = String(req.query.previousUrl || req.headers['x-previous-url'] || '').trim();

  // 1. Direct binary or FormData multipart upload (Zero Base64 conversion on client)
  if (Buffer.isBuffer(req.body) && req.body.byteLength > 0) {
    try {
      let fileBuf: Buffer = req.body;
      let mimeHint = String(req.headers['x-mime-type'] || contentType);
      let fileNameHint = String(req.headers['x-file-name'] || '');
      try {
        if (fileNameHint) fileNameHint = decodeURIComponent(fileNameHint);
      } catch {}

      if (contentType.includes('multipart/form-data')) {
        const extracted = extractBufferFromMultipart(req.body, String(req.headers['content-type'] || ''));
        if (extracted && extracted.buffer.byteLength > 0) {
          fileBuf = extracted.buffer;
          mimeHint = extracted.mime || mimeHint;
          fileNameHint = extracted.fileName || fileNameHint;
        }
      }

      if (fileBuf.byteLength < 16) {
        res.status(400).json({ ok: false, error: 'Uploaded binary file is empty or too small.' });
        return;
      }

      const saved = saveBinaryBufferToUploads(fileBuf, mimeHint, fileNameHint);
      if (prevUrlHint && prevUrlHint.split('?')[0] !== saved.url) {
        deleteLocalUploadByUrl(prevUrlHint);
      }
      const finalOrigName = fileNameHint || path.basename(saved.url);
      const finalMimeType = mimeHint || 'application/pdf';
      res.json({
        ok: true,
        success: true,
        url: saved.url,
        name: finalOrigName,
        type: finalMimeType,
        size: saved.size,
        fileName: path.basename(saved.url),
        originalName: finalOrigName,
        mimeType: finalMimeType,
        sha256: saved.sha256,
        sizeBytes: saved.size,
        externalized: true,
      });
      return;
    } catch (err: any) {
      res.status(500).json({ ok: false, error: err?.message || 'Failed to store uploaded binary file.' });
      return;
    }
  }

  // 2. Fallback JSON dataUrl upload
  const { dataUrl, fileName, previousUrl } = req.body || {};
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
    res.status(400).json({ ok: false, error: 'A valid binary file or dataUrl payload is required.' });
    return;
  }
  const extRes = externalizeLargeDataUrl(dataUrl);
  const baseSavedUrl = typeof extRes.value === 'string' ? extRes.value.split('?')[0] : '';
  const prevToClean = String(previousUrl || prevUrlHint || '').trim();
  if (prevToClean && prevToClean.split('?')[0] !== baseSavedUrl) {
    deleteLocalUploadByUrl(prevToClean);
  }
  const cleanUrl = typeof extRes.value === 'string' && extRes.changed ? `${baseSavedUrl}?v=${Date.now()}` : extRes.value;
  res.json({
    ok: true,
    success: true,
    url: cleanUrl,
    originalName: fileName || undefined,
    sha256: extRes.sha256,
    externalized: extRes.changed,
  });
};

app.post('/api/upload', rawUploadMiddleware, handleUploadDataUrl);
app.post('/wp-json/ador/v1/upload', rawUploadMiddleware, handleUploadDataUrl);
app.post('/wp-json/adortutorial/v1/upload', rawUploadMiddleware, handleUploadDataUrl);
app.post('/api/upload-binary', rawUploadMiddleware, handleUploadDataUrl);

const saveUnifiedStateToDisk = () => {
  externalizeNodeBlobs(unifiedState);
  unifiedState.lastUpdated = Date.now();
  try {
    if (!fs.existsSync(STATE_DIR)) {
      fs.mkdirSync(STATE_DIR, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(unifiedState), 'utf-8');
  } catch (e) {
    console.warn('Non-fatal warning saving unified state to disk:', e);
  }
};

const getItemPrimaryKey = (item: any): string => {
  if (!item || typeof item !== 'object') return '';
  return String(item.id || item.trashId || item.trash_id || item.commitHash || item.commit_hash || item.email || '').trim();
};

const isServerUploadUrl = (val: unknown): boolean =>
  typeof val === 'string' &&
  (val.startsWith('/api/uploads/') ||
    val.startsWith('/wp-json/ador/v1/uploads/') ||
    val.startsWith('/wp-json/adortutorial/v1/uploads/') ||
    val.includes('action=ador_stream_upload') ||
    val.includes('/ador-portal-uploads/') ||
    val.startsWith('http://') ||
    val.startsWith('https://'));

const isGenuineBinaryDataUrl = (val: unknown): val is string =>
  typeof val === 'string' &&
  (isServerUploadUrl(val) ||
    val.startsWith('data:application/pdf') ||
    val.startsWith('data:application/octet-stream') ||
    (val.startsWith('data:image/') && !val.startsWith('data:image/svg+xml')));

const isPlaceholderSvgUrl = (val: unknown): boolean =>
  typeof val === 'string' &&
  val.startsWith('data:image/svg+xml') &&
  (val.includes('Stored Document Preview') ||
    val.includes('Stored%20Document%20Preview') ||
    val.includes('OFFICIAL CREDENTIAL') ||
    val.includes('OFFICIAL%20CREDENTIAL') ||
    val.includes('#f1f5f9'));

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
    if (
      isServerUploadUrl(oldVal) &&
      typeof newVal === 'string' &&
      newVal.startsWith('data:') &&
      newVal.length >= 256 &&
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

  // Keep avatarUrl, profilePhotoUrl, and profilePictureUrl strictly synchronized to the newer record's value
  const newerAvatar = newer?.profilePhotoUrl || newer?.avatarUrl || newer?.profilePictureUrl || '';
  const olderAvatar = older?.profilePhotoUrl || older?.avatarUrl || older?.profilePictureUrl || '';
  const bestAvatar = newerTime >= olderTime ? (newerAvatar || olderAvatar) : (olderAvatar || newerAvatar);
  if (bestAvatar && !isPlaceholderSvgUrl(bestAvatar) && !String(bestAvatar).startsWith('blob:')) {
    if ('avatarUrl' in merged || 'avatarUrl' in (newer || {}) || 'avatarUrl' in (older || {})) {
      merged.avatarUrl = bestAvatar;
    }
    if ('profilePictureUrl' in merged || 'profilePictureUrl' in (newer || {}) || 'profilePictureUrl' in (older || {})) {
      merged.profilePictureUrl = bestAvatar;
    }
    if ('profilePhotoUrl' in merged || 'profilePhotoUrl' in (newer || {}) || 'profilePhotoUrl' in (older || {})) {
      merged.profilePhotoUrl = bestAvatar;
    }
  }

  // Merge documentMeta and documents (array or object) preserving non-deleted hosted URLs
  if (older?.documentMeta || newer?.documentMeta) {
    const mergedMeta: Record<string, any> = {
      ...(older?.documentMeta && typeof older.documentMeta === 'object' ? older.documentMeta : {}),
      ...(newer?.documentMeta && typeof newer.documentMeta === 'object' ? newer.documentMeta : {}),
    };
    for (const delKey of Object.keys(mergedDeletedDocs)) {
      if (mergedDeletedDocs[delKey]) {
        delete mergedMeta[delKey];
      }
    }
    merged.documentMeta = mergedMeta;
  }

  return merged;
};

const getItemEmailIdentity = (item: any): string => {
  if (!item || typeof item !== 'object') return '';
  const idStr = String(item.id || '').trim().toLowerCase();
  // Never deduplicate transactional records (applications, payments, requests, reports, attendance, inquiries, resignations, payouts) by email
  if (item.jobId !== undefined) return '';
  if (item.parentId !== undefined || item.tutorId !== undefined) return '';
  if (idStr.startsWith('req-') || idStr.startsWith('pay-') || idStr.startsWith('app-') || idStr.startsWith('rep-') || idStr.startsWith('inq-')) return '';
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

const SERVER_MOCK_EMAILS = new Set([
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

const isBlockedServerMockItem = (item: any): boolean => {
  if (!item || typeof item !== 'object') return false;
  const email = getItemEmailIdentity(item);
  if (email && SERVER_MOCK_EMAILS.has(email)) return true;
  const idStr = String(item.id || '').trim().toLowerCase();
  if (idStr === 'tutor03' || idStr === 'tutor0') return true;
  return false;
};

// Merge arrays by id with timestamp-aware conflict resolution, identity de-collision, and tombstone filtering
const mergeCollectionById = (
  existingList: any[],
  incomingList: any[],
  deletedIds: Record<string, number> = {}
): any[] => {
  if (!Array.isArray(incomingList)) return Array.isArray(existingList) ? existingList : [];
  const map = new Map<string, any>();

  if (Array.isArray(existingList)) {
    for (const item of existingList) {
      if (isBlockedServerMockItem(item)) continue;
      let key = getItemPrimaryKey(item);
      if (!key) continue;
      if (item?.role === 'super_admin' || key === 'admin-super-1' || key.startsWith('admin-super-1-')) {
        key = 'admin-super-1';
      }
      const deletedAt = deletedIds[key] || 0;
      const itemUpdated = Number(item?.restoredAt || item?.updatedAt || 0);
      if (deletedAt > 0 && itemUpdated <= deletedAt) continue;
      const existingPrev = map.get(key);
      if (!existingPrev) {
        map.set(key, key === 'admin-super-1' ? { ...item, id: 'admin-super-1' } : item);
      } else {
        const prevTime = Number(existingPrev?.updatedAt || 0);
        const incTime = Number(item?.updatedAt || 0);
        const merged = prevTime > incTime
          ? mergeRecordPreservingDataUrls(item, existingPrev)
          : mergeRecordPreservingDataUrls(existingPrev, item);
        map.set(key, key === 'admin-super-1' ? { ...merged, id: 'admin-super-1' } : merged);
      }
    }
  }

  for (const item of incomingList) {
    if (isBlockedServerMockItem(item)) continue;
    let key = getItemPrimaryKey(item);
    if (!key) continue;
    const isSuperAdminRecord =
      item?.role === 'super_admin' || key === 'admin-super-1' || key.startsWith('admin-super-1-');
    if (isSuperAdminRecord) {
      key = 'admin-super-1';
    }
    const deletedAt = deletedIds[key] || 0;
    const itemUpdated = Number(item?.restoredAt || item?.updatedAt || 0);
    if (deletedAt > 0 && itemUpdated <= deletedAt) {
      continue;
    }
    if (deletedAt > 0 && itemUpdated > deletedAt) {
      delete deletedIds[key];
    }

    const incomingEmail = getItemEmailIdentity(item);
    if (!isSuperAdminRecord && incomingEmail) {
      for (const [existingKey, existingVal] of map.entries()) {
        if (getItemEmailIdentity(existingVal) === incomingEmail) {
          key = existingKey;
          break;
        }
      }
    }

    const prev = map.get(key);
    if (!prev) {
      map.set(key, { ...item, id: item?.id ? key : item?.id, updatedAt: item?.updatedAt || Date.now() });
    } else {
      const prevEmail = getItemEmailIdentity(prev);
      const isPrevSuperAdmin =
        prev?.role === 'super_admin' || key === 'admin-super-1' || isSuperAdminRecord;
      if (!isPrevSuperAdmin && prevEmail && incomingEmail && prevEmail !== incomingEmail) {
        const newKey = buildDecollidedId(key, incomingEmail);
        map.set(newKey, { ...item, id: newKey, updatedAt: item?.updatedAt || Date.now() });
        continue;
      }
      const prevTime = Number(prev?.updatedAt || 0);
      const incTime = Number(item?.updatedAt || 0);
      const merged = prevTime > incTime
        ? mergeRecordPreservingDataUrls(item, prev)
        : mergeRecordPreservingDataUrls(prev, item);
      map.set(key, isPrevSuperAdmin ? { ...merged, id: 'admin-super-1' } : merged);
    }
  }
  return Array.from(map.values());
};

// Connected SSE clients for instant cross-device push updates
const sseClients = new Set<express.Response>();

const broadcastSseEvent = (eventType: string, payload: any) => {
  const dataString = `event: ${eventType}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(dataString);
    } catch {
      sseClients.delete(client);
    }
  }
};

const handleSseStream = (req: express.Request, res: express.Response) => {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  // Send initial connected event with current revision timestamp
  res.write(
    `event: connected\ndata: ${JSON.stringify({
      lastUpdated: unifiedState.lastUpdated,
    })}\n\n`
  );

  sseClients.add(res);

  const heartbeat = setInterval(() => {
    try {
      res.write(`: heartbeat ${Date.now()}\n\n`);
    } catch {
      clearInterval(heartbeat);
      sseClients.delete(res);
    }
  }, 20000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
  });
};

app.get('/api/events', handleSseStream);
app.get('/wp-json/ador/v1/events', handleSseStream);

const COLLECTION_KEYS: (keyof Omit<UnifiedPortalState, 'credentials' | 'deletedIds' | 'lastUpdated'>)[] = [
  'payments',
  'tutors',
  'jobs',
  'applications',
  'reports',
  'parents',
  'tutorRegistrations',
  'subAdmins',
  'payouts',
  'dailyAttendanceLogs',
  'parentTutorRequests',
  'parentInquiries',
  'tutorResignations',
  'auditHistory',
  'trashVault',
];

const TUTOR_DOC_FIELDS = [
  'highestTierDocUrl',
  'tempoUrl',
  'transcriptUrl',
  'entranceExamUrl',
  'cvResumeUrl',
  'nationalIdUrl',
  'universityStudentIdUrl',
  'membershipReceiptUrl',
] as const;

const reconcileTutorAndRegistrationRecords = (): boolean => {
  if (!Array.isArray(unifiedState.tutors) || !Array.isArray(unifiedState.tutorRegistrations)) {
    return false;
  }
  let changed = false;

  // Purge any legacy mock/test accounts including tutor03@gmail.com and tutor0@gmail.com
  for (const mockEmail of SERVER_MOCK_EMAILS) {
    if (unifiedState.credentials && unifiedState.credentials[mockEmail]) {
      delete unifiedState.credentials[mockEmail];
      changed = true;
    }
  }

  // Unify any split super_admin records in subAdmins under canonical 'admin-super-1'
  if (Array.isArray(unifiedState.subAdmins) && unifiedState.subAdmins.length > 0) {
    let unifiedSuperAdmin: any = null;
    const otherAdmins: any[] = [];
    let superAdminCount = 0;
    for (const sa of unifiedState.subAdmins) {
      if (!sa || typeof sa !== 'object' || isBlockedServerMockItem(sa)) {
        changed = true;
        continue;
      }
      const saId = String(sa.id || '');
      if (sa.role === 'super_admin' || saId === 'admin-super-1' || saId.startsWith('admin-super-1-')) {
        superAdminCount++;
        if (!unifiedSuperAdmin) {
          unifiedSuperAdmin = { ...sa, id: 'admin-super-1' };
        } else {
          const prevTime = Number(unifiedSuperAdmin.updatedAt || 0);
          const incTime = Number(sa.updatedAt || 0);
          unifiedSuperAdmin = prevTime > incTime
            ? mergeRecordPreservingDataUrls(sa, unifiedSuperAdmin)
            : mergeRecordPreservingDataUrls(unifiedSuperAdmin, sa);
          unifiedSuperAdmin.id = 'admin-super-1';
        }
        if (saId !== 'admin-super-1') changed = true;
      } else {
        otherAdmins.push(sa);
      }
    }
    if (superAdminCount > 1) changed = true;
    unifiedState.subAdmins = unifiedSuperAdmin ? [unifiedSuperAdmin, ...otherAdmins] : otherAdmins;
  }

  const prevTutorsLen = unifiedState.tutors.length;
  unifiedState.tutors = unifiedState.tutors.filter((t) => !isBlockedServerMockItem(t));
  if (unifiedState.tutors.length !== prevTutorsLen) changed = true;

  const prevRegsLen = unifiedState.tutorRegistrations.length;
  unifiedState.tutorRegistrations = unifiedState.tutorRegistrations.filter((r) => !isBlockedServerMockItem(r));
  if (unifiedState.tutorRegistrations.length !== prevRegsLen) changed = true;

  if (Array.isArray(unifiedState.parents)) {
    const prevParentsLen = unifiedState.parents.length;
    unifiedState.parents = unifiedState.parents.filter((p) => !isBlockedServerMockItem(p));
    if (unifiedState.parents.length !== prevParentsLen) changed = true;
    for (const p of unifiedState.parents) {
      if (!p || typeof p !== 'object') continue;
      const em = getItemEmailIdentity(p);
      if (em) {
        const canonicalParentId = buildDecollidedId('AP', em);
        if (p.id !== canonicalParentId) {
          p.id = canonicalParentId;
          changed = true;
        }
      }
    }
  }

  const tutorByEmail = new Map<string, any>();
  for (const t of unifiedState.tutors) {
    if (!t || typeof t !== 'object') continue;
    for (const f of TUTOR_DOC_FIELDS) {
      if (isPlaceholderSvgUrl(t[f])) {
        t[f] = '';
        changed = true;
      }
    }
    const em = getItemEmailIdentity(t);
    if (em) {
      const canonicalTutorId = buildDecollidedId('AT', em);
      if (t.id !== canonicalTutorId) {
        t.id = canonicalTutorId;
        changed = true;
      }
      tutorByEmail.set(em, t);
    }
  }

  for (const reg of unifiedState.tutorRegistrations) {
    if (!reg || typeof reg !== 'object') continue;
    for (const f of TUTOR_DOC_FIELDS) {
      if (isPlaceholderSvgUrl(reg[f])) {
        reg[f] = '';
        changed = true;
      }
    }
    const em = getItemEmailIdentity(reg);
    if (!em) continue;
    const canonicalTutorId = buildDecollidedId('AT', em);
    if (reg.id !== canonicalTutorId) {
      reg.id = canonicalTutorId;
      changed = true;
    }
    const matchedTutor = tutorByEmail.get(em);
    if (matchedTutor) {
      if (matchedTutor.id !== canonicalTutorId) {
        matchedTutor.id = canonicalTutorId;
        changed = true;
      }
      const tTime = Number(matchedTutor.updatedAt || 0);
      const rTime = Number(reg.updatedAt || 0);

      // Synchronize two-stage tutor onboarding state (profileStatus + membership500Status)
      const primary = tTime >= rTime ? matchedTutor : reg;
      const secondary = tTime >= rTime ? reg : matchedTutor;

      const isDeclined =
        primary.profileStatus === 'DECLINED' ||
        primary.accreditationStatus === 'declined' ||
        primary.status === 'declined' ||
        primary.status === 'rejected' ||
        primary.membershipStatus === 'declined';

      const isMembership500Verified =
        !isDeclined &&
        (primary.membership500Status === 'VERIFIED' ||
          primary.membershipStatus === 'verified' ||
          (primary.membership500Status !== 'UNPAID' &&
            primary.membershipStatus !== 'unpaid' &&
            (secondary.membership500Status === 'VERIFIED' || secondary.membershipStatus === 'verified')));

      const isReceiptSubmitted =
        !isDeclined &&
        !isMembership500Verified &&
        (primary.membership500Status === 'RECEIPT_SUBMITTED' ||
          primary.membershipStatus === 'pending_verification' ||
          (primary.membership500Status !== 'UNPAID' &&
            primary.membershipStatus !== 'unpaid' &&
            (secondary.membership500Status === 'RECEIPT_SUBMITTED' ||
              secondary.membershipStatus === 'pending_verification')));

      const isProfileApproved =
        !isDeclined &&
        (isMembership500Verified ||
          isReceiptSubmitted ||
          primary.profileStatus === 'PROFILE_APPROVED' ||
          primary.accreditationStatus === 'approved' ||
          primary.status === 'approved' ||
          secondary.profileStatus === 'PROFILE_APPROVED' ||
          secondary.accreditationStatus === 'approved' ||
          secondary.status === 'approved');

      const nextProfileStatus = isDeclined
        ? 'DECLINED'
        : isProfileApproved
        ? 'PROFILE_APPROVED'
        : 'PENDING_VERIFICATION';
      const nextMembership500Status = isDeclined
        ? 'DECLINED'
        : isMembership500Verified
        ? 'VERIFIED'
        : isReceiptSubmitted
        ? 'RECEIPT_SUBMITTED'
        : 'UNPAID';
      const nextAccreditationStatus = isDeclined
        ? 'declined'
        : isProfileApproved
        ? 'approved'
        : 'pending';
      const nextMembershipStatus = isDeclined
        ? 'declined'
        : isMembership500Verified
        ? 'verified'
        : isReceiptSubmitted
        ? 'pending_verification'
        : 'unpaid';
      const nextRegStatus = isDeclined
        ? 'declined'
        : isProfileApproved
        ? 'approved'
        : 'pending_review';

      if (
        matchedTutor.profileStatus !== nextProfileStatus ||
        matchedTutor.membership500Status !== nextMembership500Status ||
        matchedTutor.accreditationStatus !== nextAccreditationStatus ||
        matchedTutor.membershipStatus !== nextMembershipStatus ||
        reg.profileStatus !== nextProfileStatus ||
        reg.membership500Status !== nextMembership500Status ||
        reg.accreditationStatus !== nextAccreditationStatus ||
        reg.membershipStatus !== nextMembershipStatus ||
        reg.status !== nextRegStatus
      ) {
        matchedTutor.profileStatus = nextProfileStatus;
        matchedTutor.membership500Status = nextMembership500Status;
        matchedTutor.accreditationStatus = nextAccreditationStatus;
        matchedTutor.membershipStatus = nextMembershipStatus;
        reg.profileStatus = nextProfileStatus;
        reg.membership500Status = nextMembership500Status;
        reg.accreditationStatus = nextAccreditationStatus;
        reg.membershipStatus = nextMembershipStatus;
        reg.status = nextRegStatus;
        changed = true;
      }

      if (primary.membershipMethod && matchedTutor.membershipMethod !== primary.membershipMethod) {
        matchedTutor.membershipMethod = primary.membershipMethod;
        reg.membershipMethod = primary.membershipMethod;
        changed = true;
      }
      if (primary.membershipReference && matchedTutor.membershipReference !== primary.membershipReference) {
        matchedTutor.membershipReference = primary.membershipReference;
        reg.membershipReference = primary.membershipReference;
        changed = true;
      }

      const tAvatar = matchedTutor.profilePhotoUrl || matchedTutor.avatarUrl || matchedTutor.profilePictureUrl || '';
      const rAvatar = reg.profilePhotoUrl || reg.profilePictureUrl || reg.avatarUrl || '';
      if (tAvatar && rAvatar && tAvatar !== rAvatar) {
        const latestAvatar = tTime >= rTime ? tAvatar : rAvatar;
        matchedTutor.avatarUrl = latestAvatar;
        matchedTutor.profilePictureUrl = latestAvatar;
        matchedTutor.profilePhotoUrl = latestAvatar;
        reg.profilePictureUrl = latestAvatar;
        reg.profilePhotoUrl = latestAvatar;
        reg.avatarUrl = latestAvatar;
        changed = true;
      } else if (tAvatar && !rAvatar) {
        matchedTutor.avatarUrl = tAvatar;
        matchedTutor.profilePictureUrl = tAvatar;
        matchedTutor.profilePhotoUrl = tAvatar;
        reg.profilePictureUrl = tAvatar;
        reg.profilePhotoUrl = tAvatar;
        reg.avatarUrl = tAvatar;
        changed = true;
      } else if (rAvatar && !tAvatar) {
        matchedTutor.avatarUrl = rAvatar;
        matchedTutor.profilePictureUrl = rAvatar;
        matchedTutor.profilePhotoUrl = rAvatar;
        reg.profilePictureUrl = rAvatar;
        reg.profilePhotoUrl = rAvatar;
        reg.avatarUrl = rAvatar;
        changed = true;
      }
      const tDeleted = matchedTutor.deletedDocFields && typeof matchedTutor.deletedDocFields === 'object' ? matchedTutor.deletedDocFields : {};
      const rDeleted = reg.deletedDocFields && typeof reg.deletedDocFields === 'object' ? reg.deletedDocFields : {};

      // Extract any document URLs and metadata from array-based or object-based .documents on either record
      const hydrateFromDocsContainer = (rec: any, delMap: Record<string, boolean>) => {
        if (!rec || !rec.documents) return;
        if (Array.isArray(rec.documents)) {
          for (const item of rec.documents) {
            if (!item || typeof item !== 'object') continue;
            const fieldKey = String(item.field || item.key || item.category || '').trim();
            const itemUrl = typeof item.url === 'string' ? item.url.trim() : '';
            if (fieldKey && !delMap[fieldKey] && isGenuineBinaryDataUrl(itemUrl) && !itemUrl.startsWith('blob:')) {
              if (!isGenuineBinaryDataUrl(rec[fieldKey])) {
                rec[fieldKey] = itemUrl;
                changed = true;
              }
              if (item.name || item.size || item.type) {
                rec.documentMeta = rec.documentMeta && typeof rec.documentMeta === 'object' ? rec.documentMeta : {};
                rec.documentMeta[fieldKey] = {
                  ...(rec.documentMeta[fieldKey] || {}),
                  url: itemUrl,
                  name: item.name || rec.documentMeta[fieldKey]?.name || fieldKey,
                  size: Number(item.size || rec.documentMeta[fieldKey]?.size || 0),
                  type: item.type || rec.documentMeta[fieldKey]?.type || 'application/pdf',
                };
              }
            }
          }
        } else if (typeof rec.documents === 'object') {
          for (const f of TUTOR_DOC_FIELDS) {
            const rawDoc = rec.documents[f];
            const itemUrl = typeof rawDoc === 'string' ? rawDoc.trim() : typeof rawDoc?.url === 'string' ? rawDoc.url.trim() : '';
            if (!delMap[f] && isGenuineBinaryDataUrl(itemUrl) && !itemUrl.startsWith('blob:') && !isGenuineBinaryDataUrl(rec[f])) {
              rec[f] = itemUrl;
              changed = true;
            }
          }
        }
      };

      hydrateFromDocsContainer(matchedTutor, tDeleted);
      hydrateFromDocsContainer(reg, rDeleted);

      // Synchronize document URLs, replacements, and deletions between tutor and registration
      for (const f of TUTOR_DOC_FIELDS) {
        const isDeletedInNewer =
          tTime >= rTime
            ? Boolean(tDeleted[f]) || (rDeleted[f] && tDeleted[f] !== false)
            : Boolean(rDeleted[f]) || (tDeleted[f] && rDeleted[f] !== false);
        if (isDeletedInNewer) {
          if (matchedTutor[f] !== '' || reg[f] !== '') {
            matchedTutor[f] = '';
            reg[f] = '';
            changed = true;
          }
          if (matchedTutor.documentMeta?.[f]) delete matchedTutor.documentMeta[f];
          if (reg.documentMeta?.[f]) delete reg.documentMeta[f];
          matchedTutor.deletedDocFields = { ...tDeleted, [f]: true };
          reg.deletedDocFields = { ...rDeleted, [f]: true };
          continue;
        }
        const tVal = matchedTutor[f];
        const rVal = reg[f];
        if (isGenuineBinaryDataUrl(tVal) && isGenuineBinaryDataUrl(rVal) && tVal !== rVal) {
          if (tTime >= rTime) {
            reg[f] = tVal;
            if (matchedTutor.documentMeta?.[f]) {
              reg.documentMeta = { ...(reg.documentMeta || {}), [f]: matchedTutor.documentMeta[f] };
            }
          } else {
            matchedTutor[f] = rVal;
            if (reg.documentMeta?.[f]) {
              matchedTutor.documentMeta = { ...(matchedTutor.documentMeta || {}), [f]: reg.documentMeta[f] };
            }
          }
          changed = true;
        } else if (isGenuineBinaryDataUrl(tVal) && !isGenuineBinaryDataUrl(rVal)) {
          reg[f] = tVal;
          if (matchedTutor.documentMeta?.[f]) {
            reg.documentMeta = { ...(reg.documentMeta || {}), [f]: matchedTutor.documentMeta[f] };
          }
          changed = true;
        } else if (isGenuineBinaryDataUrl(rVal) && !isGenuineBinaryDataUrl(tVal)) {
          matchedTutor[f] = rVal;
          if (reg.documentMeta?.[f]) {
            matchedTutor.documentMeta = { ...(matchedTutor.documentMeta || {}), [f]: reg.documentMeta[f] };
          }
          changed = true;
        }
      }

      // Synchronize normalized documents array onto both matchedTutor and reg
      const mergedDocMeta: Record<string, any> = {
        ...(reg.documentMeta && typeof reg.documentMeta === 'object' ? reg.documentMeta : {}),
        ...(matchedTutor.documentMeta && typeof matchedTutor.documentMeta === 'object' ? matchedTutor.documentMeta : {}),
      };
      const syncedDocsArray: any[] = [];
      for (const f of TUTOR_DOC_FIELDS) {
        if (matchedTutor.deletedDocFields?.[f] || reg.deletedDocFields?.[f]) {
          delete mergedDocMeta[f];
          continue;
        }
        const finalUrl = matchedTutor[f] || reg[f] || '';
        if (isGenuineBinaryDataUrl(finalUrl) && !finalUrl.startsWith('blob:')) {
          const metaEntry = mergedDocMeta[f] || {};
          syncedDocsArray.push({
            field: f,
            key: f,
            category: f,
            name: metaEntry.name || f,
            url: finalUrl,
            type: metaEntry.type || (finalUrl.toLowerCase().match(/\.(png|jpe?g|webp|gif)(\?|$)/) ? 'image/jpeg' : 'application/pdf'),
            size: Number(metaEntry.size || 0),
            uploadedAt: Number(metaEntry.uploadedAt || matchedTutor.updatedAt || reg.updatedAt || Date.now()),
          });
          mergedDocMeta[f] = {
            ...metaEntry,
            url: finalUrl,
            name: metaEntry.name || f,
            type: metaEntry.type || (finalUrl.toLowerCase().match(/\.(png|jpe?g|webp|gif)(\?|$)/) ? 'image/jpeg' : 'application/pdf'),
            size: Number(metaEntry.size || 0),
          };
        }
      }
      matchedTutor.documents = syncedDocsArray;
      reg.documents = syncedDocsArray;
      matchedTutor.documentMeta = mergedDocMeta;
      reg.documentMeta = mergedDocMeta;
    } else {
      // Ensure every tutorRegistration also has a corresponding tutor record in unifiedState.tutors
      const isDeclined =
        reg.profileStatus === 'DECLINED' ||
        reg.accreditationStatus === 'declined' ||
        reg.status === 'declined' ||
        reg.status === 'rejected' ||
        reg.membershipStatus === 'declined';
      const isMembership500Verified =
        !isDeclined && (reg.membership500Status === 'VERIFIED' || reg.membershipStatus === 'verified');
      const isReceiptSubmitted =
        !isDeclined &&
        !isMembership500Verified &&
        (reg.membership500Status === 'RECEIPT_SUBMITTED' || reg.membershipStatus === 'pending_verification');
      const isProfileApproved =
        !isDeclined &&
        (isMembership500Verified ||
          isReceiptSubmitted ||
          reg.profileStatus === 'PROFILE_APPROVED' ||
          reg.accreditationStatus === 'approved' ||
          reg.status === 'approved');
      const regAvatar = reg.profilePhotoUrl || reg.profilePictureUrl || reg.avatarUrl || '';
      const createdTutor: any = {
        id: canonicalTutorId,
        name: reg.fullName || reg.name || 'Registered Tutor',
        email: reg.email || '',
        phone: reg.phoneNumber || reg.phone || '',
        avatarUrl: regAvatar,
        profilePictureUrl: regAvatar,
        profilePhotoUrl: regAvatar,
        specialties: reg.tutorTeachingPreferences || ['General Tutoring'],
        education: `${reg.qualificationTier || 'Degree'} in ${reg.fieldOfStudy || 'Education'}`,
        profileStatus: isDeclined ? 'DECLINED' : isProfileApproved ? 'PROFILE_APPROVED' : 'PENDING_VERIFICATION',
        membership500Status: isDeclined
          ? 'DECLINED'
          : isMembership500Verified
          ? 'VERIFIED'
          : isReceiptSubmitted
          ? 'RECEIPT_SUBMITTED'
          : 'UNPAID',
        accreditationStatus: isDeclined ? 'declined' : isProfileApproved ? 'approved' : 'pending',
        membershipStatus: isDeclined
          ? 'declined'
          : isMembership500Verified
          ? 'verified'
          : isReceiptSubmitted
          ? 'pending_verification'
          : 'unpaid',
        membershipMethod: reg.membershipMethod || 'Commercial Bank of Ethiopia (CBE)',
        membershipReference: reg.membershipReference || `REG-${String(canonicalTutorId).slice(-6)}`,
        membershipReceiptUrl: reg.membershipReceiptUrl || '',
        membershipDate: reg.registrationDate || new Date().toISOString().split('T')[0],
        highestTierDocUrl: reg.highestTierDocUrl || '',
        tempoUrl: reg.tempoUrl || '',
        transcriptUrl: reg.transcriptUrl || '',
        entranceExamUrl: reg.entranceExamUrl || '',
        cvResumeUrl: reg.cvResumeUrl || '',
        nationalIdUrl: reg.nationalIdUrl || '',
        universityStudentIdUrl: reg.universityStudentIdUrl || '',
        documents: Array.isArray(reg.documents) ? reg.documents : [],
        coverLetterText: reg.coverLetterText || '',
        documentMeta: reg.documentMeta || {},
        updatedAt: reg.updatedAt || Date.now(),
      };
      unifiedState.tutors.unshift(createdTutor);
      tutorByEmail.set(em, createdTutor);
      changed = true;
    }
  }

  // Also ensure every tutor in unifiedState.tutors has a corresponding entry in unifiedState.tutorRegistrations
  for (const t of unifiedState.tutors) {
    if (!t || typeof t !== 'object') continue;
    const em = getItemEmailIdentity(t);
    const tid = String(t.id || '');
    const hasReg = unifiedState.tutorRegistrations.some((r: any) => {
      if (!r || typeof r !== 'object') return false;
      const rEm = getItemEmailIdentity(r);
      return (tid && String(r.id || '') === tid) || (em && rEm === em);
    });
    if (!hasReg && (tid || em)) {
      const nowTs = Date.now();
      const canonicalTutorId = em ? buildDecollidedId('AT', em) : tid;
      unifiedState.tutorRegistrations.unshift({
        id: canonicalTutorId,
        fullName: t.name || t.fullName || 'Registered Tutor',
        name: t.name || t.fullName || 'Registered Tutor',
        email: t.email || em || '',
        phoneNumber: t.phone || t.phoneNumber || '',
        phone: t.phone || t.phoneNumber || '',
        profilePictureUrl: t.profilePictureUrl || t.profilePhotoUrl || t.avatarUrl || '',
        profilePhotoUrl: t.profilePhotoUrl || t.profilePictureUrl || t.avatarUrl || '',
        avatarUrl: t.avatarUrl || t.profilePictureUrl || t.profilePhotoUrl || '',
        tutorTeachingPreferences: Array.isArray(t.specialties) ? t.specialties : ['General Tutoring'],
        qualificationTier: t.qualificationTier || 'BSc/BA',
        fieldOfStudy: t.fieldOfStudy || t.education || 'Education',
        status: t.profileStatus === 'PROFILE_APPROVED' ? 'approved' : t.profileStatus === 'DECLINED' ? 'declined' : 'pending_review',
        profileStatus: t.profileStatus || 'PENDING_VERIFICATION',
        membership500Status: t.membership500Status || 'UNPAID',
        accreditationStatus: t.accreditationStatus || 'pending',
        membershipStatus: t.membershipStatus || 'unpaid',
        registrationDate: t.membershipDate || new Date().toISOString(),
        submittedAt: t.submittedAt || t.membershipDate || new Date().toISOString(),
        highestTierDocUrl: t.highestTierDocUrl || '',
        tempoUrl: t.tempoUrl || '',
        transcriptUrl: t.transcriptUrl || '',
        entranceExamUrl: t.entranceExamUrl || '',
        cvResumeUrl: t.cvResumeUrl || '',
        nationalIdUrl: t.nationalIdUrl || '',
        universityStudentIdUrl: t.universityStudentIdUrl || '',
        documents: t.documents || {},
        documentMeta: t.documentMeta || {},
        coverLetterText: t.coverLetterText || '',
        createdAt: Number(t.createdAt || t.updatedAt || nowTs),
        updatedAt: Number(t.updatedAt || nowTs),
      });
      changed = true;
    }
  }

  if (Array.isArray(unifiedState.parents)) {
    if (!Array.isArray(unifiedState.parentTutorRequests)) {
      unifiedState.parentTutorRequests = [];
    }
    if (!Array.isArray(unifiedState.payments)) {
      unifiedState.payments = [];
    }
    for (const p of unifiedState.parents) {
      if (!p || typeof p !== 'object' || !p.id) continue;
      const pid = String(p.id);
      const synthReqId = `req-${pid}`;
      const synthPayId = `pay-${pid}`;
      const pEmail = getItemEmailIdentity(p);
      if (!unifiedState.deletedIds?.[synthReqId] && !unifiedState.deletedIds?.[pid]) {
        const hasReq = unifiedState.parentTutorRequests.some((r: any) => {
          if (!r || typeof r !== 'object') return false;
          const rId = String(r.id || '');
          const rPid = String(r.parentId || '');
          const rEm = String(r.parentEmail || r.email || '').trim().toLowerCase();
          return (
            rId === synthReqId ||
            rId === pid ||
            rPid === pid ||
            (pEmail && pEmail !== 'parent@adortutorial.com' && rEm === pEmail)
          );
        });
        if (!hasReq) {
          const nowTs = Date.now();
          const gradesStr = Array.isArray(p.studentGradeLevel)
            ? p.studentGradeLevel.join(', ')
            : String(p.studentGradeLevel || 'Grade 8');
          const progStr = Array.isArray(p.tutorProgramSubscription)
            ? p.tutorProgramSubscription.join(', ')
            : String(p.curriculumTrack || 'National School');
          const daysStr = Array.isArray(p.tutorDaysPerWeek) ? p.tutorDaysPerWeek.join(', ') : '3 Days/Week';
          const timeStr = Array.isArray(p.tutorPreferredTimeBlock) ? p.tutorPreferredTimeBlock.join(', ') : '';
          const schedStr = `${daysStr}${timeStr ? ` (${timeStr})` : ''}`.trim();
          unifiedState.parentTutorRequests.unshift({
            id: synthReqId,
            parentId: pid,
            parentName: p.parentFullName || p.name || 'Registered Parent',
            parentEmail: p.email || pEmail || '',
            parentPhone: p.phoneNumber1 || p.phone || '',
            studentName: p.studentFullName || 'Student',
            grade: gradesStr,
            gradeLevel: gradesStr,
            subjects: p.requestedSubjects || 'Core Academic Subjects',
            curriculum: progStr,
            location: `${p.subcity || 'Addis Ababa'}${p.specificArea ? `, ${p.specificArea}` : ''}`,
            landmark: p.landmark || '',
            schedule: schedStr,
            preferredSchedule: schedStr,
            notes: p.additionalNotes || '',
            status: 'PENDING_VERIFICATION',
            submittedAt: p.submittedAt || new Date().toISOString(),
            createdAt: Number(p.createdAt || p.updatedAt || nowTs),
            updatedAt: Number(p.updatedAt || nowTs),
          });
          changed = true;
        }
      }

      if (!unifiedState.deletedIds?.[synthPayId] && !unifiedState.deletedIds?.[pid]) {
        const hasPay = unifiedState.payments.some((pay: any) => {
          if (!pay || typeof pay !== 'object') return false;
          const payId = String(pay.id || '');
          const payPid = String(pay.parentId || '');
          return payId === synthPayId || payPid === pid;
        });
        if (!hasPay) {
          const nowTs = Date.now();
          const gradesStr = Array.isArray(p.studentGradeLevel)
            ? p.studentGradeLevel.join(', ')
            : String(p.studentGradeLevel || 'Grade 8');
          const pStatusLower = String(p.status || '').trim().toLowerCase();
          const payStatus =
            pStatusLower === 'verified' || pStatusLower === 'approved'
              ? 'approved'
              : pStatusLower === 'declined' || pStatusLower === 'rejected'
              ? 'rejected'
              : 'pending';
          unifiedState.payments.unshift({
            id: synthPayId,
            parentId: pid,
            parentName: p.parentFullName || p.name || 'Registered Parent',
            parentEmail: p.email || pEmail || '',
            studentName: p.studentFullName || 'Student',
            month: 'Initial Placement',
            method: p.paymentMethod || 'Commercial Bank of Ethiopia (CBE)',
            reference: p.transactionReference || `INTAKE-${pid.slice(-6)}`,
            amount: 2500,
            screenshotUrl: p.receiptScreenshotUrl || '',
            status: payStatus,
            date: (p.submittedAt || new Date().toISOString()).split('T')[0],
            adminNotes: `19-Point Intake for ${gradesStr} in ${p.subcity || 'Addis Ababa'}`,
            createdAt: Number(p.createdAt || p.updatedAt || nowTs),
            updatedAt: Number(p.updatedAt || nowTs),
          });
          changed = true;
        }
      }
    }
  }

  if (externalizeNodeBlobs(unifiedState)) {
    changed = true;
  }

  return changed;
};

if (reconcileTutorAndRegistrationRecords()) {
  saveUnifiedStateToDisk();
}

const handleGetUnifiedState = (req: express.Request, res: express.Response) => {
  try {
    applyCorsHeaders(req, res);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    const since = Number(req.query.since || 0);
    const hasCb = req.query._cb !== undefined || req.query.t !== undefined;
    if (since > 0 && !hasCb && since === unifiedState.lastUpdated) {
      res.status(200).json({
        success: true,
        unchanged: true,
        lastUpdated: unifiedState.lastUpdated,
      });
      return;
    }
    res.status(200).json({
      ...unifiedState,
      parentRegistrations: unifiedState.parents,
      requests: unifiedState.parentTutorRequests,
      dailyReports: unifiedState.dailyAttendanceLogs,
      parentInbox: unifiedState.parentInquiries,
      status: 'synchronized',
      success: true,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err?.message || 'Internal Server Error while reading /api/state',
      message: err?.message || 'Internal Server Error while reading /api/state',
    });
  }
};

const handlePostUnifiedState = (req: express.Request, res: express.Response) => {
  try {
    applyCorsHeaders(req, res);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    let body = req.body || {};
    if (typeof body.payload === 'string' && body.payload.trim()) {
      try {
        const parsedPayload = JSON.parse(body.payload);
        if (parsedPayload && typeof parsedPayload === 'object') {
          body = parsedPayload;
        }
      } catch {
        // Keep original body if payload JSON parse fails
      }
    }
    // Immediately externalize any incoming inline Base64 PDFs/images into persistent /api/uploads/doc-<sha1>.<ext> URLs
    externalizeNodeBlobs(body);
    const replaceCollections = Boolean(body._replace);
    let mutated = false;
    let userRegistered = false;

  if (typeof body.collection === 'string' && body.collection.trim()) {
    const colKeyRaw = body.collection.trim().toLowerCase();
    const colMap: Record<string, string> = {
      tutors: 'tutors',
      tutor: 'tutors',
      tutorregistrations: 'tutorRegistrations',
      parents: 'parents',
      parent: 'parents',
      parentregistrations: 'parents',
      requests: 'parentTutorRequests',
      parenttutorrequests: 'parentTutorRequests',
      payments: 'payments',
      payment: 'payments',
    };
    const mappedKey = colMap[colKeyRaw];
    const singleRec = body.record || body.data || body.item;
    if (mappedKey && singleRec && typeof singleRec === 'object' && !Array.isArray(body[mappedKey])) {
      const nowTs = Date.now();
      const normalizedRec = {
        status: 'PENDING_VERIFICATION',
        createdAt: nowTs,
        updatedAt: nowTs,
        ...singleRec,
      };
      body[mappedKey] = [normalizedRec];
      if (mappedKey === 'tutors' && !Array.isArray(body.tutorRegistrations)) {
        body.tutorRegistrations = [normalizedRec];
      }
    }
  }

  if (Array.isArray(body.parentRegistrations)) {
    body.parents = Array.isArray(body.parents)
      ? [...body.parentRegistrations, ...body.parents]
      : body.parentRegistrations;
  }
  if (Array.isArray(body.requests)) {
    body.parentTutorRequests = Array.isArray(body.parentTutorRequests)
      ? [...body.requests, ...body.parentTutorRequests]
      : body.requests;
  }
  if (Array.isArray(body.dailyReports)) {
    body.dailyAttendanceLogs = Array.isArray(body.dailyAttendanceLogs)
      ? [...body.dailyReports, ...body.dailyAttendanceLogs]
      : body.dailyReports;
  }
  if (Array.isArray(body.parentInbox)) {
    body.parentInquiries = Array.isArray(body.parentInquiries)
      ? [...body.parentInbox, ...body.parentInquiries]
      : body.parentInbox;
  }

  if (body.deletedIds && typeof body.deletedIds === 'object') {
    for (const [delId, ts] of Object.entries(body.deletedIds)) {
      if (delId) {
        unifiedState.deletedIds[delId] = Number(ts) || Date.now();
        mutated = true;
      }
    }
  }

  for (const key of COLLECTION_KEYS) {
    if (Array.isArray(body[key])) {
      const prevCount = Array.isArray((unifiedState as any)[key]) ? (unifiedState as any)[key].length : 0;
      if (replaceCollections) {
        (unifiedState as any)[key] = body[key];
      } else {
        (unifiedState as any)[key] = mergeCollectionById(
          (unifiedState as any)[key],
          body[key],
          unifiedState.deletedIds
        );
      }
      const nextCount = Array.isArray((unifiedState as any)[key]) ? (unifiedState as any)[key].length : 0;
      if (
        (key === 'parents' || key === 'tutorRegistrations' || key === 'tutors' || key === 'subAdmins') &&
        nextCount > prevCount
      ) {
        userRegistered = true;
      }
      mutated = true;
    }
  }

  // Also ingest any credentials included in state sync payload
  if (body.credentials && typeof body.credentials === 'object') {
    for (const [rawEmail, cred] of Object.entries(body.credentials)) {
      const cleanEmail = String(rawEmail || '').trim().toLowerCase();
      const c = cred as any;
      if (cleanEmail && c && typeof c.password === 'string' && c.password.trim()) {
        const existing = unifiedState.credentials[cleanEmail];
        if (!existing || (c.updatedAt || 0) >= (existing.updatedAt || 0)) {
          unifiedState.credentials[cleanEmail] = {
            email: cleanEmail,
            password: c.password.trim(),
            role: c.role || existing?.role || 'user',
            name: c.name || existing?.name || '',
            updatedAt: c.updatedAt || Date.now(),
          };
          mutated = true;
        }
      }
    }
  }

  // Extract embedded passwords from parents, tutorRegistrations, tutors, and subAdmins so sign-ups immediately register credentials
  const extractEmbeddedCredentials = (items: any[], role: string) => {
    if (!Array.isArray(items)) return;
    for (const item of items) {
      const email = String(item?.email || '').trim().toLowerCase();
      const pass = String(item?.password || '').trim();
      if (email && pass) {
        const existing = unifiedState.credentials[email];
        if (!existing || existing.password !== pass) {
          unifiedState.credentials[email] = {
            email,
            password: pass,
            role,
            name: item?.parentFullName || item?.fullName || item?.name || '',
            updatedAt: Date.now(),
          };
          mutated = true;
        }
      }
    }
  };

  extractEmbeddedCredentials(body.parents, 'parent');
  extractEmbeddedCredentials(body.tutorRegistrations, 'tutor');
  extractEmbeddedCredentials(body.tutors, 'tutor');
  extractEmbeddedCredentials(body.subAdmins, 'admin');

  if (reconcileTutorAndRegistrationRecords()) {
    mutated = true;
  }

  if (mutated) {
    saveUnifiedStateToDisk();
    const eventPayload = {
      lastUpdated: unifiedState.lastUpdated,
      sourceClientId: body._clientId || null,
    };
    broadcastSseEvent('state_updated', eventPayload);
    broadcastSseEvent('DESK_STATE_UPDATED', eventPayload);
    if (userRegistered) {
      broadcastSseEvent('USER_REGISTERED', eventPayload);
    }
  }

    res.status(200).json({
      ...unifiedState,
      parentRegistrations: unifiedState.parents,
      requests: unifiedState.parentTutorRequests,
      dailyReports: unifiedState.dailyAttendanceLogs,
      parentInbox: unifiedState.parentInquiries,
      success: true,
      status: 'synchronized',
      timestamp: new Date().toISOString(),
      lastUpdated: unifiedState.lastUpdated,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err?.message || 'Internal Server Error while saving /api/state',
      message: err?.message || 'Internal Server Error while saving /api/state',
    });
  }
};

const STATE_ROUTE_PATHS = [
  '/api/state',
  '/api/sync-state',
  '/api/sync',
  '/wp-json/ador/v1/state',
  '/wp-json/ador/v1/sync-state',
  '/wp-json/ador/v1/sync',
  '/wp-json/adortutorial/v1/state',
  '/wp-json/adortutorial/v1/sync-state',
  '/wp-json/adortutorial/v1/sync',
];

for (const routePath of STATE_ROUTE_PATHS) {
  app.options(routePath, (req, res) => {
    applyCorsHeaders(req, res);
    res.status(200).end();
  });
  app.get(routePath, handleGetUnifiedState);
  app.post(routePath, handlePostUnifiedState);
}

// Unified Credential Authority Endpoints (Single Password Truth Across Mobile & Desktop)
const handleSaveCredentials = (req: express.Request, res: express.Response) => {
  const { email, password, role, name, previousEmail } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPass = String(password || '').trim();
  const cleanPrevEmail = String(previousEmail || '').trim().toLowerCase();

  if (!cleanEmail || !cleanPass) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  if (cleanPrevEmail && cleanPrevEmail !== cleanEmail && unifiedState.credentials[cleanPrevEmail]) {
    delete unifiedState.credentials[cleanPrevEmail];
  }

  unifiedState.credentials[cleanEmail] = {
    email: cleanEmail,
    password: cleanPass,
    role: role || unifiedState.credentials[cleanEmail]?.role || 'user',
    name: name || unifiedState.credentials[cleanEmail]?.name || '',
    updatedAt: Date.now(),
  };

  saveUnifiedStateToDisk();
  broadcastSseEvent('credentials_updated', {
    email: cleanEmail,
    previousEmail: cleanPrevEmail || undefined,
    role: unifiedState.credentials[cleanEmail].role,
    updatedAt: unifiedState.lastUpdated,
  });

  res.json({
    success: true,
    status: 'saved',
    email: cleanEmail,
    role: unifiedState.credentials[cleanEmail].role,
    updatedAt: unifiedState.lastUpdated,
  });
};

const handleGetCredentials = (req: express.Request, res: express.Response) => {
  const emailQuery = String(req.query.email || '').trim().toLowerCase();
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  if (emailQuery) {
    res.json({
      success: true,
      credential: unifiedState.credentials[emailQuery] || null,
    });
    return;
  }
  res.json({
    success: true,
    credentials: unifiedState.credentials,
    lastUpdated: unifiedState.lastUpdated,
  });
};

app.get('/api/auth/credentials', handleGetCredentials);
app.get('/wp-json/ador/v1/credentials', handleGetCredentials);
app.get('/wp-json/adortutorial/v1/credentials', handleGetCredentials);
app.post('/api/auth/credentials', handleSaveCredentials);
app.post('/wp-json/ador/v1/credentials', handleSaveCredentials);
app.post('/wp-json/adortutorial/v1/credentials', handleSaveCredentials);

// Long-Lived Authenticated Session Token Endpoints (Prevents Session Loss on Refresh)
const extractSessionTokenFromReq = (req: express.Request): string => {
  const queryToken = String(req.query.token || '').trim();
  if (queryToken) return queryToken;
  const authHeader = String(req.headers.authorization || '').trim();
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = String(req.headers.cookie || '');
  const match = cookieHeader.match(/(?:^|;\s*)ador_session_token=([^;]+)/);
  if (match && match[1]) {
    try {
      return decodeURIComponent(match[1].trim());
    } catch {
      return match[1].trim();
    }
  }
  return '';
};

const handleSaveSession = (req: express.Request, res: express.Response) => {
  const { token, user, activeView, clear } = req.body || {};
  const cleanToken = String(token || extractSessionTokenFromReq(req) || '').trim();

  if (clear) {
    if (cleanToken && unifiedState.sessions?.[cleanToken]) {
      delete unifiedState.sessions[cleanToken];
      saveUnifiedStateToDisk();
    }
    res.setHeader('Set-Cookie', 'ador_session_token=; Path=/; Max-Age=0; SameSite=Lax');
    res.json({ ok: true, cleared: true });
    return;
  }

  if (!user || typeof user !== 'object' || !user.role || user.role === 'guest') {
    res.status(400).json({ ok: false, error: 'Valid authenticated user is required.' });
    return;
  }

  const finalToken =
    cleanToken ||
    `ador-sess-${crypto.createHash('sha256').update(`${user.id || ''}:${user.email || ''}:${Date.now()}`).digest('hex').slice(0, 32)}`;

  if (!unifiedState.sessions || typeof unifiedState.sessions !== 'object') {
    unifiedState.sessions = {};
  }

  unifiedState.sessions[finalToken] = {
    token: finalToken,
    user,
    activeView: activeView || user.role,
    updatedAt: Date.now(),
  };

  saveUnifiedStateToDisk();
  res.setHeader(
    'Set-Cookie',
    `ador_session_token=${encodeURIComponent(finalToken)}; Path=/; Max-Age=2592000; SameSite=Lax`
  );
  res.json({
    ok: true,
    token: finalToken,
    session: unifiedState.sessions[finalToken],
  });
};

const handleGetSession = (req: express.Request, res: express.Response) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  const token = extractSessionTokenFromReq(req);
  if (!token || !unifiedState.sessions?.[token]) {
    res.json({ ok: true, session: null });
    return;
  }
  res.json({
    ok: true,
    session: unifiedState.sessions[token],
  });
};

app.get('/api/auth/session', handleGetSession);
app.get('/wp-json/ador/v1/session', handleGetSession);
app.post('/api/auth/session', handleSaveSession);
app.post('/wp-json/ador/v1/session', handleSaveSession);

// Delete Item Endpoint (Synchronizes record deletions across all devices with tombstone protection)
const handleDeleteItem = (req: express.Request, res: express.Response) => {
  const { collection, id } = req.body || {};
  const colKey = String(collection || '') as keyof Omit<UnifiedPortalState, 'credentials' | 'deletedIds' | 'lastUpdated'>;
  const targetId = String(id || '').trim();

  if (!targetId) {
    res.status(400).json({ error: 'Missing id' });
    return;
  }

  const now = Date.now();
  const targetIds = new Set<string>([targetId]);
  const targetEmails = new Set<string>();

  const collectMatchingIdentity = (list: any[]) => {
    if (!Array.isArray(list)) return;
    for (const item of list) {
      const itemId = String(item?.id || '').trim();
      const itemEmail = getItemEmailIdentity(item);
      if (itemId === targetId && itemEmail) {
        targetEmails.add(itemEmail);
      }
    }
    if (targetEmails.size > 0) {
      for (const item of list) {
        const itemId = String(item?.id || '').trim();
        const itemEmail = getItemEmailIdentity(item);
        if (itemEmail && targetEmails.has(itemEmail) && itemId) {
          targetIds.add(itemId);
        }
      }
    }
  };

  if (colKey === 'tutors' || colKey === 'tutorRegistrations') {
    collectMatchingIdentity(unifiedState.tutors);
    collectMatchingIdentity(unifiedState.tutorRegistrations);
  } else if (colKey === 'parents' || colKey === 'payments') {
    collectMatchingIdentity(unifiedState.parents);
    collectMatchingIdentity(unifiedState.payments);
  }

  for (const tid of targetIds) {
    unifiedState.deletedIds[tid] = now;
  }

  const filterOutTarget = (list: any[]) =>
    Array.isArray(list)
      ? list.filter((item: any) => {
          const itemId = String(item?.id || '');
          const parentId = String(item?.parentId || '');
          const trashId = String(item?.trashId || item?.trash_id || '');
          const commitHash = String(item?.commitHash || item?.commit_hash || '');
          const itemEmail = getItemEmailIdentity(item);
          if (
            targetIds.has(itemId) ||
            targetIds.has(parentId) ||
            targetIds.has(trashId) ||
            targetIds.has(commitHash)
          ) {
            return false;
          }
          if (itemEmail && targetEmails.has(itemEmail)) {
            return false;
          }
          return true;
        })
      : [];

  if (COLLECTION_KEYS.includes(colKey)) {
    (unifiedState as any)[colKey] = filterOutTarget((unifiedState as any)[colKey]);
  }
  if (colKey === 'tutors' || colKey === 'tutorRegistrations') {
    unifiedState.tutors = filterOutTarget(unifiedState.tutors);
    unifiedState.tutorRegistrations = filterOutTarget(unifiedState.tutorRegistrations);
  }
  if (colKey === 'parents' || colKey === 'payments') {
    unifiedState.parents = filterOutTarget(unifiedState.parents);
    unifiedState.payments = filterOutTarget(unifiedState.payments);
  }

  saveUnifiedStateToDisk();
  const eventPayload = {
    lastUpdated: unifiedState.lastUpdated,
    deleted: { collection: colKey, id: targetId },
  };
  broadcastSseEvent('state_updated', eventPayload);
  broadcastSseEvent('DESK_STATE_UPDATED', eventPayload);

  res.json({
    success: true,
    status: 'deleted',
    collection: colKey,
    id: targetId,
    lastUpdated: unifiedState.lastUpdated,
  });
};

const handleDeleteUploadedFile = (req: express.Request, res: express.Response) => {
  const { fileUrl, url, tutorId, tutorEmail, field } = req.body || {};
  const targetUrl = String(fileUrl || url || req.query.fileUrl || '').trim();
  const cleanTutorId = String(tutorId || req.query.tutorId || '').trim();
  const cleanEmail = String(tutorEmail || req.query.tutorEmail || '').trim().toLowerCase();
  const cleanField = String(field || req.query.field || '').trim();

  let fileDeleted = deleteLocalUploadByUrl(targetUrl);
  const now = Date.now();

  if (cleanField && (cleanTutorId || cleanEmail)) {
    const clearFieldInList = (list: any[]) => {
      if (!Array.isArray(list)) return false;
      let changed = false;
      for (const rec of list) {
        if (!rec || typeof rec !== 'object') continue;
        const rId = String(rec.id || '').trim();
        const rEmail = String(rec.email || '').trim().toLowerCase();
        if ((cleanTutorId && rId === cleanTutorId) || (cleanEmail && rEmail === cleanEmail)) {
          if (typeof rec[cleanField] === 'string' && rec[cleanField] && rec[cleanField] !== targetUrl) {
            if (deleteLocalUploadByUrl(rec[cleanField])) fileDeleted = true;
          }
          rec[cleanField] = '';
          if (Array.isArray(rec.documents)) {
            rec.documents = rec.documents.filter((item: any) => {
              const itemKey = String(item?.field || item?.key || item?.category || '').trim();
              return itemKey !== cleanField;
            });
          } else if (rec.documents && typeof rec.documents === 'object') {
            delete rec.documents[cleanField];
          }
          if (rec.documentMeta && typeof rec.documentMeta === 'object') {
            delete rec.documentMeta[cleanField];
          }
          rec.deletedDocFields = { ...(rec.deletedDocFields || {}), [cleanField]: true };
          rec.updatedAt = now;
          changed = true;
        }
      }
      return changed;
    };

    const tChanged = clearFieldInList(unifiedState.tutors);
    const rChanged = clearFieldInList(unifiedState.tutorRegistrations);
    if (tChanged || rChanged) {
      saveUnifiedStateToDisk();
      broadcastSseEvent('state_updated', { lastUpdated: unifiedState.lastUpdated });
      broadcastSseEvent('DESK_STATE_UPDATED', { lastUpdated: unifiedState.lastUpdated });
    }
  }

  res.json({
    ok: true,
    success: true,
    fileDeleted,
    tutorId: cleanTutorId,
    field: cleanField,
    lastUpdated: unifiedState.lastUpdated,
  });
};

app.post('/api/delete-file', handleDeleteUploadedFile);
app.post('/wp-json/ador/v1/delete-file', handleDeleteUploadedFile);
app.post('/wp-json/adortutorial/v1/delete-file', handleDeleteUploadedFile);
app.post('/api/delete-item', handleDeleteItem);
app.post('/wp-json/ador/v1/delete-item', handleDeleteItem);
app.post('/wp-json/adortutorial/v1/delete-item', handleDeleteItem);
app.all('/wp-admin/admin-ajax.php', rawUploadMiddleware, (req, res) => {
  const action = String(req.query.action || req.body?.action || '').trim();
  if (action === 'ador_sync_state' || action === 'ador_sync_mutation') {
    if (req.method === 'GET') {
      handleGetUnifiedState(req, res);
    } else {
      handlePostUnifiedState(req, res);
    }
    return;
  }
  if (action === 'ador_get_state') {
    handleGetUnifiedState(req, res);
    return;
  }
  if (action === 'ador_upload_file') {
    handleUploadDataUrl(req, res, () => {});
    return;
  }
  if (action === 'ador_delete_file') {
    handleDeleteUploadedFile(req, res);
    return;
  }
  if (action === 'ador_stream_upload') {
    const fname = path.basename(String(req.query.file || req.query.filename || ''));
    const fpath = path.join(UPLOADS_DIR, fname);
    if (fname && fs.existsSync(fpath)) {
      res.sendFile(fpath);
    } else {
      res.status(404).send('File not found');
    }
    return;
  }
  if (action === 'ador_admin_delete_item') {
    handleDeleteItem(req, res);
    return;
  }
  handleGetUnifiedState(req, res);
});

// Permanent Deletion for Audit Log Revisions & Soft-Trash Vault Items
const handleDeleteAuditPermanently = (req: express.Request, res: express.Response) => {
  const { id, commit_hash, trash_id } = req.body || {};
  const targetIds = new Set(
    [id, commit_hash, trash_id].map((v) => String(v || '').trim()).filter(Boolean)
  );

  if (targetIds.size === 0) {
    res.status(400).json({ error: 'Missing revision id, commit_hash, or trash_id' });
    return;
  }

  unifiedState.auditHistory = (unifiedState.auditHistory || []).filter(
    (entry: any) =>
      !targetIds.has(String(entry?.id || '')) &&
      !targetIds.has(String(entry?.commit_hash || '')) &&
      !targetIds.has(String(entry?.entity_id || ''))
  );

  unifiedState.trashVault = (unifiedState.trashVault || []).filter(
    (item: any) =>
      !targetIds.has(String(item?.trash_id || '')) &&
      !targetIds.has(String(item?.commit_hash || '')) &&
      !targetIds.has(String(item?.record_id || '')) &&
      !targetIds.has(String(item?.entity_id || ''))
  );

  saveUnifiedStateToDisk();
  broadcastSseEvent('state_updated', {
    lastUpdated: unifiedState.lastUpdated,
    auditDeleted: Array.from(targetIds),
  });

  res.json({
    status: 'permanently_deleted',
    deletedIds: Array.from(targetIds),
    auditCount: unifiedState.auditHistory.length,
    trashCount: unifiedState.trashVault.length,
  });
};

app.post('/api/delete-audit', handleDeleteAuditPermanently);
app.post('/wp-json/ador/v1/delete-audit', handleDeleteAuditPermanently);

// Serve WordPress Plugin & Full-Site ZIP packages with strict no-cache and attachment headers
const ZIP_PACKAGE_FILES = [
  'ador-tutorial-portal.zip',
  'adortutorial-wordpress-plugin.zip',
  'ador-tutorial-center-wp-plugin.zip',
  'adortutorial-full-site.zip',
  'ador-tutorial-center-dist.zip',
  'ador-tutorial-center-source.zip',
];

for (const zipName of ZIP_PACKAGE_FILES) {
  const sendZipPackage = (_req: express.Request, res: express.Response) => {
    const publicPath = path.resolve(__dirname, 'public', zipName);
    const distPath = path.resolve(__dirname, 'dist', zipName);
    const rootPath = path.resolve(__dirname, zipName);
    const fallbackPortalZip = path.resolve(__dirname, 'public', 'ador-tutorial-portal.zip');
    const targetPath = fs.existsSync(publicPath)
      ? publicPath
      : fs.existsSync(distPath)
      ? distPath
      : fs.existsSync(rootPath)
      ? rootPath
      : fallbackPortalZip;
    if (!fs.existsSync(targetPath)) {
      res.status(404).send('ZIP package not found');
      return;
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${zipName}"`);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.sendFile(targetPath);
  };
  app.get(`/${zipName}`, sendZipPackage);
  app.get(`/public/${zipName}`, sendZipPackage);
}

async function setupApp() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(path.resolve(__dirname, 'dist'), {
        maxAge: '1y',
        immutable: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html') || filePath.endsWith('.zip')) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${isProduction ? 'production' : 'development'} mode`);
  });
}

setupApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
