export interface InternationalCurriculumCategory {
  id: string;
  name: string;
  category: string;
  programs: string[];
}

export const NATIONAL_ETHIOPIAN_CURRICULUM_OPTIONS = [
  'KG / Early Childhood (Ages 3–6)',
  'Primary Cycle 1 (Grades 1–4)',
  'Primary Cycle 2 (Grades 5–6 • Grade 6 Regional Exam)',
  'Middle School (Grades 7–8 • Grade 8 Regional Exam)',
  'Secondary School (Grades 9–10)',
  'Preparatory / ESSLCE (Grades 11–12 • Natural & Social Science)',
];

const RAW_INTERNATIONAL_CURRICULUM_TAXONOMY: Omit<InternationalCurriculumCategory, 'category'>[] = [
  {
    id: 'ib',
    name: '1. International Baccalaureate (IB)',
    programs: [
      'IB — Primary Years Programme (PYP, ages 3–12)',
      'IB — Middle Years Programme (MYP, ages 11–16)',
      'IB — Diploma Programme (DP, ages 16–19)',
      'IB — Career-related Programme (CP, ages 16–19)',
    ],
  },
  {
    id: 'cambridge',
    name: '2. Cambridge International Curriculum (UK)',
    programs: [
      'Cambridge Early Years & Primary (ages 3–11)',
      'Cambridge Lower Secondary (ages 11–14)',
      'Cambridge Upper Secondary (IGCSE / O Levels, ages 14–16)',
      'Cambridge Advanced (International AS & A Levels, ages 16–19)',
    ],
  },
  {
    id: 'edexcel',
    name: '3. Pearson Edexcel International Curriculum (UK)',
    programs: [
      'Edexcel Primary & Lower Secondary (iPrimary, iLowerSecondary)',
      'International GCSE (Edexcel IGCSE)',
      'International Advanced Levels (Edexcel IAL)',
    ],
  },
  {
    id: 'oxfordaqa',
    name: '4. OxfordAQA International Curriculum (UK)',
    programs: [
      'Oxford International GCSEs',
      'Oxford International AS and A Levels',
    ],
  },
  {
    id: 'american',
    name: '5. American International Curriculum (Standards-Based + AP)',
    programs: [
      'Common Core State Standards (English Language Arts & Math)',
      'Next Generation Science Standards (NGSS)',
      'Advanced Placement (AP) & AP Capstone (College Board)',
      'U.S. High School Diploma program',
    ],
  },
  {
    id: 'ieyc',
    name: '6. International Early Years Curriculum (IEYC)',
    programs: [
      'IEYC — Play- and inquiry-based framework (ages 2–5)',
    ],
  },
  {
    id: 'ipc',
    name: '7. International Primary Curriculum (IPC)',
    programs: [
      'IPC — Thematic inquiry framework (ages 5–11)',
    ],
  },
  {
    id: 'imyc',
    name: '8. International Middle Years Curriculum (IMYC)',
    programs: [
      'IMYC — Concept-driven framework (ages 11–14)',
    ],
  },
  {
    id: 'eb',
    name: '9. European Baccalaureate (EB)',
    programs: [
      'EB — Multilingual framework of the European Schools',
    ],
  },
  {
    id: 'french_aefe',
    name: '10. French International Curriculum (AEFE Network)',
    programs: [
      'French AEFE — Collège / Diplôme National du Brevet (DNB)',
      'French AEFE — Lycée leading to Baccalauréat Français & Baccalauréat Français International (BFI)',
    ],
  },
  {
    id: 'german_das',
    name: '11. German International Curriculum (DAS / ZfA)',
    programs: [
      'German DAS / ZfA — Deutsches Internationales Abitur (DIA) / Abitur',
    ],
  },
  {
    id: 'canadian',
    name: '12. Canadian Provincial International Programs',
    programs: [
      'Ontario Secondary School Diploma (OSSD) Offshore Program',
      'British Columbia Offshore School Program (BC Dogwood Diploma)',
      'Alberta International School Program',
    ],
  },
  {
    id: 'australian',
    name: '13. Australian International Curriculum',
    programs: [
      'ACARA Foundation–Year 10 Framework',
      'Victorian Certificate of Education (VCE International)',
      'New South Wales Higher School Certificate (HSC)',
      'South Australian Certificate of Education (SACE International)',
      'Western Australian Certificate of Education (WACE)',
    ],
  },
  {
    id: 'swiss',
    name: '14. Swiss Federal Maturity (Maturité Suisse)',
    programs: [
      'Maturité Suisse — Swiss overseas school framework (Schweizerschulen)',
    ],
  },
  {
    id: 'indian',
    name: '15. Indian International Curricula',
    programs: [
      'CBSE International / Abroad',
      'CISCE (ICSE / ISC Abroad)',
    ],
  },
  {
    id: 'singapore',
    name: '16. Singapore-Cambridge International Curriculum',
    programs: [
      'Singapore Primary/Secondary leading to Singapore-Cambridge GCE O/A Levels',
    ],
  },
  {
    id: 'montessori',
    name: '17. Montessori Framework (International)',
    programs: [
      'Montessori — AMI child-led developmental curriculum',
    ],
  },
  {
    id: 'waldorf',
    name: '18. Waldorf / Steiner Framework (International)',
    programs: [
      'Waldorf / Steiner — Holistic arts-integrated curriculum',
    ],
  },
  {
    id: 'reggio',
    name: '19. Reggio Emilia Approach (Early Childhood)',
    programs: [
      'Reggio Emilia — Emergent project-based learning',
    ],
  },
];

