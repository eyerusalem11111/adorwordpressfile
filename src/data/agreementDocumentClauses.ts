import { SupportedLanguage } from '../types';

export interface AgreementClause {
  id: string;
  number?: string;
  en: string;
  am: string;
  om?: string;
  ti?: string;
  so?: string;
  ar?: string;
  fr?: string;
  es?: string;
  de?: string;
  zh?: string;
  sw?: string;
}

export interface AgreementSectionData {
  sectionKey: string;
  title: Record<SupportedLanguage, string>;
  clauses: AgreementClause[];
  notes?: Record<SupportedLanguage, string[]>;
}

export const AGREEMENT_SECTIONS: Record<string, AgreementSectionData> = {
  section1: {
    sectionKey: 'sec1',
    title: {
      en: '1. Preamble & Parties',
      am: '1. መግቢያና የስምምነቱ ተዋዋይ ወገኖች',
      om: '1. Seensa fi Qaamolee Waliigaltee',
      ti: '1. መእተውን ተዋዋዕቲ ወገናትን',
      so: '1. Hordhac & Dhinacyada Heshiiska',
      ar: '1. الديباجة وأطراف الاتفاقية',
      fr: '1. Préambule et parties contractantes',
      es: '1. Preámbulo y partes contratantes',
      de: '1. Präambel und Vertragsparteien',
      zh: '1. 序言与协议各方',
      sw: '1. Dibaji na Wahusika wa Mkataba',
    },
    clauses: [
      {
        id: 'clause_1_1',
        number: '1.1',
        en: 'This Agreement is made between Ador Tutorial Center (the Company) and the tutor/instructor whose signature appears below (the Employee).',
        am: 'ይህ ስምምነት ሰነድ አዶር ቤት ለቤት አስጠኚ አካዳሚ (ድርጅቱ) እና አስጠኚ መምህር/ት (ሠራተኛ) መካከል የተደረገ ይፋዊ የቅጥር ስምምነት ነው።',
        om: 'Waliigalteen kun Wiirtuu Barnootaa Adoor (Dhaabbaticha) fi barsiisaa/tuu mallattoon isaanii armaan gaditti argamu (Hojjetaa) gidduutti kan raawwatameedha.',
        ti: 'እዚ ስምምዕ ሰነድ ኣብ መንጎ ኣዶር ናይ ገዛ ንገዛ መምህራን ኣካዳሚ (እቲ ትካል)ን ናይ መምህርነት ስራሕ ሓታቲ (ሰራሕተኛ)ን ዝተገብረ ወግዓዊ ናይ ስራሕ ውዕል እዩ።',
        so: 'Heshiiskani waxa uu dhexmaray Xarunta Tababarka ee Ador (Shirkadda) iyo macallinka saxiixiisu hoos ku qoran yahay (Shaqaalaha).',
        ar: 'تم إبرام هذه الاتفاقية بين مركز أدور للدروس الخصوصية (الشركة) والمعلم/المدرس الذي يظهر توقيعه أدناه (الموظف).',
        fr: 'Le présent contrat est conclu entre Ador Tutorial Center (l\'Entreprise) et l\'enseignant/tuteur dont la signature figure ci-dessous (l\'Employé).',
        es: 'Este contrato se celebra entre Ador Tutorial Center (la Empresa) y el tutor/instructor cuya firma figura a continuación (el Empleado).',
        de: 'Diese Vereinbarung wird zwischen dem Ador Tutorial Center (das Unternehmen) und dem unten unterzeichnenden Nachhilfelehrer (der Arbeitnehmer) geschlossen.',
        zh: '本协议由阿多尔辅导中心（公司）与下方签名的家教教师（员工）订立。',
        sw: 'Mkataba huu umefanywa kati ya Ador Tutorial Center (Kampuni) na mwalimu/mkufunzi ambaye sahihi yake inaonekana hapa chini (Mwajiriwa).',
      },
    ],
  },
  section2: {
    sectionKey: 'sec2',
    title: {
      en: '2. Employee Obligations',
      am: '2. የሠራተኛ ግዴታዎች',
      om: '2. Dirqamoota Hojjetaa',
      ti: '2. ናይ ሰራሕተኛ ግዴታታት',
      so: '2. Waajibaadka Shaqaalaha',
      ar: '2. التزامات الموظف',
      fr: '2. Obligations de l\'employé',
      es: '2. Obligaciones del empleado',
      de: '2. Pflichten des Arbeitnehmers',
      zh: '2. 员工义务',
      sw: '2. Wajibu wa Mfanyakazi',
    },
    clauses: [
      {
        id: 'clause_2_1',
        number: '2.1',
        en: 'Demonstrate exemplary conduct, adequate experience, and thorough preparation at all times during instruction.',
        am: 'ጥሩ ስነምግባር፣ በቂ ልምድ እና ከጥሩ ዝግጅት ጋር ስራ ላይ መሰማራት።',
      },
      {
        id: 'clause_2_2',
        number: '2.2',
        en: 'Tutor all assigned students with full dedication, patience, professional passion, and ethical conduct.',
        am: 'ተማሪዎቹን በሙሉ ፍላጎት ያለምንም መሰልቸት በስነምግባር ማስጠናት።',
      },
      {
        id: 'clause_2_3',
        number: '2.3',
        en: 'Assess previous student assessments and work diligently to advance their overall academic performance.',
        am: 'የነበራቸውን ውጤት በመመልከት የተሻለ ውጤት እንዲያመጡ መስራት።',
      },
      {
        id: 'clause_2_4',
        number: '2.4',
        en: 'Attend tutoring sessions strictly on time in accordance with the agreed schedule.',
        am: 'የማስጠኛ ሰዓትንና ቀንን አክብሮ በጊዜ መገኘት።',
      },
      {
        id: 'clause_2_5',
        number: '2.5',
        en: 'Refrain completely from mobile phone usage or external distractions during active tutoring hours.',
        am: 'በማስጠኛ ሰዓት ስልክና ሌሎች ተዛማጅ ነገሮችን አለመጠቀም።',
      },
      {
        id: 'clause_2_6',
        number: '2.6',
        en: 'Collaborate with parents to ensure students obtain the necessary textbooks, reference materials, and stationery.',
        am: 'ተማሪዎቹ መፅሐፍ ከሌላቸው ከወላጅ ጋር ተነጋግሮ መፅሐፍ እንዲገዛላቸው ማስደረግ።',
      },
      {
        id: 'clause_2_7',
        number: '2.7',
        en: 'Provide dedicated pedagogical focus for Grade 6, Grade 8, and Grade 12 national exam candidates.',
        am: 'ለ6ኛ፣ 8ኛ እና 12ኛ ክፍል ተማሪዎቹን በልዩ ሁኔታ ማስጠናት።',
      },
      {
        id: 'clause_2_8',
        number: '2.8',
        en: 'Maintain open and regular communication with parents to discuss academic progress and receive constructive feedback.',
        am: 'ሀሳብ አስተያየት በየጊዜው ከወላጅ መቀበል እና መነጋገር።',
      },
      {
        id: 'clause_2_9',
        number: '2.9',
        en: 'Actively participate in both online and in-person professional teacher training workshops organized by the Academy.',
        am: 'በአካዳሚው በበይነ መረብ ወይም በአካል በሚዘጋጁ የሥልጠና ፕሮግራሞች ላይ በንቃት መሳተፍ።',
      },
      {
        id: 'clause_2_10',
        number: '2.10',
        en: 'Submit complete monthly student progress reports no later than 3 days prior to the end of each tutoring cycle.',
        am: 'ወርሃዊ ሪፖርት ወሩ ከመጠናቀቁ 3 ቀን በፊት ማስገባት።',
      },
      {
        id: 'clause_2_11',
        number: '2.11',
        en: 'Strictly safeguard student and family privacy; never disclose personal or residential details to any third party.',
        am: 'የተማሪ ወይም የወላጅ መረጃዎች ለሌላ 3ኛ ወገን አሳልፎ አለመስጠት።',
      },
      {
        id: 'clause_2_12',
        number: '2.12',
        en: 'In case of unavoidable absence due to illness, academic exams, or emergency, notify both the Academy and parents in advance.',
        am: 'ህመም፣ በፈተና ወይም አጣዳፊ ጉዳዮች ምክንያት ከስራ ቢቀሩ ለድርጅቱ እና ለወላጆች ቀድም ብሎ ማሳወቅ።',
      },
      {
        id: 'clause_2_13',
        number: '2.13',
        en: 'To reschedule any tutoring session, obtain prior consent from the Academy and agreement with parents, then submit updated attendance.',
        am: 'የጥናት ቀን ለመቀየር ቅድሚያ ለአካዳሚው በማሳወቅ፣ ከወላጆች ስምምነት አድርጎ አቴንዳንሱን አርሞ ማስገባት።',
      },
    ],
  },
  section3: {
    sectionKey: 'sec3',
    title: {
      en: '3. Attendance Tracking & Reporting',
      am: '3. የአቴንዳንስ ሪፖርት እና ክትትል',
      om: '3. Gabaasa Hojii fi Argama',
      ti: '3. ናይ ተረኽቦት ሪፖርት',
      so: '3. Warbixinta Imaanshaha',
      ar: '3. تسجيل الحضور والتقارير',
      fr: '3. Suivi et rapports des présences',
      es: '3. Registro y reporte de asistencia',
      de: '3. Anwesenheitserfassung und Berichte',
      zh: '3. 出勤记录与报告',
      sw: '3. Mahudhurio na Taarifa za Kila Mwezi',
    },
    clauses: [
      {
        id: 'clause_3_1',
        number: '3.1',
        en: 'Daily attendance records must be faithfully submitted exclusively through the official company web portal from the start date.',
        am: 'ስምምነቱ ከጀመረበት ቀን ጀምሮ እለታዊ አቴንዳንስ ወረቀት በካምፓኒው ድህረ ገፅ ብቻ በኩል መላክ ይጠበቃል።',
      },
      {
        id: 'clause_3_2',
        number: '3.2',
        en: 'On the initial session, complete the official agreement confirmation with the parent, fill in all required details, and upload the signed attendance confirmation image.',
        am: 'ስምምነቱ ሲጀምር ከወላጅ ጋር ስምምነት ፈፅሞ፣ ዝርዝር ሃሳቦችን ሞልቶ፣ ምስል አንስቶ (Photo) መላክ ይጠበቃል።',
      },
    ],
  },
  section4: {
    sectionKey: 'sec4',
    title: {
      en: '4. Trusted Payment Agreements',
      am: '4. የክፍያ ስምምነት',
      om: '4. Waliigaltee Kafaltii',
      ti: '4. ናይ ክፍሊት ስምምዕ',
      so: '4. Heshiiska Lacag-bixinta',
      ar: '4. اتفاقية الدفع الموثوقة',
      fr: '4. Modalités de paiement',
      es: '4. Acuerdos de pago confiables',
      de: '4. Zahlungsvereinbarungen',
      zh: '4. 可信支付协议',
      sw: '4. Mkataba wa Malipo',
    },
    clauses: [
      {
        id: 'clause_4_1',
        number: '4.1',
        en: 'Trusted Payment Agreement 1: 23% is deducted from monthly compensation; the employee receives 77% of agreed monthly salary until tutoring concludes.',
        am: 'የታመነ የክፍያ ስምምነት 1፡ ከየወር ደሞዙ 23% ብቻ ተቆርጦ ቀሪ 77% ይከፈላል የጥናት አገልግሎቱ እስቀሚቆም ድረስ።',
      },
      {
        id: 'clause_4_2',
        number: '4.2',
        en: 'Trusted Payment Agreement 2: 60% advance paid upfront before accessing parent contact info; thereafter full 100% monthly compensation paid with zero deductions.',
        am: 'የታመነ የክፍያ ስምምነት 2፡ 60% ቅድሚያ የወላጅ መረጃ ከማግኘቱ በፊት ይከፈላል፤ ከዚያ ሙሉ ወርሃዊ ደሞዝ ያለ ቅናሽ ይከፈላል።',
      },
      {
        id: 'clause_4_5',
        number: '4.5',
        en: 'Monthly disbursements are processed via Commercial Bank of Ethiopia (CBE) within 1 to 5 business days after cycle completion based on verified attendance.',
        am: 'ወርሃዊ ክፍያ ሁልጊዜ በኢትዮጵያ ንግድ ባንክ አካውንት ወሩ ከተጠናቀቀ በጀመሩበት ቀን መሰረት በማደረግ እና ወርሃዊ አቴንዳንስ መሰረት በማድረግ ከ1-5 ቀናት ውስጥ ይፈፀማል።',
      },
      {
        id: 'clause_4_6',
        number: '4.6',
        en: 'Important Notice: Under company policy, no payment will be issued under any circumstances without verified signed attendance sheets.',
        am: 'ማሳሰቢያ፡ ድርጅቱ ከአቴንዳንስ ፊርማ ውጪ ለሚደረግ ማነኛውም ክፍያ የማያከናውን መሆኑን ለመግለፅ ይወዳል፡፡',
      },
    ],
  },
  section5: {
    sectionKey: 'sec5',
    title: {
      en: '5. Membership & Accreditation Fee',
      am: '5. የአባልነት ክፍያ',
      om: '5. Kaffaltii Mirkaneessa Miseensummaa',
      ti: '5. ናይ ኣባልነት ክፍሊት',
      so: '5. Lacagta Xubinnimada',
      ar: '5. رسوم العضوية والاعتماد',
      fr: '5. Frais d\'adhésion et d\'accréditation',
      es: '5. Cuota de membresía y acreditación',
      de: '5. Mitgliedschafts- und Akkreditierungsgebühr',
      zh: '5. 会员与认证费',
      sw: '5. Ada ya Uanachama',
    },
    clauses: [
      {
        id: 'clause_5_1',
        number: '5.1',
        en: 'New Membership Accreditation Fee: 500 ETB (Non-refundable). Returning accredited tutors are not required to pay upon re-applying.',
        am: 'አዲስ አባልነት ክፍያ: 500 ብር (የማይመለስ)። ለሁለተኛ ጊዜ ሲያመለክቱ መክፈል አይጠበቅቦትም።',
      },
    ],
  },
  section6: {
    sectionKey: 'sec6',
    title: {
      en: '6. Tutor Rights & Academy Bonuses',
      am: '6. የሠራተኛው መብቶች እና ቦነስ',
      om: '6. Mirgoota Hojjetaa fi Boonasii',
      ti: '6. ናይ ሰራሕተኛ መሰላትን ቦነስን',
      so: '6. Xuquuqda Macallinka & Gunnada',
      ar: '6. حقوق المعلم والمكافآت',
      fr: '6. Droits du tuteur et primes',
      es: '6. Derechos del tutor y bonificaciones',
      de: '6. Rechte des Tutors und Prämien',
      zh: '6. 教师权益与奖金',
      sw: '6. Haki za Mwalimu na Bonasi',
    },
    clauses: [
      {
        id: 'clause_6_1',
        number: '6.1',
        en: 'Tutors earn a 10% to 25% discount bonus on their Trusted Payment contribution when referring new parents for tutoring services.',
        am: 'ከ10%-25% ቅናሽ ያለው ቦነስ ሲገኝ ሌሎች ወላጆችን በሚጋብዙበት ጊዜ ይሰጣል።',
      },
      {
        id: 'clause_6_2',
        number: '6.2',
        en: 'Performance bonuses starting from 200 ETB are awarded for exceptional instructional results and verified parent praise.',
        am: 'ከ200 ብር ጀምሮ ተጨማሪ ቦነስ ለጥሩ አፈፃፀምና ስነምግባር ይሰጣል።',
      },
      {
        id: 'clause_6_3',
        number: '6.3',
        en: 'Tutors can expand their monthly earnings by contributing additional pedagogical skills in collaboration with the Academy.',
        am: 'ከድርጅቱ ጋር ተጨማሪ ክህሎቶቻቸውን በማካፈል ተጨማሪ ገቢ ማስፋፋት ይቻላል።',
      },
      {
        id: 'clause_6_4',
        number: '6.4',
        en: 'Female educators and certified classroom teachers are highly encouraged to apply for premier placements.',
        am: 'ሴት አመልካቾች እና መምህራን ይበረታታሉ፡፡',
      },
    ],
  },
  section7: {
    sectionKey: 'sec7',
    title: {
      en: '7. Contract Termination & Refund Policy',
      am: '7. የሥራ መቋረጥ እና ተመላሽ ክፍያ ደንብ',
      om: '7. Hojii Dhaabuu fi Seera Deebisaa',
      ti: '7. ስራሕ ምቁራጽን ተመላሲ ገንዘብን',
      so: '7. Joojinta Qandaraaska & Siyaasadda Lacag-celinta',
      ar: '7. إنهاء العقد وسياسة الاسترداد',
      fr: '7. Résiliation du contrat et politique de remboursement',
      es: '7. Rescisión de contrato y política de reembolso',
      de: '7. Vertragsbeendigung und Rückerstattungsrichtlinie',
      zh: '7. 合同终止与退款政策',
      sw: '7. Kusitisha Mkataba na Marejesho ya Pesa',
    },
    clauses: [
      {
        id: 'clause_7_1',
        number: '7.1',
        en: 'The employee must notify the Company at least 3 business days before the end of the monthly cycle to terminate the agreement.',
        am: 'ሠራተኛው ስምምነቱን ለማቋረጥ ከፈለገ ወሩ ከመጠናቀቁ 3 ቀን ቀደም ብሎ ለድርጅቱ ማሳወቅ ይጠበቅበታል።',
      },
      {
        id: 'clause_7_2',
        number: '7.2',
        en: 'Under Agreement 2 (60% Advance): If a tutor pays upfront and the contract is cancelled by the student\'s parents prior to commencement, the Company issues a full 100% refund of the advance (60%).',
        am: 'ማነኛውም አስጠኚ በስምምነት 2 ቅድሚያ ለድርጅቱ ከፍሎ ስምምነቱ በወላጅ ምክንያት ስራ ሳይጀመር ቢሰረዝ፤ ድርጅቱ ሙሉ 60% ክፍያውን ተመላሽ ያደርጋል።',
      },
      {
        id: 'clause_7_3',
        number: '7.3',
        en: 'Crucial Notice: Once tutoring has commenced, if a tutor requests cancellation due to personal reasons (including travel distance or location), no refund is issued.',
        am: 'ማሳሰቢያ: አስጠኚው ስምምነቱን ፈፅሞ ስራውን ከጀመረ በኋላ በተለያዩ የግል ጉዳዮች ወይም በቦታ ርቀት ስምምነቱን ለመሰረዝ ቢፈልግ፤ ድርጅቱ ክፍያውን ተመላሽ አያደርግም።',
      },
    ],
  },
  section8: {
    sectionKey: 'sec8',
    title: {
      en: '8. Confidentiality, Safety & Code of Conduct',
      am: '8. ደህንነት፣ ምስጢራዊነት እና የአሠራር ደንብ',
      om: '8. Iccitiisaa, Nageenya fi Seera Hojii',
      ti: '8. ድሕንነትን ምሽጢራውነትን',
      so: '8. Sir-doonka, Badbaadada & Hab-dhaqanka',
      ar: '8. السرية والسلامة ومدونة قواعد السلوك',
      fr: '8. Confidentialité, sécurité et code de conduite',
      es: '8. Confidencialidad, seguridad y código de conducta',
      de: '8. Vertraulichkeit, Sicherheit und Verhaltenskodex',
      zh: '8. 保密、安全与行为守则',
      sw: '8. Usiri, Usalama na Kanuni za Maadili',
    },
    clauses: [
      {
        id: 'clause_8_1',
        number: '8.1',
        en: 'For your personal safety, if you observe any threatening or uncertain circumstances at a tutoring location or with a parent, do NOT proceed. Neither Company nor parents bear liability in such scenarios. (Special care for female applicants).',
        am: 'ለደህንነትዎ አስጊ እና አጠራጣሪ ሁኔታ ቢያዩ ወደ ጥናት ስፍራ በፍፁም አይሂዱ። ድርጅቱም ሆነ ወላጅ ሀላፊነት አይወስዱም። (ትኩረት ለሴት አመልካቾች)',
      },
      {
        id: 'clause_8_2',
        number: '8.2',
        en: 'Student and parent personal data must strictly never be disclosed or transferred to any third party in any form.',
        am: 'የተማሪ ወይም ወላጅ መረጃዎች ለሌላ 3ኛ ወገን በፍፁም አሳልፎ መስጠት የተከለከለ ነው።',
      },
      {
        id: 'clause_8_3',
        number: '8.3',
        en: 'Applicants with qualifications below University level or with academic results below 80% are not eligible for placement.',
        am: 'ከዩኒቨርሲቲ በታች ማለትም 12ኛ ክፍልና ከዛ በታች ወይም ውጤታቸው ከ80% በታች ያሉ አመልካቾች ማመልከት አይችሉም።',
      },
      {
        id: 'clause_8_4',
        number: '8.4',
        en: 'If an applicant\'s supporting documents are deleted from the portal, a complete new registration must be submitted.',
        am: 'አስፈላጊ ሰነዶቻቸውን ካጠፉ ድጋሜ በአዲስ መልክ መመዝገብ ይጠበቅባቸዋል።',
      },
      {
        id: 'clause_8_5',
        number: '8.5',
        en: 'Any tutor who voluntarily leaves Ador Tutorial Center must re-register as a new applicant to be considered for future positions.',
        am: 'ከድርጅቱ በፍቃዱ ወጥቶ ሌላ ጊዜ ሊቀጠር ሲፈልግ ድጋሜ አባል መሆን ይጠበቅበታል።',
      },
      {
        id: 'clause_8_6',
        number: '8.6',
        en: 'Tutors may not negotiate separate fees or rate adjustments directly with parents outside the official agreement.',
        am: 'ማንኛውም አስጠኚ ከተስማሙበት ወርሃዊ ደሞዝ ውጪ ተጨማሪ ደሞዝ ማስተካከያ ወይም ተያያዥ ነገሮችን ከተማሪ ወላጆች ጋር መወያየት ወይም መጠየቅ የተከለከለ ነው።',
      },
      {
        id: 'clause_8_7',
        number: '8.7',
        en: 'The Company does not charge advance or post-service fees to parents/guardians for hiring tutors.',
        am: 'ድርጅቱ ለወላጆች የቅድሚያ ወይም የድህረ ክፍያ ፈፅሞ አይጠይቅም።',
      },
      {
        id: 'clause_8_8',
        number: '8.8',
        en: 'Active accredited membership status prioritizes the tutor for upcoming local placements matching their specialty.',
        am: 'የአባልነት ክፍያው አስጠኚው በአካባቢው በሚገኙ አዳዲስ ክፍት የስራ እድሎች ወደፊት ቅድሚያ እንዲያገኝ ያግዛል።',
      },
    ],
  },
  section9: {
    sectionKey: 'sec9',
    title: {
      en: '9. Acknowledgment & Consent Form',
      am: '9. ስምምነቱን ስለማሟላት እና ፈቃድ',
      om: '9. Unka Mirkaneessuu fi Waliigaltee',
      ti: '9. ስምምዕ ምርግጋጽን ፍቓድን',
      so: '9. Foomka Qirashada & Ogolaanshaha',
      ar: '9. نموذج الإقرار والموافقة',
      fr: '9. Formulaire d\'engagement et de consentement',
      es: '9. Formulario de reconocimiento y consentimiento',
      de: '9. Bestätigung und Einverständniserklärung',
      zh: '9. 确认与同意书',
      sw: '9. Fomu ya Kukiri na Idhini',
    },
    clauses: [
      {
        id: 'clause_9_1',
        number: '9.1',
        en: 'I have read, understood, and agree to all the terms and conditions stated above (Pages 1 to 9) and hereby sign this agreement.',
        am: 'ከላይ የተጠቀሱትን ሁሉንም ሁኔታዎች (ገጽ 1 እስከ 9) አንብቤ ተረድቼ፣ ተስማምቼ ፊርማዬን አስቀምጣለሁ።',
        om: 'Ulaagaalee armaan olii hunda (fuula 1-9) dubbisee, hubadhee, walii galee mallatteesseera.',
        ti: 'ካብ ላዕሊ ዝተጠቕሱ ኩሎም ኩነታት (ገጽ 1 ክሳብ 9) ኣንቢበ ተረዲአ፣ ተሰማሚዐ ፊርማይ የቐምጥ ኣለኹ።',
        so: 'Waxaan akhriyay, fahmay, oo ogolaaday dhammaan shuruudaha iyo qodobada kor lagu xusay (Bogagga 1 ilaa 9) waxaana halkan ku saxiixayaa heshiiskan.',
        ar: 'لقد قرأت وفهمت ووافقت على جميع الشروط والأحكام المذكورة أعلاه (الصفحات 1 إلى 9) وأوقع بموجب هذا على هذه الاتفاقية.',
        fr: 'J\'ai lu, compris et accepté l\'ensemble des conditions énoncées ci-dessus (pages 1 à 9) et je signe le présent contrat.',
        es: 'He leído, comprendido y aceptado todos los términos y condiciones expuestos anteriormente (páginas 1 a 9) y firmo el presente acuerdo.',
        de: 'Ich habe alle oben genannten Bedingungen (Seiten 1 bis 9) gelesen, verstanden und stimme ihnen zu und unterzeichne diese Vereinbarung.',
        zh: '本人已阅读、理解并同意上述所有条款和条件（第 1 页至第 9 页），并特此签署本协议。',
        sw: 'Nimesoma, nimeelewa, na ninakubaliana na masharti na vigezo vyote vilivyoelezwa hapo juu (Kurasa 1 hadi 9) na ninaweka sahihi yangu.',
      },
      {
        id: 'clause_9_2',
        number: '9.2',
        en: 'By signing below, Tutors confirm that they have read, understood, and agree to all terms and conditions set out in this Agreement. You may also send the physical signed 9.2 section to the official Telegram desk (@ADORTUTORS).',
        am: 'ከዚህ በታች ፊርማ ሲያደርጉ ሁሉንም ውሎችና ሁኔታዎች ያነበቡ፣ የተረዱ እና የተስማሙ መሆኑን ያረጋግጣሉ። በወረቀት ላይ የተፈረመውን ክፍል በተራ ቁጥር 9.2 መሠረት ወደ ይፋዊው ቴሌግራም (@ADORTUTORS) መላክ ይችላሉ።',
        om: 'Mallatteessuudhaan ulaagaalee hunda dubbisuu fi itti amanuu keessan mirkaneessitu. Waraqaa mallatteeffame gara Telegram (@ADORTUTORS) erguu dandeessu.',
        ti: 'ብምፍራም ኩሎም ውዕላት ከም ዘንበብኩምን ከም ዝተሰማማዕኩምን ተረጋግጹ። ነቲ ዝተፈረመ ሰነድ ናብ ቴሌግራም (@ADORTUTORS) ክትልእኩ ትኽእሉ ኢኹም።',
        so: 'Markaad saxiixdo, waxaad xaqiijinaysaa inaad akhriday oo aad ogolaatay dhammaan qodobada. Waxaad sidoo kale nuqulka la saxiixay u diri kartaa Telegram (@ADORTUTORS).',
        ar: 'بالتوقيع أدناه، يؤكد المعلم قراءة وفهم والموافقة على جميع بنود هذه الاتفاقية. يمكن إرسال الورقة الموقعة إلى تيليجرام (@ADORTUTORS).',
        fr: 'En signant ci-dessous, le tuteur confirme avoir lu et accepté toutes les clauses. Le document signé peut également être envoyé sur Telegram (@ADORTUTORS).',
        es: 'Al firmar a continuación, el tutor confirma haber leído y aceptado todas las cláusulas. El documento firmado puede remitirse a Telegram (@ADORTUTORS).',
        de: 'Mit der Unterzeichnung bestätigt die Lehrkraft das Einverständnis mit allen Bestimmungen. Die unterzeichnete Erklärung kann an Telegram (@ADORTUTORS) gesendet werden.',
        zh: '签署下方表格即表明导师确认已阅读并同意本协议的所有条款。签署后的纸质文件亦可发送至官方 Telegram (@ADORTUTORS)。',
        sw: 'Kwa kusaini hapa chini, mwalimu anathibitisha kuwa amesoma na kukubali masharti yote. Hati iliyosainiwa inaweza pia kutumwa kwenye Telegram (@ADORTUTORS).',
      },
    ],
  },
};

export function getLocalizedClauseText(
  clause: AgreementClause,
  lang: SupportedLanguage
): { primary: string; secondary?: string } {
  // If user requested Amharic:
  if (lang === 'am') {
    return {
      primary: clause.am,
    };
  }

  // If user requested English:
  if (lang === 'en') {
    return {
      primary: clause.en,
    };
  }

  // For any other language (e.g. om, ti, so, ar, fr, es, de, zh, sw):
  const translated = (clause as any)[lang];
  if (translated) {
    return {
      primary: translated,
      secondary: clause.en,
    };
  }

  // Fallback:
  return {
    primary: clause.en,
  };
}
