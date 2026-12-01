import { SupportedLanguage } from '../types';

export interface PortalExtraTranslations {
  // Payout disbursement
  deskPayoutsTitle: string;
  deskPayoutsDesc: string;
  centralDisbursementDesk: string;
  selectTutorLabel: string;
  chooseTutorPlaceholder: string;
  assignedStudentLabel: string;
  tutoringMonthLabel: string;
  completedHoursLabel: string;
  payoutAmountLabel: string;
  disbursePayoutBtn: string;
  payoutScreenshotHint: string;
  
  // Field labels
  paymentMethodLabel: string;
  transactionRefLabel: string;
  receiptScreenshotLabel: string;
  previewPdfTemplateBtn: string;
  placementActionRequired: string;

  // Banks & Payment Channels
  cbe: string;
  awash: string;
  bankTransfer: string;

  // Badges & Counts
  badgeReports: string;
  badgeOfficialDisbursements: string;
  badgePayments: string;
  badgeTotalRecords: string;
  badgeSent: string;
  badgeStaff: string;
  badgeToVerify: string;
  badgeReview: string;

  // Parent Dispute & Verification
  trackVerificationsDesc: string;
  yourResponseLabel: string;
  responseApproved: string;
  responseDisputed: string;
  declinePresetHoursExceed: string;
  declinePresetSessionsCancelled: string;
  declinePresetHomework: string;
  declinePresetCurriculum: string;

  // Quick Message To Coordinator
  customInquiryOption: string;
  customInquiryLabel: string;
  customInquiryPlaceholder: string;
  topicCurriculum: string;
  topicHomework: string;
  topicTech: string;
  topicAdditional: string;
  topicBilling: string;
  topicUrgent: string;

  // Daily & Monthly Missing Notification
  missingDailyNotification: string;
  missingMonthlyNotification: string;
  missingBothNotification: string;
  submitDailyBtn: string;
  submitMonthlyBtn: string;
}