export const INTERNATIONAL_CURRICULUM_TAXONOMY: InternationalCurriculumCategory[] =
  RAW_INTERNATIONAL_CURRICULUM_TAXONOMY.map((item) => ({
    ...item,
    category: item.name.replace(/^\d+\.\s*/, ''),
  }));

export const OFFICIAL_PAYMENT_ACCOUNTS = {
  holderName: 'Frehiwot Sisay',
  cbe: {
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountNumber: '1000164108035',
    holderName: 'Frehiwot Sisay',
    displayLabel: 'Commercial Bank of Ethiopia (CBE): 1000164108035 — Frehiwot Sisay',
  },
  telebirr: {
    bankName: 'Telebirr',
    accountNumber: '+251 961 173 718',
    rawPhone: '+251961173718',
    holderName: 'Frehiwot Sisay',
    displayLabel: 'Telebirr: +251 961 173 718 — Frehiwot Sisay',
  },
  boa: {
    bankName: 'Bank of Abyssinia (BOA)',
    accountNumber: '247891072',
    holderName: 'Frehiwot Sisay',
    displayLabel: 'Bank of Abyssinia: 247891072 — Frehiwot Sisay',
  },
};

export type SupportedTaxonomyLanguage = 'en' | 'am' | 'om' | 'ti' | 'so' | 'ar' | 'fr' | 'es' | 'de' | 'zh' | 'sw';

