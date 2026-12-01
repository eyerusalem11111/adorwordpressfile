import { TutoringJob, ActiveView } from '../types';

export const CANONICAL_BASE_URL = 'https://adortutorial.com';

export const DEFAULT_SEO_METADATA = {
  metadataBase: CANONICAL_BASE_URL,
  title: {
    default: "Ador Tutorial Center | Ethiopia's Leading 1-on-1 Academic Tutoring Platform",
    template: '%s | Ador Tutorial Center',
  },
  description:
    'Premier 1-on-1 home and online academic tutoring across Ethiopia from KG to University. Expert certified tutors for national and international Cambridge IGCSE, A-Levels, and IB programs.',
  keywords: [
    'Ador Tutorial Center',
    'tutor',
    'study',
    'home tutor Addis Ababa',
    'online tutoring Ethiopia',
    'IGCSE tutor Ethiopia',
    'home tutoring Addis Ababa',
    'private tutor Ethiopia',
    '1-on-1 tutor',
    'IGCSE tutor Addis',
    'national exam preparation Ethiopia',
    'KG to university tutoring',
  ],
  openGraph: {
    title: 'Ador Tutorial Center — Excellence in 1-on-1 Academic Tutoring',
    description:
      'Connect with certified, background-checked senior educators across Ethiopia for personalized student success.',
    url: CANONICAL_BASE_URL,
    siteName: 'Ador Tutorial Center',
    locale: 'en_US',
    type: 'website',
  },
};

const KNOWN_JOB_SLUGS: Record<string, string> = {
  'job-101': 'grade-12-physics-chemistry-bole-atlas',
  'job-102': 'grade-8-ministry-exam-math-cmc-michael',
  'job-103': 'cambridge-igcse-math-old-airport',
  'job-104': 'elementary-foundation-math-amharic-kazanchis',
};

