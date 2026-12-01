import React, { useState, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { MonthlyReport, SupportedLanguage } from '../types';
import { Download, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Globe, X, FileText } from 'lucide-react';
import { getLocalizedPersonName, getLocalizedMonth } from '../data/dashboardLocalization';
import { TRANSLATIONS } from '../data/translations';
const SafeDocumentViewer = React.lazy(() => import('./SafeDocumentViewer').then(m => ({ default: m.SafeDocumentViewer })));

interface MonthlyReportPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: MonthlyReport;
  tutorName?: string;
  language?: SupportedLanguage | string;
  onDownloadPdf?: () => void;
}

const getReportTemplateStrings = (lang: string) => {
  const baseT = TRANSLATIONS[(lang as SupportedLanguage)] || TRANSLATIONS.en;

  if (lang === 'am') {
    return {
      modalTitle: 'ይፋዊ ወርሃዊ የተማሪ ግምገማ ሪፖርት ቴምፕሌት (7 ገጾች)',
      modalSub: 'ወርሃዊ ሪፖርት • የአዶር ማጠናከሪያ አካዳሚ ደረጃ',
      downloadPdf: 'ፒዲኤፍ አውርድ',
      downloadTemplatePdf: 'ይፋዊ ቴምፕሌት አውርድ (PDF)',
      print: 'አትም',
      close: 'ዝጋ',
      jumpTo: 'ገጽ ምረጥ፡',
      pageLabel: 'ገጽ',
      allPages: 'ሁሉንም 7 ገጾች አሳይ',
      viewingAllPages: 'ሁሉንም 7 ገጾች እያዩ ነው',
      centerName: 'አዶር የማጠናከሪያ ማዕከል (Ador Tutorial Center)',
      slogan: '“ልምድ ያላቸው መምህራን ለሁሉም — እያንዳንዱ ልጅ የሚበለጽግበት”',
      monthlyReportHeading: 'ወርሃዊ የተማሪ ግምገማ ሪፖርት',
      visionMissionRibbon: 'ራዕያችን፣ ተልዕኳችን እና እሴቶቻችን',
      visionMissionSub: 'በአንድ ጊዜ የአንድን ተማሪ ነገን መገንባት',
      ourMissionTitle: baseT.missionTitle || 'ተልዕኳችን (OUR MISSION)',
      ourMissionBody: baseT.missionBody || 'በአዶር የማጠናከሪያ ማዕከል ተልዕኳችን ተማሪዎች ትምህርታቸውን እንዲረዱ፣ በጥልቀት እንዲያስቡ እና የዕድሜ ልክ የመማር ፍቅር እንዲያዳብሩ የሚያስችል ግላዊ፣ ከፍተኛ ጥራት ያለው እና ተመጣጣኝ የማጠናከሪያ ትምህርት መስጠት ነው።',
      ourVisionTitle: baseT.visionTitle || 'ራዕያችን (OUR VISION)',
      ourVisionBody: baseT.visionBody || 'በኢትዮጵያ ውስጥ በጣም የታመነ እና ለውጥ አምጪ ግንባር ቀደም የማጠናከሪያ ማዕከል መሆን፤ እያንዳንዱ ልጅ አቅሙን የሚያገኝበት፣ በራስ መተማመንን የሚገነባበት እና ለብሩህ ነገ በር የሚከፍት የትምህርት ልህቀት የሚያስመዘግብበት ቦታ መሆን።',
      strategicObjectivesTitle: 'ስትራቴጂካዊ ዓላማዎች (STRATEGIC OBJECTIVES)',
      strategicObjectives: [
        'ለእያንዳንዱ ተማሪ ልዩ ጥንካሬዎች፣ ተግዳሮቶች እና የትምህርት ግቦች የተዘጋጁ የግል የመማሪያ እቅዶችን ማቅረብ።',
        'በመማር ላይ በራስ መተማመንን እና ደስታን የሚፈጥሩ፣ ብቁ እና በተከታታይ የሰለጠኑ መምህራንን መመደብ።',
        'እያንዳንዱ ተማሪ ተገቢ ክብርና ድጋፍ የሚሰማው ደህንነቱ የተጠበቀ፣ አካታች እና አበረታች የመማሪያ አካባቢ መፍጠር።',
        'በወርሃዊ የእድገት ሪፖርቶች እና በመደበኛ ግብረ-መልሶች ከወላጆች ጋር ግልጽ እና ተከታታይ ግንኙነት ማድረግ።',
        'ምርጥ የትምህርት ልምዶችን እና ፈጠራዎችን በመቀበል የማስተማር ዘዴዎቻችንን እና ስርዓተ-ትምህርታችንን በቀጣይነት ማሻሻል።',
        'ከቅድመ መደበኛ እስከ ዩኒቨርሲቲ ድረስ ቤተሰቦች ለትምህርት መመሪያ የሚተማመኑበት የማህበረሰብ ተቋም ሆኖ ማደግ።',
      ],
      coreValuesHeader: 'የስነ-ምግባር መሰረት እና ዋና ዋና እሴቶቻችን (OUR CORE VALUES)',
      coreValues: [
        { num: '01 የላቀ ጥራት', desc: 'በእያንዳንዱ ትምህርት፣ ግንኙነት እና ውጤት ከፍተኛውን ደረጃ እንጠብቃለን።' },
        { num: '02 ታማኝነት', desc: 'ከተማሪዎች፣ ወላጆች እና ማህበረሰባችን ጋር በታማኝነትና ግልጽነት እንሰራለን።' },
        { num: '03 ርህራሄና እንክብካቤ', desc: 'ሙሉውን ልጅ በስሜትና በአእምሮ እንደግፋለን፤ የትምህርት ውጤትን ብቻ ሳይሆን ሁለንተናዊ እድገቱን እናያለን።' },
        { num: '04 የፈጠራ አቀራረብ', desc: 'እያንዳንዱን ተማሪ በሚመቸው ፈጣሪ የማስተማር ዘዴ እንቀርባለን።' },
        { num: '05 አጋርነት', desc: 'ወላጆችና አስተማሪዎች የጋራ አጋሮች ናቸው፤ ግልጽ ትብብር ለስኬት ቁልፍ ነው።' },
        { num: '06 ማብቃትና ማነሳሳት', desc: 'ተማሪዎችን በራሳቸው የሚተማመኑ እና ራሳቸውን የሚመሩ ቀጣይነት ያላቸው ተማሪዎች እንዲሆኑ እናዘጋጃለን።' },
      ],
      ourServicesHeader: 'አገልግሎቶቻችን (OUR SERVICES)',
      servicesList: [
        'ከKG እስከ ዩኒቨርሲቲ (KG - UNIVERSITY)',
        'የኮምፒውተር ክህሎት ስልጠና (COMPUTER SKILL)',
        'የቋንቋ ክህሎት ስልጠና (LANGUAGE SKILL)',
        'የመውጫ እና COC ፈተና ዝግጅት (EXIT & COC EXAM PREPARATION)',
        'የኦንላይን ማጠናከሪያ እና ስልጠና (ONLINE TUTORING & TRAINING)',
      ],
      studentDetailsHeader: 'የተማሪ ዝርዝር መረጃ (STUDENT DETAILS)',
      gradeLevelLabel: 'የተማሪ የክፍል ደረጃ፡',
      studentNameLabel: 'የተማሪ ስም፡',
      parentNameLabel: 'የወላጅ ስም፡',
      locationLabel: 'አድራሻ / አካባቢ፡',
      locationValue: 'አዲስ አበባ፣ ቃሊቲ',
      dateLabel: 'ቀን፡',
      reportingPeriodLabel: 'የሪፖርት ወቅት፡',
      tutorNameLabel: 'የመምህር ስም፡',
      sessionSummaryHeader: 'የክፍለ-ጊዜ ማጠቃለያ (SESSION SUMMARY)',
      subjectsCoveredLabel: 'የተሸፈኑ የትምህርት ዓይነቶች፡',
      subjectsCoveredVal: 'ሒሳብ፣ እንግሊዝኛ፣ አማርኛ፣ ሳይንስ',
      contactHoursLabel: 'የግንኙነት ሰዓታት፡',
      contactHoursVal: 'በቀን 1 ሰዓት ለ12 ቀናት',
      totalSessionsLabel: 'ጠቅላላ የተካሄዱ ክፍለ-ጊዜዎች፡',
      hoursPerMonthSuffix: 'ሰዓታት በወር',
      sessionDurationLabel: 'የእያንዳንዱ ክፍለ-ጊዜ ቆይታ፡',
      focusAreasHeader: 'የትኩረት መስኮች (FOCUS AREAS)',
      focusAreasBody: 'ክፍለ-ጊዜዎቹ በሒሳብ፣ በእንግሊዝኛ እና በሳይንስ የመልመጃ መጽሐፍት ላይ ጥያቄዎችን በመስራት እና የንባብ መጽሐፍትን በጥልቀት በማጥናት ላይ ያተኮሩ ነበሩ።',
      studentProgressHeader: 'የተማሪ የትምህርት እድገት (STUDENT PROGRESS)',
      progressMathLabel: 'የሒሳብ ቃላትና ስሌት ጥያቄዎች፡',
      progressMathVal: 'ማጠጋጋት፣ የአስርዮሽ ቁጥሮች ማባዛትና ማካፈል፣ የጂኦሜትሪ ፅንሰ-ሀሳቦች፣ ብዜቶችና አካፋዮች፣ መደመርና መቀነስ።',
      progressEngLabel: 'እንግሊዝኛ (English)፡',
      progressEngVal: 'ስለ ጊዜያት (Tenses)፣ አጋዥ ግሶች (Modal Auxiliaries)፣ የጽሑፍ እና የሰዋስው ጥራት ጥናት።',
      progressAmhLabel: 'አማርኛ፡',
      progressAmhVal: 'የንባብ እና የጽሑፍ ልምምዶች ተከናውነዋል፤ ቅልጥፍናን ለመጨመር ተከታታይ መልመጃዎች ተሰጥተዋል።',
      progressSciLabel: 'ሳይንስ (Science)፡',
      progressSciVal: 'የደም ዝውውር ሥርዓትን፣ የመተንፈሻ አካላትን እና የስነ-ህይወት መሰረታዊ ርዕሶችን በጥሩ ሁኔታ ተረድታለች።',
      engagementHeader: 'ተሳትፎ እና ትኩረት (ENGAGEMENT & PARTICIPATION)',
      engagementBody: 'ተማሪዋ በማጠናከሪያ ክፍለ-ጊዜዎች ሁሉ በጥሩ ተነሳሽነት እና ትኩረት ተሳትፋለች። ለመማር ከፍተኛ ቁርጠኝነት አሳይታለች።',
      strengthsHeader: 'የተለዩ ጥንካሬዎች (STRENGTHS IDENTIFIED)',
      strengthsFallback: 'ተማሪዋ ታታሪ፣ ትኩረት የምትሰጥ እና በጥንቃቄ የምታጠና ናት። ትምህርቶቿን ለመረዳት እና ለማጠናከሪያ ክፍለ-ጊዜ በቁም ነገር ለመዘጋጀት ከፍተኛ ፍላጎት አላት።',
      skillDevHeader: 'የክህሎት እድገት (SKILL DEVELOPMENT)',
      skillDevBody: 'ተማሪዋ የሒሳብ ችግር አፈታት እና የስሌት ክህሎቷን፣ የአማርኛ እና የእንግሊዝኛ ንባብ ክህሎቷን እንዲሁም የቃላት ጥናት እና የሳይንስ ፅንሰ-ሀሳብ ግንዛቤዋን አዳብራለች።',
      attendanceHeader: 'የተማሪ ክትትል እና ሰዓት አክባሪነት (ATTENDANCE & PUNCTUALITY)',
      attendanceBody: 'ተማሪዋ ጥሩ ክትትል እና ሰዓት አክባሪነት አላት። የማጠናከሪያ ክፍለ-ጊዜዎች በተስማማነው ሳምንታዊ መርሃ-ግብር መሰረት በአግባቡ ተጠናቀዋል።',
      improvementsHeader: 'የታዩ ጉልህ መሻሻሎች (NOTABLE IMPROVEMENTS)',
      improvement1: 'የሒሳብ ችግር አፈታት እና ረጅም ማካፈል።',
      improvement2: 'የእንግሊዝኛ ቃላት እውቀት እና የንባብ ግንዛቤ።',
      improvement3: 'የሳይንስ ፅንሰ-ሀሳቦች ግንዛቤ በከፍተኛ ደረጃ ተሻሽሏል።',
      conclusionHeader: 'ማጠቃለያ እና የቀጣይ የትምህርት እቅድ (CONCLUSION & FORWARD PLAN)',
      conclusionBody: 'ባለፈው ወር ተማሪዋን ማስተማር እጅግ አስደሳች ነበር፤ ሰዓት አክባሪ፣ ስነ-ምግባር ያላት እና ትጉህ ተማሪ ናት። በክፍለ-ጊዜያችን በሒሳብ፣ እንግሊዝኛ፣ ሳይንስ እና አማርኛ ትምህርቶች ሰፊ ይዘቶችን ሸፍነናል። ቀጣይነት ያለው ስኬትን ለማረጋገጥ በተግባር ጥያቄዎች እና በፈተና ዝግጅት ላይ ያተኮረ ግልጽ እቅድ ተዘጋጅቷል።',
      contactUsHeader: 'አግኙን (CONTACT US)',
      coordinationDeskSub: 'ይፋዊ የአካዳሚክ እና የማጠናከሪያ ማስተባበሪያ ዴስክ',
      phoneLinesLabel: 'የስልክ መስመሮች',
      officialEmailLabel: 'ይፋዊ ኢሜይል',
      officialWebsiteLabel: 'ይፋዊ ድረ-ገጽ',
      operatingHubsLabel: 'የስራ ማዕከላት',
      operatingHubsVal: 'አዲስ አበባ እና ክልል ከተሞች',
      footerPage: (n: number) => `አዶር የማጠናከሪያ አካዳሚ • ልምድ ያላቸው መምህራን ለሁሉም • ገጽ ${n} ከ 7`,
    };
  }

  return {
    modalTitle: `${baseT.brandTitle || 'Ador Tutorial Center'} — Official Monthly Evaluation Report (7 Pages)`,
    modalSub: 'Monthly Report • Ador Tutorial Academy Standard',
    downloadPdf: 'Download PDF',
    downloadTemplatePdf: 'Download Template (PDF)',
    print: 'Print',
    close: 'Close',
    jumpTo: 'Jump to:',
    pageLabel: 'Page',
    allPages: 'All 7 Pages',
    viewingAllPages: 'Viewing All 7 Pages',
    centerName: baseT.brandTitle || 'Ador Tutorial Center',
    slogan: '“Seniority Tutors for all — Where Every Child Thrives”',
    monthlyReportHeading: 'MONTHLY REPORT',
    visionMissionRibbon: `${baseT.visionTitle || 'OUR VISION'}, ${baseT.missionTitle || 'OUR MISSION'} & VALUES`,
    visionMissionSub: 'BUILDING FUTURES ONE STUDENT AT A TIME',
    ourMissionTitle: baseT.missionTitle || 'OUR MISSION',
    ourMissionBody: baseT.missionBody || "At Ador Tutorial Center, our mission is to deliver personalized, high-quality, and affordable tutoring that empowers students of all levels to master their subjects, develop critical thinking, and cultivate a lifelong passion for learning guided by dedicated educators who care deeply about every child's success.",
    ourVisionTitle: baseT.visionTitle || 'OUR VISION',
    ourVisionBody: baseT.visionBody || 'To be the most trusted and transformative leading tutoring center in Ethiopia, a place where every child discovers their potential, builds unshakeable confidence, and achieves academic excellence that opens doors to a brighter future.',
    strategicObjectivesTitle: 'STRATEGIC OBJECTIVES',
    strategicObjectives: [
      "Provide individualized learning plans tailored to each student's unique strengths, challenges, and academic goals.",
      'Employ passionate, qualified, and continuously trained tutors who inspire confidence and joy in learning.',
      'Foster a safe, inclusive, and encouraging learning environment where every student feels valued and supported.',
      'Maintain transparent and consistent communication with parents through monthly progress reports and regular feedback.',
      'Continuously improve our teaching methods and curriculum by embracing best educational practices and innovation.',
      'Grow as a trusted community institution that families rely on for academic guidance from early childhood through secondary school.',
    ],
    coreValuesHeader: baseT.coreValuesHeading ? `ETHICAL FOUNDATION & ${baseT.coreValuesHeading.toUpperCase()}` : 'ETHICAL FOUNDATION & OUR CORE VALUES',
    coreValues: [
      { num: `01 ${baseT.val1Title || 'Excellence'}`, desc: baseT.val1Desc || 'We hold ourselves to the highest standard in every lesson, every interaction, and every outcome we pursue for our students.' },
      { num: `02 ${baseT.val2Title || 'Integrity'}`, desc: baseT.val2Desc || 'We act with honesty and transparency in everything we do with students, parents, and our community.' },
      { num: `03 ${baseT.val3Title || 'Compassion'}`, desc: baseT.val3Desc || 'We see the whole child not just their grades. We nurture emotional well-being alongside academic growth.' },
      { num: `04 ${baseT.val4Title || 'Innovation'}`, desc: baseT.val4Desc || 'We embrace creative and adaptive teaching approaches to meet every learner where they are and take them further.' },
      { num: `05 ${baseT.val5Title || 'Partnership'}`, desc: baseT.val5Desc || 'We believe parents and tutors are partners. Open, respectful collaboration is at the heart of each student’s success.' },
      { num: `06 ${baseT.val6Title || 'Empowerment'}`, desc: baseT.val6Desc || 'We equip students with skills, confidence, and mindset to become independent, self-motivated lifelong learners.' },
    ],
    ourServicesHeader: baseT.servicesSectionHeading ? baseT.servicesSectionHeading.toUpperCase() : 'OUR SERVICES',
    servicesList: [
      'KG - UNIVERSITY',
      'COMPUTER SKILL',
      'LANGUAGE SKILL',
      'EXIT & COC EXAM PREPARATION',
      'ONLINE TUTORING & TRAINING',
    ],
    studentDetailsHeader: 'STUDENT DETAILS',
    gradeLevelLabel: 'Student Grade Level:',
    studentNameLabel: 'Student Name:',
    parentNameLabel: "Parent's Name:",
    locationLabel: 'Location:',
    locationValue: 'Addis Ababa, Kality',
    dateLabel: 'Date:',
    reportingPeriodLabel: 'Period of Reporting:',
    tutorNameLabel: 'Tutor Name:',
    sessionSummaryHeader: 'SESSION SUMMARY',
    subjectsCoveredLabel: 'Subjects Covered:',
    subjectsCoveredVal: 'Mathematics, English, Amharic, Science',
    contactHoursLabel: 'Contact Hours:',
    contactHoursVal: '1 hour per day for 12 days',
    totalSessionsLabel: 'Total Sessions Held:',
    hoursPerMonthSuffix: 'hours per month',
    sessionDurationLabel: 'Duration of Each Session:',
    focusAreasHeader: 'Focus Areas',
    focusAreasBody: 'The sessions focused on doing questions on Mathematics workbook, English workbook, science workbook and study mathematics, English and science reading books in detail.',
    studentProgressHeader: 'Student Progress',
    progressMathLabel: 'Mathematical word problem:',
    progressMathVal: 'Rounding, multiplication and division of decimals, understanding concepts of geometry and understanding Cartesian coordinate plane, finding multiples and factors, addition and subtraction of numbers.',
    progressEngLabel: 'English:',
    progressEngVal: 'Studying about tenses, modal auxiliaries, writing and grammatical fluency.',
    progressAmhLabel: 'Amharic:',
    progressAmhVal: 'Reading and writing exercises practiced; targeted exercises continued to increase fluency.',
    progressSciLabel: 'Science:',
    progressSciVal: 'Excellent understanding of key topics including circulatory system, respiratory system, and reproductive biology.',
    engagementHeader: 'Engagement and Participation',
    engagementBody: 'Student was generally engaged and participated well during tutoring sessions. She showed commitment to learning and worked carefully on the material covered.',
    strengthsHeader: 'Strengths Identified',
    strengthsFallback: 'The student is dedicated, attentive, and studies carefully. She demonstrates a strong willingness to understand the lessons and prepare seriously for tutorial.',
    skillDevHeader: 'Skill Development',
    skillDevBody: 'The student developed her understanding on mathematical problem solving and calculation skills, Amharic and English reading skills as well as vocabulary studying skills and science concepts.',
    attendanceHeader: 'Student Attendance and Punctuality',
    attendanceBody: 'She has good attendance and is punctual. Tutoring sessions were attended reliably and completed in full alignment with the agreed weekly schedule.',
    improvementsHeader: 'Notable Improvements',
    improvement1: 'Mathematical problem solving and long division.',
    improvement2: 'English vocabulary and reading comprehension.',
    improvement3: 'Science understanding improved significantly.',
    conclusionHeader: 'Conclusion & Academic Forward Plan',
    conclusionBody: 'Overall, it has been a pleasure tutoring her over the past month; she is an exceptionally punctual, well-mannered, and dedicated student. Throughout our sessions, we have covered a substantial amount of material, thoroughly working through her math, English, science and Amharic subjects along with expanding on key concepts introduced in coursework. To ensure continued success, a clear forward plan has been established focusing heavily on practice questions and Checkpoint exam readiness.',
    contactUsHeader: baseT.colContactUs ? baseT.colContactUs.toUpperCase() : 'CONTACT US',
    coordinationDeskSub: 'Official Academic & Tutoring Coordination Desk',
    phoneLinesLabel: 'Phone Lines',
    officialEmailLabel: 'Official Email',
    officialWebsiteLabel: 'Official Website',
    operatingHubsLabel: 'Operating Hubs',
    operatingHubsVal: 'Addis Ababa & Regions',
    footerPage: (n: number) => `Ador Tutorial Academy • Seniority Tutors for All • Page ${n} of 7`,
  };
};