const LOCALIZED_NATIONAL_OPTIONS: Record<SupportedTaxonomyLanguage, string[]> = {
  en: NATIONAL_ETHIOPIAN_CURRICULUM_OPTIONS,
  am: [
    'KG / ቅድመ መደበኛ (ዕድሜ 3–6)',
    'የመጀመሪያ ደረጃ 1ኛ ሳይክል (ከ1ኛ–4ኛ ክፍል)',
    'የመጀመሪያ ደረጃ 2ኛ ሳይክል (ከ5ኛ–6ኛ ክፍል • የ6ኛ ክፍል ክልላዊ ፈተና)',
    'መካከለኛ ደረጃ ትምህርት ቤት (ከ7ኛ–8ኛ ክፍል • የ8ኛ ክፍል ክልላዊ ፈተና)',
    'ሁለተኛ ደረጃ ትምህርት ቤት (ከ9ኛ–10ኛ ክፍል)',
    'መሰናዶ / ESSLCE (ከ11ኛ–12ኛ ክፍል • የተፈጥሮ እና ማህበራዊ ሳይንስ)',
  ],
  om: [
    'KG / Barnoota Daa’immanii (Umrii 3–6)',
    'Sadarkaa Duraa Marsaa 1ffaa (Kutaa 1–4)',
    'Sadarkaa Duraa Marsaa 2ffaa (Kutaa 5–6 • Qormaata Naannoo Kutaa 6)',
    'Mana Barumsaa Giddugaleessaa (Kutaa 7–8 • Qormaata Naannoo Kutaa 8)',
    'Mana Barumsaa Sadarkaa 2ffaa (Kutaa 9–10)',
    'Qophaa’ina / ESSLCE (Kutaa 11–12 • Saayinsii Uumamaa & Hawaasaa)',
  ],
  ti: [
    'KG / ቅድመ ስሩዕ ትምህርቲ (ዕድመ 3–6)',
    'ቀዳማይ ብርኪ 1ይ ዑደት (ካብ 1ይ–4ይ ክፍሊ)',
    'ቀዳማይ ብርኪ 2ይ ዑደት (ካብ 5ይ–6ይ ክፍሊ • ክልላዊ ፈተና 6ይ ክፍሊ)',
    'ማእከላይ ብርኪ ቤት ትምህርቲ (ካብ 7ይ–8ይ ክፍሊ • ክልላዊ ፈተና 8ይ ክፍሊ)',
    'ካልኣይ ብርኪ ቤት ትምህርቲ (ካብ 9ይ–10ይ ክፍሊ)',
    'መሰናድኦ / ESSLCE (ካብ 11–12 ክፍሊ • ተፈጥሮኣውን ማሕበራውን ሳይንስ)',
  ],
  so: [
    'KG / Barbaarinta Carruurta Hore (Da’da 3–6)',
    'Dugsi Hoose Wareegga 1aad (Fasallada 1–4)',
    'Dugsi Hoose Wareegga 2aad (Fasallada 5–6 • Imtixaanka Gobolka Fasalka 6)',
    'Dugsi Dhexe (Fasallada 7–8 • Imtixaanka Gobolka Fasalka 8)',
    'Dugsi Sare Qaybta 1aad (Fasallada 9–10)',
    'Diyaarinta Jaamacadda / ESSLCE (Fasallada 11–12 • Sayniska & Cilmiga Bulshada)',
  ],
  ar: [
    'رياض الأطفال / الطفولة المبكرة (الأعمار 3–6)',
    'المرحلة الابتدائية الحلقة الأولى (الصفوف 1–4)',
    'المرحلة الابتدائية الحلقة الثانية (الصفوف 5–6 • الامتحان الإقليمي للصف السادس)',
    'المرحلة الإعدادية / المتوسطة (الصفوف 7–8 • الامتحان الإقليمي للصف الثامن)',
    'المرحلة الثانوية العامة (الصفوف 9–10)',
    'المرحلة التحضيرية / امتحان القبول الجامعي ESSLCE (الصفوف 11–12 • علمي وأدبي)',
  ],
  fr: [
    'Maternelle / Petite Enfance (3–6 ans)',
    'Primaire Cycle 1 (Classes de 1re à 4e année)',
    'Primaire Cycle 2 (5e–6e année • Examen régional de 6e)',
    'Collège / Cycle Moyen (7e–8e année • Examen régional de 8e)',
    'Enseignement Secondaire (9e–10e année)',
    'Lycée Préparatoire / ESSLCE (11e–12e année • Sciences Naturelles & Sociales)',
  ],
  es: [
    'Jardín de Infantes / Primera Infancia (3–6 años)',
    'Primaria Ciclo 1 (Grados 1–4)',
    'Primaria Ciclo 2 (Grados 5–6 • Examen Regional de 6.° Grado)',
    'Escuela Intermedia (Grados 7–8 • Examen Regional de 8.° Grado)',
    'Educación Secundaria (Grados 9–10)',
    'Preparatoria / ESSLCE (Grados 11–12 • Ciencias Naturales y Sociales)',
  ],
  de: [
    'Kindergarten / Vorschule (3–6 Jahre)',
    'Grundschule Zyklus 1 (Klassen 1–4)',
    'Grundschule Zyklus 2 (Klassen 5–6 • Regionale Prüfung Klasse 6)',
    'Mittelstufe (Klassen 7–8 • Regionale Prüfung Klasse 8)',
    'Sekundarstufe I (Klassen 9–10)',
    'Oberstufe / ESSLCE (Klassen 11–12 • Natur- & Sozialwissenschaften)',
  ],
  zh: [
    '幼儿园 / 早期学前启蒙（3–6岁）',
    '小学第一阶段（1–4年级）',
    '小学第二阶段（5–6年级 • 六年级区域统考）',
    '初中阶段（7–8年级 • 八年级区域统考）',
    '高中基础阶段（9–10年级）',
    '大学预科 / ESSLCE 国家高考（11–12年级 • 自然科学与社会科学）',
  ],
  sw: [
    'Chekechea / Elimu ya Awali (Umri Miaka 3–6)',
    'Shule ya Msingi Mzunguko wa 1 (Darasa la 1–4)',
    'Shule ya Msingi Mzunguko wa 2 (Darasa la 5–6 • Mtihani wa Mkoa Darasa la 6)',
    'Shule ya Kati (Darasa la 7–8 • Mtihani wa Mkoa Darasa la 8)',
    'Shule ya Sekondari (Kidato cha 9–10)',
    'Maandalizi ya Chuo Kikuu / ESSLCE (Kidato cha 11–12 • Sayansi Asilia na Jamii)',
  ],
};