export const PORTAL_EXTRA_TRANSLATIONS: Record<SupportedLanguage, PortalExtraTranslations> = {
  en: {
    deskPayoutsTitle: 'Disburse Monthly Payment & Send Receipt to Tutor',
    deskPayoutsDesc: 'Send salary/hourly payment receipt screenshot directly to the tutor dashboard upon completion of monthly tutoring.',
    centralDisbursementDesk: 'Central Disbursement Desk',
    selectTutorLabel: 'Select Recipient Tutor',
    chooseTutorPlaceholder: '-- Choose Tutor --',
    assignedStudentLabel: 'Assigned Student & Grade',
    tutoringMonthLabel: 'Tutoring Month',
    completedHoursLabel: 'Completed Hours',
    payoutAmountLabel: 'Payout Amount (ETB)',
    disbursePayoutBtn: 'Disburse Payout & Send Receipt',
    payoutScreenshotHint: 'Upload or generate official Commercial Bank of Ethiopia (CBE) transaction screenshot (< 2MB)',

    paymentMethodLabel: 'Payment Method',
    transactionRefLabel: 'Transaction Ref / Note',
    receiptScreenshotLabel: 'Receipt Screenshot (JPG, PNG)',
    previewPdfTemplateBtn: 'Preview Official PDF Template',
    placementActionRequired: 'Placement Action Required',

    cbe: 'Commercial Bank of Ethiopia',
    awash: 'Commercial Bank of Ethiopia (CBE)',
    bankTransfer: 'Bank Transfer',

    badgeReports: 'Reports',
    badgeOfficialDisbursements: 'Official Disbursements',
    badgePayments: 'Payments',
    badgeTotalRecords: 'Total Records',
    badgeSent: 'sent',
    badgeStaff: 'staff',
    badgeToVerify: 'to verify',
    badgeReview: 'review',

    trackVerificationsDesc: 'Track verifications by Ador administrative staff.',
    yourResponseLabel: 'Your Response:',
    responseApproved: 'Approved',
    responseDisputed: 'Disputed / Declined',
    declinePresetHoursExceed: 'Reported hours exceed actual tutoring sessions',
    declinePresetSessionsCancelled: 'Two sessions were cancelled without makeup',
    declinePresetHomework: 'Homework feedback was not provided',
    declinePresetCurriculum: 'Curriculum chapters were not completed',

    customInquiryOption: 'Other Custom Topic (Enter Below)',
    customInquiryLabel: 'Specify Your Inquiry Topic',
    customInquiryPlaceholder: 'Type your custom subject (e.g. Schedule adjustment, Exam materials)...',
    topicCurriculum: 'Curriculum & Syllabus Question',
    topicHomework: 'Homework & Assignment Support',
    topicTech: 'Online Session Tech / Connectivity Assistance',
    topicAdditional: 'Request Additional Subjects / Hours',
    topicBilling: 'Billing & Bank Slip Verification',
    topicUrgent: 'Urgent Academic Concern',

    missingDailyNotification: 'Daily Attendance Pending: You have not submitted your daily session attendance & screenshot proof for today yet.',
    missingMonthlyNotification: 'Monthly Report Pending: Your formal academic evaluation report (Monthly report3.pdf) is due for this cycle.',
    missingBothNotification: 'Submissions Required: You have not yet submitted your daily attendance or monthly evaluation report today. Prompt submission ensures timely disbursement.',
    submitDailyBtn: 'Submit Daily Attendance',
    submitMonthlyBtn: 'Submit Monthly Report',
  },
  am: {
    deskPayoutsTitle: 'ወርሃዊ ክፍያን ይክፈሉ እና ደረሰኙን ለአስተማሪ ይላኩ',
    deskPayoutsDesc: 'የወርሃዊ ትምህርት ሲጠናቀቅ የደመወዝ/ክፍያ ማረጋገጫ ደረሰኝ ስክሪንሾት በቀጥታ ለአስተማሪው ዳሽቦርድ ይላኩ።',
    centralDisbursementDesk: 'ማዕከላዊ የክፍያ ማስተላለፊያ ጠረጴዛ',
    selectTutorLabel: 'ተከፋይ አስተማሪን ይምረጡ',
    chooseTutorPlaceholder: '-- አስተማሪ ይምረጡ --',
    assignedStudentLabel: 'የተመደበ ተማሪ እና የትምህርት ክፍል',
    tutoringMonthLabel: 'የማስተማሪያ ወር',
    completedHoursLabel: 'የተጠናቀቁ የትምህርት ሰዓታት',
    payoutAmountLabel: 'የክፍያ መጠን (ብር)',
    disbursePayoutBtn: 'ክፍያውን ፈጽም እና ደረሰኝ ላክ',
    payoutScreenshotHint: 'የየኢትዮጵያ ንግድ ባንክ (CBE 1000164108035) ወይም የኢትዮጵያ ንግድ ባንክ ደረሰኝ ስክሪንሾት ያያይዙ (< 2MB)',

    paymentMethodLabel: 'የክፍያ ዘዴ',
    transactionRefLabel: 'የግብይት ማጣቀሻ ቁጥር / ማስታወሻ',
    receiptScreenshotLabel: 'የደረሰኝ ስክሪንሾት (JPG, PNG)',
    previewPdfTemplateBtn: 'ይፋዊውን የፒዲኤፍ ቴምፕሌት አስቀድመው ይመልከቱ',
    placementActionRequired: 'የምደባ እርምጃ ያስፈልጋል',

    cbe: 'የኢትዮጵያ ንግድ ባንክ (CBE 1000164108035)',
    awash: 'የኢትዮጵያ ንግድ ባንክ (CBE)',
    bankTransfer: 'የባንክ ማስተላለፊያ',

    badgeReports: 'ሪፖርቶች',
    badgeOfficialDisbursements: 'ይፋዊ ክፍያዎች',
    badgePayments: 'ክፍያዎች',
    badgeTotalRecords: 'አጠቃላይ መዝገቦች',
    badgeSent: 'የተላኩ',
    badgeStaff: 'ሠራተኞች',
    badgeToVerify: 'ሊረጋገጡ የሚገባቸው',
    badgeReview: 'በግምገማ ላይ',

    trackVerificationsDesc: 'በአዶር አስተዳደር ሠራተኞች የሚደረጉ ማረጋገጫዎችን ይከታተሉ።',
    yourResponseLabel: 'የእርስዎ ምላሽ፡',
    responseApproved: 'ተቀባይነት አግኝቷል / ጸድቋል',
    responseDisputed: 'ውድቅ ተደርጓል / አቤቱታ ቀርቧል',
    declinePresetHoursExceed: 'የተመዘገቡት ሰዓታት ከተከናወነው ትክክለኛ የትምህርት ክፍለ-ጊዜ ይበልጣሉ',
    declinePresetSessionsCancelled: 'ሁለት ክፍለ-ጊዜዎች ሳይካካሱ ተሰርዘዋል',
    declinePresetHomework: 'የቤት ሥራ ግምገማ እና ግብረ-መልስ አልተሰጠም',
    declinePresetCurriculum: 'የትምህርት ምዕራፎች አልተሸፈኑም',

    customInquiryOption: 'ሌላ የተለየ ርዕስ (ከታች ያስገቡ)',
    customInquiryLabel: 'የጥያቄዎን ርዕስ ይጥቀሱ',
    customInquiryPlaceholder: 'የጥያቄዎን ርዕስ እዚህ ይጻፉ (ለምሳሌ የሰዓት ማስተካከያ፣ ተጨማሪ መጽሐፍት)...',
    topicCurriculum: 'የሥርዓተ-ትምህርት ጥያቄ',
    topicHomework: 'የቤት ሥራ እና የፈተና ድጋፍ',
    topicTech: 'የኦንላይን ትምህርት ቴክኒካልና ኢንተርኔት ድጋፍ',
    topicAdditional: 'ተጨማሪ ትምህርት ወይም ሰዓት ጥያቄ',
    topicBilling: 'የሂሳብ እና የባንክ ደረሰኝ ማጣሪያ',
    topicUrgent: 'አስቸኳይ የአካዳሚክ ጉዳይ',

    missingDailyNotification: 'የዕለት ክትትል አልተላከም፡ የዛሬውን የዕለት ማስተማሪያ ክትትልና የስክሪንሾት ማረጋገጫ ገና አላስገቡም።',
    missingMonthlyNotification: 'ወርሃዊ ሪፖርት አልተላከም፡ የዚህ ዙር ይፋዊ ወርሃዊ የአካዳሚክ ግምገማ ሪፖርት (Monthly report3.pdf) ገና አልቀረበም።',
    missingBothNotification: 'አስፈላጊ ሪፖርቶች አልቀረቡም፡ የዛሬውን የዕለት ክትትልም ሆነ ወርሃዊ ሪፖርት እስካሁን አላስገቡም። በወቅቱ ማቅረብ ክፍያዎ በሰዓቱ እንዲፈጸም ያረጋግጣል።',
    submitDailyBtn: 'የዕለት ክትትል አስገባ',
    submitMonthlyBtn: 'ወርሃዊ ሪፖርት አስገባ',
  },
  om: {
    deskPayoutsTitle: 'Kaffaltii Ji\'aa Raawwadhuutii Nagahee Barsiisaaf Ergi',
    deskPayoutsDesc: 'Barnoonni ji\'aa yoo xumuramu iskiriinshootii nagahee kaffaltii qajeeltoo gara daashboordii barsiisaatti ergi.',
    centralDisbursementDesk: 'Dawati Kaffaltii Giddu-galeessaa',
    selectTutorLabel: 'Barsiisaa Kaffaltiin Isaaf Ta\'u Filadhu',
    chooseTutorPlaceholder: '-- Barsiisaa Filadhu --',
    assignedStudentLabel: 'Barataa fi Kutaa Ramadame',
    tutoringMonthLabel: 'Ji\'a Barsiisummaa',
    completedHoursLabel: 'Sa\'aatii Xumurame',
    payoutAmountLabel: 'Hamma Kaffaltii (ETB)',
    disbursePayoutBtn: 'Kaffaltii Raawwadhu & Nagahee Ergi',
    payoutScreenshotHint: 'Iskiriinshootii CBE (1000164108035) ykn Baankii Daldala Itoophiyaa fe\'i (< 2MB)',

    paymentMethodLabel: 'Mala Kaffaltii',
    transactionRefLabel: 'Lakk. Ragaa / Yaadannoo',
    receiptScreenshotLabel: 'Iskiriinshootii Nagahee (JPG, PNG)',
    previewPdfTemplateBtn: 'Fakkii Nagahee PDF Duraan Ilaali',
    placementActionRequired: 'Tarkaanfii Ramaddii Barbaachisa',

    cbe: 'Baankii Daldala Itoophiyaa',
    awash: 'Baankii Hawaas',
    bankTransfer: 'Dabarsa Baankii',

    badgeReports: 'Gabaasota',
    badgeOfficialDisbursements: 'Kaffaltiiwwan Seeraa',
    badgePayments: 'Kaffaltiiwwan',
    badgeTotalRecords: 'Galmeewwan Waliigalaa',
    badgeSent: 'kan ergame',
    badgeStaff: 'hojjattoota',
    badgeToVerify: 'mirkaneessuuf',
    badgeReview: 'gamaaggama',

    trackVerificationsDesc: 'Mirkaneessitoota hojjattoota bulchiinsa Adooriin hordofi.',
    yourResponseLabel: 'Deebii Kee:',
    responseApproved: 'Mirkanaa\'eera',
    responseDisputed: 'Mormameera / Didameera',
    declinePresetHoursExceed: 'Sa\'aatiin gabaafame sa\'aatii barsiifame caala',
    declinePresetSessionsCancelled: 'Kutaan lama osoo hin bakka-buufamin haqame',
    declinePresetHomework: 'Gamaaggamni hojii manaa hin kennamne',
    declinePresetCurriculum: 'Boqonnaaleen koorrikulamii hin xumuramne',

    customInquiryOption: 'Mata-duree Biroo (Asitti Galchi)',
    customInquiryLabel: 'Mata-duree Gaaffii Keetii Ibsi',
    customInquiryPlaceholder: 'Mata-duree addaa galchi...',
    topicCurriculum: 'Gaaffii Koorrikulamii',
    topicHomework: 'Deeggarsa Hojii Manaa',
    topicTech: 'Deeggarsa Teeknooloojii fi Intarneetii',
    topicAdditional: 'Gaaffii Sa\'aatii Dabalataa',
    topicBilling: 'Mirkaneessa Nagahee Baankii',
    topicUrgent: 'Dhimma Hatattamaa',

    missingDailyNotification: 'Hordoffiin Guyyaa Hin Dhiyaanne: Ragaa iskiriinshootii fi hordoffii har\'aa hin ergitne.',
    missingMonthlyNotification: 'Gabaasni Ji\'aa Hin Dhiyaanne: Gabaasa gamaaggamaa ji\'aa (Monthly report3.pdf) dhiyeessuun dirqama.',
    missingBothNotification: 'Gabaasonni Hin Dhiyaanne: Hordoffii guyyaas ta\'ee gabaasa ji\'aa har\'aa hin ergitne.',
    submitDailyBtn: 'Hordoffii Guyyaa Ergi',
    submitMonthlyBtn: 'Gabaasa Ji\'aa Ergi',
  },
  ti: {
    deskPayoutsTitle: 'ናይ ወርሒ ክፍሊት ፈጺምካ ንመምህር ደረሰኝ ለኣኽ',
    deskPayoutsDesc: 'ናይ ወርሒ ትምህርቲ ምስ ተወድአ ናይ ደሞዝ ደረሰኝ ስክሪንሾት ቀጥታ ናብ ዳሽቦርድ መምህር ለኣኽ።',
    centralDisbursementDesk: 'ማእከላይ መመሓላለፊ ክፍሊት',
    selectTutorLabel: 'ተቐባሊ መምህር ምረጽ',
    chooseTutorPlaceholder: '-- መምህር ምረጽ --',
    assignedStudentLabel: 'ዝተመደበ ተምሃራይን ክፍሊ ትምህርትን',
    tutoringMonthLabel: 'ናይ ትምህርቲ ወርሒ',
    completedHoursLabel: 'ዝተዛዘሙ ሰዓታት',
    payoutAmountLabel: 'መጠነ ክፍሊት (ብር)',
    disbursePayoutBtn: 'ክፍሊት ፈጽም & ደረሰኝ ለኣኽ',
    payoutScreenshotHint: 'ናይ የኢትዮጵያ ንግድ ባንክ (CBE 1000164108035) ወይ ንግዲ ባንኪ ስክሪንሾት ኣተሓሕዝ (< 2MB)',

    paymentMethodLabel: 'ናይ ክፍሊት ሜላ',
    transactionRefLabel: 'ናይ ዝውውር መወከሲ ቁጽሪ / መዘኻኸሪ',
    receiptScreenshotLabel: 'ስክሪንሾት ደረሰኝ (JPG, PNG)',
    previewPdfTemplateBtn: 'ወግዓዊ ፒዲኤፍ ቅጥዒ ኣቐዲምካ ርአ',
    placementActionRequired: 'ስጉምቲ ምደባ የድሊ',

    cbe: 'የኢትዮጵያ ንግድ ባንክ (CBE 1000164108035)',
    awash: 'ኣዋሽ ባንኪ',
    bankTransfer: 'ናይ ባንኪ ምስግጋር',

    badgeReports: 'ጸብጻባት',
    badgeOfficialDisbursements: 'ወግዓውያን ክፍሊታት',
    badgePayments: 'ክፍሊታት',
    badgeTotalRecords: 'ጠቕላላ መዛግብቲ',
    badgeSent: 'ዝተላእኩ',
    badgeStaff: 'ሰራሕተኛታት',
    badgeToVerify: 'ንምርግጋጽ',
    badgeReview: 'ኣብ ገምጋም',

    trackVerificationsDesc: 'ብኣመሓደርቲ ኣዶር ዝግበሩ ምርግጋጻት ተኸታተል።',
    yourResponseLabel: 'ናትካ ምላሽ፡',
    responseApproved: 'ጸዲቑ',
    responseDisputed: 'ተነጺጉ / ተቓውሞ ቀሪቡ',
    declinePresetHoursExceed: 'ዝተመዝገቡ ሰዓታት ካብቲ ዝተማህረ ይበዝሑ',
    declinePresetSessionsCancelled: 'ክፍለ ግዜታት ብዘይ ምትካእ ተሰሪዞም',
    declinePresetHomework: 'ናይ ገዛእ ስራሕ ገምጋም ኣይተውሃበን',
    declinePresetCurriculum: 'ምዕራፋት ስርዓተ ትምህርቲ ኣይተዛዘሙን',

    customInquiryOption: 'ካልእ ፍሉይ ኣርእስቲ (ኣብ ታሕቲ ኣእቱ)',
    customInquiryLabel: 'ኣርእስቲ ሕቶኻ ግለጽ',
    customInquiryPlaceholder: 'ፍሉይ ኣርእስቲ ሕቶ ኣብዚ ጽሓፍ...',
    topicCurriculum: 'ሕቶ ስርዓተ-ትምህርቲ',
    topicHomework: 'ሓገዝ ዕዮ ገዛን መጽናዕትን',
    topicTech: 'ቴክኒካዊ ደገፍ ኦንላይን ትምህርቲ',
    topicAdditional: 'ተወሳኺ ሰዓታት ምሕታት',
    topicBilling: 'ምርግጋጽ ደረሰኝ ባንክን ክፍሊትን',
    topicUrgent: 'ህጹጽ ኣካዳሚያዊ ጉዳይ',

    missingDailyNotification: 'ናይ መዓልቲ ክትትል ኣይተላእከን፡ ናይ ሎሚ ስክሪንሾትን ክትትልን ገና ኣየእተኻን።',
    missingMonthlyNotification: 'ናይ ወርሒ ጸብጻብ ኣይተላእከን፡ ወግዓዊ ናይ ወርሒ ጸብጻብ (Monthly report3.pdf) ምቕራብ የድሊ።',
    missingBothNotification: 'ጸብጻባት ኣይቀረቡን፡ ናይ ሎሚ ክትትል ኮነ ናይ ወርሒ ጸብጻብ ገና ኣየእተኻን።',
    submitDailyBtn: 'ናይ መዓልቲ ክትትል ኣእቱ',
    submitMonthlyBtn: 'ናይ ወርሒ ጸብጻብ ኣእቱ',
  },
  so: {
    deskPayoutsTitle: 'Bixi Lacagta Bisha oo u Dir Rasiidka Macallinka',
    deskPayoutsDesc: 'U dir sawirka rasiidka lacag-bixinta macallinka marka uu dhammeeyo casharrada bisha.',
    centralDisbursementDesk: 'Xafiiska Dhexe ee Lacag-bixinta',
    selectTutorLabel: 'Dooro Macallinka Qaadanaya',
    chooseTutorPlaceholder: '-- Dooro Macallin --',
    assignedStudentLabel: 'Ardayga iyo Fasalka Loo Qoondeeyay',
    tutoringMonthLabel: 'Bisha Casharrada',
    completedHoursLabel: 'Saacadaha La Dhammeeyay',
    payoutAmountLabel: 'Cadadka Lacagta (ETB)',
    disbursePayoutBtn: 'Bixi Lacagta & Dir Rasiidka',
    payoutScreenshotHint: 'Ku lifaaq sawirka rasiidka CBE (1000164108035) ama CBE (< 2MB)',

    paymentMethodLabel: 'Habka Lacag-bixinta',
    transactionRefLabel: 'Tixraaca Lacag-bixinta / Qoraal',
    receiptScreenshotLabel: 'Sawirka Rasiidka (JPG, PNG)',
    previewPdfTemplateBtn: 'Fiiri Qaabka Rasmiga ah ee PDF',
    placementActionRequired: 'Tallaabada Meelaynta ayaa Loo Baahan Yahay',

    cbe: 'Bangiga Ganacsiga Itoobiya',
    awash: 'Bangiga Awash',
    bankTransfer: 'Xawaaladda Bangiga',

    badgeReports: 'Warbixinno',
    badgeOfficialDisbursements: 'Lacagaha Rasmiga ah',
    badgePayments: 'Lacag-bixinno',
    badgeTotalRecords: 'Wadarta Diiwaannada',
    badgeSent: 'la diray',
    badgeStaff: 'shaqaale',
    badgeToVerify: 'la hubinayo',
    badgeReview: 'dib u eegis',

    trackVerificationsDesc: 'La soco xaqiijinta ay sameeyeen maamulka Ador.',
    yourResponseLabel: 'Jawaabtaada:',
    responseApproved: 'La Oggolaaday',
    responseDisputed: 'La Diiday / Dacwad',
    declinePresetHoursExceed: 'Saacadaha la soo sheegay waxay ka badan yihiin kuwa la dhigay',
    declinePresetSessionsCancelled: 'Laba cashar ayaa la baajiyay iyadoon la beddelin',
    declinePresetHomework: 'Dib u eegista shaqo-guriga lama bixin',
    declinePresetCurriculum: 'Cutubyada manhajka lama dhammaystirin',

    customInquiryOption: 'Mowduuc Kale (Hoos ku qor)',
    customInquiryLabel: 'Faahfaahi Mowduucaaga',
    customInquiryPlaceholder: 'Halkan ku qor faahfaahinta mowduucaaga...',
    topicCurriculum: 'Su\'aal Manhajka ah',
    topicHomework: 'Caawinta Shaqo-guriga',
    topicTech: 'Caawinta Khadka & Teknoolojiyadda',
    topicAdditional: 'Codsashada Saacado Dheeraad ah',
    topicBilling: 'Xaqiijinta Rasiidhada & Biilasha',
    topicUrgent: 'Arrin Degdeg ah oo Waxbarasho',

    missingDailyNotification: 'Xaadirinta Maalinlaha ah: Maadan soo gudbin caddeynta xaadirinta maanta.',
    missingMonthlyNotification: 'Warbixinta Bisha: Warbixinta qiimeynta bisha (Monthly report3.pdf) lama soo gudbin.',
    missingBothNotification: 'Gudbinta ayaa Loo Baahan Yahay: Maadan soo gudbin xaadirinta maanta iyo warbixinta bisha toona.',
    submitDailyBtn: 'Gudbi Xaadirinta Maanta',
    submitMonthlyBtn: 'Gudbi Warbixinta Bisha',
  },
  ar: {
    deskPayoutsTitle: 'صرف المستحقات الشهرية وإرسال الإيصال للمدرس',
    deskPayoutsDesc: 'إرسال صورة إيصال التحويل المالي مباشرة إلى لوحة تحكم المدرس فور اكتمال ساعات التدريس الشهرية.',
    centralDisbursementDesk: 'مكتب الصرف والتحويل المركزي',
    selectTutorLabel: 'اختيار المدرس المستفيد',
    chooseTutorPlaceholder: '-- اختر المدرس --',
    assignedStudentLabel: 'الطالب والصف المخصص',
    tutoringMonthLabel: 'شهر التدريس',
    completedHoursLabel: 'الساعات المنجزة',
    payoutAmountLabel: 'المبلغ المستحق (بر إثيوبي)',
    disbursePayoutBtn: 'صرف المبلغ وإرسال الإيصال',
    payoutScreenshotHint: 'أرفق لقطة شاشة التحويل من تيليبير أو البنك التجاري (< 2 ميغابايت)',

    paymentMethodLabel: 'طريقة الدفع',
    transactionRefLabel: 'رقم المرجع / الملاحظة',
    receiptScreenshotLabel: 'صورة إيصال التحويل (JPG, PNG)',
    previewPdfTemplateBtn: 'معاينة نموذج التقرير الرسمي PDF',
    placementActionRequired: 'مطلوب إجراء التعيين',

    cbe: 'تيليبير',
    awash: 'بنك عواش',
    bankTransfer: 'تحويل بنكي',

    badgeReports: 'تقارير',
    badgeOfficialDisbursements: 'مدفوعات رسمية',
    badgePayments: 'مدفوعات',
    badgeTotalRecords: 'إجمالي السجلات',
    badgeSent: 'تم الإرسال',
    badgeStaff: 'موظفين',
    badgeToVerify: 'للتحقق',
    badgeReview: 'قيد المراجعة',

    trackVerificationsDesc: 'متابعة عمليات التحقق المنجزة من قبل طاقم إدارة أدور.',
    yourResponseLabel: 'ردك الرسمي:',
    responseApproved: 'معتمد ومقبول',
    responseDisputed: 'مرفوض / محل نزاع',
    declinePresetHoursExceed: 'الساعات المسجلة تتجاوز حصص التدريس الفعلية',
    declinePresetSessionsCancelled: 'تم إلغاء حصتين دون تعويضهما',
    declinePresetHomework: 'لم يتم تقديم تقييم وملاحظات الواجبات المنزلية',
    declinePresetCurriculum: 'لم تكتمل الفصول المنهجية المقررة لهذا الشهر',

    customInquiryOption: 'موضوع مخصص آخر (أدخله أدناه)',
    customInquiryLabel: 'حدد موضوع استفسارك بدقة',
    customInquiryPlaceholder: 'اكتب موضوع استفسارك هنا (مثل تعديل الجدول، مواد الامتحانات)...',
    topicCurriculum: 'استفسار عن المنهاج والمقررات',
    topicHomework: 'دعم الواجبات المنزلية والتمارين',
    topicTech: 'الدعم التقني والاتصال بالإنترنت',
    topicAdditional: 'طلب ساعات أو مواد تدريسية إضافية',
    topicBilling: 'التحقق من الفواتير وإيصالات التحويل',
    topicUrgent: 'أمر أكاديمي عاجل',

    missingDailyNotification: 'الحضور اليومي معلق: لم تقم بإرسال إثبات الحضور ولقطة الشاشة لحصة اليوم بعد.',
    missingMonthlyNotification: 'التقرير الشهري معلق: يتوجب تسليم تقرير التقييم الشهري الرسمي (Monthly report3.pdf) لهذه الدورة.',
    missingBothNotification: 'مطلوب تسليم التقارير: لم ترسل إثبات الحضور اليومي ولا التقرير الشهري. التسليم المنتظم يضمن سرعة صرف مستحقاتك.',
    submitDailyBtn: 'تسليم الحضور اليومي',
    submitMonthlyBtn: 'تسليم التقرير الشهري',
  },
  fr: {
    deskPayoutsTitle: 'Décaisser le Paiement Mensuel & Envoyer le Reçu au Tuteur',
    deskPayoutsDesc: 'Envoyez la capture d\'écran du virement directement sur le tableau de bord du tuteur.',
    centralDisbursementDesk: 'Bureau Central des Décaissements',
    selectTutorLabel: 'Sélectionner le Tuteur Bénéficiaire',
    chooseTutorPlaceholder: '-- Choisir un Tuteur --',
    assignedStudentLabel: 'Élève & Classe Assignés',
    tutoringMonthLabel: 'Mois d\'Enseignement',
    completedHoursLabel: 'Heures Effectuées',
    payoutAmountLabel: 'Montant du Virement (ETB)',
    disbursePayoutBtn: 'Décaisser & Transmettre le Reçu',
    payoutScreenshotHint: 'Capture d\'écran officielle Commercial Bank of Ethiopia (CBE) (< 2 Mo)',

    paymentMethodLabel: 'Mode de Paiement',
    transactionRefLabel: 'Réf. Transaction / Note',
    receiptScreenshotLabel: 'Capture d\'Écran du Reçu (JPG, PNG)',
    previewPdfTemplateBtn: 'Aperçu du Modèle PDF Officiel',
    placementActionRequired: 'Action de Placement Requise',

    cbe: 'Banque Commerciale d\'Éthiopie',
    awash: 'Banque Awash',
    bankTransfer: 'Virement Bancaire',

    badgeReports: 'Rapports',
    badgeOfficialDisbursements: 'Versements Officiels',
    badgePayments: 'Paiements',
    badgeTotalRecords: 'Dossiers Totaux',
    badgeSent: 'envoyés',
    badgeStaff: 'collaborateurs',
    badgeToVerify: 'à vérifier',
    badgeReview: 'en révision',

    trackVerificationsDesc: 'Suivez les validations effectuées par l\'administration Ador.',
    yourResponseLabel: 'Votre Réponse :',
    responseApproved: 'Approuvé',
    responseDisputed: 'Contesté / Décliné',
    declinePresetHoursExceed: 'Les heures déclarées dépassent les séances réelles',
    declinePresetSessionsCancelled: 'Deux séances annulées sans rattrapage',
    declinePresetHomework: 'Le suivi des devoirs n\'a pas été assuré',
    declinePresetCurriculum: 'Les chapitres du programme n\'ont pas été terminés',

    customInquiryOption: 'Autre Sujet Personnalisé (Préciser ci-dessous)',
    customInquiryLabel: 'Précisez le Sujet de Votre Demande',
    customInquiryPlaceholder: 'Indiquez l\'objet de votre message...',
    topicCurriculum: 'Question sur le Programme',
    topicHomework: 'Aide aux Devoirs & Exercices',
    topicTech: 'Assistance Technique & Connexion',
    topicAdditional: 'Demande d\'Heures ou Matières Supplémentaires',
    topicBilling: 'Vérification de Facturation & Bordereau',
    topicUrgent: 'Urgence Pédagogique',

    missingDailyNotification: 'Présence Journalière en Attente : Vous n\'avez pas encore téléversé la preuve de séance aujourd\'hui.',
    missingMonthlyNotification: 'Rapport Mensuel Requis : Votre évaluation formelle (Monthly report3.pdf) doit être soumise.',
    missingBothNotification: 'Rapports Requis : La présence journalière et le rapport mensuel sont en attente. Une soumission ponctuelle garantit un virement rapide.',
    submitDailyBtn: 'Soumettre la Présence',
    submitMonthlyBtn: 'Soumettre le Rapport Mensuel',
  },
  es: {
    deskPayoutsTitle: 'Desembolsar Pago Mensual y Enviar Recibo al Tutor',
    deskPayoutsDesc: 'Envíe el comprobante de transferencia bancaria directamente al panel del tutor tras concluir el mes.',
    centralDisbursementDesk: 'Mesa Central de Desembolsos',
    selectTutorLabel: 'Seleccionar Tutor Destinatario',
    chooseTutorPlaceholder: '-- Elegir Tutor --',
    assignedStudentLabel: 'Estudiante y Grado Asignados',
    tutoringMonthLabel: 'Mes de Tutoría',
    completedHoursLabel: 'Horas Completadas',
    payoutAmountLabel: 'Monto del Pago (ETB)',
    disbursePayoutBtn: 'Desembolsar Pago y Enviar Recibo',
    payoutScreenshotHint: 'Adjunte comprobante Commercial Bank of Ethiopia (CBE) (< 2 MB)',

    paymentMethodLabel: 'Método de Pago',
    transactionRefLabel: 'Ref. Transacción / Nota',
    receiptScreenshotLabel: 'Captura de Recibo (JPG, PNG)',
    previewPdfTemplateBtn: 'Vista Previa de Plantilla PDF Oficial',
    placementActionRequired: 'Acción de Colocación Requerida',

    cbe: 'Banco Comercial de Etiopía',
    awash: 'Banco Awash',
    bankTransfer: 'Transferencia Bancaria',

    badgeReports: 'Informes',
    badgeOfficialDisbursements: 'Desembolsos Oficiales',
    badgePayments: 'Pagos',
    badgeTotalRecords: 'Registros Totales',
    badgeSent: 'enviados',
    badgeStaff: 'personal',
    badgeToVerify: 'por verificar',
    badgeReview: 'en revisión',

    trackVerificationsDesc: 'Siga las verificaciones efectuadas por el personal de Ador.',
    yourResponseLabel: 'Su Respuesta:',
    responseApproved: 'Aprobado',
    responseDisputed: 'Disputado / Rechazado',
    declinePresetHoursExceed: 'Las horas reportadas superan las clases reales',
    declinePresetSessionsCancelled: 'Dos clases fueron canceladas sin reprogramación',
    declinePresetHomework: 'No se brindó retroalimentación sobre tareas',
    declinePresetCurriculum: 'No se completaron los temas curriculares',

    customInquiryOption: 'Otro Asunto Personalizado (Ingresar abajo)',
    customInquiryLabel: 'Especifique el Asunto de su Consulta',
    customInquiryPlaceholder: 'Escriba el motivo de su consulta...',
    topicCurriculum: 'Consulta sobre el Plan de Estudios',
    topicHomework: 'Apoyo con Tareas y Exámenes',
    topicTech: 'Asistencia Técnica y Conectividad',
    topicAdditional: 'Solicitar Materias u Horas Adicionales',
    topicBilling: 'Verificación de Pagos y Comprobantes',
    topicUrgent: 'Asunto Académico Urgente',

    missingDailyNotification: 'Asistencia Diaria Pendiente: Aún no ha enviado el comprobante de sesión de hoy.',
    missingMonthlyNotification: 'Informe Mensual Pendiente: Debe entregar su evaluación oficial (Monthly report3.pdf).',
    missingBothNotification: 'Entregas Pendientes: No ha registrado la asistencia de hoy ni el informe mensual. La puntualidad agiliza sus pagos.',
    submitDailyBtn: 'Enviar Asistencia Diaria',
    submitMonthlyBtn: 'Enviar Informe Mensual',
  },
  de: {
    deskPayoutsTitle: 'Monatliche Zahlung auszahlen & Beleg an Tutor senden',
    deskPayoutsDesc: 'Senden Sie den Überweisungsbeleg nach Abschluss der Monatsstunden direkt an das Tutor-Dashboard.',
    centralDisbursementDesk: 'Zentraler Auszahlungs-Desk',
    selectTutorLabel: 'Empfänger-Tutor auswählen',
    chooseTutorPlaceholder: '-- Tutor wählen --',
    assignedStudentLabel: 'Zugewiesener Schüler & Klassenstufe',
    tutoringMonthLabel: 'Unterrichtsmonat',
    completedHoursLabel: 'Geleistete Stunden',
    payoutAmountLabel: 'Auszahlungsbetrag (ETB)',
    disbursePayoutBtn: 'Auszahlen & Beleg senden',
    payoutScreenshotHint: 'CBE (1000164108035)-Beleg anhängen (< 2 MB)',

    paymentMethodLabel: 'Zahlungsmethode',
    transactionRefLabel: 'Transaktions-Ref / Notiz',
    receiptScreenshotLabel: 'Quittungs-Screenshot (JPG, PNG)',
    previewPdfTemplateBtn: 'Offizielle PDF-Vorlage ansehen',
    placementActionRequired: 'Vermittlungsmaßnahme erforderlich',

    cbe: 'Kommerzbank von Äthiopien',
    awash: 'Commercial Bank of Ethiopia (CBE)',
    bankTransfer: 'Banküberweisung',

    badgeReports: 'Berichte',
    badgeOfficialDisbursements: 'Offizielle Auszahlungen',
    badgePayments: 'Zahlungen',
    badgeTotalRecords: 'Gesamteinträge',
    badgeSent: 'gesendet',
    badgeStaff: 'Mitarbeiter',
    badgeToVerify: 'zu prüfen',
    badgeReview: 'in Prüfung',

    trackVerificationsDesc: 'Verfolgen Sie Prüfungen durch die Ador-Verwaltung.',
    yourResponseLabel: 'Ihre Antwort:',
    responseApproved: 'Genehmigt',
    responseDisputed: 'Beanstandet / Abgelehnt',
    declinePresetHoursExceed: 'Erfasste Stunden übersteigen tatsächliche Unterrichtszeit',
    declinePresetSessionsCancelled: 'Zwei Stunden wurden ohne Ersatz abgesagt',
    declinePresetHomework: 'Hausaufgaben-Feedback wurde nicht erteilt',
    declinePresetCurriculum: 'Lehrplan-Kapitel wurden nicht abgeschlossen',

    customInquiryOption: 'Anderes individuelles Anliegen (Unten eingeben)',
    customInquiryLabel: 'Geben Sie Ihr Anliegen an',
    customInquiryPlaceholder: 'Beschreiben Sie Ihr Anliegen...',
    topicCurriculum: 'Frage zum Lehrplan',
    topicHomework: 'Hausaufgaben- und Lernbegleitung',
    topicTech: 'Technische Unterstützung & Verbindung',
    topicAdditional: 'Zusätzliche Fächer oder Stunden buchen',
    topicBilling: 'Abrechnungs- und Belegprüfung',
    topicUrgent: 'Dringendes akademisches Anliegen',

    missingDailyNotification: 'Tagesanwesenheit ausstehend: Sie haben den heutigen Sitzungsnachweis noch nicht hochgeladen.',
    missingMonthlyNotification: 'Monatsbericht ausstehend: Der offizielle Bericht (Monthly report3.pdf) ist fällig.',
    missingBothNotification: 'Einreichungen ausstehend: Weder Tagesnachweis noch Monatsbericht wurden eingereicht.',
    submitDailyBtn: 'Tagesanwesenheit einreichen',
    submitMonthlyBtn: 'Monatsbericht einreichen',
  },
  zh: {
    deskPayoutsTitle: '发放导师月度课酬并发送电子回单',
    deskPayoutsDesc: '月度家教课时完结后，将银行或 CBE (1000164108035) 转账截图凭单直接同步推送至导师操作控制台。',
    centralDisbursementDesk: '中央财务结算与课酬下发台',
    selectTutorLabel: '选择受款授课导师',
    chooseTutorPlaceholder: '-- 请选择导师 --',
    assignedStudentLabel: '所带辅导学生与年级',
    tutoringMonthLabel: '教学服务考勤月份',
    completedHoursLabel: '已核实结课课时',
    payoutAmountLabel: '应发净额 (比尔 ETB)',
    disbursePayoutBtn: '执行划款并送达回单',
    payoutScreenshotHint: '上传或生成真实的 埃塞俄比亚商业银行 (CBE)转账凭单截图 (< 2MB)',

    paymentMethodLabel: '结算收款方式',
    transactionRefLabel: '流水参考号 / 财务附言',
    receiptScreenshotLabel: '转账回单截图 (JPG, PNG)',
    previewPdfTemplateBtn: '预览官方 PDF 报告模版',
    placementActionRequired: '需处理应聘派单',

    cbe: 'CBE (1000164108035) 移动支付',
    awash: '阿瓦什银行 (Awash)',
    bankTransfer: '对公/个人银行转账',

    badgeReports: '份月度报告',
    badgeOfficialDisbursements: '笔官方课酬',
    badgePayments: '笔家长学费',
    badgeTotalRecords: '条总记录',
    badgeSent: '已发放',
    badgeStaff: '位在职员工',
    badgeToVerify: '待核验',
    badgeReview: '待初审',

    trackVerificationsDesc: '实时追踪 Ador 教学行政团队对于每笔学费与课时的审核流程。',
    yourResponseLabel: '您的审核裁决：',
    responseApproved: '已批准签字',
    responseDisputed: '提出异议 / 婉拒签署',
    declinePresetHoursExceed: '申报课时明显超出实际授课时长',
    declinePresetSessionsCancelled: '有两次预定课程被临时取消且未予补课',
    declinePresetHomework: '导师未按规范对作业进行详尽批改与讲评',
    declinePresetCurriculum: '既定教学大纲与考试冲刺章节未全部落实',

    customInquiryOption: '其他自定义诉求 (在下方单独填写)',
    customInquiryLabel: '具体咨询诉求类别',
    customInquiryPlaceholder: '请输入您的具体诉求内容（如调课申请、教材补发）...',
    topicCurriculum: '教学大纲与教材进度咨询',
    topicHomework: '课后作业与专项题库辅导',
    topicTech: '在线课程网络连接与技术支持',
    topicAdditional: '申请增加辅导科目或延长课时',
    topicBilling: '学费账单核对与银行底单查验',
    topicUrgent: '紧急教学反馈与诉求',

    missingDailyNotification: '每日考勤未打卡：您今日尚未提交授课现场打卡截图与课时记录。',
    missingMonthlyNotification: '月度评估报告待提交：本考核周期的正式学术评估报告 (Monthly report3.pdf) 尚未上传。',
    missingBothNotification: '待提交重要教学报告：今日每日考勤与月度评估报告均未提交，按时提交可确保课酬如期足额发放。',
    submitDailyBtn: '立即打卡每日考勤',
    submitMonthlyBtn: '立即上传月度报告',
  },
  sw: {
    deskPayoutsTitle: 'Toa Malipo ya Mwezi na Tuma Risiti kwa Mkufunzi',
    deskPayoutsDesc: 'Tuma picha ya risiti ya benki au CBE (1000164108035) moja kwa moja kwenye dashibodi ya mkufunzi baada ya kukamilika kwa masomo ya mwezi.',
    centralDisbursementDesk: 'Dawati Kuu la Utoaji Malipo',
    selectTutorLabel: 'Chagua Mkufunzi Anayepokea',
    chooseTutorPlaceholder: '-- Chagua Mkufunzi --',
    assignedStudentLabel: 'Mwanafunzi na Darasa Alilogawiwa',
    tutoringMonthLabel: 'Mwezi wa Mafunzo',
    completedHoursLabel: 'Masaa Yaliyokamilika',
    payoutAmountLabel: 'Kiasi cha Malipo (ETB)',
    disbursePayoutBtn: 'Toa Malipo & Tuma Risiti',
    payoutScreenshotHint: 'Weka picha ya risiti ya Commercial Bank of Ethiopia (CBE) (< 2MB)',

    paymentMethodLabel: 'Njia ya Malipo',
    transactionRefLabel: 'Nambari ya Kumbukumbu / Ujumbe',
    receiptScreenshotLabel: 'Picha ya Risiti (JPG, PNG)',
    previewPdfTemplateBtn: 'Tazama Kigezo Rasmi cha PDF',
    placementActionRequired: 'Hatua ya Upangaji Inahitajika',

    cbe: 'Benki ya Biashara ya Ethiopia',
    awash: 'Benki ya Awash',
    bankTransfer: 'Uhamisho wa Benki',

    badgeReports: 'Ripoti',
    badgeOfficialDisbursements: 'Malipo Rasmi',
    badgePayments: 'Malipo',
    badgeTotalRecords: 'Jumla ya Kumbukumbu',
    badgeSent: 'yametumwa',
    badgeStaff: 'wafanyakazi',
    badgeToVerify: 'kuthibitisha',
    badgeReview: 'mapitio',

    trackVerificationsDesc: 'Fuatilia uthibitishaji unaofanywa na wafanyakazi wa utawala wa Ador.',
    yourResponseLabel: 'Jibu Lako:',
    responseApproved: 'Imeidhinishwa',
    responseDisputed: 'Imepingwa / Imekataliwa',
    declinePresetHoursExceed: 'Masaa yaliyoripotiwa yanazidi vipindi halisi vya mafunzo',
    declinePresetSessionsCancelled: 'Vipindi viwili vilifutwa bila kufidiwa',
    declinePresetHomework: 'Maoni ya kazi ya nyumbani hayakutolewa',
    declinePresetCurriculum: 'Sura za mtaala hazikukamilishwa',

    customInquiryOption: 'Mada Nyingine Maalum (Andika Hapa Chini)',
    customInquiryLabel: 'Bainisha Mada ya Hoja Yako',
    customInquiryPlaceholder: 'Andika mada ya swali lako hapa...',
    topicCurriculum: 'Swali kuhusu Mtaala',
    topicHomework: 'Usaidizi wa Kazi za Nyumbani',
    topicTech: 'Usaidizi wa Kiufundi na Mtandao',
    topicAdditional: 'Omba Masomo au Masaa Zaidi',
    topicBilling: 'Uthibitishaji wa Bili na Risiti za Benki',
    topicUrgent: 'Suala la Kielimu la Dharura',

    missingDailyNotification: 'Mahudhurio ya Kila Siku Yanasubiri: Bado hujawasilisha uthibitisho wa kipindi cha leo.',
    missingMonthlyNotification: 'Ripoti ya Mwezi Inasubiri: Ripoti yako rasmi (Monthly report3.pdf) inahitajika.',
    missingBothNotification: 'Ripoti Zinahitajika: Hujawasilisha mahudhurio ya leo wala ripoti ya mwezi. Kuwasilisha kwa wakati kunahakikisha malipo ya haraka.',
    submitDailyBtn: 'Wasilisha Mahudhurio',
    submitMonthlyBtn: 'Wasilisha Ripoti ya Mwezi',
  },
};

export function getPortalExtraTranslations(lang: SupportedLanguage | string = 'en'): PortalExtraTranslations {
  return PORTAL_EXTRA_TRANSLATIONS[lang as SupportedLanguage] || PORTAL_EXTRA_TRANSLATIONS.en;
}
