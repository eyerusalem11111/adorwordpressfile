import { SupportedLanguage } from '../types';

export interface AdminMultilingualTranslations {
  // --- Daily Reports KPI & Tab & Desk ---
  kpiDailyReportsTitle: string;
  kpiDailyReportsBadgeToVerify: string;
  kpiDailyReportsDesc: string;
  tabDailyReports: string;
  
  // Daily Reports Header
  dailyReportsHeaderBadge: string;
  dailyReportsHeaderTitle: string;
  dailyReportsHeaderDesc: string;
  
  // Filters & Search
  filterLabel: string;
  filterAllDaily: string;
  filterUnverified: string;
  filterVerified: string;
  searchDailyPlaceholder: string;
  
  // Table Column Headers
  colStudentParent: string;
  colDateHours: string;
  colSubjectTopic: string;
  colStrengthsGrowth: string;
  colSessionProof: string;
  colStatus: string;
  colVerificationAction: string;
  
  // Row Labels & Badges
  labelTutorPrefix: string;
  labelHoursTutored: string;
  labelStrengths: string;
  labelGrowth: string;
  btnViewProof: string;
  labelNoImage: string;
  badgeVerified: string;
  badgePendingReview: string;
  btnVerifySession: string;
  btnVerifiedDone: string;
  toastDailyVerified: string;

  // Proof Modal
  modalProofTitle: string;
  modalStudentPrefix: string;
  modalCloseBtn: string;

  // --- Parent Queries KPI & Tab & Desk ---
  kpiParentQueriesTitle: string;
  kpiParentQueriesBadgePending: string;
  kpiParentQueriesDesc: string;
  tabParentQueries: string;

  // Parent Queries Header
  parentQueriesBadgeHelpdesk: string;
  parentQueriesBadgeDirect: string;
  parentQueriesHeaderTitle: string;
  parentQueriesHeaderDesc: string;

  // Filters & Search
  filterAllQueries: string;
  filterPendingQueries: string;
  filterResolvedQueries: string;
  searchQueriesPlaceholder: string;

  // Card Content & Actions
  defaultInquirySubject: string;
  badgeResolved: string;
  badgePendingAction: string;
  labelParentContact: string;
  btnCallParent: string;
  btnEmailParent: string;
  btnMarkResolved: string;
  btnReopenQuery: string;
  toastQueryUpdated: string;
}

