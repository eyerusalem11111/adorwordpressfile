import { PaymentRecord, TutorProfile, TutoringJob, JobApplication, MonthlyReport, SubAdminUser, TutorMonthlyPayout } from '../types';
import { createValidBase64PdfDataUrl, createValidCredentialPngDataUrl } from '../utils/documentVaultDb';

// Helper to create clean, realistic digital receipt data URLs (Requirement 7: CBE 1000164108035 only)
export function createReceiptPlaceholder(type: 'cbe' | 'telebirr' | 'boa' | string = 'cbe', txRef: string, amount: string, payer: string, month: string): string {
  const isTelebirr = type.toLowerCase().includes('telebirr');
  const isBoa = type.toLowerCase().includes('abyssinia') || type.toLowerCase().includes('boa');

  const bgColor = isTelebirr ? '#0072bc' : isBoa ? '#c49a45' : '#68257d';
  const brand = isTelebirr 
    ? 'Telebirr (Ethio Telecom)' 
    : isBoa 
    ? 'Bank of Abyssinia (BOA)' 
    : 'Commercial Bank of Ethiopia';
  const accountInfo = isTelebirr 
    ? 'Telebirr: +251 961 173 718 — Frehiwot Sisay' 
    : isBoa 
    ? 'BOA Account: 247891072 — Frehiwot Sisay' 
    : 'CBE Account: 1000164108035 — Frehiwot Sisay';
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="780" viewBox="0 0 600 780">
    <defs>
      <linearGradient id="headerGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgColor}" />
        <stop offset="100%" stop-color="#004AAD" />
      </linearGradient>
    </defs>
    <rect width="600" height="780" fill="#f8fafc" />
    <rect x="24" y="24" width="552" height="732" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
    <rect x="24" y="24" width="552" height="130" rx="16" fill="url(#headerGrad)" />
    <rect x="24" y="130" width="552" height="24" fill="url(#headerGrad)" />
    
    <!-- Header -->
    <text x="300" y="70" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle">
      ${brand.toUpperCase()}
    </text>
    <text x="300" y="100" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="13" fill="#ffffff" opacity="0.9" text-anchor="middle">
      Official Transaction Receipt Confirmation
    </text>

    <!-- Amount Badge -->
    <rect x="180" y="180" width="240" height="64" rx="32" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5" />
    <text x="300" y="220" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="24" font-weight="800" fill="#15803d" text-anchor="middle">
      ${amount} ETB
    </text>
    <text x="300" y="265" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="600" fill="#16a34a" text-anchor="middle">
      ✔ Payment Successful
    </text>

    <!-- Line Divider -->
    <line x1="60" y1="290" x2="540" y2="290" stroke="#f1f5f9" stroke-width="2" stroke-dasharray="6,6" />

    <!-- Details Table -->
    <g transform="translate(60, 320)">
      <text x="0" y="20" font-family="sans-serif" font-size="13" fill="#64748b">Receiver Name:</text>
      <text x="480" y="20" font-family="sans-serif" font-size="13" font-weight="600" fill="#0f172a" text-anchor="end">Frehiwot Sisay (Ador Tutorial Center)</text>

      <text x="0" y="60" font-family="sans-serif" font-size="13" fill="#64748b">Channel / Account:</text>
      <text x="480" y="60" font-family="sans-serif" font-size="13" font-weight="700" fill="${bgColor}" text-anchor="end">${accountInfo}</text>

      <text x="0" y="100" font-family="sans-serif" font-size="13" fill="#64748b">Payer / Student:</text>
      <text x="480" y="100" font-family="sans-serif" font-size="13" font-weight="600" fill="#0f172a" text-anchor="end">${payer}</text>

      <text x="0" y="140" font-family="sans-serif" font-size="13" fill="#64748b">Payment Purpose:</text>
      <text x="480" y="140" font-family="sans-serif" font-size="13" font-weight="600" fill="#0f172a" text-anchor="end">${month}</text>

      <text x="0" y="180" font-family="sans-serif" font-size="13" fill="#64748b">Transaction Reference:</text>
      <text x="480" y="180" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b" text-anchor="end">${txRef}</text>

      <text x="0" y="220" font-family="sans-serif" font-size="13" fill="#64748b">Date &amp; Time:</text>
      <text x="480" y="220" font-family="sans-serif" font-size="13" fill="#475569" text-anchor="end">2026-09-14 10:45 AM EAT</text>

      <text x="0" y="260" font-family="sans-serif" font-size="13" fill="#64748b">Status:</text>
      <text x="480" y="260" font-family="sans-serif" font-size="13" font-weight="700" fill="#16a34a" text-anchor="end">COMPLETED</text>
    </g>

    <!-- Footer Stamp -->
    <rect x="60" y="630" width="480" height="70" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
    <text x="300" y="660" font-family="sans-serif" font-size="12" font-weight="600" fill="#475569" text-anchor="middle">
      ${brand} &bull; Ador Tutorial Center Official
    </text>
    <text x="300" y="682" font-family="sans-serif" font-size="11" fill="#94a3b8" text-anchor="middle">
      Ethiopia • Support: @adortutors • +251961173718
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createPayoutReceiptPlaceholder(
  type: 'cbe' | string = 'cbe',
  txRef: string,
  amount: string,
  tutorName: string,
  monthAndStudent: string
): string {
  const bgColor = '#68257d';
  const brand = 'Commercial Bank of Ethiopia (CBE)';
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="780" viewBox="0 0 600 780">
    <defs>
      <linearGradient id="payoutGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgColor}" />
        <stop offset="100%" stop-color="#4a1559" />
      </linearGradient>
    </defs>
    <rect width="600" height="780" fill="#f8fafc" />
    <rect x="24" y="24" width="552" height="732" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
    <rect x="24" y="24" width="552" height="130" rx="16" fill="url(#payoutGrad)" />
    
    <text x="300" y="70" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">
      COMMERCIAL BANK OF ETHIOPIA (CBE)
    </text>
    <text x="300" y="100" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="13" fill="#ffffff" opacity="0.9" text-anchor="middle">
      Ador Administration Official Tutor Remittance Voucher
    </text>

    <!-- Amount Badge -->
    <rect x="160" y="180" width="280" height="64" rx="32" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="300" y="220" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="24" font-weight="800" fill="#047857" text-anchor="middle">
      ${amount} ETB
    </text>
    <text x="300" y="265" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="700" fill="#059669" text-anchor="middle">
      ✔ Disbursed to Tutor Account via CBE
    </text>

    <!-- Line Divider -->
    <line x1="60" y1="290" x2="540" y2="290" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6,6" />

    <!-- Details Table -->
    <g transform="translate(60, 320)">
      <text x="0" y="20" font-family="sans-serif" font-size="13" fill="#64748b">Sender Organization:</text>
      <text x="480" y="20" font-family="sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="end">Ador Tutorial Center Admin</text>

      <text x="0" y="60" font-family="sans-serif" font-size="13" fill="#64748b">Recipient Tutor:</text>
      <text x="480" y="60" font-family="sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="end">${tutorName}</text>

      <text x="0" y="100" font-family="sans-serif" font-size="13" fill="#64748b">Tutoring Period / Student:</text>
      <text x="480" y="100" font-family="sans-serif" font-size="13" font-weight="600" fill="#0f172a" text-anchor="end">${monthAndStudent}</text>

      <text x="0" y="140" font-family="sans-serif" font-size="13" fill="#64748b">Disbursed Channel:</text>
      <text x="480" y="140" font-family="sans-serif" font-size="13" font-weight="600" fill="#0f172a" text-anchor="end">${brand}</text>

      <text x="0" y="180" font-family="sans-serif" font-size="13" fill="#64748b">Transaction Reference:</text>
      <text x="480" y="180" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b" text-anchor="end">${txRef}</text>

      <text x="0" y="220" font-family="sans-serif" font-size="13" fill="#64748b">Date &amp; Timestamp:</text>
      <text x="480" y="220" font-family="sans-serif" font-size="13" fill="#475569" text-anchor="end">2026-09-18 04:30 PM EAT</text>

      <text x="0" y="260" font-family="sans-serif" font-size="13" fill="#64748b">Status:</text>
      <text x="480" y="260" font-family="sans-serif" font-size="13" font-weight="700" fill="#059669" text-anchor="end">CONFIRMED &amp; DISBURSED</text>
    </g>

    <!-- Footer Stamp -->
    <rect x="60" y="630" width="480" height="70" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
    <text x="300" y="660" font-family="sans-serif" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">
      Commercial Bank of Ethiopia &bull; Official Ador Account 1000164108035
    </text>
    <text x="300" y="682" font-family="sans-serif" font-size="11" fill="#64748b" text-anchor="middle">
      Ethiopia &bull; Support Telegram: @adortutors
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INITIAL_PAYMENTS: PaymentRecord[] = [];

export const INITIAL_TUTORS: TutorProfile[] = [];

export const INITIAL_JOBS: TutoringJob[] = [
  {
    id: 'job001',
    title: 'Grade 12 Physics & Chemistry National Exam Preparation',
    grade: 'Grade 12 (Natural Science)',
    subject: 'Physics & Chemistry',
    curriculum: 'Ethiopian National Curriculum',
    location: 'Bole Atlas, Addis Ababa (In-Person)',
    rate: 'Per Company Scale',
    monthlyEstimate: 12000,
    schedule: 'Mon, Wed, Fri (4:30 PM - 6:30 PM)',
    description: 'Looking for an experienced natural science instructor to coach a motivated student preparing for the Ethiopian National University Entrance Examination.',
    status: 'open',
    postedDate: '2026-09-10',
    requirements: 'Demonstrated experience with Grade 12 Ethiopian Curriculum.',
    genderPreference: 'Both / No Preference',
    capacity: 2,
    tutorsNeeded: 2,
    filledCount: 0,
    isClosed: false,
  },
  {
    id: 'job002',
    title: 'Grade 8 Ministry Exam Math & General Science Tutor',
    grade: 'Grade 8 (Regional Ministry Exam)',
    subject: 'Mathematics, General Science & English',
    curriculum: 'Ethiopian National Curriculum',
    location: 'CMC Michael, Addis Ababa (In-Person)',
    rate: 'Per Company Scale',
    monthlyEstimate: 7200,
    schedule: 'Saturday & Sunday mornings',
    description: 'Help an 8th-grade student solidify math foundations, problem-solving skills, and preparation for upcoming city-wide assessment exams.',
    status: 'open',
    postedDate: '2026-09-12',
    requirements: 'Patient tutor with previous middle-school tutoring references.',
    genderPreference: 'Female',
    capacity: 1,
    tutorsNeeded: 1,
    filledCount: 0,
    isClosed: false,
  },
  {
    id: 'job003',
    title: 'Cambridge IGCSE Extended Mathematics & Physics',
    grade: 'IGCSE (International Curriculum)',
    subject: 'Pure Math 0580 & Physics 0625',
    curriculum: 'Cambridge IGCSE',
    location: 'Sarbet / Old Airport (In-Person or Hybrid)',
    rate: 'Per Company Scale',
    monthlyEstimate: 13000,
    schedule: 'Tuesday, Thursday, Saturday',
    description: 'Family seeking an instructor fluent in English with direct familiarity with British Cambridge International Curriculum past-paper marking schemes.',
    status: 'open',
    postedDate: '2026-09-14',
    requirements: 'Must have past experience teaching Cambridge syllabus.',
    genderPreference: 'Both / No Preference',
    capacity: 3,
    tutorsNeeded: 3,
    filledCount: 0,
    isClosed: false,
  },
  {
    id: 'job004',
    title: 'Elementary Foundation Tutor (Math & Amharic Literacy)',
    grade: 'Grade 4',
    subject: 'Elementary Mathematics & Amharic Reading',
    curriculum: 'Ethiopian National Curriculum',
    location: 'Kazanchis, Addis Ababa',
    rate: 'Per Company Scale',
    monthlyEstimate: 4800,
    schedule: 'Monday & Thursday afternoons',
    description: 'Encouraging tutor needed to boost confidence and handwriting/reading fluency in a friendly home environment.',
    status: 'open',
    postedDate: '2026-09-15',
    genderPreference: 'Both / No Preference',
    capacity: 1,
    tutorsNeeded: 1,
    filledCount: 0,
    isClosed: false,
  }
];

export const INITIAL_APPLICATIONS: JobApplication[] = [];

export const INITIAL_REPORTS: MonthlyReport[] = [];

export const INITIAL_SUBADMINS: SubAdminUser[] = [];

export const INITIAL_TUTOR_PAYOUTS: TutorMonthlyPayout[] = [];