export function getJobCanonicalSlug(job: TutoringJob): string {
  if (KNOWN_JOB_SLUGS[job.id]) {
    return KNOWN_JOB_SLUGS[job.id];
  }
  const combined = `${job.title} ${job.location}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return combined.slice(0, 64) || job.id;
}

export function getJobCanonicalPath(job: TutoringJob): string {
  return `/jobs/${getJobCanonicalSlug(job)}`;
}

export function findJobByRouteParam(jobs: TutoringJob[], param: string): TutoringJob | undefined {
  const clean = decodeURIComponent(param || '').trim().toLowerCase();
  if (!clean) return undefined;

  return jobs.find((j) => {
    if (j.id.toLowerCase() === clean) return true;
    const slug = getJobCanonicalSlug(j).toLowerCase();
    return slug === clean || slug.includes(clean) || clean.includes(slug);
  });
}

export function getWordPressBasePath(): string {
  if (typeof window === 'undefined') return '';
  try {
    const wpSiteUrl = (window as any).ADOR_WP_CONFIG?.siteUrl;
    if (wpSiteUrl && typeof wpSiteUrl === 'string') {
      const parsed = new URL(wpSiteUrl, window.location.origin);
      const basePath = parsed.pathname.replace(/\/+$/, '');
      if (basePath && basePath !== '/') {
        return basePath;
      }
    }
  } catch {
    // ignore URL parse error
  }
  return '';
}

export function resolveSitePath(targetPath: string): string {
  const cleanTarget = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
  const basePath = getWordPressBasePath();
  if (!basePath) return cleanTarget;
  if (cleanTarget === '/') return `${basePath}/`;
  if (cleanTarget.startsWith(`${basePath}/`)) return cleanTarget;
  return `${basePath}${cleanTarget}`;
}

export interface ParsedDeepRoute {
  view: ActiveView;
  sectionId?: string;
  jobSlugOrId?: string;
  modal?: 'register-parent' | 'register-tutor';
  canonicalPath: string;
}

export function parseDeepRoute(pathname: string, hash: string): ParsedDeepRoute {
  let cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const basePath = getWordPressBasePath();
  if (basePath && cleanPath.startsWith(basePath)) {
    cleanPath = cleanPath.slice(basePath.length) || '/';
  }
  const cleanHash = (hash || '').replace(/^#/, '').toLowerCase();
  const wpInitialView =
    typeof window !== 'undefined' ? String((window as any).ADOR_WP_CONFIG?.initialView || '').toLowerCase() : '';

  if (
    cleanPath === '/dashboard/parent' ||
    cleanPath.endsWith('/dashboard/parent') ||
    cleanPath === '/parent-portal' ||
    cleanPath.endsWith('/parent-portal') ||
    cleanHash === 'parent' ||
    cleanHash === 'dashboard/parent' ||
    wpInitialView === 'parent'
  ) {
    return { view: 'parent', canonicalPath: '/dashboard/parent' };
  }
  if (
    cleanPath === '/dashboard/tutor' ||
    cleanPath.endsWith('/dashboard/tutor') ||
    cleanPath === '/tutor-portal' ||
    cleanPath.endsWith('/tutor-portal') ||
    cleanHash === 'tutor' ||
    cleanHash === 'dashboard/tutor' ||
    wpInitialView === 'tutor'
  ) {
    return { view: 'tutor', canonicalPath: '/dashboard/tutor' };
  }
  if (
    cleanPath === '/dashboard/admin' ||
    cleanPath.endsWith('/dashboard/admin') ||
    cleanPath === '/admin-portal' ||
    cleanPath.endsWith('/admin-portal') ||
    cleanHash === 'admin' ||
    cleanHash === 'dashboard/admin' ||
    wpInitialView === 'admin'
  ) {
    return { view: 'admin', canonicalPath: '/dashboard/admin' };
  }
  if (cleanPath === '/curriculum' || cleanPath.endsWith('/curriculum') || cleanHash === 'educational-levels') {
    return { view: 'website', sectionId: 'educational-levels', canonicalPath: '/curriculum' };
  }
  if (cleanPath === '/contact' || cleanPath.endsWith('/contact') || cleanHash === 'contact') {
    return { view: 'website', sectionId: 'contact', canonicalPath: '/contact' };
  }
  if (cleanPath === '/careers' || cleanPath === '/jobs' || cleanPath.endsWith('/careers') || cleanPath.endsWith('/jobs') || cleanHash === 'jobs' || cleanHash === 'careers') {
    return { view: 'website', sectionId: 'jobs', canonicalPath: '/jobs' };
  }
  const jobsIdx = cleanPath.indexOf('/jobs/');
  if (jobsIdx !== -1) {
    const jobSlugOrId = cleanPath.slice(jobsIdx + '/jobs/'.length);
    return {
      view: 'website',
      sectionId: 'jobs',
      jobSlugOrId,
      canonicalPath: `/jobs/${jobSlugOrId}`,
    };
  }
  const careersIdx = cleanPath.indexOf('/careers/');
  if (careersIdx !== -1) {
    const jobSlugOrId = cleanPath.slice(careersIdx + '/careers/'.length);
    return {
      view: 'website',
      sectionId: 'jobs',
      jobSlugOrId,
      canonicalPath: `/jobs/${jobSlugOrId}`,
    };
  }
  if (cleanHash.startsWith('jobs/')) {
    const jobSlugOrId = cleanHash.slice('jobs/'.length);
    return {
      view: 'website',
      sectionId: 'jobs',
      jobSlugOrId,
      canonicalPath: `/jobs/${jobSlugOrId}`,
    };
  }
  if (cleanHash.startsWith('careers/')) {
    const jobSlugOrId = cleanHash.slice('careers/'.length);
    return {
      view: 'website',
      sectionId: 'jobs',
      jobSlugOrId,
      canonicalPath: `/jobs/${jobSlugOrId}`,
    };
  }
  if (cleanPath === '/register/parent' || cleanPath.endsWith('/register/parent')) {
    return {
      view: 'website',
      sectionId: 'register',
      modal: 'register-parent',
      canonicalPath: '/register/parent',
    };
  }
  if (cleanPath === '/register/tutor' || cleanPath.endsWith('/register/tutor')) {
    return {
      view: 'website',
      sectionId: 'register',
      modal: 'register-tutor',
      canonicalPath: '/register/tutor',
    };
  }

  return { view: 'website', canonicalPath: '/' };
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(url: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function buildStructuredDataJsonLd(jobs: TutoringJob[], activeJob?: TutoringJob | null): Record<string, any> {
  const openJobs = jobs.filter((j) => j.status === 'open');
  const jobPostings = (activeJob ? [activeJob] : openJobs).map((job) => ({
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.description} Grade: ${job.grade}. Subject: ${job.subject}. Schedule: ${job.schedule}.`,
    identifier: {
      '@type': 'PropertyValue',
      name: 'Ador Tutorial Center',
      value: job.id,
    },
    datePosted: job.postedDate || '2026-09-14',
    validThrough: '2027-09-14T23:59:59Z',
    employmentType: 'PART_TIME',
    hiringOrganization: {
      '@type': 'EducationalOrganization',
      name: 'Ador Tutorial Center',
      sameAs: CANONICAL_BASE_URL,
      logo: `${CANONICAL_BASE_URL}/ador-logo-mark.png`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location || 'Addis Ababa',
        addressCountry: 'ET',
      },
    },
    url: `${CANONICAL_BASE_URL}${getJobCanonicalPath(job)}`,
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'ETB',
      value: {
        '@type': 'QuantitativeValue',
        value: job.monthlyEstimate || 8000,
        unitText: 'MONTH',
      },
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${CANONICAL_BASE_URL}/#organization`,
        name: 'Ador Tutorial Center',
        slogan: 'Seniority Tutors for all — From Kg to University',
        url: CANONICAL_BASE_URL,
        logo: `${CANONICAL_BASE_URL}/ador-logo-mark.png`,
        description: DEFAULT_SEO_METADATA.description,
        telephone: '+251912629431',
        email: 'info@adortutorial.com',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'ET',
          addressLocality: 'Addis Ababa',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '312',
          bestRating: '5',
          worstRating: '1',
        },
        sameAs: [
          'https://t.me/ADORTUTOR',
          'https://t.me/ADORTUTORS',
          'https://wa.me/251912629431',
        ],
      },
      ...jobPostings,
    ],
  };
}