export interface LocalizedCurriculumOption {
  value: string;
  label: string;
}

export function getLocalizedNationalCurriculumOptions(
  lang: SupportedTaxonomyLanguage | string = 'en'
): LocalizedCurriculumOption[] {
  const l = (lang in LOCALIZED_NATIONAL_OPTIONS ? lang : 'en') as SupportedTaxonomyLanguage;
  const labels = LOCALIZED_NATIONAL_OPTIONS[l];
  return NATIONAL_ETHIOPIAN_CURRICULUM_OPTIONS.map((val, idx) => ({
    value: val,
    label: labels[idx] || val,
  }));
}

export interface OfficialPaymentAccountItem {
  id: string;
  shortCode: string;
  provider: string;
  label: string;
  accountHolder: string;
  accountNumber: string;
  displayLabel: string;
  dropdownText: string;
}

export function getLocalizedOfficialPaymentAccounts(lang: SupportedTaxonomyLanguage | string = 'en') {
  const cbeProviders: Record<SupportedTaxonomyLanguage, string> = {
    en: 'Commercial Bank of Ethiopia (CBE)',
    am: 'የኢትዮጵያ ንግድ ባንክ (CBE)',
    om: 'Baankii Daldalaa Itoophiyaa (CBE)',
    ti: 'ንግዲ ባንኪ ኢትዮጵያ (CBE)',
    so: 'Bangiga Ganacsiga Itoobiya (CBE)',
    ar: 'البنك التجاري الإثيوبي (CBE)',
    fr: 'Banque Commerciale d’Éthiopie (CBE)',
    es: 'Banco Comercial de Etiopía (CBE)',
    de: 'Commercial Bank of Ethiopia (CBE)',
    zh: '埃塞俄比亚商业银行 (CBE)',
    sw: 'Benki ya Biashara ya Ethiopia (CBE)',
  };

  const boaProviders: Record<SupportedTaxonomyLanguage, string> = {
    en: 'Bank of Abyssinia (BOA)',
    am: 'አቢሲኒያ ባንክ (BOA)',
    om: 'Baankii Abisiiniyaa (BOA)',
    ti: 'ባንኪ ኣቢሲኒያ (BOA)',
    so: 'Bangiga Abyssinia (BOA)',
    ar: 'بنك أبيسينيا (BOA)',
    fr: 'Banque d’Abyssinie (BOA)',
    es: 'Banco de Abisinia (BOA)',
    de: 'Bank of Abyssinia (BOA)',
    zh: '阿比西尼亚银行 (BOA)',
    sw: 'Benki ya Abyssinia (BOA)',
  };

  const telebirrProviders: Record<SupportedTaxonomyLanguage, string> = {
    en: 'Telebirr',
    am: 'ቴሌብር (Telebirr)',
    om: 'Telebirr',
    ti: 'ቴሌብር (Telebirr)',
    so: 'Telebirr',
    ar: 'تيليبر (Telebirr)',
    fr: 'Telebirr',
    es: 'Telebirr',
    de: 'Telebirr',
    zh: 'Telebirr 移动支付',
    sw: 'Telebirr',
  };

  const holderNames: Record<SupportedTaxonomyLanguage, string> = {
    en: 'Frehiwot Sisay',
    am: 'ፍሬሕይወት ሲሳይ (Frehiwot Sisay)',
    om: 'Frehiwot Sisay',
    ti: 'ፍሬሕይወት ሲሳይ (Frehiwot Sisay)',
    so: 'Frehiwot Sisay',
    ar: 'فريهوت سيساي (Frehiwot Sisay)',
    fr: 'Frehiwot Sisay',
    es: 'Frehiwot Sisay',
    de: 'Frehiwot Sisay',
    zh: 'Frehiwot Sisay',
    sw: 'Frehiwot Sisay',
  };

  const l = (lang in cbeProviders ? lang : 'en') as SupportedTaxonomyLanguage;
  const holder = holderNames[l];

  const cbeDisplay = `${cbeProviders[l]}: 1000164108035 — ${holder}`;
  const telebirrDisplay = `${telebirrProviders[l]}: +251 961 173 718 — ${holder}`;
  const boaDisplay = `${boaProviders[l]}: 247891072 — ${holder}`;

  const list: OfficialPaymentAccountItem[] = [
    {
      id: 'cbe',
      shortCode: 'CBE',
      provider: cbeProviders[l],
      label: cbeProviders[l],
      accountHolder: holder,
      accountNumber: '1000164108035',
      displayLabel: cbeDisplay,
      dropdownText: cbeDisplay,
    },
    {
      id: 'telebirr',
      shortCode: 'Telebirr',
      provider: telebirrProviders[l],
      label: telebirrProviders[l],
      accountHolder: holder,
      accountNumber: '+251 961 173 718',
      displayLabel: telebirrDisplay,
      dropdownText: telebirrDisplay,
    },
    {
      id: 'boa',
      shortCode: 'BOA',
      provider: boaProviders[l],
      label: boaProviders[l],
      accountHolder: holder,
      accountNumber: '247891072',
      displayLabel: boaDisplay,
      dropdownText: boaDisplay,
    },
  ];

  return Object.assign(list, {
    holderName: holder,
    cbe: { ...OFFICIAL_PAYMENT_ACCOUNTS.cbe, bankName: cbeProviders[l], holderName: holder, displayLabel: cbeDisplay },
    telebirr: { ...OFFICIAL_PAYMENT_ACCOUNTS.telebirr, bankName: telebirrProviders[l], holderName: holder, displayLabel: telebirrDisplay },
    boa: { ...OFFICIAL_PAYMENT_ACCOUNTS.boa, bankName: boaProviders[l], holderName: holder, displayLabel: boaDisplay },
  });
}