export const MonthlyReportPdfModal: React.FC<MonthlyReportPdfModalProps> = ({
  isOpen,
  onClose,
  report,
  tutorName,
  language = 'en',
}) => {
  const resolvedTutorName = tutorName || report?.tutorName || 'Assigned Educator';
  const hasUploadedPdf = Boolean(report?.reportPdfUrl && report.reportPdfUrl.trim());
  const [viewMode, setViewMode] = useState<'pdf_file' | 'interactive'>(() =>
    hasUploadedPdf ? 'pdf_file' : 'pdf_file'
  );
  const [activePage, setActivePage] = useState<number>(1);

  if (!isOpen) return null;

  const rt = getReportTemplateStrings(String(language));
  const actualPdfUrl = report?.reportPdfUrl && report.reportPdfUrl.trim() ? report.reportPdfUrl : '/Monthly Report.pdf';
  const actualPdfName = report?.reportPdfFileName || 'Monthly Report.pdf';

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = actualPdfUrl;
    a.download = actualPdfName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Single, clean official document header at the top of the page canvas (Zero duplicate branding boxes)
  const OfficialPageHeader = () => (
    <div className="text-center pb-1.5 sm:pb-2 border-b border-white shrink-0">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#004AAD] border border-white mb-0.5 text-white">
        <span className="ador-logo-icon-wrap w-5 h-5 rounded-xs bg-white flex items-center justify-center p-0.5 shrink-0 text-[#004AAD]">
          <img
            src="./ador-logo-mark.png"
            alt="Ador Logo"
            className="w-full h-full object-contain block"
          />
        </span>
        <span className="font-bold text-xs text-white uppercase tracking-wider">
          Ador Tutorial Center
        </span>
      </div>
      <p className="text-[10px] sm:text-[11px] text-white italic leading-tight">
        {rt.slogan}
      </p>
    </div>
  );

  const OfficialPageFooter = ({ pageNum }: { pageNum: number }) => (
    <div className="border-t border-white pt-1.5 mt-1 flex items-center justify-between text-[9px] sm:text-[10px] font-semibold text-white shrink-0">
      <span className="truncate">{rt.footerPage(pageNum)}</span>
      <span className="font-mono shrink-0 ml-2 text-white">Page {pageNum} / 7</span>
    </div>
  );

  return createPortal(
    /* Fullscreen Backdrop & Centering Frame */
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#004AAD]/80 backdrop-blur-sm overflow-hidden overscroll-contain">
      
      {/* Strict Viewport-Bounded Modal Window (h-[90vh] max-h-[90vh]) */}
      <div className="monthly-report-modal-window flex flex-col w-full max-w-3xl h-[90vh] max-h-[90vh] bg-[#004AAD] border border-white rounded-2xl overflow-hidden shadow-2xl text-white">
        
        {/* 1. Sticky Header (Always Visible — Contains Title & Top-Right Circular 'X' Close Button) */}
        <div className="sticky top-0 z-20 shrink-0">
          <div className="w-full flex items-center justify-between px-4 py-3 bg-[#004AAD] border-b border-white shrink-0 gap-2 text-white">
            {/* Left: Responsive Brand Indicator */}
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 bg-[#004AAD] px-2 py-1 rounded-md min-w-0 shrink border border-white text-white">
                <img
                  src="./ador-logo-mark.png"
                  alt="Ador Logo"
                  className="ador-logo-icon-wrap w-4 h-4 object-contain shrink-0 bg-white rounded-2xs p-0.5 text-[#004AAD]"
                />
                <span className="font-bold text-xs text-white truncate max-w-[140px] sm:max-w-none">
                  Ador Tutorial Center
                </span>
              </div>
            </div>

            {/* Right: Actions pinned to the right with fixed clearance & circular 'X' button */}
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <button
                type="button"
                onClick={handleDownload}
                className="ador-report-download-btn flex items-center gap-1 px-2.5 py-1 bg-white text-[#004AAD] rounded-md text-xs font-bold hover:bg-white transition whitespace-nowrap shadow-sm cursor-pointer border border-[#004AAD]"
                title="Download official PDF template file"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden min-[380px]:inline sm:inline">{rt.downloadPdf}</span>
                <span className="inline min-[380px]:hidden">PDF</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 cursor-pointer"
                title={rt.close}
                aria-label="Close"
              >
                <X className="w-4 h-4 text-white shrink-0" />
              </button>
            </div>
          </div>

          {/* 2. Mode Switcher (Actual Uploaded PDF Document vs 7-Page Interactive Breakdown) & Jump-to Page Tabs Bar */}
          <div className="w-full flex flex-wrap items-center justify-between px-3 py-1.5 bg-[#004AAD] border-b border-white shrink-0 gap-2 text-white">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('pdf_file')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 transition cursor-pointer shrink-0 ${
                  viewMode === 'pdf_file'
                    ? 'bg-white text-[#004AAD] border border-[#004AAD] shadow-2xs'
                    : 'bg-[#004AAD] text-white border border-white'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>{hasUploadedPdf ? 'Uploaded PDF File' : 'Actual 7-Page PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer shrink-0 ${
                  viewMode === 'interactive'
                    ? 'bg-white text-[#004AAD] border border-[#004AAD] shadow-2xs'
                    : 'bg-[#004AAD] text-white border border-white'
                }`}
              >
                <span>Interactive Pages (1–7)</span>
              </button>
            </div>

            {viewMode === 'interactive' && (
              <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap no-scrollbar py-0.5 min-w-0 flex-1">
                {[1, 2, 3, 4, 5, 6, 7].map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setActivePage(page)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                      activePage === page
                        ? 'ador-report-active-tab bg-white text-[#004AAD] border border-[#004AAD] shadow-2xs'
                        : 'bg-[#004AAD] text-white hover:bg-[#002B66] border border-white'
                    }`}
                  >
                    {rt.pageLabel} {page}
                  </button>
                ))}
              </div>
            )}
            <span className="text-[11px] text-white font-bold whitespace-nowrap shrink-0 ml-auto">
              {viewMode === 'pdf_file' ? actualPdfName : `${activePage} of 7`}
            </span>
          </div>
        </div>

        {/* 3. Scrollable Document Content (flex-1 overflow-y-auto) */}
        {viewMode === 'pdf_file' ? (
          <div className="flex-1 overflow-y-auto p-2 sm:p-3 bg-white text-[#004AAD] min-h-0 flex flex-col">
            <Suspense fallback={<div className="p-8 text-center font-bold text-[#004AAD]">Loading PDF viewer...</div>}>
              <SafeDocumentViewer
                url={actualPdfUrl}
                title={actualPdfName}
                fileName={actualPdfName}
                mimeType="application/pdf"
                tutorName={resolvedTutorName}
                docType="Monthly Academic Progress Report (7 Pages)"
                onDownload={handleDownload}
              />
            </Suspense>
          </div>
        ) : (
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 custom-scrollbar min-h-0 flex flex-col justify-start">
          <div className="monthly-report-page-sheet w-full flex-1 sm:flex-initial rounded-xl bg-[#004AAD] border border-white shadow-2xl py-2.5 px-3 sm:py-3 sm:px-4 text-white flex flex-col justify-between gap-2">
            
            {/* PAGE 1: OUR MISSION, OUR VISION & OUR VALUES */}
            {activePage === 1 && (
              <>
                <OfficialPageHeader />

                <div className="flex flex-col justify-start gap-2 py-1">
                  {/* Ribbon Banner */}
                  <div className="bg-[#004AAD] border border-white text-white text-center py-1 px-2.5 rounded-lg shrink-0">
                    <div className="font-extrabold text-[10px] sm:text-xs uppercase tracking-wider text-white">
                      {rt.visionMissionRibbon}
                    </div>
                  </div>

                  {/* OUR MISSION Card */}
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#004AAD] border border-white flex flex-col justify-start text-white">
                    <h4 className="text-[11px] sm:text-xs font-extrabold text-white uppercase tracking-wider border-b border-white pb-0.5 mb-1">
                      {rt.ourMissionTitle}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-white leading-snug">
                      {rt.ourMissionBody}
                    </p>
                  </div>

                  {/* OUR VISION Card */}
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#004AAD] border border-white flex flex-col justify-start text-white">
                    <h4 className="text-[11px] sm:text-xs font-extrabold text-white uppercase tracking-wider border-b border-white pb-0.5 mb-1">
                      {rt.ourVisionTitle}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-white leading-snug">
                      {rt.ourVisionBody}
                    </p>
                  </div>

                  {/* OUR VALUES Summary Strip */}
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#004AAD] border border-white flex flex-col justify-start text-white">
                    <h4 className="text-[11px] sm:text-xs font-extrabold text-white uppercase tracking-wider border-b border-white pb-0.5 mb-1">
                      OUR VALUES
                    </h4>
                    <div className="grid grid-cols-3 gap-1 text-[9px] sm:text-[10px] font-bold text-white">
                      {rt.coreValues.map((v, idx) => (
                        <span key={idx} className="truncate bg-[#004AAD] border border-white rounded px-1.5 py-0.5 text-white">
                          {v.num}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <OfficialPageFooter pageNum={1} />
              </>
            )}

            {/* PAGE 2: STRATEGIC OBJECTIVES */}
            {activePage === 2 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start gap-2 py-1">
                  <div className="bg-[#004AAD] border border-white text-white text-center py-1 px-3 font-extrabold text-[11px] sm:text-xs uppercase tracking-wider rounded-lg shrink-0">
                    {rt.strategicObjectivesTitle}
                  </div>
                  <div className="flex flex-col justify-start gap-1.5">
                    {rt.strategicObjectives.map((obj, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg bg-[#004AAD] border border-white text-white"
                      >
                        <span className="w-4 h-4 rounded bg-[#004AAD] border border-white text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-[10px] sm:text-[11px] font-semibold text-white leading-tight">
                          {obj}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <OfficialPageFooter pageNum={2} />
              </>
            )}

            {/* PAGE 3: ETHICAL FOUNDATION & CORE VALUES */}
            {activePage === 3 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start gap-2 py-1">
                  <div className="bg-[#004AAD] border border-white text-white text-center py-1 px-3 font-extrabold text-[11px] sm:text-xs uppercase tracking-wider rounded-lg shrink-0">
                    {rt.coreValuesHeader}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {rt.coreValues.map((val, i) => (
                      <div
                        key={i}
                        className="p-2 rounded-lg bg-[#004AAD] border border-white flex flex-col justify-start text-white"
                      >
                        <h4 className="text-[10px] sm:text-[11px] font-extrabold text-white uppercase tracking-wider border-b border-white pb-0.5 mb-0.5">
                          {val.num}
                        </h4>
                        <p className="text-[9.5px] sm:text-[10px] text-white leading-tight">
                          {val.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <OfficialPageFooter pageNum={3} />
              </>
            )}

            {/* PAGE 4: OUR SERVICES */}
            {activePage === 4 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start gap-2 py-1">
                  <div className="bg-[#004AAD] border border-white text-white text-center py-1.5 px-4 font-extrabold text-xs uppercase tracking-widest rounded-lg shrink-0">
                    {rt.ourServicesHeader}
                  </div>

                  <div className="flex flex-col justify-start gap-1.5 max-w-md mx-auto w-full">
                    {rt.servicesList.map((service, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-2 sm:p-2.5 rounded-xl bg-[#004AAD] border border-white text-white"
                      >
                        <div className="w-6 h-6 rounded-lg bg-[#004AAD] border border-white text-white flex items-center justify-center font-extrabold text-xs shrink-0">
                          0{i + 1}
                        </div>
                        <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-2 rounded-lg border border-white bg-[#004AAD] text-center shrink-0 text-white">
                    <p className="text-[10px] sm:text-[11px] font-semibold text-white">
                      Personalized One-on-One Home & Online Academic Mentorship Across Addis Ababa & Regional Cities
                    </p>
                  </div>
                </div>
                <OfficialPageFooter pageNum={4} />
              </>
            )}

            {/* PAGE 5: STUDENT DETAILS, SESSION SUMMARY & PROGRESS */}
            {activePage === 5 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start gap-1.5 py-1">
                  {/* 1. Student Details */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.studentDetailsHeader}
                    </div>
                    <div className="p-1.5 sm:p-2 text-[10px] sm:text-[11px] text-white grid grid-cols-2 gap-x-2 gap-y-0.5">
                      <p className="truncate"><strong>{rt.studentNameLabel}</strong> {getLocalizedPersonName(report.studentName, language)}</p>
                      <p className="truncate"><strong>{rt.gradeLevelLabel}</strong> {report.grade || 'Grade 5'}</p>
                      <p className="truncate"><strong>{rt.parentNameLabel}</strong> {report.parentEmail || 'Verified Parent'}</p>
                      <p className="truncate"><strong>{rt.locationLabel}</strong> {rt.locationValue}</p>
                      <p className="truncate"><strong>{rt.reportingPeriodLabel}</strong> {getLocalizedMonth(report.month, language)}</p>
                      <p className="truncate"><strong>{rt.tutorNameLabel}</strong> {getLocalizedPersonName(resolvedTutorName, language)}</p>
                    </div>
                  </div>

                  {/* 2. Session Summary */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.sessionSummaryHeader}
                    </div>
                    <div className="p-1.5 sm:p-2 text-[10px] sm:text-[11px] text-white grid grid-cols-1 sm:grid-cols-2 gap-0.5">
                      <p className="truncate"><strong>{rt.subjectsCoveredLabel}</strong> {rt.subjectsCoveredVal}</p>
                      <p className="truncate"><strong>{rt.totalSessionsLabel}</strong> {report.totalHours || 12} {rt.hoursPerMonthSuffix}</p>
                      <p className="sm:col-span-2 truncate"><strong>{rt.contactHoursLabel}</strong> {rt.contactHoursVal}</p>
                    </div>
                  </div>

                  {/* 3. Focus Areas */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.focusAreasHeader}
                    </div>
                    <div className="p-1.5 sm:p-2 text-[10px] text-white leading-tight">
                      {rt.focusAreasBody}
                    </div>
                  </div>

                  {/* 4. Student Progress */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.studentProgressHeader}
                    </div>
                    <div className="p-1.5 sm:p-2 text-[9.5px] sm:text-[10px] text-white space-y-0.5 leading-tight">
                      <p className="line-clamp-1"><strong>• {rt.progressMathLabel}</strong> {rt.progressMathVal}</p>
                      <p className="line-clamp-1"><strong>• {rt.progressEngLabel}</strong> {rt.progressEngVal}</p>
                      <p className="line-clamp-1"><strong>• {rt.progressAmhLabel}</strong> {rt.progressAmhVal}</p>
                      <p className="line-clamp-1"><strong>• {rt.progressSciLabel}</strong> {rt.progressSciVal}</p>
                    </div>
                  </div>
                </div>
                <OfficialPageFooter pageNum={5} />
              </>
            )}

            {/* PAGE 6: ENGAGEMENT, STRENGTHS, ATTENDANCE & CONCLUSION */}
            {activePage === 6 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start gap-1.5 py-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {/* Engagement */}
                    <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                      <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                        {rt.engagementHeader}
                      </div>
                      <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight">
                        {rt.engagementBody}
                      </div>
                    </div>

                    {/* Strengths */}
                    <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                      <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                        {rt.strengthsHeader}
                      </div>
                      <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight">
                        {report.strengths || rt.strengthsFallback}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {/* Skill Development */}
                    <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                      <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                        {rt.skillDevHeader}
                      </div>
                      <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight">
                        {rt.skillDevBody}
                      </div>
                    </div>

                    {/* Attendance */}
                    <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                      <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                        {rt.attendanceHeader}
                      </div>
                      <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight">
                        {rt.attendanceBody}
                      </div>
                    </div>
                  </div>

                  {/* Notable Improvements */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.improvementsHeader}
                    </div>
                    <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight">
                      {report.improvements ? (
                        <p className="line-clamp-2">{report.improvements}</p>
                      ) : (
                        <p>• {rt.improvement1} • {rt.improvement2} • {rt.improvement3}</p>
                      )}
                    </div>
                  </div>

                  {/* Conclusion */}
                  <div className="border border-white rounded-lg overflow-hidden bg-[#004AAD] text-white">
                    <div className="bg-[#004AAD] border-b border-white text-white py-0.5 px-2.5 font-extrabold text-[10px] uppercase tracking-wider">
                      {rt.conclusionHeader}
                    </div>
                    <div className="p-1.5 text-[9.5px] sm:text-[10px] text-white leading-tight line-clamp-3">
                      {rt.conclusionBody}
                    </div>
                  </div>
                </div>
                <OfficialPageFooter pageNum={6} />
              </>
            )}

            {/* PAGE 7: CONTACT US & REGIONAL HUBS (Zero duplicate logo boxes) */}
            {activePage === 7 && (
              <>
                <OfficialPageHeader />
                <div className="flex flex-col justify-start py-1 gap-2">
                  <div className="bg-[#004AAD] border border-white text-white text-center py-1.5 px-4 font-extrabold text-xs uppercase tracking-widest rounded-lg shrink-0">
                    {rt.contactUsHeader} — {rt.coordinationDeskSub}
                  </div>

                  {/* Contact List Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                    <div className="p-2.5 rounded-xl bg-[#004AAD] border border-white flex items-center gap-2.5 text-white">
                      <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white text-white flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] uppercase font-bold text-white block">{rt.phoneLinesLabel}</span>
                        <strong className="text-[11px] font-extrabold text-white block truncate">Hotline: +251 912 629 431</strong>
                        <span className="text-[10px] font-bold text-white block truncate">Call: +251 961 173 718</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#004AAD] border border-white flex items-center gap-2.5 text-white">
                      <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white text-white flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] uppercase font-bold text-white block">{rt.officialEmailLabel}</span>
                        <strong className="text-[11px] font-extrabold text-white block truncate">Info@adortutorial.com</strong>
                        <span className="text-[10px] font-bold text-white block truncate">adortutorial@gmail.com</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#004AAD] border border-white flex items-center gap-2.5 text-white">
                      <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white text-white flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] uppercase font-bold text-white block">{rt.officialWebsiteLabel}</span>
                        <strong className="text-[11px] font-extrabold text-white block truncate">www.adortutorial.com</strong>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#004AAD] border border-white flex items-center gap-2.5 text-white">
                      <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white text-white flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] uppercase font-bold text-white block">{rt.operatingHubsLabel}</span>
                        <strong className="text-[11px] font-extrabold text-white block truncate">{rt.operatingHubsVal}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <OfficialPageFooter pageNum={7} />
              </>
            )}

          </div>
        </div>
        )}

        {/* 4. Sticky Footer Pagination Controls */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between px-4 py-3 bg-[#004AAD] border-t border-white shrink-0 text-white">
          {viewMode === 'interactive' ? (
            <>
              <button
                type="button"
                disabled={activePage === 1}
                onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#002B66] text-white text-xs font-bold border border-white disabled:opacity-40 cursor-pointer whitespace-nowrap flex items-center gap-1 transition shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-white" />
                <span>Previous</span>
              </button>
              <span className="text-[11px] sm:text-xs text-white font-bold truncate px-2 text-center">
                Ador Academic Quality Mandate
              </span>
              <button
                type="button"
                disabled={activePage === 7}
                onClick={() => setActivePage((p) => Math.min(7, p + 1))}
                className="px-3 py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#002B66] text-white text-xs font-bold border border-white disabled:opacity-40 cursor-pointer whitespace-nowrap flex items-center gap-1 transition shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </button>
            </>
          ) : (
            <div className="w-full flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs text-white font-bold truncate">
                {actualPdfName} ({report?.reportPdfFileSizeMb || 'Official 7-Page PDF'})
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-white text-[#004AAD] text-xs font-bold border border-white cursor-pointer shrink-0"
              >
                Close Viewer
              </button>
            </div>
          )}
        </div>

      </div>
    </div>,
    document.body
  );
};