export function syncDocumentSeoAndSchema(params: {
  canonicalPath: string;
  jobs: TutoringJob[];
  activeJob?: TutoringJob | null;
}): void {
  if (typeof document === 'undefined') return;
  const { canonicalPath, jobs, activeJob } = params;

  let pageTitle = DEFAULT_SEO_METADATA.title.default;
  let pageDescription = DEFAULT_SEO_METADATA.description;

  if (activeJob) {
    pageTitle = `${activeJob.title} (${activeJob.location}) | Ador Tutorial Center`;
    pageDescription = `${activeJob.description} Apply now for ${activeJob.subject} (${activeJob.grade}) tutoring in ${activeJob.location}.`;
  } else if (canonicalPath === '/parent-portal') {
    pageTitle = 'Parent & Student Portal | Ador Tutorial Center';
    pageDescription =
      'Manage monthly tuition payments, inspect verified tutor attendance, and review academic progress reports.';
  } else if (canonicalPath === '/tutor-portal') {
    pageTitle = 'Certified Educator Workspace | Ador Tutorial Center';
    pageDescription =
      'Browse active 1-on-1 tutoring placements in Addis Ababa, submit attendance sheets, and manage monthly reports.';
  } else if (canonicalPath === '/admin-portal') {
    pageTitle = 'Executive Administration Desk | Ador Tutorial Center';
    pageDescription =
      'Verify parent tuition receipts, accredit 21-point tutor credentials, and manage placements.';
  } else if (canonicalPath === '/curriculum') {
    pageTitle = 'Academic Curriculum (KG to University, IGCSE, IB) | Ador Tutorial Center';
    pageDescription =
      'Explore our 1-on-1 home and online tutoring programs for Ethiopian National Curriculum, Cambridge IGCSE, A-Levels, and IB.';
  } else if (canonicalPath === '/careers') {
    pageTitle = 'Active Tutoring Vacancies & Educator Careers | Ador Tutorial Center';
    pageDescription =
      'Apply for open home and online tutoring positions across Addis Ababa. Competitive monthly compensation for BSc, MSc, and PhD educators.';
  } else if (canonicalPath === '/contact') {
    pageTitle = 'Direct Academic Consultation & Contact | Ador Tutorial Center';
    pageDescription =
      'Contact Ador Tutorial Center in Addis Ababa via phone, Telegram (@adortutors), or WhatsApp for immediate student placement.';
  } else if (canonicalPath === '/register/parent') {
    pageTitle = 'Parent & Student Intake Registration | Ador Tutorial Center';
    pageDescription =
      'Request a vetted 1-on-1 private home or online tutor for your child from KG to University in Ethiopia.';
  } else if (canonicalPath === '/register/tutor') {
    pageTitle = '21-Point Educator Accreditation & Registration | Ador Tutorial Center';
    pageDescription =
      'Register as a certified private tutor with Ador Tutorial Center in Addis Ababa, Ethiopia.';
  }

  const fullCanonicalUrl = `${CANONICAL_BASE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;

  document.title = pageTitle;
  upsertMetaTag('name', 'description', pageDescription);
  upsertMetaTag('name', 'keywords', DEFAULT_SEO_METADATA.keywords.join(', '));
  upsertMetaTag('property', 'og:title', activeJob ? pageTitle : DEFAULT_SEO_METADATA.openGraph.title);
  upsertMetaTag(
    'property',
    'og:description',
    activeJob ? pageDescription : DEFAULT_SEO_METADATA.openGraph.description
  );
  upsertMetaTag('property', 'og:url', fullCanonicalUrl);
  upsertMetaTag('property', 'og:site_name', DEFAULT_SEO_METADATA.openGraph.siteName);
  upsertMetaTag('property', 'og:locale', DEFAULT_SEO_METADATA.openGraph.locale);
  upsertMetaTag('property', 'og:type', DEFAULT_SEO_METADATA.openGraph.type);
  upsertMetaTag('name', 'twitter:title', activeJob ? pageTitle : DEFAULT_SEO_METADATA.openGraph.title);
  upsertMetaTag('name', 'twitter:description', pageDescription);
  upsertCanonicalLink(fullCanonicalUrl);

  const jsonLdPayload = buildStructuredDataJsonLd(jobs, activeJob);
  let scriptEl = document.getElementById('ador-dynamic-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'ador-dynamic-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLdPayload);
}

/**
 * Sanitizes plain text input against XSS injection vectors.
 */
export function sanitizeTextInput(input: string): string {
  if (!input) return '';
  return String(input)
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

/**
 * Validates and sanitizes dynamic URLs before rendering inside iframes or preview canvases.
 */
export function sanitizeSafeDocumentUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (
    trimmed.startsWith('data:application/pdf;base64,') ||
    trimmed.startsWith('data:image/png;base64,') ||
    trimmed.startsWith('data:image/jpeg;base64,') ||
    trimmed.startsWith('data:image/webp;base64,') ||
    trimmed.startsWith('data:image/svg+xml;utf8,') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }
  return '';
}