const ADMIN_I18N: Record<SupportedLanguage, AdminMultilingualTranslations> = {
  en: {
    kpiDailyReportsTitle: 'Daily Reports',
    kpiDailyReportsBadgeToVerify: 'To Verify',
    kpiDailyReportsDesc: 'Daily session attendance logs',
    tabDailyReports: 'Daily Reports',

    dailyReportsHeaderBadge: 'Tutor Attendance Logs',
    dailyReportsHeaderTitle: 'Daily Submitted Tutoring & Attendance Reports',
    dailyReportsHeaderDesc: 'Admin and Sub-Admin live verification desk for daily completed tutoring sessions, topics covered, and attendance screenshots.',

    filterLabel: 'Filter:',
    filterAllDaily: 'All Daily Logs',
    filterUnverified: 'Unverified',
    filterVerified: 'Verified',
    searchDailyPlaceholder: 'Search by student name, tutor name, parent email, or subject topic...',

    colStudentParent: 'Student & Parent',
    colDateHours: 'Date & Hours',
    colSubjectTopic: 'Subject / Curriculum Topic',
    colStrengthsGrowth: 'Strengths & Improvement Notes',
    colSessionProof: 'Session Proof',
    colStatus: 'Status',
    colVerificationAction: 'Verification Action',

    labelTutorPrefix: 'Tutor:',
    labelHoursTutored: 'Hours Tutored',
    labelStrengths: 'Strengths:',
    labelGrowth: 'Growth:',
    btnViewProof: 'View Proof',
    labelNoImage: 'No Image',
    badgeVerified: 'Verified',
    badgePendingReview: 'Pending Review',
    btnVerifySession: '✔ Verify Session',
    btnVerifiedDone: '✓ Verified',
    toastDailyVerified: 'Daily attendance report verified by Ador Coordination Desk!',

    modalProofTitle: 'Daily Session Proof',
    modalStudentPrefix: 'Student:',
    modalCloseBtn: '✕ Close',

    kpiParentQueriesTitle: 'Parent Queries',
    kpiParentQueriesBadgePending: 'Pending',
    kpiParentQueriesDesc: 'Live inquiries & requests',
    tabParentQueries: 'Parent Queries',

    parentQueriesBadgeHelpdesk: 'Parent Helpdesk',
    parentQueriesBadgeDirect: 'Direct Messages',
    parentQueriesHeaderTitle: 'Parent Inquiries & Message Queries',
    parentQueriesHeaderDesc: 'Review and respond to parent queries, schedule updates, rescheduling requests, and academic feedback.',

    filterAllQueries: 'All Queries',
    filterPendingQueries: 'Pending',
    filterResolvedQueries: 'Resolved',
    searchQueriesPlaceholder: 'Search by parent name, email, subject, or message text...',

    defaultInquirySubject: 'Parent Inquiry',
    badgeResolved: 'Resolved',
    badgePendingAction: 'Pending Action',
    labelParentContact: 'Parent Contact:',
    btnCallParent: 'Call',
    btnEmailParent: 'Email',
    btnMarkResolved: '✔ Mark Resolved',
    btnReopenQuery: 'Re-open Query',
    toastQueryUpdated: 'Parent message query status updated successfully!',
  },

  am: {
    kpiDailyReportsTitle: 'ዕለታዊ ሪፖርቶች',
    kpiDailyReportsBadgeToVerify: 'ሊረጋገጡ የሚገባቸው',
    kpiDailyReportsDesc: 'ዕለታዊ የክፍለ-ጊዜ መዝገቦች',
    tabDailyReports: 'ዕለታዊ ሪፖርቶች',

    dailyReportsHeaderBadge: 'የትምህርት ክትትል መዝገብ',
    dailyReportsHeaderTitle: 'ዕለታዊ የተጠናቀቁ የማስተማር እና የክትትል ሪፖርቶች',
    dailyReportsHeaderDesc: 'ለተጠናቀቁ ዕለታዊ የማስተማር ክፍለ-ጊዜዎች፣ ለተሸፈኑ ርዕሶች እና የክትትል ማስረጃዎች የአስተዳዳሪ ማረጋገጫ ጠረጴዛ።',

    filterLabel: 'አጣራ፦',
    filterAllDaily: 'ሁሉም ዕለታዊ መዝገቦች',
    filterUnverified: 'ያልተረጋገጡ',
    filterVerified: 'የተረጋገጡ',
    searchDailyPlaceholder: 'በተማሪ ስም፣ በአስተማሪ ስም፣ በወላጅ ኢሜይል ወይም በትምህርት ዓይነት ይፈልጉ...',

    colStudentParent: 'ተማሪ እና ወላጅ',
    colDateHours: 'ቀን እና ሰዓታት',
    colSubjectTopic: 'የትምህርት ዓይነት / ርዕስ',
    colStrengthsGrowth: 'ጥንካሬዎች እና የማሻሻያ ማስታወሻዎች',
    colSessionProof: 'የክፍለ-ጊዜ ማረጋገጫ',
    colStatus: 'ሁኔታ',
    colVerificationAction: 'የማረጋገጫ እርምጃ',

    labelTutorPrefix: 'አስተማሪ፦',
    labelHoursTutored: 'የተማረበት ሰዓት',
    labelStrengths: 'ጥንካሬዎች፦',
    labelGrowth: 'የእድገት አቅጣጫ፦',
    btnViewProof: 'ማረጋገጫ ይመልከቱ',
    labelNoImage: 'ምስል የለም',
    badgeVerified: 'ተረጋግጧል',
    badgePendingReview: 'በግምገማ ላይ',
    btnVerifySession: '✔ ክፍለ-ጊዜውን አረጋግጥ',
    btnVerifiedDone: '✓ ተረጋግጧል',
    toastDailyVerified: 'ዕለታዊ የክትትል ሪፖርት በአዶር አስተዳደር ማስተባበሪያ ጠረጴዛ ተረጋግጧል!',

    modalProofTitle: 'ዕለታዊ የክፍለ-ጊዜ ማረጋገጫ',
    modalStudentPrefix: 'ተማሪ፦',
    modalCloseBtn: '✕ ዝጋ',

    kpiParentQueriesTitle: 'የወላጆች ጥያቄዎች',
    kpiParentQueriesBadgePending: 'በመጠባበቅ ላይ',
    kpiParentQueriesDesc: 'የቀጥታ ጥያቄዎች እና መልዕክቶች',
    tabParentQueries: 'የወላጆች ጥያቄዎች',

    parentQueriesBadgeHelpdesk: 'የወላጆች ድጋፍ መስጫ',
    parentQueriesBadgeDirect: 'ቀጥታ መልዕክቶች',
    parentQueriesHeaderTitle: 'የወላጆች ጥያቄዎች እና የመልዕክት ቅሬታዎች',
    parentQueriesHeaderDesc: 'የወላጆች ጥያቄዎችን፣ የጊዜ ሰሌዳ ለውጦችን፣ የማካካሻ ጥያቄዎችን እና አካዳሚያዊ አስተያየቶችን ይገምግሙና ይመልሱ።',

    filterAllQueries: 'ሁሉም ጥያቄዎች',
    filterPendingQueries: 'ያልተመለሱ',
    filterResolvedQueries: 'የተፈቱ',
    searchQueriesPlaceholder: 'በወላጅ ስም፣ ኢሜይል፣ ርዕስ ወይም የመልዕክት ጽሑፍ ይፈልጉ...',

    defaultInquirySubject: 'የወላጅ ጥያቄ',
    badgeResolved: 'የተፈታ',
    badgePendingAction: 'እርምጃ የሚጠብቅ',
    labelParentContact: 'የወላጅ አድራሻ፦',
    btnCallParent: 'ደውል',
    btnEmailParent: 'ኢሜይል',
    btnMarkResolved: '✔ ተፈትቷል በል',
    btnReopenQuery: 'እንደገና ክፈት',
    toastQueryUpdated: 'የወላጅ መልዕክት ሁኔታ በተሳካ ሁኔታ ተቀይሯል!',
  },

  om: {
    kpiDailyReportsTitle: 'Gabaasa Guyyaa',
    kpiDailyReportsBadgeToVerify: 'Mirkaneessuuf',
    kpiDailyReportsDesc: 'Galmee hordoffii guyyaa',
    tabDailyReports: 'Gabaasa Guyyaa',

    dailyReportsHeaderBadge: 'Galmee Hordoffii Barsiisotaa',
    dailyReportsHeaderTitle: 'Gabaasa Barsiisuu fi Hordoffii Guyyaa Dhihaate',
    dailyReportsHeaderDesc: 'Iddoo mirkaneessaa bulchiinsaa kan barumsa guyyaa xumurame, mata-duree fi suuraa hordoffii.',

    filterLabel: 'Calali:',
    filterAllDaily: 'Galmee Guyyaa Hundaa',
    filterUnverified: 'Kan hin mirkanoofne',
    filterVerified: 'Mirkanaa\'e',
    searchDailyPlaceholder: 'Maqaa barataa, barsiisaa, imeelii maatii ykn mata-dureen barbaadi...',

    colStudentParent: 'Barataa fi Maatii',
    colDateHours: 'Guyyaa fi Sa\'aatii',
    colSubjectTopic: 'Gosa Barnootaa / Mata-duree',
    colStrengthsGrowth: 'Ciminaalee fi Yaada Fooyya\'iinsaa',
    colSessionProof: 'Ragaa Yeroo Barnootaa',
    colStatus: 'Haala',
    colVerificationAction: 'Tarkaanfii Mirkaneessuu',

    labelTutorPrefix: 'Barsiisaa:',
    labelHoursTutored: 'Sa\'aatii Barsiifame',
    labelStrengths: 'Ciminaalee:',
    labelGrowth: 'Guddina:',
    btnViewProof: 'Ragaa Ilaali',
    labelNoImage: 'Suurri Hin Jiru',
    badgeVerified: 'Mirkanaa\'e',
    badgePendingReview: 'Gamaaggama Keessa',
    btnVerifySession: '✔ Yeroo Mirkaneessi',
    btnVerifiedDone: '✓ Mirkanaa\'e',
    toastDailyVerified: 'Gabaasni hordoffii guyyaa Waajjira Qindeessaa Adooritiin mirkanaa\'eera!',

    modalProofTitle: 'Ragaa Yeroo Barnootaa Guyyaa',
    modalStudentPrefix: 'Barataa:',
    modalCloseBtn: '✕ Cufi',

    kpiParentQueriesTitle: 'Gaaffilee Maatii',
    kpiParentQueriesBadgePending: 'Eeggachaa jira',
    kpiParentQueriesDesc: 'Gaaffilee fi iyyannoo kallattii',
    tabParentQueries: 'Gaaffilee Maatii',

    parentQueriesBadgeHelpdesk: 'Dhaabbata Deeggarsa Maatii',
    parentQueriesBadgeDirect: 'Ergaa Kallattii',
    parentQueriesHeaderTitle: 'Gaaffilee fi Qorannoo Maatii',
    parentQueriesHeaderDesc: 'Gaaffilee maatii, jijjiirama yeroo, sagantaa fi yaada barnootaa hordofaa deebisaa.',

    filterAllQueries: 'Gaaffilee Hundaa',
    filterPendingQueries: 'Eeggachaa jira',
    filterResolvedQueries: 'Furmaata Argatan',
    searchQueriesPlaceholder: 'Maqaa maatii, imeelii, mata-duree ykn barruu ergaatiin barbaadi...',

    defaultInquirySubject: 'Gaaffii Maatii',
    badgeResolved: 'Furmaata Argate',
    badgePendingAction: 'Tarkaanfii Eegaa Jira',
    labelParentContact: 'Qunnamtii Maatii:',
    btnCallParent: 'Bilbili',
    btnEmailParent: 'Imeelii',
    btnMarkResolved: '✔ Furtuu Ta\'e',
    btnReopenQuery: 'Ammas Bani',
    toastQueryUpdated: 'Haalli ergaa maatii milkaa\'inaan haaromfameera!',
  },

  ti: {
    kpiDailyReportsTitle: 'ዕለታዊ ሪፖርት',
    kpiDailyReportsBadgeToVerify: 'ክረጋገጽ ዘለዎ',
    kpiDailyReportsDesc: 'ዕለታዊ መዝገብ ክፍለ-ጊዜታት',
    tabDailyReports: 'ዕለታዊ ሪፖርት',

    dailyReportsHeaderBadge: 'ናይ መምህራን ክትትል መዝገብ',
    dailyReportsHeaderTitle: 'ዕለታዊ ዝተወድኡ ናይ ምምሃርን ክትትልን ሪፖርታት',
    dailyReportsHeaderDesc: 'ናይ ዝተዛዘሙ ክፍለ-ጊዜታት፣ ዝተሸፈኑ ኣርእስትን ናይ ክትትል ስእልታትን መረጋገጺ ሰሌዳ።',

    filterLabel: 'ምረጽ፦',
    filterAllDaily: 'ኩሎም ዕለታዊ መዛግብቲ',
    filterUnverified: 'ዘይተረጋገጹ',
    filterVerified: 'ዝተረጋገጹ',
    searchDailyPlaceholder: 'ብሽም ተማሃራይ፣ መምህር፣ ኢመይል ወላዲ ወይ ዓውደ ትምህርቲ ድለዩ...',

    colStudentParent: 'ተማሃራይን ወላድን',
    colDateHours: 'ዕለትን ሰዓታትን',
    colSubjectTopic: 'ዓይነት ትምህርቲ / ኣርእስቲ',
    colStrengthsGrowth: 'ጥንካረታትን መተሓሳሰቢታትን',
    colSessionProof: 'መረጋገጺ ክፍለ-ጊዜ',
    colStatus: 'ኩነታት',
    colVerificationAction: 'ስጉምቲ መረጋገጺ',

    labelTutorPrefix: 'መምህር፦',
    labelHoursTutored: 'ዝተማህረሉ ሰዓት',
    labelStrengths: 'ጥንካረታት፦',
    labelGrowth: 'ዕቤት፦',
    btnViewProof: 'መረጋገጺ ርአ',
    labelNoImage: 'ስእሊ የለን',
    badgeVerified: 'ተረጋገጸ',
    badgePendingReview: 'ኣብ ገምጋም ዘሎ',
    btnVerifySession: '✔ ክፍለ-ጊዜ ኣረጋግጽ',
    btnVerifiedDone: '✓ ተረጋገጸ',
    toastDailyVerified: 'ዕለታዊ ሪፖርት ብኣዶር ኣተሓባባሪ ቤት ጽሕፈት ተረጋገጸ!',

    modalProofTitle: 'ዕለታዊ መረጋገጺ ክፍለ-ጊዜ',
    modalStudentPrefix: 'ተማሃራይ፦',
    modalCloseBtn: '✕ ዕጾ',

    kpiParentQueriesTitle: 'ሕቶታት ወለዲ',
    kpiParentQueriesBadgePending: 'ዝጽበ ዘሎ',
    kpiParentQueriesDesc: 'ቀጥታ ሕቶታትን መልእኽትታትን',
    tabParentQueries: 'ሕቶታት ወለዲ',

    parentQueriesBadgeHelpdesk: 'ደገፍ ወለዲ',
    parentQueriesBadgeDirect: 'ቀጥታ መልእኽቲ',
    parentQueriesHeaderTitle: 'ሕቶታት ወለድን ናይ መልእኽቲ ሕቶታትን',
    parentQueriesHeaderDesc: 'ናይ ወለዲ ሕቶታት፣ ምትዕርራይ ግዜን ናይ ትምህርቲ ርእይቶታትን መርምሩን መልሱን።',

    filterAllQueries: 'ኩሎም ሕቶታት',
    filterPendingQueries: 'ዘይተመለሱ',
    filterResolvedQueries: 'ዝተፈትሑ',
    searchQueriesPlaceholder: 'ብሽም ወላዲ፣ ኢመይል፣ ኣርእስቲ ወይ መልእኽቲ ድለዩ...',

    defaultInquirySubject: 'ሕቶ ወላዲ',
    badgeResolved: 'ዝተፈትሐ',
    badgePendingAction: 'ስጉምቲ ዝጽበ',
    labelParentContact: 'መረኸቢ ወላዲ፦',
    btnCallParent: 'ደውል',
    btnEmailParent: 'ኢመይል',
    btnMarkResolved: '✔ ተፈቲሑ',
    btnReopenQuery: 'እንደገና ክፈት',
    toastQueryUpdated: 'ኩነታት መልእኽቲ ወላዲ ብዓወት ተቐይሩ!',
  },

  so: {
    kpiDailyReportsTitle: 'Warbixinaha Maalinlaha',
    kpiDailyReportsBadgeToVerify: 'La Xaqiijinayo',
    kpiDailyReportsDesc: 'Diiwaanka imaanshaha maalinlaha',
    tabDailyReports: 'Warbixinaha Maalinlaha',

    dailyReportsHeaderBadge: 'Diiwaanka Imaanshaha Macallimiinta',
    dailyReportsHeaderTitle: 'Warbixinaha Waxbarashada & Imaanshaha Maalinlaha ah',
    dailyReportsHeaderDesc: 'Miiska xaqiijinta maamulka ee casharrada maalinlaha ah, mowduucyada iyo sawirrada imaanshaha.',

    filterLabel: 'Kala Saar:',
    filterAllDaily: 'Dhammaan Diiwaannada',
    filterUnverified: 'Aan La Xaqiijin',
    filterVerified: 'La Xaqiijiyay',
    searchDailyPlaceholder: 'Ku raadi magaca ardayga, macallinka, iimaylka waalidka ama maaddada...',

    colStudentParent: 'Ardayga & Waalidka',
    colDateHours: 'Taariikhda & Saacadaha',
    colSubjectTopic: 'Maaddada / Mowduuca',
    colStrengthsGrowth: 'Awoodaha & Qoraallada Horumarka',
    colSessionProof: 'Caddeynta Casharka',
    colStatus: 'Xaaladda',
    colVerificationAction: 'Tallaabada Xaqiijinta',

    labelTutorPrefix: 'Macallinka:',
    labelHoursTutored: 'Saacadaha La Dhigay',
    labelStrengths: 'Awoodaha:',
    labelGrowth: 'Horumarka:',
    btnViewProof: 'Eeg Caddeynta',
    labelNoImage: 'Sawir Ma Jiro',
    badgeVerified: 'La Xaqiijiyay',
    badgePendingReview: 'Dib-u-eegis Ku Jirta',
    btnVerifySession: '✔ Xaqiiji Casharka',
    btnVerifiedDone: '✓ La Xaqiijiyay',
    toastDailyVerified: 'Warbixinta maalinlaha ah waxaa xaqiijiyay Xafiiska Isuduwidda Ador!',

    modalProofTitle: 'Caddeynta Casharka Maalinlaha',
    modalStudentPrefix: 'Ardayga:',
    modalCloseBtn: '✕ Xir',

    kpiParentQueriesTitle: 'Su\'aalaha Waalidiinta',
    kpiParentQueriesBadgePending: 'Halka Sugaysa',
    kpiParentQueriesDesc: 'Su\'aalaha tooska ah iyo codsiyada',
    tabParentQueries: 'Su\'aalaha Waalidiinta',

    parentQueriesBadgeHelpdesk: 'Miiska Taageerada Waalidiinta',
    parentQueriesBadgeDirect: 'Fariimaha Tooska ah',
    parentQueriesHeaderTitle: 'Su\'aalaha & Fariimaha Waalidiinta',
    parentQueriesHeaderDesc: 'Dib u eeg oo ka jawaab su\'aalaha waalidiinta, jadwalka, codsiyada iyo ra\'yiga waxbarashada.',

    filterAllQueries: 'Dhammaan Su\'aalaha',
    filterPendingQueries: 'Halka Sugaysa',
    filterResolvedQueries: 'La Xalliyay',
    searchQueriesPlaceholder: 'Ku raadi magaca waalidka, iimaylka, mowduuca ama qoraalka fariinta...',

    defaultInquirySubject: 'Su\'aasha Waalidka',
    badgeResolved: 'La Xalliyay',
    badgePendingAction: 'Tallaabo Sugaysa',
    labelParentContact: 'Xiriirka Waalidka:',
    btnCallParent: 'Wac',
    btnEmailParent: 'Iimayl',
    btnMarkResolved: '✔ Calaamadee La Xalliyay',
    btnReopenQuery: 'Dib u Fur',
    toastQueryUpdated: 'Xaaladda fariinta waalidka si guul leh ayaa loo cusbooneysiiyay!',
  },

  ar: {
    kpiDailyReportsTitle: 'التقارير اليومية',
    kpiDailyReportsBadgeToVerify: 'للتحقق',
    kpiDailyReportsDesc: 'سجلات حضور الجلسات اليومية',
    tabDailyReports: 'التقارير اليومية',

    dailyReportsHeaderBadge: 'سجلات حضور المعلمين',
    dailyReportsHeaderTitle: 'تقارير التدريس والحضور اليومية المرسلة',
    dailyReportsHeaderDesc: 'مكتب التحقق الإداري للجلسات المكتملة يومياً والمواضيع المشمولة ولقطات شاشة الحضور.',

    filterLabel: 'تصفية:',
    filterAllDaily: 'جميع السجلات اليومية',
    filterUnverified: 'غير مؤكدة',
    filterVerified: 'مؤكدة',
    searchDailyPlaceholder: 'البحث باسم الطالب أو المعلم أو البريد الإلكتروني أو المادة...',

    colStudentParent: 'الطالب وولي الأمر',
    colDateHours: 'التاريخ والساعات',
    colSubjectTopic: 'المادة / الموضوع الدراسي',
    colStrengthsGrowth: 'نقاط القوة وملاحظات التحسين',
    colSessionProof: 'إثبات الجلسة',
    colStatus: 'الحالة',
    colVerificationAction: 'إجراء التحقق',

    labelTutorPrefix: 'المعلم:',
    labelHoursTutored: 'ساعات التدريس',
    labelStrengths: 'نقاط القوة:',
    labelGrowth: 'التطوير:',
    btnViewProof: 'عرض الإثبات',
    labelNoImage: 'لا توجد صورة',
    badgeVerified: 'تم التحقق',
    badgePendingReview: 'قيد المراجعة',
    btnVerifySession: '✔ تأكيد الجلسة',
    btnVerifiedDone: '✓ مؤكد',
    toastDailyVerified: 'تم التحقق من تقرير الحضور اليومي بواسطة مكتب التنسيق الإداري!',

    modalProofTitle: 'إثبات جلسة التدريس اليومية',
    modalStudentPrefix: 'الطالب:',
    modalCloseBtn: '✕ إغلاق',

    kpiParentQueriesTitle: 'استفسارات أولياء الأمور',
    kpiParentQueriesBadgePending: 'قيد الانتظار',
    kpiParentQueriesDesc: 'استفسارات وطلبات مباشرة',
    tabParentQueries: 'استفسارات أولياء الأمور',

    parentQueriesBadgeHelpdesk: 'مكتب مساعدة أولياء الأمور',
    parentQueriesBadgeDirect: 'رسائل مباشرة',
    parentQueriesHeaderTitle: 'استفسارات ورسائل أولياء الأمور',
    parentQueriesHeaderDesc: 'مراجعة والرد على استفسارات أولياء الأمور وتحديثات المواعيد وطلبات إعادة الجدولة والملاحظات الأكاديمية.',

    filterAllQueries: 'جميع الاستفسارات',
    filterPendingQueries: 'قيد الانتظار',
    filterResolvedQueries: 'تم حلها',
    searchQueriesPlaceholder: 'البحث بالاسم أو البريد أو الموضوع أو نص الرسالة...',

    defaultInquirySubject: 'استفسار ولي أمر',
    badgeResolved: 'تم الحل',
    badgePendingAction: 'إجراء مطلوب',
    labelParentContact: 'جهة اتصال ولي الأمر:',
    btnCallParent: 'اتصال',
    btnEmailParent: 'بريد',
    btnMarkResolved: '✔ تم الحل',
    btnReopenQuery: 'إعادة الفتح',
    toastQueryUpdated: 'تم تحديث حالة استفسار ولي الأمر بنجاح!',
  },

  fr: {
    kpiDailyReportsTitle: 'Rapports Quotidiens',
    kpiDailyReportsBadgeToVerify: 'À Vérifier',
    kpiDailyReportsDesc: 'Registres de présence quotidiens',
    tabDailyReports: 'Rapports Quotidiens',

    dailyReportsHeaderBadge: 'Présences des Tuteurs',
    dailyReportsHeaderTitle: 'Rapports Quotidiens de Tutorat et de Présence',
    dailyReportsHeaderDesc: 'Bureau de vérification en direct pour les sessions terminées, sujets abordés et captures d\'écran de présence.',

    filterLabel: 'Filtrer :',
    filterAllDaily: 'Tous les registres',
    filterUnverified: 'Non vérifiés',
    filterVerified: 'Vérifiés',
    searchDailyPlaceholder: 'Rechercher par nom d\'élève, tuteur, email parent ou matière...',

    colStudentParent: 'Élève & Parent',
    colDateHours: 'Date & Heures',
    colSubjectTopic: 'Matière / Sujet abordé',
    colStrengthsGrowth: 'Points forts & Notes de progrès',
    colSessionProof: 'Preuve de session',
    colStatus: 'Statut',
    colVerificationAction: 'Action de vérification',

    labelTutorPrefix: 'Tuteur :',
    labelHoursTutored: 'Heures dispensées',
    labelStrengths: 'Forces :',
    labelGrowth: 'Progression :',
    btnViewProof: 'Voir la preuve',
    labelNoImage: 'Pas d\'image',
    badgeVerified: 'Vérifié',
    badgePendingReview: 'En attente',
    btnVerifySession: '✔ Valider la session',
    btnVerifiedDone: '✓ Validé',
    toastDailyVerified: 'Rapport de présence quotidien validé par la coordination Ador !',

    modalProofTitle: 'Preuve de session quotidienne',
    modalStudentPrefix: 'Élève :',
    modalCloseBtn: '✕ Fermer',

    kpiParentQueriesTitle: 'Questions des Parents',
    kpiParentQueriesBadgePending: 'En attente',
    kpiParentQueriesDesc: 'Demandes et messages directs',
    tabParentQueries: 'Questions des Parents',

    parentQueriesBadgeHelpdesk: 'Assistance Parents',
    parentQueriesBadgeDirect: 'Messages Directs',
    parentQueriesHeaderTitle: 'Demandes et Requêtes des Parents',
    parentQueriesHeaderDesc: 'Examinez et répondez aux questions des parents, mises à jour d\'horaires, reprogrammations et retours académiques.',

    filterAllQueries: 'Toutes les questions',
    filterPendingQueries: 'En attente',
    filterResolvedQueries: 'Résolues',
    searchQueriesPlaceholder: 'Rechercher par nom de parent, email, sujet ou message...',

    defaultInquirySubject: 'Question d\'un parent',
    badgeResolved: 'Résolu',
    badgePendingAction: 'Action requise',
    labelParentContact: 'Contact parent :',
    btnCallParent: 'Appeler',
    btnEmailParent: 'Email',
    btnMarkResolved: '✔ Marquer comme résolu',
    btnReopenQuery: 'Rouvrir',
    toastQueryUpdated: 'Statut de la demande parentale mis à jour avec succès !',
  },

  es: {
    kpiDailyReportsTitle: 'Informes Diarios',
    kpiDailyReportsBadgeToVerify: 'Por Verificar',
    kpiDailyReportsDesc: 'Registros de asistencia diaria',
    tabDailyReports: 'Informes Diarios',

    dailyReportsHeaderBadge: 'Asistencia de Tutores',
    dailyReportsHeaderTitle: 'Informes Diarios de Tutoría y Asistencia',
    dailyReportsHeaderDesc: 'Panel de verificación en vivo para sesiones completadas, temas cubiertos y capturas de asistencia.',

    filterLabel: 'Filtrar:',
    filterAllDaily: 'Todos los registros',
    filterUnverified: 'Sin verificar',
    filterVerified: 'Verificados',
    searchDailyPlaceholder: 'Buscar por estudiante, tutor, correo de padre o materia...',

    colStudentParent: 'Estudiante y Padre',
    colDateHours: 'Fecha y Horas',
    colSubjectTopic: 'Materia / Tema tratado',
    colStrengthsGrowth: 'Fortalezas y Notas de mejora',
    colSessionProof: 'Comprobante',
    colStatus: 'Estado',
    colVerificationAction: 'Acción de verificación',

    labelTutorPrefix: 'Tutor:',
    labelHoursTutored: 'Horas impartidas',
    labelStrengths: 'Fortalezas:',
    labelGrowth: 'Crecimiento:',
    btnViewProof: 'Ver comprobante',
    labelNoImage: 'Sin imagen',
    badgeVerified: 'Verificado',
    badgePendingReview: 'Pendiente',
    btnVerifySession: '✔ Verificar sesión',
    btnVerifiedDone: '✓ Verificado',
    toastDailyVerified: '¡Informe diario de asistencia verificado por la Coordinación Ador!',

    modalProofTitle: 'Comprobante de sesión diaria',
    modalStudentPrefix: 'Estudiante:',
    modalCloseBtn: '✕ Cerrar',

    kpiParentQueriesTitle: 'Consultas de Padres',
    kpiParentQueriesBadgePending: 'Pendiente',
    kpiParentQueriesDesc: 'Consultas y solicitudes en vivo',
    tabParentQueries: 'Consultas de Padres',

    parentQueriesBadgeHelpdesk: 'Atención a Padres',
    parentQueriesBadgeDirect: 'Mensajes Directos',
    parentQueriesHeaderTitle: 'Consultas y Mensajes de Padres',
    parentQueriesHeaderDesc: 'Revise y responda a las consultas de los padres, actualizaciones de horarios, reprogramaciones y comentarios.',

    filterAllQueries: 'Todas las consultas',
    filterPendingQueries: 'Pendientes',
    filterResolvedQueries: 'Resueltas',
    searchQueriesPlaceholder: 'Buscar por nombre de padre, correo, tema o mensaje...',

    defaultInquirySubject: 'Consulta de padre',
    badgeResolved: 'Resuelto',
    badgePendingAction: 'Acción pendiente',
    labelParentContact: 'Contacto del padre:',
    btnCallParent: 'Llamar',
    btnEmailParent: 'Correo',
    btnMarkResolved: '✔ Marcar resuelto',
    btnReopenQuery: 'Reabrir',
    toastQueryUpdated: '¡Estado de la consulta actualizado con éxito!',
  },

  de: {
    kpiDailyReportsTitle: 'Tagesberichte',
    kpiDailyReportsBadgeToVerify: 'Zu Verifizieren',
    kpiDailyReportsDesc: 'Tägliche Sitzungsprotokolle',
    tabDailyReports: 'Tagesberichte',

    dailyReportsHeaderBadge: 'Nachhilfe-Anwesenheit',
    dailyReportsHeaderTitle: 'Eingereichte Tägliche Nachhilfe- und Anwesenheitsberichte',
    dailyReportsHeaderDesc: 'Live-Prüfpult für täglich abgeschlossene Nachhilfestunden, behandelte Themen und Anwesenheitsnachweise.',

    filterLabel: 'Filter:',
    filterAllDaily: 'Alle Protokolle',
    filterUnverified: 'Ungeprüft',
    filterVerified: 'Geprüft',
    searchDailyPlaceholder: 'Nach Schüler, Tutor, Eltern-E-Mail oder Fach suchen...',

    colStudentParent: 'Schüler & Eltern',
    colDateHours: 'Datum & Stunden',
    colSubjectTopic: 'Fach / Lehrplanthema',
    colStrengthsGrowth: 'Stärken & Entwicklungshinweise',
    colSessionProof: 'Sitzungsnachweis',
    colStatus: 'Status',
    colVerificationAction: 'Prüfungsaktion',

    labelTutorPrefix: 'Tutor:',
    labelHoursTutored: 'Unterrichtete Stunden',
    labelStrengths: 'Stärken:',
    labelGrowth: 'Entwicklung:',
    btnViewProof: 'Nachweis ansehen',
    labelNoImage: 'Kein Bild',
    badgeVerified: 'Geprüft',
    badgePendingReview: 'Ausstehend',
    btnVerifySession: '✔ Sitzung prüfen',
    btnVerifiedDone: '✓ Geprüft',
    toastDailyVerified: 'Täglicher Anwesenheitsbericht von der Ador-Koordination bestätigt!',

    modalProofTitle: 'Täglicher Sitzungsnachweis',
    modalStudentPrefix: 'Schüler:',
    modalCloseBtn: '✕ Schließen',

    kpiParentQueriesTitle: 'Elternanfragen',
    kpiParentQueriesBadgePending: 'Ausstehend',
    kpiParentQueriesDesc: 'Live-Anfragen & Bitten',
    tabParentQueries: 'Elternanfragen',

    parentQueriesBadgeHelpdesk: 'Eltern-Helpdesk',
    parentQueriesBadgeDirect: 'Direktnachrichten',
    parentQueriesHeaderTitle: 'Eltern- und Nachrichtenanfragen',
    parentQueriesHeaderDesc: 'Prüfen und beantworten Sie Elternanfragen, Terminaktualisierungen, Umbuchungswünsche und akademisches Feedback.',

    filterAllQueries: 'Alle Anfragen',
    filterPendingQueries: 'Ausstehend',
    filterResolvedQueries: 'Gelöst',
    searchQueriesPlaceholder: 'Nach Elternname, E-Mail, Thema oder Nachrichtentext suchen...',

    defaultInquirySubject: 'Elternanfrage',
    badgeResolved: 'Gelöst',
    badgePendingAction: 'Aktion erforderlich',
    labelParentContact: 'Elternkontakt:',
    btnCallParent: 'Anrufen',
    btnEmailParent: 'E-Mail',
    btnMarkResolved: '✔ Als gelöst markieren',
    btnReopenQuery: 'Wieder öffnen',
    toastQueryUpdated: 'Status der Elternanfrage erfolgreich aktualisiert!',
  },

  zh: {
    kpiDailyReportsTitle: '每日报告',
    kpiDailyReportsBadgeToVerify: '待验证',
    kpiDailyReportsDesc: '每日课程考勤记录',
    tabDailyReports: '每日报告',

    dailyReportsHeaderBadge: '导师考勤记录',
    dailyReportsHeaderTitle: '每日提交的家教辅导与考勤报告',
    dailyReportsHeaderDesc: '管理员与子管理员针对每日辅导课时、涵盖主题和考勤截图的实时审核台。',

    filterLabel: '筛选：',
    filterAllDaily: '所有每日记录',
    filterUnverified: '未审核',
    filterVerified: '已审核',
    searchDailyPlaceholder: '按学生姓名、导师姓名、家长邮箱或科目搜索...',

    colStudentParent: '学生与家长',
    colDateHours: '日期与课时',
    colSubjectTopic: '科目 / 课程主题',
    colStrengthsGrowth: '优势与改进建议',
    colSessionProof: '课程凭证',
    colStatus: '状态',
    colVerificationAction: '审核操作',

    labelTutorPrefix: '导师：',
    labelHoursTutored: '辅导课时',
    labelStrengths: '优势：',
    labelGrowth: '成长方向：',
    btnViewProof: '查看凭证',
    labelNoImage: '无图片',
    badgeVerified: '已审核',
    badgePendingReview: '等待审核',
    btnVerifySession: '✔ 确认此课时',
    btnVerifiedDone: '✓ 已核准',
    toastDailyVerified: '每日考勤报告已由Ador协调中心审核通过！',

    modalProofTitle: '每日课程凭证',
    modalStudentPrefix: '学生：',
    modalCloseBtn: '✕ 关闭',

    kpiParentQueriesTitle: '家长咨询',
    kpiParentQueriesBadgePending: '待处理',
    kpiParentQueriesDesc: '实时咨询与请求',
    tabParentQueries: '家长咨询',

    parentQueriesBadgeHelpdesk: '家长服务台',
    parentQueriesBadgeDirect: '直接消息',
    parentQueriesHeaderTitle: '家长咨询与留言疑问',
    parentQueriesHeaderDesc: '审查并回复家长的咨询、时间表更新、调课申请及学业反馈建议。',

    filterAllQueries: '所有咨询',
    filterPendingQueries: '待处理',
    filterResolvedQueries: '已解决',
    searchQueriesPlaceholder: '按家长姓名、邮箱、主题或内容搜索...',

    defaultInquirySubject: '家长疑问',
    badgeResolved: '已解决',
    badgePendingAction: '待跟进',
    labelParentContact: '家长联系方式：',
    btnCallParent: '致电',
    btnEmailParent: '发送邮件',
    btnMarkResolved: '✔ 标记为已解决',
    btnReopenQuery: '重新开启',
    toastQueryUpdated: '家长咨询状态已成功更新！',
  },

  sw: {
    kpiDailyReportsTitle: 'Ripoti za Kila Siku',
    kpiDailyReportsBadgeToVerify: 'Kuthibitisha',
    kpiDailyReportsDesc: 'Kumbukumbu za mahudhurio ya kila siku',
    tabDailyReports: 'Ripoti za Kila Siku',

    dailyReportsHeaderBadge: 'Kumbukumbu za Walimu',
    dailyReportsHeaderTitle: 'Ripoti Zilizowasilishwa za Kila Siku za Mafunzo na Mahudhurio',
    dailyReportsHeaderDesc: 'Dawati la uthibitishaji la usimamizi kwa vipindi vya kila siku, mada zilizofundishwa na picha za mahudhurio.',

    filterLabel: 'Chuja:',
    filterAllDaily: 'Kumbukumbu Zote',
    filterUnverified: 'Haijathibitishwa',
    filterVerified: 'Imethibitishwa',
    searchDailyPlaceholder: 'Tafuta kwa jina la mwanafunzi, mwalimu, barua pepe ya mzazi au somo...',

    colStudentParent: 'Mwanafunzi na Mzazi',
    colDateHours: 'Tarehe na Saa',
    colSubjectTopic: 'Somo / Mada Iliyofundishwa',
    colStrengthsGrowth: 'Nguvu na Maelezo ya Ukuaji',
    colSessionProof: 'Uthibitisho wa Kipindi',
    colStatus: 'Hali',
    colVerificationAction: 'Hatua ya Uthibitishaji',

    labelTutorPrefix: 'Mwalimu:',
    labelHoursTutored: 'Saa Zilizofundishwa',
    labelStrengths: 'Nguvu:',
    labelGrowth: 'Ukuaji:',
    btnViewProof: 'Ona Uthibitisho',
    labelNoImage: 'Hakuna Picha',
    badgeVerified: 'Imethibitishwa',
    badgePendingReview: 'Inasubiri Uhakiki',
    btnVerifySession: '✔ Thibitisha Kipindi',
    btnVerifiedDone: '✓ Imethibitishwa',
    toastDailyVerified: 'Ripoti ya mahudhurio ya kila siku imethibitishwa na Dawati la Uratibu la Ador!',

    modalProofTitle: 'Uthibitisho wa Kipindi cha Kila Siku',
    modalStudentPrefix: 'Mwanafunzi:',
    modalCloseBtn: '✕ Funga',

    kpiParentQueriesTitle: 'Maswali ya Wazazi',
    kpiParentQueriesBadgePending: 'Inasubiri',
    kpiParentQueriesDesc: 'Maswali ya moja kwa moja na maombi',
    tabParentQueries: 'Maswali ya Wazazi',

    parentQueriesBadgeHelpdesk: 'Dawati la Usaidizi la Wazazi',
    parentQueriesBadgeDirect: 'Ujumbe wa Moja kwa Moja',
    parentQueriesHeaderTitle: 'Uchunguzi na Maswali ya Wazazi',
    parentQueriesHeaderDesc: 'Kagua na ujibu maswali ya wazazi, masasisho ya ratiba, maombi ya kupanga upya, na maoni ya kitaaluma.',

    filterAllQueries: 'Maswali Yote',
    filterPendingQueries: 'Inasubiri',
    filterResolvedQueries: 'Yametatuliwa',
    searchQueriesPlaceholder: 'Tafuta kwa jina la mzazi, barua pepe, mada au ujumbe...',

    defaultInquirySubject: 'Swali la Mzazi',
    badgeResolved: 'Imetatuliwa',
    badgePendingAction: 'Hatua Inasubiriwa',
    labelParentContact: 'Mawasiliano ya Mzazi:',
    btnCallParent: 'Piga Simu',
    btnEmailParent: 'Barua Pepe',
    btnMarkResolved: '✔ Weka Kama Imetatuliwa',
    btnReopenQuery: 'Fungua Tena',
    toastQueryUpdated: 'Hali ya swali la mzazi imesasishwa kikamilifu!',
  },
};

export function getAdminMultilingualTranslations(lang: SupportedLanguage | string = 'en'): AdminMultilingualTranslations {
  return ADMIN_I18N[lang as SupportedLanguage] || ADMIN_I18N.en;
}
