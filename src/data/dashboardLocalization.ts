import { SupportedLanguage } from '../types';

// Map known Ethiopian & International names into each supported language script/orthography
export const LOCALIZED_PERSON_NAMES: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  'Almaz Mengistu': {
    en: 'Almaz Mengistu',
    am: 'አልማዝ መንግስቱ',
    om: 'Almaz Mangistuu',
    ti: 'ኣልማዝ መንግስቱ',
    so: 'Almaz Mengistu',
    ar: 'ألماز منغستو',
    fr: 'Almaz Mengistu',
    es: 'Almaz Mengistu',
    de: 'Almaz Mengistu',
    zh: '阿尔马兹·门吉斯图',
    sw: 'Almaz Mengistu',
  },
  'Dawit Yohannes': {
    en: 'Dawit Yohannes',
    am: 'ዳዊት ዮሐንስ',
    om: 'Daawit Yohaannis',
    ti: 'ዳዊት ዮሃንስ',
    so: 'Dawit Yohannes',
    ar: 'داويت يوهانس',
    fr: 'Dawit Yohannes',
    es: 'Dawit Yohannes',
    de: 'Dawit Yohannes',
    zh: '达维特·约翰内斯',
    sw: 'Dawit Yohannes',
  },
  'Samuel Kassahun': {
    en: 'Samuel Kassahun',
    am: 'ሳሙኤል ካሳሁን',
    om: 'Saamu\'eel Kaasaahuun',
    ti: 'ሳሙኤል ካሳሁን',
    so: 'Samuel Kassahun',
    ar: 'صامويل كاساهون',
    fr: 'Samuel Kassahun',
    es: 'Samuel Kassahun',
    de: 'Samuel Kassahun',
    zh: '塞缪尔·卡萨洪',
    sw: 'Samuel Kassahun',
  },
  'Liya Daniel': {
    en: 'Liya Daniel',
    am: 'ሊያ ዳንኤል',
    om: 'Liyaa Daani\'eel',
    ti: 'ሊያ ዳንኤል',
    so: 'Liya Daniel',
    ar: 'ليا دانيال',
    fr: 'Liya Daniel',
    es: 'Liya Daniel',
    de: 'Liya Daniel',
    zh: '莉亚·丹尼尔',
    sw: 'Liya Daniel',
  },
  'Yafet Dawit': {
    en: 'Yafet Dawit',
    am: 'ያፌት ዳዊት',
    om: 'Yafeet Daawit',
    ti: 'ያፌት ዳዊት',
    so: 'Yafet Dawit',
    ar: 'يافيت داويت',
    fr: 'Yafet Dawit',
    es: 'Yafet Dawit',
    de: 'Yafet Dawit',
    zh: '亚菲特·达维特',
    sw: 'Yafet Dawit',
  },
  'Kassahun Bekele': {
    en: 'Kassahun Bekele',
    am: 'ካሳሁን በቀለ',
    om: 'Kaasaahuun Baqqalaa',
    ti: 'ካሳሁን በቀለ',
    so: 'Kassahun Bekele',
    ar: 'كاساهون بيكيلي',
    fr: 'Kassahun Bekele',
    es: 'Kassahun Bekele',
    de: 'Kassahun Bekele',
    zh: '卡萨洪·贝克勒',
    sw: 'Kassahun Bekele',
  },
  'Bethlehem Tadesse': {
    en: 'Bethlehem Tadesse',
    am: 'ቤተልሔም ታደሰ',
    om: 'Beeteliheem Taaddasaa',
    ti: 'ቤተልሄም ታደሰ',
    so: 'Bethlehem Tadesse',
    ar: 'بيت لحم تاديسي',
    fr: 'Bethlehem Tadesse',
    es: 'Bethlehem Tadesse',
    de: 'Bethlehem Tadesse',
    zh: '伯利恒·塔德塞',
    sw: 'Bethlehem Tadesse',
  },
  'Abebe Kebede': {
    en: 'Abebe Kebede',
    am: 'አበበ ከበደ',
    om: 'Abebe Kabbadaa',
    ti: 'ኣበበ ከበደ',
    so: 'Abebe Kebede',
    ar: 'أبيبي كيبيدي',
    fr: 'Abebe Kebede',
    es: 'Abebe Kebede',
    de: 'Abebe Kebede',
    zh: '阿贝贝·凯贝德',
    sw: 'Abebe Kebede',
  },
  'Abebe Kebede (MSc)': {
    en: 'Abebe Kebede (MSc)',
    am: 'አበበ ከበደ (ኤምኤስሲ)',
    om: 'Abebe Kabbadaa (MSc)',
    ti: 'ኣበበ ከበደ (ኤምኤስሲ)',
    so: 'Abebe Kebede (MSc)',
    ar: 'أبيبي كيبيدي (ماجستير)',
    fr: 'Abebe Kebede (MSc)',
    es: 'Abebe Kebede (MSc)',
    de: 'Abebe Kebede (MSc)',
    zh: '阿贝贝·凯贝德 (理学硕士)',
    sw: 'Abebe Kebede (MSc)',
  },
  'Dr. Elias Solomon': {
    en: 'Dr. Elias Solomon',
    am: 'ዶ/ር ኤልያስ ሰለሞን',
    om: 'Dr. Eeliyaas Solomoon',
    ti: 'ዶ/ር ኤልያስ ሰለሞን',
    so: 'Dr. Elias Solomon',
    ar: 'د. إلياس سليمان',
    fr: 'Dr. Elias Solomon',
    es: 'Dr. Elias Solomon',
    de: 'Dr. Elias Solomon',
    zh: '埃利亚斯·所罗门 博士',
    sw: 'Dkt. Elias Solomon',
  },
  'Aster Tesfaye': {
    en: 'Woizero Aster Tesfaye',
    am: 'ወ/ሮ አስቴር ተስፋዬ',
    om: 'Aadde Asteer Tasfaayee',
    ti: 'ወ/ሮ ኣስቴር ተስፋየ',
    so: 'Marwo Aster Tesfaye',
    ar: 'السيدة أستير تسفاي',
    fr: 'Mme Aster Tesfaye',
    es: 'Sra. Aster Tesfaye',
    de: 'Frau Aster Tesfaye',
    zh: '阿斯特·特斯法耶 夫人',
    sw: 'Bi. Aster Tesfaye',
  },
  'Bezawit Zerihun': {
    en: 'Bezawit Zerihun',
    am: 'በዛዊት ዘሪሁን',
    om: 'Bazaawiit Zariihuun',
    ti: 'በዛዊት ዘሪሁን',
    so: 'Bezawit Zerihun',
    ar: 'بيزاويت زيريهون',
    fr: 'Bezawit Zerihun',
    es: 'Bezawit Zerihun',
    de: 'Bezawit Zerihun',
    zh: '贝扎维特·泽里洪',
    sw: 'Bezawit Zerihun',
  },
  'Tigist Hailu': {
    en: 'Tigist Hailu',
    am: 'ትዕግስት ኃይሉ',
    om: 'Tiigist Haayiluu',
    ti: 'ትዕግስቲ ሃይሉ',
    so: 'Tigist Hailu',
    ar: 'تيغست هايلو',
    fr: 'Tigist Hailu',
    es: 'Tigist Hailu',
    de: 'Tigist Hailu',
    zh: '蒂吉斯特·海卢',
    sw: 'Tigist Hailu',
  },
  'W/ro Tigist Hailu': {
    en: 'W/ro Tigist Hailu',
    am: 'ወ/ሮ ትዕግስት ኃይሉ',
    om: 'Aadde Tiigist Haayiluu',
    ti: 'ወ/ሮ ትዕግስቲ ሃይሉ',
    so: 'Marwo Tigist Hailu',
    ar: 'السيدة تيغست هايلو',
    fr: 'Mme Tigist Hailu',
    es: 'Sra. Tigist Hailu',
    de: 'Frau Tigist Hailu',
    zh: '蒂吉斯特·海卢 夫人',
    sw: 'Bi. Tigist Hailu',
  },
  'Ruhama Hailu': {
    en: 'Ruhama Hailu',
    am: 'ሩሃማ ኃይሉ',
    om: 'Ruhaamaa Haayiluu',
    ti: 'ሩሃማ ሃይሉ',
    so: 'Ruhama Hailu',
    ar: 'روهاما هايلو',
    fr: 'Ruhama Hailu',
    es: 'Ruhama Hailu',
    de: 'Ruhama Hailu',
    zh: '鲁哈玛·海卢',
    sw: 'Ruhama Hailu',
  },
  'W/ro Ruhama Hailu': {
    en: 'W/ro Ruhama Hailu',
    am: 'ወ/ሮ ሩሃማ ኃይሉ',
    om: 'Aadde Ruhaamaa Haayiluu',
    ti: 'ወ/ሮ ሩሃማ ሃይሉ',
    so: 'Marwo Ruhama Hailu',
    ar: 'السيدة روهاما هايلو',
    fr: 'Mme Ruhama Hailu',
    es: 'Sra. Ruhama Hailu',
    de: 'Frau Ruhama Hailu',
    zh: '鲁哈玛·海卢 夫人',
    sw: 'Bi. Ruhama Hailu',
  },
  'Katriel': {
    en: 'Katriel',
    am: 'ካትሪኤል',
    om: "Kaatiri'eel",
    ti: 'ካትሪኤል',
    so: 'Katriel',
    ar: 'كاتريل',
    fr: 'Katriel',
    es: 'Katriel',
    de: 'Katriel',
    zh: '卡特里尔',
    sw: 'Katriel',
  },
  'Abebe Bikila': {
    en: 'Abebe Bikila',
    am: 'አበበ በቀለ',
    om: 'Abebe Bikilaa',
    ti: 'ኣበበ በቀለ',
    so: 'Abebe Bikila',
    ar: 'أبيبي بيكيلا',
    fr: 'Abebe Bikila',
    es: 'Abebe Bikila',
    de: 'Abebe Bikila',
    zh: '阿贝贝·比基拉',
    sw: 'Abebe Bikila',
  },
  'Selamawit Tadesse': {
    en: 'Selamawit Tadesse',
    am: 'ሰላማዊት ታደሰ',
    om: 'Salaamaawiit Taaddasaa',
    ti: 'ሰላማዊት ታደሰ',
    so: 'Selamawit Tadesse',
    ar: 'سلاماويت تاديسي',
    fr: 'Selamawit Tadesse',
    es: 'Selamawit Tadesse',
    de: 'Selamawit Tadesse',
    zh: '塞拉马维特·塔德塞',
    sw: 'Selamawit Tadesse',
  },
  'Dawit Bekele': {
    en: 'Dawit Bekele',
    am: 'ዳዊት በቀለ',
    om: 'Daawit Baqqalaa',
    ti: 'ዳዊት በቀለ',
    so: 'Dawit Bekele',
    ar: 'داويت بيكيلي',
    fr: 'Dawit Bekele',
    es: 'Dawit Bekele',
    de: 'Dawit Bekele',
    zh: '达维特·贝克勒',
    sw: 'Dawit Bekele',
  },
  'Bereket Tesfaye': {
    en: 'Bereket Tesfaye',
    am: 'በረከት ተስፋዬ',
    om: 'Barakat Tasfaayee',
    ti: 'በረኸት ተስፋየ',
    so: 'Bereket Tesfaye',
    ar: 'بركت تسفاي',
    fr: 'Bereket Tesfaye',
    es: 'Bereket Tesfaye',
    de: 'Bereket Tesfaye',
    zh: '贝雷克特·特斯法耶',
    sw: 'Bereket Tesfaye',
  },
  'Michael Bekele': {
    en: 'Michael Bekele',
    am: 'ሚካኤል በቀለ',
    om: 'Miikaa\'eel Baqqalaa',
    ti: 'ሚካኤል በቀለ',
    so: 'Michael Bekele',
    ar: 'ميخائيل بيكيلي',
    fr: 'Michel Bekele',
    es: 'Miguel Bekele',
    de: 'Michael Bekele',
    zh: '迈克尔·贝克勒',
    sw: 'Mikaeli Bekele',
  },
  'Solomon Girma': {
    en: 'Solomon Girma',
    am: 'ሰለሞን ግርማ',
    om: 'Solomoon Girmaa',
    ti: 'ሰለሞን ግርማ',
    so: 'Solomon Girma',
    ar: 'سليمان غيرما',
    fr: 'Solomon Girma',
    es: 'Solomon Girma',
    de: 'Solomon Girma',
    zh: '所罗门·吉尔马',
    sw: 'Solomon Girma',
  },
  'Yonas Alemu': {
    en: 'Yonas Alemu',
    am: 'ዮናስ አለሙ',
    om: 'Yoonaas Alamuu',
    ti: 'ዮናስ ኣለሙ',
    so: 'Yonas Alemu',
    ar: 'يونان أليمو',
    fr: 'Yonas Alemu',
    es: 'Yonas Alemu',
    de: 'Yonas Alemu',
    zh: '约纳斯·阿莱穆',
    sw: 'Yonas Alemu',
  },
  'Eyerusalem Melaku': {
    en: 'Eyerusalem Melaku',
    am: 'እየሩሳሌም መላኩ',
    om: 'Iyyarusaalem Mallaakuu',
    ti: 'እየሩሳሌም መላኩ',
    so: 'Eyerusalem Melaku',
    ar: 'أورشليم ميلاكو',
    fr: 'Eyerusalem Melaku',
    es: 'Eyerusalem Melaku',
    de: 'Eyerusalem Melaku',
    zh: '耶路撒冷·梅拉库',
    sw: 'Eyerusalem Melaku',
  },
  'Eyerusalem Melaku (Director)': {
    en: 'Eyerusalem Melaku (Director)',
    am: 'እየሩሳሌም መላኩ (ዋና ዳይሬክተር)',
    om: 'Iyyarusaalem Mallaakuu (Daarektara)',
    ti: 'እየሩሳሌም መላኩ (ዋና ዳይሬክተር)',
    so: 'Eyerusalem Melaku (Agaasime)',
    ar: 'أورشليم ميلاكو (المديرة العامة)',
    fr: 'Eyerusalem Melaku (Directrice)',
    es: 'Eyerusalem Melaku (Directora)',
    de: 'Eyerusalem Melaku (Direktorin)',
    zh: '耶路撒冷·梅拉库 (总监)',
    sw: 'Eyerusalem Melaku (Mkurugenzi)',
  },
  'Executive Director (Main Admin)': {
    en: 'Executive Director (Main Admin)',
    am: 'ዋና ሥራ አስፈጻሚ (ዋና አስተዳዳሪ)',
    om: 'Daarektara Ol\'aanaa (Bulchaa Muummicha)',
    ti: 'ዋና ፈጻሚ ዳይሬክተር (ዋና ኣመሓዳሪ)',
    so: 'Agaasimaha Fulinta (Maamulaha Guud)',
    ar: 'المدير التنفيذي (المشرف الرئيسي)',
    fr: 'Directeur Exécutif (Admin Principal)',
    es: 'Director Ejecutivo (Admin Principal)',
    de: 'Geschäftsführer (Hauptadministrator)',
    zh: '执行总监 (主管理员)',
    sw: 'Mkurugenzi Mtendaji (Msimamizi Mkuu)',
  },
  'Executive Director': {
    en: 'Executive Director',
    am: 'ዋና ሥራ አስፈጻሚ',
    om: 'Daarektara Ol\'aanaa',
    ti: 'ዋና ፈጻሚ ዳይሬክተር',
    so: 'Agaasimaha Fulinta',
    ar: 'المدير التنفيذي',
    fr: 'Directeur Exécutif',
    es: 'Director Ejecutivo',
    de: 'Geschäftsführer',
    zh: '执行总监',
    sw: 'Mkurugenzi Mtendaji',
  },
  'Dr. Alula Kebede (MSc, PhD)': {
    en: 'Dr. Alula Kebede (MSc, PhD)',
    am: 'ዶ/ር አሉላ ከበደ (ኤምኤስሲ፣ ፒኤችዲ)',
    om: 'Dr. Aluulaa Kabbadaa (MSc, PhD)',
    ti: 'ዶ/ር ኣሉላ ከበደ (ኤምኤስሲ፣ ፒኤችዲ)',
    so: 'Dr. Alula Kebede (MSc, PhD)',
    ar: 'د. ألولا كيبيدي (ماجستير، دكتوراه)',
    fr: 'Dr Alula Kebede (MSc, PhD)',
    es: 'Dr. Alula Kebede (MSc, PhD)',
    de: 'Dr. Alula Kebede (MSc, PhD)',
    zh: '阿鲁拉·凯贝德 博士 (理学硕士, 博士)',
    sw: 'Dkt. Alula Kebede (MSc, PhD)',
  },
  'Dr. Alula Kebede': {
    en: 'Dr. Alula Kebede',
    am: 'ዶ/ር አሉላ ከበደ',
    om: 'Dr. Aluulaa Kabbadaa',
    ti: 'ዶ/ር ኣሉላ ከበደ',
    so: 'Dr. Alula Kebede',
    ar: 'د. ألولا كيبيدي',
    fr: 'Dr Alula Kebede',
    es: 'Dr. Alula Kebede',
    de: 'Dr. Alula Kebede',
    zh: '阿鲁拉·凯贝德 博士',
    sw: 'Dkt. Alula Kebede',
  },
  'Alula Kebede': {
    en: 'Alula Kebede',
    am: 'አሉላ ከበደ',
    om: 'Aluulaa Kabbadaa',
    ti: 'ኣሉላ ከበደ',
    so: 'Alula Kebede',
    ar: 'ألولا كيبيدي',
    fr: 'Alula Kebede',
    es: 'Alula Kebede',
    de: 'Alula Kebede',
    zh: '阿鲁拉·凯贝德',
    sw: 'Alula Kebede',
  },
  'Selamawit Tadesse (BA Acc)': {
    en: 'Selamawit Tadesse (BA Acc)',
    am: 'ሰላማዊት ታደሰ (ቢኤ አካውንቲንግ)',
    om: 'Salaamaawiit Taaddasaa (BA Herrega)',
    ti: 'ሰላማዊት ታደሰ (ቢኤ ኣካውንቲንግ)',
    so: 'Selamawit Tadesse (BA Xisaabaadka)',
    ar: 'سلاماويت تاديسي (بكالوريوس محاسبة)',
    fr: 'Selamawit Tadesse (Licence Comptabilité)',
    es: 'Selamawit Tadesse (Lic. Contabilidad)',
    de: 'Selamawit Tadesse (BA Rechnungswesen)',
    zh: '塞拉马维特·塔德塞 (会计学学士)',
    sw: 'Selamawit Tadesse (BA Uhasibu)',
  },
  'Yohannes Bekele': {
    en: 'Yohannes Bekele',
    am: 'ዮሐንስ በቀለ',
    om: 'Yohaannis Baqqalaa',
    ti: 'ዮሃንስ በቀለ',
    so: 'Yohannes Bekele',
    ar: 'يوهانس بيكيلي',
    fr: 'Yohannes Bekele',
    es: 'Yohannes Bekele',
    de: 'Yohannes Bekele',
    zh: '约翰内斯·贝克勒',
    sw: 'Yohannes Bekele',
  },
  'Henok Tadesse': {
    en: 'Henok Tadesse',
    am: 'ሄኖክ ታደሰ',
    om: 'Heenok Taaddasaa',
    ti: 'ሄኖክ ታደሰ',
    so: 'Henok Tadesse',
    ar: 'هينوك تاديسي',
    fr: 'Henok Tadesse',
    es: 'Henok Tadesse',
    de: 'Henok Tadesse',
    zh: '赫诺克·塔德塞',
    sw: 'Henok Tadesse',
  }
};

// Common Ethiopian Name Parts for Dynamic Transliteration of Newly Registered Tutors & Parents
const ETHIOPIAN_NAME_PARTS: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  // Common Given Names & Patronymics
  'Kassahun': { am: 'ካሳሁን', om: 'Kaasaahuun', ti: 'ካሳሁን', so: 'Kassahun', ar: 'كاساهون', zh: '卡萨洪' },
  'Bekele': { am: 'በቀለ', om: 'Baqqalaa', ti: 'በቀለ', so: 'Bekele', ar: 'بيكيلي', zh: '贝克勒' },
  'Bethlehem': { am: 'ቤተልሔም', om: 'Beeteliheem', ti: 'ቤተልሄም', so: 'Bethlehem', ar: 'بيت لحم', zh: '伯利恒' },
  'Tadesse': { am: 'ታደሰ', om: 'Taaddasaa', ti: 'ታደሰ', so: 'Tadesse', ar: 'تاديسي', zh: '塔德塞' },
  'Almaz': { am: 'አልማዝ', om: 'Almaz', ti: 'ኣልማዝ', so: 'Almaz', ar: 'ألماز', zh: '阿尔马兹' },
  'Mengistu': { am: 'መንግስቱ', om: 'Mangistuu', ti: 'መንግስቱ', so: 'Mengistu', ar: 'منغستو', zh: '门吉斯图' },
  'Dawit': { am: 'ዳዊት', om: 'Daawit', ti: 'ዳዊት', so: 'Dawit', ar: 'داويت', zh: '达维特' },
  'Yohannes': { am: 'ዮሐንስ', om: 'Yohaannis', ti: 'ዮሃንስ', so: 'Yohannes', ar: 'يوهانس', zh: '约翰内斯' },
  'Samuel': { am: 'ሳሙኤል', om: 'Saamu\'eel', ti: 'ሳሙኤል', so: 'Samuel', ar: 'صامويل', zh: '塞缪尔' },
  'Liya': { am: 'ሊያ', om: 'Liyaa', ti: 'ሊያ', so: 'Liya', ar: 'ليا', zh: '莉亚' },
  'Daniel': { am: 'ዳንኤል', om: 'Daani\'eel', ti: 'ዳንኤል', so: 'Daniel', ar: 'دانيال', zh: '丹尼尔' },
  'Yafet': { am: 'ያፌት', om: 'Yafeet', ti: 'ያፌት', so: 'Yafet', ar: 'يافيت', zh: '亚菲特' },
  'Abebe': { am: 'አበበ', om: 'Abebe', ti: 'ኣበበ', so: 'Abebe', ar: 'أبيبي', zh: '阿贝贝' },
  'Kebede': { am: 'ከበደ', om: 'Kabbadaa', ti: 'ከበደ', so: 'Kebede', ar: 'كيبيدي', zh: '凯贝德' },
  'Elias': { am: 'ኤልያስ', om: 'Eeliyaas', ti: 'ኤልያስ', so: 'Elias', ar: 'إلياس', zh: '埃利亚斯' },
  'Solomon': { am: 'ሰለሞን', om: 'Solomoon', ti: 'ሰለሞን', so: 'Solomon', ar: 'سليمان', zh: '所罗门' },
  'Aster': { am: 'አስቴር', om: 'Asteer', ti: 'ኣስቴር', so: 'Aster', ar: 'أستير', zh: '阿斯特' },
  'Tesfaye': { am: 'ተስፋዬ', om: 'Tasfaayee', ti: 'ተስፋየ', so: 'Tesfaye', ar: 'تسفاي', zh: '特斯法耶' },
  'Eyerusalem': { am: 'እየሩሳሌም', om: 'Iyyarusaalem', ti: 'እየሩሳሌም', so: 'Eyerusalem', ar: 'أورشليم', zh: '耶路撒冷' },
  'Melaku': { am: 'መላኩ', om: 'Mallaakuu', ti: 'መላኩ', so: 'Melaku', ar: 'ميلاكو', zh: '梅拉库' },
  'Tigist': { am: 'ትዕግስት', om: 'Tiigist', ti: 'ትዕግስቲ', so: 'Tigist', ar: 'تيغست', zh: '蒂吉斯特' },
  'Hailu': { am: 'ኃይሉ', om: 'Haayiluu', ti: 'ሃይሉ', so: 'Hailu', ar: 'هايلو', zh: '海卢' },
  'Selamu': { am: 'ሰላሙ', om: 'Salaamuu', ti: 'ሰላሙ', so: 'Selamu', ar: 'سلامو', zh: '塞拉姆' },
  'Fikru': { am: 'ፍቅሩ', om: 'Fiqruu', ti: 'ፍቕሩ', so: 'Fikru', ar: 'فيكرو', zh: '菲克鲁' },
  'Alula': { am: 'አሉላ', om: 'Aluulaa', ti: 'ኣሉላ', so: 'Alula', ar: 'ألولا', zh: '阿鲁拉' },
  'Hanna': { am: 'ሐና', om: 'Hanna', ti: 'ሃና', so: 'Hanna', ar: 'حنا', zh: '汉娜' },
  'Marta': { am: 'ማርታ', om: 'Maartaa', ti: 'ማርታ', so: 'Marta', ar: 'مارتا', zh: '玛塔' },
  'Girma': { am: 'ግርማ', om: 'Girmaa', ti: 'ግርማ', so: 'Girma', ar: 'غيرما', zh: '吉尔马' },
  'Eyob': { am: 'ኢዮብ', om: 'Iyyob', ti: 'ኢዮብ', so: 'Eyob', ar: 'أيوب', zh: '约伯' },
  'Binyam': { am: 'ቢንያም', om: 'Biniyaam', ti: 'ቢንያም', so: 'Binyam', ar: 'بنيام', zh: '宾亚姆' },
  'Natnael': { am: 'ናትናኤል', om: 'Naatnaa\'el', ti: 'ናትናኤል', so: 'Natnael', ar: 'ناثنائيل', zh: '纳特奈尔' },
  'Tefera': { am: 'ተፈራ', om: 'Tafarraa', ti: 'ተፈራ', so: 'Tefera', ar: 'تيفيرا', zh: '特费拉' },
  'Helen': { am: 'ሔለን', om: 'Heelen', ti: 'ሄለን', so: 'Helen', ar: 'هيلين', zh: '海伦' },
  'Wolde': { am: 'ወልደ', om: 'Waldee', ti: 'ወልደ', so: 'Wolde', ar: 'ولد', zh: '沃尔德' },
  'Yared': { am: 'ያሬድ', om: 'Yaareed', ti: 'ያሬድ', so: 'Yared', ar: 'ياريد', zh: '亚雷德' },
  'Negash': { am: 'ነጋሽ', om: 'Nagaash', ti: 'ነጋሽ', so: 'Negash', ar: 'نيغاش', zh: '内加什' },
  'Selamawit': { am: 'ሰላማዊት', om: 'Salaamaawiit', ti: 'ሰላማዊት', so: 'Selamawit', ar: 'سلاماويت', zh: '塞拉马维特' },
  'Mulugeta': { am: 'ሙሉጌታ', om: 'Muluugeetaa', ti: 'ሙሉጌታ', so: 'Mulugeta', ar: 'مولوجيتا', zh: '穆卢格塔' },
  'Hiwot': { am: 'ሕይወት', om: 'Hiywoot', ti: 'ህይወት', so: 'Hiwot', ar: 'حيوات', zh: '希沃特' },
  'Tewodros': { am: 'ቴዎድሮስ', om: 'Teewodros', ti: 'ቴዎድሮስ', so: 'Tewodros', ar: 'تيودروس', zh: '特沃德罗斯' },
  'Senait': { am: 'ሰናይት', om: 'Sanayt', ti: 'ሰናይት', so: 'Senait', ar: 'سنايت', zh: '塞奈特' },
  'Mesfin': { am: 'መስፍን', om: 'Masfin', ti: 'መስፍን', so: 'Mesfin', ar: 'مسفن', zh: '梅斯芬' },
  'Alemu': { am: 'አለሙ', om: 'Alamuu', ti: 'ኣለሙ', so: 'Alemu', ar: 'أليمو', zh: '阿莱穆' },
  'Henok': { am: 'ሄኖክ', om: 'Heenok', ti: 'ሄኖክ', so: 'Henok', ar: 'هينوك', zh: '赫诺克' },
  'Biruk': { am: 'ብሩክ', om: 'Biruk', ti: 'ብሩኽ', so: 'Biruk', ar: 'بيروك', zh: '比鲁克' },
  'Desta': { am: 'ደስታ', om: 'Dastaa', ti: 'ደስታ', so: 'Desta', ar: 'ديستا', zh: '德斯塔' },
  'Assefa': { am: 'አሰፋ', om: 'Asaffaa', ti: 'ኣሰፋ', so: 'Assefa', ar: 'أسيفا', zh: '阿塞法' },
  'Getachew': { am: 'ጌታቸው', om: 'Geetaachoo', ti: 'ጌታቸው', so: 'Getachew', ar: 'غيتاشيو', zh: '盖塔丘' },
  'Reda': { am: 'ረዳ', om: 'Raddaa', ti: 'ረዳ', so: 'Reda', ar: 'ردا', zh: '雷达' },
  'Kalkidan': { am: 'ቃልኪዳን', om: 'Qal-kidaan', ti: 'ቃልኪዳን', so: 'Kalkidan', ar: 'كالكيدان', zh: '卡尔基丹' },
  'Ermias': { am: 'ኤርሚያስ', om: 'Eermiyaas', ti: 'ኤርምያስ', so: 'Ermias', ar: 'إرمياس', zh: '埃米亚斯' },
  'Selam': { am: 'ሰላም', om: 'Nagaa', ti: 'ሰላም', so: 'Selam', ar: 'سلام', zh: '塞拉姆' },
  'Alem': { am: 'ዓለም', om: 'Addunyaa', ti: 'ዓለም', so: 'Alem', ar: 'عالم', zh: '阿莱姆' },
  'Feleke': { am: 'ፈለቀ', om: 'Falaqaa', ti: 'ፈለቐ', so: 'Feleke', ar: 'فيليكي', zh: '费勒克' },
  'Berhanu': { am: 'ብርሃኑ', om: 'Birhaanuu', ti: 'ብርሃኑ', so: 'Berhanu', ar: 'برهانو', zh: '贝尔哈努' },
  'Tamrat': { am: 'ታምራት', om: 'Taamiraat', ti: 'ታምራት', so: 'Tamrat', ar: 'تمرات', zh: '塔姆拉特' },
  'Wondwossen': { am: 'ወንድወሰን', om: 'Wandwasan', ti: 'ወንድወሰን', so: 'Wondwossen', ar: 'وندوسن', zh: '翁德沃森' },
  'Worku': { am: 'ወርቁ', om: 'Warquu', ti: 'ወርቁ', so: 'Worku', ar: 'ورقو', zh: '沃库' },
  'Zewdu': { am: 'ዘውዱ', om: 'Zawduu', ti: 'ዘውዱ', so: 'Zewdu', ar: 'زودو', zh: '泽夫杜' },
  'Abel': { am: 'አቤል', om: 'Abeel', ti: 'ኣቤል', so: 'Abel', ar: 'هابيل', zh: '亚伯' },
  'Soliyana': { am: 'ሶልያና', om: 'Soliyaanaa', ti: 'ሶልያና', so: 'Soliyana', ar: 'سوليانا', zh: '索利亚娜' },
  'Abinet': { am: 'አብነት', om: 'Abinat', ti: 'ኣብነት', so: 'Abinet', ar: 'أبينات', zh: '阿比内特' },
  'Rahel': { am: 'ራሔል', om: 'Raaheel', ti: 'ራሄል', so: 'Rahel', ar: 'راحيل', zh: '拉结' },
  'Ruth': { am: 'ሩት', om: 'Ruut', ti: 'ሩት', so: 'Ruth', ar: 'راعوث', zh: '路得' },
  'Feven': { am: 'ፌቨን', om: 'Feevan', ti: 'ፌቨን', so: 'Feven', ar: 'فيفين', zh: '费雯' },
  'Tsion': { am: 'ጽዮን', om: 'Tsiyoon', ti: 'ፅዮን', so: 'Tsion', ar: 'صهيون', zh: '锡安' },

  // Additional Popular Ethiopian Given Names & Tutors
  'Bezawit': { am: 'በዛዊት', om: 'Bazaawiit', ti: 'በዛዊት', so: 'Bezawit', ar: 'بيزاويت', zh: '贝扎维特' },
  'Zerihun': { am: 'ዘሪሁን', om: 'Zariihuun', ti: 'ዘሪሁን', so: 'Zerihun', ar: 'زيريهون', zh: '泽里洪' },
  'Katriel': { am: 'ካትሪኤል', om: 'Kaatiri\'eel', ti: 'ካትሪኤል', so: 'Katriel', ar: 'كاتريل', zh: '卡特里尔' },
  'Frezer': { am: 'ፍሬዘር', om: 'Fireezer', ti: 'ፍሬዘር', so: 'Frezer', ar: 'فريزر', zh: '弗雷泽' },
  'Ruhama': { am: 'ሩሃማ', om: 'Ruhaamaa', ti: 'ሩሃማ', so: 'Ruhama', ar: 'روهاما', zh: '鲁哈玛' },
  'Hiruy': { am: 'ህሩይ', om: 'Hiruuy', ti: 'ህሩይ', so: 'Hiruy', ar: 'هيروي', zh: '希鲁伊' },
  'Amare': { am: 'አማረ', om: 'Amaaree', ti: 'ኣማረ', so: 'Amare', ar: 'أمارى', zh: '阿玛雷' },
  'Kidus': { am: 'ኪዱስ', om: 'Kiidus', ti: 'ኪዱስ', so: 'Kidus', ar: 'كيدوس', zh: '基杜斯' },
  'Mahlet': { am: 'ማህሌት', om: 'Maahleet', ti: 'ማህሌት', so: 'Mahlet', ar: 'ماهليت', zh: '马赫莱特' },
  'Sara': { am: 'ሳራ', om: 'Saaraa', ti: 'ሳራ', so: 'Sara', ar: 'سارة', zh: '萨拉' },
  'Tekle': { am: 'ተክለ', om: 'Taklee', ti: 'ተክለ', so: 'Tekle', ar: 'تكلي', zh: '特克勒' },
  'Kassa': { am: 'ካሳ', om: 'Kaasaa', ti: 'ካሳ', so: 'Kassa', ar: 'كاسا', zh: '卡萨' },
  'Mekdes': { am: 'መቅደስ', om: 'Maqdas', ti: 'መቕደስ', so: 'Mekdes', ar: 'مقدس', zh: '麦克德斯' },
  'Abiy': { am: 'ዐቢይ', om: 'Abiyyii', ti: 'ኣብይ', so: 'Abiy', ar: 'أبي', zh: '阿比' },
  'Taye': { am: 'ታየ', om: 'Taayyee', ti: 'ታየ', so: 'Taye', ar: 'تاي', zh: '塔耶' },
  'Moges': { am: 'ሞገስ', om: 'Moogas', ti: 'ሞገስ', so: 'Moges', ar: 'موجس', zh: '莫格斯' },
  'Berhe': { am: 'በርሄ', om: 'Barhee', ti: 'በርሀ', so: 'Berhe', ar: 'برهي', zh: '贝尔赫' },
  'Gebre': { am: 'ገብረ', om: 'Gabraa', ti: 'ገብረ', so: 'Gebre', ar: 'غيبري', zh: '格布雷' },
  'Medhin': { am: 'መድህን', om: 'Madhiin', ti: 'መድህን', so: 'Medhin', ar: 'مدهين', zh: '梅德欣' },
  'Amanuel': { am: 'አማኑኤል', om: 'Aamaanu\'eel', ti: 'ኣማኑኤል', so: 'Amanuel', ar: 'عمانوئيل', zh: '阿曼纽尔' },
  'Yonas': { am: 'ዮናስ', om: 'Yoonaas', ti: 'ዮናስ', so: 'Yonas', ar: 'يونان', zh: '约纳斯' },
  'Eden': { am: 'ኤደን', om: 'Eeden', ti: 'ኤደን', so: 'Eden', ar: 'عدن', zh: '伊甸' },
  'Beti': { am: 'ቤቲ', om: 'Beetii', ti: 'ቤቲ', so: 'Beti', ar: 'بيتي', zh: '贝蒂' },
  'Surafel': { am: 'ሱራፌል', om: 'Suraafeel', ti: 'ሱራፌል', so: 'Surafel', ar: 'سورافيل', zh: '苏拉菲尔' },
  'Kaleb': { am: 'ካሌብ', om: 'Kaaleeb', ti: 'ካሌብ', so: 'Kaleb', ar: 'كالب', zh: '卡勒布' },
  'Zelalem': { am: 'ዘላለም', om: 'Zalaalam', ti: 'ዘላለም', so: 'Zelalem', ar: 'زياليم', zh: '泽拉勒姆' },
  'Muluken': { am: 'ሙሉቀን', om: 'Muluuqan', ti: 'ሙሉቐን', so: 'Muluken', ar: 'مولوكين', zh: '穆卢肯' },
  'Fasika': { am: 'ፋሲካ', om: 'Faasiikaa', ti: 'ፋሲካ', so: 'Fasika', ar: 'فاسيكا', zh: '法西卡' },
  'Genet': { am: 'ገነት', om: 'Gannat', ti: 'ገነት', so: 'Genet', ar: 'جينيت', zh: '格内特' },
  'Tilahun': { am: ' ጥላሁን', om: 'Xilaahuun', ti: 'ጥላሁን', so: 'Tilahun', ar: 'تيلاهون', zh: '蒂拉洪' },
  'Mulu': { am: 'ሙሉ', om: 'Muluu', ti: 'ሙሉ', so: 'Mulu', ar: 'مولو', zh: '穆卢' },
  'Habtamu': { am: 'ሀብታሙ', om: 'Habtaamuu', ti: 'ሃብታሙ', so: 'Habtamu', ar: 'هابتامو', zh: '哈布塔穆' },
  'Kifle': { am: 'ክፍሌ', om: 'Kiflee', ti: 'ክፍለ', so: 'Kifle', ar: 'كيفلي', zh: '基弗莱' },
  'Wondimu': { am: 'ወንዲሙ', om: 'Wandimuu', ti: 'ወንዲሙ', so: 'Wondimu', ar: 'ونديمو', zh: '翁迪穆' },
  'Aynalem': { am: 'ዓይናለም', om: 'Aaynaalam', ti: 'ዓይናለም', so: 'Aynalem', ar: 'عينالم', zh: '艾纳莱姆' },
  'Fasil': { am: 'ፋሲል', om: 'Faasiil', ti: 'ፋሲል', so: 'Fasil', ar: 'فاسيل', zh: '法西尔' },
  'Tariku': { am: 'ታሪኩ', om: 'Taarikuu', ti: 'ታሪኩ', so: 'Tariku', ar: 'تاريكو', zh: '塔里库' },
  'Sisay': { am: 'ሲሳይ', om: 'Siisaay', ti: 'ሲሳይ', so: 'Sisay', ar: 'سيساي', zh: '西塞' },
  'Haile': { am: 'ኃይሌ', om: 'Haayilee', ti: 'ሃይለ', so: 'Haile', ar: 'هايلي', zh: '海勒' },
  'Tolosa': { am: 'ቶሎሳ', om: 'Toolosaa', ti: 'ቶሎሳ', so: 'Tolosa', ar: 'تولوسا', zh: '托洛萨' },
  'Feyisa': { am: 'ፈይሳ', om: 'Fayyisaa', ti: 'ፈይሳ', so: 'Feyisa', ar: 'فييسا', zh: '费伊萨' },
  'Chala': { am: 'ጫላ', om: 'Caalaa', ti: 'ጫላ', so: 'Chala', ar: 'تشالا', zh: '查拉' },
  'Gudeta': { am: 'ጉደታ', om: 'Guddannaa', ti: 'ጉደታ', so: 'Gudeta', ar: 'غوديتا', zh: '古德塔' },
  'Bikila': { am: 'በቀለ', om: 'Bikilaa', ti: 'በቀለ', so: 'Bikila', ar: 'بيكيلا', zh: '比基拉' },
  'Lensa': { am: 'ሌንሳ', om: 'Leensaa', ti: 'ሌንሳ', so: 'Lensa', ar: 'لينسا', zh: '伦萨' },
  'Bontu': { am: 'ቦንቱ', om: 'Boontuu', ti: 'ቦንቱ', so: 'Bontu', ar: 'بونتو', zh: '邦图' },
  'Hawine': { am: 'ሀዊኔ', om: 'Hawiinee', ti: 'ሃዊኔ', so: 'Hawine', ar: 'هوويني', zh: '哈维内' },
  'Kumera': { am: 'ኩመራ', om: 'Kummaraa', ti: 'ኩመራ', so: 'Kumera', ar: 'كوميرا', zh: '库梅拉' },
  'Gemechu': { am: 'ገመቹ', om: 'Gammachuu', ti: 'ገመቹ', so: 'Gemechu', ar: 'غيميتشو', zh: '格梅丘' },
  'Sintayehu': { am: 'ስንታየሁ', om: 'Sintaayyoo', ti: 'ስንታየሁ', so: 'Sintayehu', ar: 'سينتايهو', zh: '辛塔耶胡' },
  'Tadele': { am: 'ታደለ', om: 'Taaddalaa', ti: 'ታደለ', so: 'Tadele', ar: 'تاديلي', zh: '塔德勒' },
  'Aklilu': { am: 'አክሊሉ', om: 'Akliluu', ti: 'ኣክሊሉ', so: 'Aklilu', ar: 'أكليلو', zh: '阿克利鲁' },
  'Nebiyu': { am: 'ነቢዩ', om: 'Nabiyyuu', ti: 'ነቢዩ', so: 'Nebiyu', ar: 'نبيو', zh: '内比尤' },
  'Mekonnen': { am: 'መኮንን', om: 'Makonnin', ti: 'መኮንን', so: 'Mekonnen', ar: 'مكونين', zh: '梅科宁' },
  'Hailemariam': { am: 'ኃይለማርያም', om: 'Haayilamaariyaam', ti: 'ሃይለማርያም', so: 'Hailemariam', ar: 'هايلي مريام', zh: '海尔马里亚姆' },
  'Mamo': { am: 'ማሞ', om: 'Maammoo', ti: 'ማሞ', so: 'Mamo', ar: 'مامو', zh: '马莫' },
  'Debebe': { am: 'ደበበ', om: 'Dabbabaa', ti: 'ደበበ', so: 'Debebe', ar: 'ديبيبي', zh: '德贝贝' },
  'Gashaw': { am: 'ጋሻው', om: 'Gaashaaw', ti: 'ጋሻው', so: 'Gashaw', ar: 'غاشاو', zh: '加绍' },
  'Ayalew': { am: 'አያሌው', om: 'Ayaaleew', ti: 'ኣያሌው', so: 'Ayalew', ar: 'أياليو', zh: '阿亚莱乌' },
  'Fatuma': { am: 'ፋጡማ', om: 'Faaxumaa', ti: 'ፋጡማ', so: 'Fatuma', ar: 'فاطمة', zh: '法图玛' },
  'Ahmed': { am: 'አህመድ', om: 'Ahmad', ti: 'ኣሕመድ', so: 'Axmed', ar: 'أحمد', zh: '艾哈迈德' },
  'Mohammed': { am: 'መሀመድ', om: 'Muhaammad', ti: 'መሓመድ', so: 'Maxamed', ar: 'محمد', zh: '穆罕默德' },
  'Kedir': { am: 'ከድር', om: 'Kadir', ti: 'ከድር', so: 'Kedir', ar: 'قدير', zh: '克迪尔' },
  'Jemal': { am: 'ጀማል', om: 'Jamaal', ti: 'ጀማል', so: 'Jemal', ar: 'جمال', zh: '贾迈勒' },
  'Mustafa': { am: 'ሙስጠፋ', om: 'Musthafaa', ti: 'ሙስጠፋ', so: 'Mustafe', ar: 'مصطفى', zh: '穆斯塔法' },
  'Nasir': { am: 'ናስር', om: 'Naasir', ti: 'ናስር', so: 'Naasir', ar: 'ناصر', zh: '纳赛尔' },
  'Amina': { am: 'አሚና', om: 'Amiinaa', ti: 'ኣሚና', so: 'Aamina', ar: 'أمينة', zh: '阿米娜' },
  'Zahra': { am: 'ዛህራ', om: 'Zahraa', ti: 'ዛህራ', so: 'Zahra', ar: 'زهراء', zh: '扎赫拉' },
  'Halima': { am: 'ሀሊማ', om: 'Haliimaa', ti: 'ሃሊማ', so: 'Xaliimo', ar: 'حليمة', zh: '哈莉玛' },
};

// Title prefixes in multiple languages
const TITLE_PREFIXES: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  'W/ro': { am: 'ወ/ሮ', om: 'Aadde', ti: 'ወ/ሮ', so: 'Marwo', ar: 'السيدة', fr: 'Mme', es: 'Sra.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Mrs.' },
  'ወ/ሮ': { am: 'ወ/ሮ', om: 'Aadde', ti: 'ወ/ሮ', so: 'Marwo', ar: 'السيدة', fr: 'Mme', es: 'Sra.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Mrs.' },
  'Woizero': { am: 'ወ/ሮ', om: 'Aadde', ti: 'ወ/ሮ', so: 'Marwo', ar: 'السيدة', fr: 'Mme', es: 'Sra.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Mrs.' },
  'Ato': { am: 'አቶ', om: 'Obbo', ti: 'ኣቶ', so: 'Mudane', ar: 'السيد', fr: 'M.', es: 'Sr.', de: 'Herr', zh: '先生', sw: 'Bw.', en: 'Mr.' },
  'አቶ': { am: 'አቶ', om: 'Obbo', ti: 'ኣቶ', so: 'Mudane', ar: 'السيد', fr: 'M.', es: 'Sr.', de: 'Herr', zh: '先生', sw: 'Bw.', en: 'Mr.' },
  'Mr.': { am: 'አቶ', om: 'Obbo', ti: 'ኣቶ', so: 'Mudane', ar: 'السيد', fr: 'M.', es: 'Sr.', de: 'Herr', zh: '先生', sw: 'Bw.', en: 'Mr.' },
  'Mrs.': { am: 'ወ/ሮ', om: 'Aadde', ti: 'ወ/ሮ', so: 'Marwo', ar: 'السيدة', fr: 'Mme', es: 'Sra.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Mrs.' },
  'Ms.': { am: 'ወ/ሪት', om: 'Durbee', ti: 'ወ/ሪት', so: 'Marwo', ar: 'الآنسة', fr: 'Mlle', es: 'Srta.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Ms.' },
  'ወ/ሪት': { am: 'ወ/ሪት', om: 'Durbee', ti: 'ወ/ሪት', so: 'Marwo', ar: 'الآنسة', fr: 'Mlle', es: 'Srta.', de: 'Frau', zh: '女士', sw: 'Bi.', en: 'Ms.' },
  'Dr.': { am: 'ዶ/ር', om: 'Dr.', ti: 'ዶ/ር', so: 'Dr.', ar: 'د.', fr: 'Dr', es: 'Dr.', de: 'Dr.', zh: '博士', sw: 'Dkt.', en: 'Dr.' },
  'ዶ/ር': { am: 'ዶ/ር', om: 'Dr.', ti: 'ዶ/ር', so: 'Dr.', ar: 'د.', fr: 'Dr', es: 'Dr.', de: 'Dr.', zh: '博士', sw: 'Dkt.', en: 'Dr.' },
  'Tutor': { am: 'አስተማሪ', om: 'Barsiisaa', ti: 'መምህር', so: 'Macallin', ar: 'المعلم', fr: 'Enseignant', es: 'Profesor', de: 'Lehrer', zh: '导师', sw: 'Mwalimu', en: 'Tutor' },
  'መምህር': { am: 'መምህር', om: 'Barsiisaa', ti: 'መምህር', so: 'Macallin', ar: 'المعلم', fr: 'Enseignant', es: 'Profesor', de: 'Lehrer', zh: '导师', sw: 'Mwalimu', en: 'Tutor' }
};

// Algorithmic phonetic transliterator for unregistered names into Ge'ez (Amharic & Tigrinya)
function transliterateLatinToGeez(latinWord: string, isTigrinya: boolean = false): string {
  const map: [RegExp, string][] = [
    [/sh/gi, 'ሽ'], [/ch/gi, 'ች'], [/gn/gi, 'ኝ'], [/ny/gi, 'ኝ'], [/ts/gi, 'ጽ'], [/zh/gi, 'ዥ'],
    [/baa/gi, 'ባ'], [/bee/gi, 'ቤ'], [/boo/gi, 'ቦ'], [/buu/gi, 'ቡ'], [/bii/gi, 'ቢ'],
    [/ba/gi, 'ባ'], [/be/gi, 'በ'], [/bi/gi, 'ቢ'], [/bo/gi, 'ቦ'], [/bu/gi, 'ቡ'], [/b/gi, 'ብ'],
    [/taa/gi, 'ታ'], [/tee/gi, 'ቴ'], [/too/gi, 'ቶ'], [/tuu/gi, 'ቱ'], [/tii/gi, 'ቲ'],
    [/ta/gi, 'ታ'], [/te/gi, 'ተ'], [/ti/gi, 'ቲ'], [/to/gi, 'ቶ'], [/tu/gi, 'ቱ'], [/t/gi, 'ት'],
    [/daa/gi, 'ዳ'], [/dee/gi, 'ዴ'], [/doo/gi, 'ዶ'], [/duu/gi, 'ዱ'], [/dii/gi, 'ዲ'],
    [/da/gi, 'ዳ'], [/de/gi, 'ደ'], [/di/gi, 'ዲ'], [/do/gi, 'ዶ'], [/du/gi, 'ዱ'], [/d/gi, 'ድ'],
    [/zaa/gi, 'ዛ'], [/zee/gi, 'ዜ'], [/zoo/gi, 'ዞ'], [/zuu/gi, 'ዙ'], [/zii/gi, 'ዚ'],
    [/za/gi, 'ዛ'], [/ze/gi, 'ዘ'], [/zi/gi, 'ዚ'], [/zo/gi, 'ዞ'], [/zu/gi, 'ዙ'], [/z/gi, 'ዝ'],
    [/saa/gi, 'ሳ'], [/see/gi, 'ሴ'], [/soo/gi, 'ሶ'], [/suu/gi, 'ሱ'], [/sii/gi, 'ሲ'],
    [/sa/gi, 'ሳ'], [/se/gi, 'ሰ'], [/si/gi, 'ሲ'], [/so/gi, 'ሶ'], [/su/gi, 'ሱ'], [/s/gi, 'ስ'],
    [/raa/gi, 'ራ'], [/ree/gi, 'ሬ'], [/roo/gi, 'ሮ'], [/ruu/gi, 'ሩ'], [/rii/gi, 'ሪ'],
    [/ra/gi, 'ራ'], [/re/gi, 'ረ'], [/ri/gi, 'ሪ'], [/ro/gi, 'ሮ'], [/ru/gi, 'ሩ'], [/r/gi, 'ር'],
    [/maa/gi, 'ማ'], [/mee/gi, 'ሜ'], [/moo/gi, 'ሞ'], [/muu/gi, 'ሙ'], [/mii/gi, 'ሚ'],
    [/ma/gi, 'ማ'], [/me/gi, 'መ'], [/mi/gi, 'ሚ'], [/mo/gi, 'ሞ'], [/mu/gi, 'ሙ'], [/m/gi, 'ም'],
    [/naa/gi, 'ና'], [/nee/gi, 'ኔ'], [/noo/gi, 'ኖ'], [/nuu/gi, 'ኑ'], [/nii/gi, 'ኒ'],
    [/na/gi, 'ና'], [/ne/gi, 'ነ'], [/ni/gi, 'ኒ'], [/no/gi, 'ኖ'], [/nu/gi, 'ኑ'], [/n/gi, 'ን'],
    [/kaa/gi, 'ካ'], [/kee/gi, 'ኬ'], [/koo/gi, 'ኮ'], [/kuu/gi, 'ኩ'], [/kii/gi, 'ኪ'],
    [/ka/gi, 'ካ'], [/ke/gi, 'ከ'], [/ki/gi, 'ኪ'], [/ko/gi, 'ኮ'], [/ku/gi, 'ኩ'], [/k/gi, 'ክ'],
    [/faa/gi, 'ፋ'], [/fee/gi, 'ፌ'], [/foo/gi, 'ፎ'], [/fuu/gi, 'ፉ'], [/fii/gi, 'ፊ'],
    [/fa/gi, 'ፋ'], [/fe/gi, 'ፈ'], [/fi/gi, 'ፊ'], [/fo/gi, 'ፎ'], [/fu/gi, 'ፉ'], [/f/gi, 'ፍ'],
    [/haa/gi, isTigrinya ? 'ሃ' : 'ኃ'], [/hee/gi, 'ሄ'], [/hoo/gi, 'ሆ'], [/huu/gi, 'ሁ'], [/hii/gi, 'ሂ'],
    [/ha/gi, isTigrinya ? 'ሃ' : 'ሀ'], [/he/gi, 'ሄ'], [/hi/gi, 'ሂ'], [/ho/gi, 'ሆ'], [/hu/gi, 'ሁ'], [/h/gi, 'ህ'],
    [/laa/gi, 'ላ'], [/lee/gi, 'ሌ'], [/loo/gi, 'ሎ'], [/luu/gi, 'ሉ'], [/lii/gi, 'ሊ'],
    [/la/gi, 'ላ'], [/le/gi, 'ለ'], [/li/gi, 'ሊ'], [/lo/gi, 'ሎ'], [/lu/gi, 'ሉ'], [/l/gi, 'ል'],
    [/yaa/gi, 'ያ'], [/yee/gi, 'ዬ'], [/yoo/gi, 'ዮ'], [/yuu/gi, 'ዩ'], [/yii/gi, 'ዪ'],
    [/ya/gi, 'ያ'], [/ye/gi, 'የ'], [/yi/gi, 'ዪ'], [/yo/gi, 'ዮ'], [/yu/gi, 'ዩ'], [/y/gi, 'ይ'],
    [/waa/gi, 'ዋ'], [/wee/gi, 'ዌ'], [/woo/gi, 'ዎ'], [/wuu/gi, 'ዉ'], [/wii/gi, 'ዊ'],
    [/wa/gi, 'ዋ'], [/we/gi, 'ወ'], [/wi/gi, 'ዊ'], [/wo/gi, 'ዎ'], [/wu/gi, 'ዉ'], [/w/gi, 'ው'],
    [/gaa/gi, 'ጋ'], [/gee/gi, 'ጌ'], [/goo/gi, 'ጎ'], [/guu/gi, 'ጉ'], [/gii/gi, 'ጊ'],
    [/ga/gi, 'ጋ'], [/ge/gi, 'ገ'], [/gi/gi, 'ጊ'], [/go/gi, 'ጎ'], [/gu/gi, 'ጉ'], [/g/gi, 'ግ'],
    [/aa/gi, 'ኣ'], [/ee/gi, 'ኤ'], [/oo/gi, 'ኦ'], [/uu/gi, 'ኡ'], [/ii/gi, 'ኢ'],
    [/a/gi, 'አ'], [/e/gi, 'ኤ'], [/i/gi, 'ኢ'], [/o/gi, 'ኦ'], [/u/gi, 'ኡ']
  ];

  let res = latinWord;
  for (const [regex, geez] of map) {
    res = res.replace(regex, geez);
  }
  return res;
}

// Reverse map for Amharic to English / Other scripts
const AMHARIC_TO_ENGLISH_NAME: Record<string, string> = {
  'ካሳሁን': 'Kassahun', 'በቀለ': 'Bekele', 'ቤተልሔም': 'Bethlehem', 'ቤተልሄም': 'Bethlehem',
  'ታደሰ': 'Tadesse', 'አልማዝ': 'Almaz', 'ኣልማዝ': 'Almaz', 'መንግስቱ': 'Mengistu',
  'ዳዊት': 'Dawit', 'ዮሐንስ': 'Yohannes', 'ዮሃንስ': 'Yohannes', 'ሳሙኤል': 'Samuel',
  'ሊያ': 'Liya', 'ዳንኤል': 'Daniel', 'ያፌት': 'Yafet', 'አበበ': 'Abebe', 'ኣበበ': 'Abebe',
  'ከበደ': 'Kebede', 'ኤልያስ': 'Elias', 'ሰለሞን': 'Solomon', 'አስቴር': 'Aster', 'ኣስቴር': 'Aster',
  'ተስፋዬ': 'Tesfaye', 'ተስፋየ': 'Tesfaye', 'እየሩሳሌም': 'Eyerusalem', 'መላኩ': 'Melaku',
  'ትዕግስት': 'Tigist', 'ትዕግስቲ': 'Tigist', 'ኃይሉ': 'Hailu', 'ሃይሉ': 'Hailu',
  'ሰላሙ': 'Selamu', 'ፍቅሩ': 'Fikru', 'ፍቕሩ': 'Fikru', 'አሉላ': 'Alula', 'ኣሉላ': 'Alula',
  'ማርታ': 'Marta', 'ግርማ': 'Girma', 'ኢዮብ': 'Eyob', 'ቢንያም': 'Binyam',
  'ናትናኤል': 'Natnael', 'ተፈራ': 'Tefera', 'ያሬድ': 'Yared', 'ነጋሽ': 'Negash',
  'ሰላማዊት': 'Selamawit', 'ሙሉጌታ': 'Mulugeta', 'አለሙ': 'Alemu', 'ኣለሙ': 'Alemu',
  'ሄኖክ': 'Henok', 'ብሩክ': 'Biruk', 'ደስታ': 'Desta', 'አሰፋ': 'Assefa', 'ኣሰፋ': 'Assefa',
  'ጌታቸው': 'Getachew', 'ረዳ': 'Reda', 'ቃልኪዳን': 'Kalkidan', 'ኤርሚያስ': 'Ermias',
  'ሰላም': 'Selam', 'ዓለም': 'Alem', 'ፈለቀ': 'Feleke', 'ብርሃኑ': 'Berhanu',
  'ታምራት': 'Tamrat', 'ወንድወሰን': 'Wondwossen', 'ወርቁ': 'Worku', 'ዘውዱ': 'Zewdu',
  'አቤል': 'Abel', 'ኣቤል': 'Abel', 'ሶልያና': 'Soliyana', 'አብነት': 'Abinet', 'ኣብነት': 'Abinet',
  'ራሔል': 'Rahel', 'ራሄል': 'Rahel', 'ሩት': 'Ruth', 'ፌቨን': 'Feven', 'ጽዮን': 'Tsion', 'ፅዮን': 'Tsion',
  'በዛዊት': 'Bezawit', 'ዘሪሁን': 'Zerihun', 'ካትሪኤል': 'Katriel', 'ፍሬዘር': 'Frezer',
  'ሩሃማ': 'Ruhama', 'ህሩይ': 'Hiruy', 'አማረ': 'Amare', 'ኣማረ': 'Amare', 'ኪዱስ': 'Kidus',
  'ማህሌት': 'Mahlet', 'ሳራ': 'Sara', 'ተክለ': 'Tekle', 'ካሳ': 'Kassa', 'መቅደስ': 'Mekdes',
  'ዐቢይ': 'Abiy', 'ታየ': 'Taye', 'ሞገስ': 'Moges', 'በርሄ': 'Berhe', 'ገብረ': 'Gebre',
  'መድህን': 'Medhin', 'አማኑኤል': 'Amanuel', 'ዮናስ': 'Yonas', 'ኤደን': 'Eden', 'ቤቲ': 'Beti',
  'ሱራፌል': 'Surafel', 'ካሌብ': 'Kaleb', 'ዘላለም': 'Zelalem', 'ፋሲካ': 'Fasika', 'ገነት': 'Genet',
  'በረከት': 'Bereket', 'ሚካኤል': 'Michael', 'ቢኪላ': 'Bikila'
};

// Automatic full reverse index for all scripts so registering in Amharic or English works seamlessly
const REVERSE_PERSON_NAMES: Record<string, Partial<Record<SupportedLanguage, string>>> = {};
for (const [canonicalName, langMap] of Object.entries(LOCALIZED_PERSON_NAMES)) {
  REVERSE_PERSON_NAMES[canonicalName.toLowerCase().trim()] = langMap;
  for (const val of Object.values(langMap)) {
    if (val && typeof val === 'string') {
      REVERSE_PERSON_NAMES[val.trim()] = langMap;
      REVERSE_PERSON_NAMES[val.toLowerCase().trim()] = langMap;
    }
  }
}

export function getLocalizedPersonName(name: string | undefined, lang: SupportedLanguage | string = 'en'): string {
  if (!name) return '';
  const clean = name.trim();
  if (!clean) return '';

  // 1. Direct match in pre-localized catalog (including reverse index of all scripts)
  const found = LOCALIZED_PERSON_NAMES[clean] || REVERSE_PERSON_NAMES[clean] || REVERSE_PERSON_NAMES[clean.toLowerCase()];
  if (found && (found as any)[lang]) {
    return (found as any)[lang];
  }

  // 2. Handle names with parenthetical qualifications/suffixes, e.g. "Name (MSc, PhD)" or "Name (BA Acc)"
  const parenMatch = clean.match(/^(.+?)\s*\(([^)]+)\)$/);
  if (parenMatch) {
    const baseName = parenMatch[1].trim();
    const rawSuffix = parenMatch[2].trim();
    const localizedBase = getLocalizedPersonName(baseName, lang);
    const suffixMap: Record<string, Partial<Record<SupportedLanguage, string>>> = {
      'MSc, PhD': { am: 'ኤምኤስሲ፣ ፒኤችዲ', ti: 'ኤምኤስሲ፣ ፒኤችዲ', ar: 'ماجستير، دكتوراه', zh: '理学硕士, 博士' },
      'MSc': { am: 'ኤምኤስሲ', ti: 'ኤምኤስሲ', ar: 'ماجستير', zh: '理学硕士' },
      'PhD': { am: 'ፒኤችዲ', ti: 'ፒኤችዲ', ar: 'دكتوراه', zh: '博士' },
      'BSc': { am: 'ቢኤስሲ', ti: 'ቢኤስሲ', ar: 'بكالوريوس علوم', zh: '理学学士' },
      'BA Acc': { am: 'ቢኤ አካውንቲንግ', om: 'BA Herrega', ti: 'ቢኤ ኣካውንቲንግ', so: 'BA Xisaabaadka', ar: 'بكالوريوس محاسبة', fr: 'Licence Comptabilité', es: 'Lic. Contabilidad', de: 'BA Rechnungswesen', zh: '会计学学士', sw: 'BA Uhasibu' },
      'Main Admin': { am: 'ዋና አስተዳዳሪ', om: 'Bulchaa Muummicha', ti: 'ዋና ኣመሓዳሪ', so: 'Maamulaha Guud', ar: 'المشرف الرئيسي', fr: 'Admin Principal', es: 'Admin Principal', de: 'Hauptadministrator', zh: '主管理员', sw: 'Msimamizi Mkuu' },
      'Director': { am: 'ዋና ዳይሬክተር', om: 'Daarektara', ti: 'ዋና ዳይሬክተር', so: 'Agaasime', ar: 'المدير العام', fr: 'Directeur', es: 'Director', de: 'Direktor', zh: '总监', sw: 'Mkurugenzi' },
    };
    const localizedSuffix = (suffixMap[rawSuffix] && (suffixMap[rawSuffix] as any)[lang]) || rawSuffix;
    return `${localizedBase} (${localizedSuffix})`;
  }

  // 3. Check for Prefix / Title Honorific (e.g. "W/ro Ruhama Hailu", "Ato Abebe", "Dr. Elias")
  for (const [prefix, prefixTranslations] of Object.entries(TITLE_PREFIXES)) {
    if (clean.startsWith(prefix + ' ')) {
      const restOfName = clean.substring(prefix.length + 1).trim();
      const localizedPrefix = (prefixTranslations as any)[lang] || prefix;
      const localizedRest = getLocalizedPersonName(restOfName, lang);
      if (lang === 'zh') {
        return `${localizedRest} ${localizedPrefix}`;
      }
      return `${localizedPrefix} ${localizedRest}`;
    }
  }

  // 3. Word-by-word dynamic adaptation for newly registered tutors / parents
  const words = clean.split(/\s+/);
  if (words.length > 0) {
    const localizedWords = words.map(w => {
      // Check if word is already Amharic/Ge'ez script
      const engEquivalent = AMHARIC_TO_ENGLISH_NAME[w];
      if (engEquivalent) {
        if (lang === 'en' || lang === 'fr' || lang === 'es' || lang === 'de' || lang === 'sw') return engEquivalent;
        const partData = ETHIOPIAN_NAME_PARTS[engEquivalent];
        if (partData && (partData as any)[lang]) return (partData as any)[lang];
        if (lang === 'am' || lang === 'ti') return w;
        return engEquivalent;
      }

      // Check if word is in English name parts
      const part = ETHIOPIAN_NAME_PARTS[w] || ETHIOPIAN_NAME_PARTS[w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()];
      if (part && (part as any)[lang]) {
        return (part as any)[lang];
      }

      // Dynamic transliteration fallback for newly entered Ethiopian names
      if (lang === 'am') {
        return transliterateLatinToGeez(w, false);
      }
      if (lang === 'ti') {
        return transliterateLatinToGeez(w, true);
      }
      if (lang === 'om') {
        // Afaan Oromoo orthography (gemination / long vowels)
        return w.endsWith('u') ? w + 'u' : w.endsWith('e') ? w + 'e' : w;
      }
      if (lang === 'ar') {
        // Simple Arabic phonetic mapping
        return w.replace(/b/gi, 'ب').replace(/t/gi, 'ت').replace(/d/gi, 'د').replace(/z/gi, 'ز')
          .replace(/s/gi, 'س').replace(/r/gi, 'ر').replace(/m/gi, 'م').replace(/n/gi, 'ن')
          .replace(/k/gi, 'ك').replace(/f/gi, 'ف').replace(/h/gi, 'ه').replace(/l/gi, 'ل')
          .replace(/w/gi, 'و').replace(/y/gi, 'ي');
      }

      return w;
    });

    return localizedWords.join(lang === 'zh' ? '·' : ' ');
  }

  return clean;
}

// Localize Month & Payment periods
export const LOCALIZED_MONTHS: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  'Initial Placement': {
    en: 'Initial Placement',
    am: 'የመጀመሪያ ምደባ',
    om: 'Ramaddii Dursaa',
    ti: 'ቀዳማይ ምደባ',
    so: 'Meelaynta Koowaad',
    ar: 'التسكين الأولي',
    fr: 'Placement Initial',
    es: 'Colocación Inicial',
    de: 'Erstplatzierung',
    zh: '初次排课安置',
    sw: 'Uwekaji wa Awali',
  },
  'First Month (Meskerem / Month 1)': {
    en: 'First Month (Meskerem / Month 1)',
    am: 'የመጀመሪያ ወር (መስከረም / ወር 1)',
    om: 'Ji’a Tokkoffaa (Fulbaana / Ji’a 1)',
    ti: 'ቀዳማይ ወርሒ (መስከረም / ወርሒ 1)',
    so: 'Bisha Koowaad (Meskerem)',
    ar: 'الشهر الأول (مسكريم / الشهر 1)',
    fr: 'Premier Mois (Meskerem / Mois 1)',
    es: 'Primer Mes (Meskerem / Mes 1)',
    de: 'Erster Monat (Meskerem / Monat 1)',
    zh: '第一个月 (梅斯克雷姆 / 第1月)',
    sw: 'Mwezi wa Kwanza (Meskerem)',
  },
  'First Month (Meskerem)': {
    en: 'First Month (Meskerem)',
    am: 'የመጀመሪያ ወር (መስከረም)',
    om: 'Ji’a Tokkoffaa (Fulbaana)',
    ti: 'ቀዳማይ ወርሒ (መስከረም)',
    so: 'Bisha Koowaad (Meskerem)',
    ar: 'الشهر الأول (مسكريم)',
    fr: 'Premier Mois (Meskerem)',
    es: 'Primer Mes (Meskerem)',
    de: 'Erster Monat (Meskerem)',
    zh: '第一个月 (梅斯克雷姆)',
    sw: 'Mwezi wa Kwanza (Meskerem)',
  },
  'Second Month (Tikimt / Month 2)': {
    en: 'Second Month (Tikimt / Month 2)',
    am: 'ሁለተኛ ወር (ጥቅምት / ወር 2)',
    om: 'Ji’a Lammaffaa (Onkololeessa / Ji’a 2)',
    ti: 'ካልኣይ ወርሒ (ጥቅምቲ / ወርሒ 2)',
    so: 'Bisha Labaad (Tikimt)',
    ar: 'الشهر الثاني (طقمت / الشهر 2)',
    fr: 'Deuxième Mois (Tikimt / Mois 2)',
    es: 'Segundo Mes (Tikimt / Mes 2)',
    de: 'Zweiter Monat (Tikimt / Monat 2)',
    zh: '第二个月 (蒂克姆特 / 第2月)',
    sw: 'Mwezi wa Pili (Tikimt)',
  },
  'Second Month (Tikimt)': {
    en: 'Second Month (Tikimt)',
    am: 'ሁለተኛ ወር (ጥቅምት)',
    om: 'Ji’a Lammaffaa (Onkololeessa)',
    ti: 'ካልኣይ ወርሒ (ጥቅምቲ)',
    so: 'Bisha Labaad (Tikimt)',
    ar: 'الشهر الثاني (طقمت)',
    fr: 'Deuxième Mois (Tikimt)',
    es: 'Segundo Mes (Tikimt)',
    de: 'Zweiter Monat (Tikimt)',
    zh: '第二个月 (蒂克姆特)',
    sw: 'Mwezi wa Pili (Tikimt)',
  },
  'Third Month (Hidar / Month 3)': {
    en: 'Third Month (Hidar / Month 3)',
    am: 'ሶስተኛ ወር (ህዳር / ወር 3)',
    om: 'Ji’a Sadaffaa (Sadaasa / Ji’a 3)',
    ti: 'ሳልሳይ ወርሒ (ሕዳር / ወርሒ 3)',
    so: 'Bisha Saddexaad (Hidar)',
    ar: 'الشهر الثالث (هدار / الشهر 3)',
    fr: 'Troisième Mois (Hidar / Mois 3)',
    es: 'Tercer Mes (Hidar / Mes 3)',
    de: 'Dritter Monat (Hidar / Monat 3)',
    zh: '第三个月 (希达尔 / 第3月)',
    sw: 'Mwezi wa Tatu (Hidar)',
  },
  'Third Month (Hidar)': {
    en: 'Third Month (Hidar)',
    am: 'ሶስተኛ ወር (ህዳር)',
    om: 'Ji’a Sadaffaa (Sadaasa)',
    ti: 'ሳልሳይ ወርሒ (ሕዳር)',
    so: 'Bisha Saddexaad (Hidar)',
    ar: 'الشهر الثالث (هدار)',
    fr: 'Troisième Mois (Hidar)',
    es: 'Tercer Mes (Hidar)',
    de: 'Dritter Monat (Hidar)',
    zh: '第三个月 (希达尔)',
    sw: 'Mwezi wa Tatu (Hidar)',
  },
  'Fourth Month (Tahsas / Month 4)': {
    en: 'Fourth Month (Tahsas / Month 4)',
    am: 'አራተኛ ወር (ታህሳስ / ወር 4)',
    om: 'Ji’a Afraffa (Muddee / Ji’a 4)',
    ti: 'ራብዓይ ወርሒ (ታሕሳስ / ወርሒ 4)',
    so: 'Bisha Afraad (Tahsas)',
    ar: 'الشهر الرابع (تاحساس / الشهر 4)',
    fr: 'Quatrième Mois (Tahsas / Mois 4)',
    es: 'Cuarto Mes (Tahsas / Mes 4)',
    de: 'Vierter Monat (Tahsas / Monat 4)',
    zh: '第四个月 (塔赫萨斯 / 第4月)',
    sw: 'Mwezi wa Nne (Tahsas)',
  },
  'Fourth Month (Tahsas)': {
    en: 'Fourth Month (Tahsas)',
    am: 'አራተኛ ወር (ታህሳስ)',
    om: 'Ji’a Afraffa (Muddee)',
    ti: 'ራብዓይ ወርሒ (ታሕሳስ)',
    so: 'Bisha Afraad (Tahsas)',
    ar: 'الشهر الرابع (تاحساس)',
    fr: 'Quatrième Mois (Tahsas)',
    es: 'Cuarto Mes (Tahsas)',
    de: 'Vierter Monat (Tahsas)',
    zh: '第四个月 (塔赫萨斯)',
    sw: 'Mwezi wa Nne (Tahsas)',
  },
  'Fifth Month (Tir / Month 5)': {
    en: 'Fifth Month (Tir / Month 5)',
    am: 'አምስተኛ ወር (ጥር / ወር 5)',
    om: 'Ji’a Shanaffaa (Amajjii / Ji’a 5)',
    ti: 'ሓሙሻይ ወርሒ (ጥሪ / ወርሒ 5)',
    so: 'Bisha Shanaad (Tir)',
    ar: 'الشهر الخامس (طير / الشهر 5)',
    fr: 'Cinquième Mois (Tir / Mois 5)',
    es: 'Quinto Mes (Tir / Mes 5)',
    de: 'Fünfter Monat (Tir / Monat 5)',
    zh: '第五个月 (蒂尔 / 第5月)',
    sw: 'Mwezi wa Tano (Tir)',
  },
  'Fifth Month (Tir)': {
    en: 'Fifth Month (Tir)',
    am: 'አምስተኛ ወር (ጥር)',
    om: 'Ji’a Shanaffaa (Amajjii)',
    ti: 'ሓሙሻይ ወርሒ (ጥሪ)',
    so: 'Bisha Shanaad (Tir)',
    ar: 'الشهر الخامس (طير)',
    fr: 'Cinquième Mois (Tir)',
    es: 'Quinto Mes (Tir)',
    de: 'Fünfter Monat (Tir)',
    zh: '第五个月 (蒂尔)',
    sw: 'Mwezi wa Tano (Tir)',
  },
  'Sixth Month (Yekatit / Month 6)': {
    en: 'Sixth Month (Yekatit / Month 6)',
    am: 'ስድስተኛ ወር (የካቲት / ወር 6)',
    om: 'Ji’a Ja’affaa (Guraandhala / Ji’a 6)',
    ti: 'ሻድሻይ ወርሒ (የካቲት / ወርሒ 6)',
    so: 'Bisha Lixaad (Yekatit)',
    ar: 'الشهر السادس (يكاتيت / الشهر 6)',
    fr: 'Sixième Mois (Yekatit / Mois 6)',
    es: 'Sexto Mes (Yekatit / Mes 6)',
    de: 'Sechster Monat (Yekatit / Monat 6)',
    zh: '第六个月 (耶卡蒂特 / 第6月)',
    sw: 'Mwezi wa Sita (Yekatit)',
  },
  'Sixth Month (Yekatit)': {
    en: 'Sixth Month (Yekatit)',
    am: 'ስድስተኛ ወር (የካቲት)',
    om: 'Ji’a Ja’affaa (Guraandhala)',
    ti: 'ሻድሻይ ወርሒ (የካቲት)',
    so: 'Bisha Lixaad (Yekatit)',
    ar: 'الشهر السادس (يكاتيت)',
    fr: 'Sixième Mois (Yekatit)',
    es: 'Sexto Mes (Yekatit)',
    de: 'Sechster Monat (Yekatit)',
    zh: '第六个月 (耶卡蒂特)',
    sw: 'Mwezi wa Sita (Yekatit)',
  },
  'Seventh Month (Megabit / Month 7)': {
    en: 'Seventh Month (Megabit / Month 7)',
    am: 'ሰባተኛ ወር (መጋቢት / ወር 7)',
    om: 'Ji’a Torbaffaa (Bitooteessa / Ji’a 7)',
    ti: 'ሻብዓይ ወርሒ (መጋቢት / ወርሒ 7)',
    so: 'Bisha Todobaad (Megabit)',
    ar: 'الشهر السابع (مغابيت / الشهر 7)',
    fr: 'Septième Mois (Megabit / Mois 7)',
    es: 'Séptimo Mes (Megabit / Mes 7)',
    de: 'Siebter Monat (Megabit / Monat 7)',
    zh: '第七个月 (梅加比特 / 第7月)',
    sw: 'Mwezi wa Saba (Megabit)',
  },
  'Seventh Month (Megabit)': {
    en: 'Seventh Month (Megabit)',
    am: 'ሰባተኛ ወር (መጋቢት)',
    om: 'Ji’a Torbaffaa (Bitooteessa)',
    ti: 'ሻብዓይ ወርሒ (መጋቢት)',
    so: 'Bisha Todobaad (Megabit)',
    ar: 'الشهر السابع (مغابيت)',
    fr: 'Septième Mois (Megabit)',
    es: 'Séptimo Mes (Megabit)',
    de: 'Siebter Monat (Megabit)',
    zh: '第七个月 (梅加比特)',
    sw: 'Mwezi wa Saba (Megabit)',
  },
  'Eighth Month (Miyazya / Month 8)': {
    en: 'Eighth Month (Miyazya / Month 8)',
    am: 'ስምንተኛ ወር (ሚያዝያ / ወር 8)',
    om: 'Ji’a Saddeettaffaa (Ebla / Ji’a 8)',
    ti: 'ሻምናይ ወርሒ (ሚያዝያ / ወርሒ 8)',
    so: 'Bisha Sideedaad (Miyazya)',
    ar: 'الشهر الثامن (ميازيا / الشهر 8)',
    fr: 'Huitième Mois (Miyazya / Mois 8)',
    es: 'Octavo Mes (Miyazya / Mes 8)',
    de: 'Achter Monat (Miyazya / Monat 8)',
    zh: '第八个月 (米亚齐亚 / 第8月)',
    sw: 'Mwezi wa Nane (Miyazya)',
  },
  'Eighth Month (Miyazya)': {
    en: 'Eighth Month (Miyazya)',
    am: 'ስምንተኛ ወር (ሚያዝያ)',
    om: 'Ji’a Saddeettaffaa (Ebla)',
    ti: 'ሻምናይ ወርሒ (ሚያዝያ)',
    so: 'Bisha Sideedaad (Miyazya)',
    ar: 'الشهر الثامن (ميازيا)',
    fr: 'Huitième Mois (Miyazya)',
    es: 'Octavo Mes (Miyazya)',
    de: 'Achter Monat (Miyazya)',
    zh: '第八个月 (米亚齐亚)',
    sw: 'Mwezi wa Nane (Miyazya)',
  },
  'Ninth Month (Ginbot / Month 9)': {
    en: 'Ninth Month (Ginbot / Month 9)',
    am: 'ዘጠነኛ ወር (ግንቦት / ወር 9)',
    om: 'Ji’a Saglaffaa (Caamsaa / Ji’a 9)',
    ti: 'ታሽዓይ ወርሒ (ግንቦት / ወርሒ 9)',
    so: 'Bisha Sagaalaad (Ginbot)',
    ar: 'الشهر التاسع (جينبوت / الشهر 9)',
    fr: 'Neuvième Mois (Ginbot / Mois 9)',
    es: 'Noveno Mes (Ginbot / Mes 9)',
    de: 'Neunter Monat (Ginbot / Monat 9)',
    zh: '第九个月 (金博特 / 第9月)',
    sw: 'Mwezi wa Tisa (Ginbot)',
  },
  'Ninth Month (Ginbot)': {
    en: 'Ninth Month (Ginbot)',
    am: 'ዘጠነኛ ወር (ግንቦት)',
    om: 'Ji’a Saglaffaa (Caamsaa)',
    ti: 'ታሽዓይ ወርሒ (ግንቦት)',
    so: 'Bisha Sagaalaad (Ginbot)',
    ar: 'الشهر التاسع (جينبوت)',
    fr: 'Neuvième Mois (Ginbot)',
    es: 'Noveno Mes (Ginbot)',
    de: 'Neunter Monat (Ginbot)',
    zh: '第九个月 (金博特)',
    sw: 'Mwezi wa Tisa (Ginbot)',
  },
  'Tenth Month (Sene / Month 10)': {
    en: 'Tenth Month (Sene / Month 10)',
    am: 'አስረኛ ወር (ሰኔ / ወር 10)',
    om: 'Ji’a Kurnaffaa (Waxabajjii / Ji’a 10)',
    ti: 'ዓስራይ ወርሒ (ሰነ / ወርሒ 10)',
    so: 'Bisha Tobnaad (Sene)',
    ar: 'الشهر العاشر (سيني / الشهر 10)',
    fr: 'Dixième Mois (Sene / Mois 10)',
    es: 'Décimo Mes (Sene / Mes 10)',
    de: 'Zehnter Monat (Sene / Monat 10)',
    zh: '第十个月 (塞内 / 第10月)',
    sw: 'Mwezi wa Kumi (Sene)',
  },
  'Tenth Month (Sene)': {
    en: 'Tenth Month (Sene)',
    am: 'አስረኛ ወር (ሰኔ)',
    om: 'Ji’a Kurnaffaa (Waxabajjii)',
    ti: 'ዓስራይ ወርሒ (ሰነ)',
    so: 'Bisha Tobnaad (Sene)',
    ar: 'الشهر العاشر (سيني)',
    fr: 'Dixième Mois (Sene)',
    es: 'Décimo Mes (Sene)',
    de: 'Zehnter Monat (Sene)',
    zh: '第十个月 (塞内)',
    sw: 'Mwezi wa Kumi (Sene)',
  },
  'Eleventh Month (Hamle / Month 11)': {
    en: 'Eleventh Month (Hamle / Month 11)',
    am: 'አስራ አንድኛ ወር (ሐምሌ / ወር 11)',
    om: 'Ji’a Kurnaa Tokko (Adooleessa / Ji’a 11)',
    ti: 'ዓስራ ሓደ ወርሒ (ሓምለ / ወርሒ 11)',
    so: 'Bisha Kow iyo Tobnaad (Hamle)',
    ar: 'الشهر الحادي عشر (حامليه / الشهر 11)',
    fr: 'Onzième Mois (Hamle / Mois 11)',
    es: 'Undécimo Mes (Hamle / Mes 11)',
    de: 'Elfter Monat (Hamle / Monat 11)',
    zh: '第十一个月 (哈姆雷 / 第11月)',
    sw: 'Mwezi wa Kumi na Moja (Hamle)',
  },
  'Eleventh Month (Hamle)': {
    en: 'Eleventh Month (Hamle)',
    am: 'አስራ አንድኛ ወር (ሐምሌ)',
    om: 'Ji’a Kurnaa Tokko (Adooleessa)',
    ti: 'ዓስራ ሓደ ወርሒ (ሓምለ)',
    so: 'Bisha Kow iyo Tobnaad (Hamle)',
    ar: 'الشهر الحادي عشر (حامليه)',
    fr: 'Onzième Mois (Hamle)',
    es: 'Undécimo Mes (Hamle)',
    de: 'Elfter Monat (Hamle)',
    zh: '第十一个月 (哈姆雷)',
    sw: 'Mwezi wa Kumi na Moja (Hamle)',
  },
  'Twelfth Month (Nehasie / Month 12)': {
    en: 'Twelfth Month (Nehasie / Month 12)',
    am: 'አስራ ሁለትኛ ወር (ነሐሴ / ወር 12)',
    om: 'Ji’a Kurnaa Lama (Hagayya / Ji’a 12)',
    ti: 'ዓስራ ክልተ ወርሒ (ነሓሰ / ወርሒ 12)',
    so: 'Bisha Laba iyo Tobnaad (Nehasie)',
    ar: 'الشهر الثاني عشر (نهاسي / الشهر 12)',
    fr: 'Douzième Mois (Nehasie / Mois 12)',
    es: 'Duodécimo Mes (Nehasie / Mes 12)',
    de: 'Zwölfter Monat (Nehasie / Monat 12)',
    zh: '第十二个月 (内哈西 / 第12月)',
    sw: 'Mwezi wa Kumi na Mbili (Nehasie)',
  },
  'Twelfth Month (Nehasie)': {
    en: 'Twelfth Month (Nehasie)',
    am: 'አስራ ሁለትኛ ወር (ነሐሴ)',
    om: 'Ji’a Kurnaa Lama (Hagayya)',
    ti: 'ዓስራ ክልተ ወርሒ (ነሓሰ)',
    so: 'Bisha Laba iyo Tobnaad (Nehasie)',
    ar: 'الشهر الثاني عشر (نهاسي)',
    fr: 'Douzième Mois (Nehasie)',
    es: 'Duodécimo Mes (Nehasie)',
    de: 'Zwölfter Monat (Nehasie)',
    zh: '第十二个月 (内哈西)',
    sw: 'Mwezi wa Kumi na Mbili (Nehasie)',
  },
  'Registration Fee': {
    en: 'Registration Fee',
    am: 'የምዝገባ ክፍያ',
    om: 'Kaffaltii Galmee',
    ti: 'ክፍሊት ምዝገባ',
    so: 'Lacagta Diiwaangelinta',
    ar: 'رسوم التسجيل',
    fr: 'Frais d\'inscription',
    es: 'Tarifa de Registro',
    de: 'Anmeldegebühr',
    zh: '注册费',
    sw: 'Ada ya Usajili',
  },
  'Tutor 500 ETB Membership': {
    en: 'Tutor 500 ETB Membership Fee',
    am: 'የመምህራን 500 ብር የአባልነት ክፍያ',
    om: 'Kaffaltii Miseensummaa Barsiisotaa 500 ETB',
    ti: 'ናይ መማህራን 500 ቅርሺ ክፍሊት ኣባልነት',
    so: 'Lacagta Xubinnimada Macallinka ee 500 ETB',
    ar: 'رسوم عضوية المعلم 500 بر',
    fr: 'Frais d\'adhésion tuteur 500 ETB',
    es: 'Cuota de Membresía de Tutor 500 ETB',
    de: 'Tutor-Mitgliedsbeitrag 500 ETB',
    zh: '教师500比尔会员认证费',
    sw: 'Ada ya Uanachama wa Mkufunzi 500 ETB',
  },
  '60% Placement Downpayment': {
    en: '60% Placement Downpayment',
    am: '60% የቅድመ ምደባ ክፍያ',
    om: 'Kaffaltii Dursaa Ramaddii 60%',
    ti: '60% ቅድመ ክፍሊት ምደባ',
    so: '60% Hormarinta Meelaynta',
    ar: 'دفعة أولى 60% لرسوم التعيين',
    fr: 'Acompte de placement de 60%',
    es: 'Anticipo de colocación del 60%',
    de: '60% Vermittlungsanzahlung',
    zh: '60% 首次接单定金',
    sw: '60% Malipo ya Awali ya Nafasi',
  },
  '23% Monthly Payment Plan': {
    en: '23% Monthly Payment Plan',
    am: '23% ወርሃዊ የክፍያ እቅድ',
    om: 'Karoora Kaffaltii Ji’aa 23%',
    ti: '23% ወርሓዊ ውጥን ክፍሊት',
    so: 'Qorshaha Lacag-bixinta Bishii ee 23%',
    ar: 'خطة الدفع الشهرية 23%',
    fr: 'Plan de paiement mensuel de 23%',
    es: 'Plan de pago mensual del 23%',
    de: '23% Monatlicher Zahlungsplan',
    zh: '23% 按月提成分割方案',
    sw: 'Mpango wa Malipo wa Kila Mwezi wa 23%',
  }
};

export function getLocalizedMonth(month: string | undefined, lang: SupportedLanguage | string = 'en'): string {
  if (!month) return '';
  const clean = month.trim();
  if (LOCALIZED_MONTHS[clean] && (LOCALIZED_MONTHS[clean] as any)[lang]) {
    return (LOCALIZED_MONTHS[clean] as any)[lang];
  }
  // Case-insensitive / partial match
  const matchKey = Object.keys(LOCALIZED_MONTHS).find(k => k.toLowerCase() === clean.toLowerCase() || clean.toLowerCase().includes(k.toLowerCase()));
  if (matchKey && (LOCALIZED_MONTHS[matchKey] as any)[lang]) {
    return (LOCALIZED_MONTHS[matchKey] as any)[lang];
  }
  return month;
}

// Localize Progress Scores in reports
export const LOCALIZED_SCORES: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  'Very Good (B+ to A / 80-89%)': {
    en: 'Very Good (B+ to A / 80-89%)',
    am: 'በጣም ጥሩ (B+ እስከ A / 80-89%)',
    om: 'Baay\'ee Gaarii (B+ hanga A / 80-89%)',
    ti: 'ኣዝዩ ፅቡቕ (B+ ክሳብ A / 80-89%)',
    so: 'Aad u Wanaagsan (B+ ilaa A)',
    ar: 'جيد جداً (B+ إلى A / 80-89%)',
    fr: 'Très Bien (B+ à A / 80-89%)',
    es: 'Muy Bueno (B+ a A / 80-89%)',
    de: 'Sehr Gut (B+ bis A / 80-89%)',
    zh: '非常好 (B+ 至 A / 80-89%)',
    sw: 'Nzuri Sana (B+ hadi A / 80-89%)',
  },
  'Excellent (Straight A / 90%+)': {
    en: 'Excellent (Straight A / 90%+)',
    am: 'እጅግ በጣም ጥሩ (ቀጥታ A / 90%+)',
    om: 'Olaanaa (A Qulqulluu / 90%+)',
    ti: 'ብሉጽ (ቀጥታ A / 90%+)',
    so: 'Heersare (A / 90%+)',
    ar: 'ممتاز (امتياز A / 90%+)',
    fr: 'Excellent (A / 90%+)',
    es: 'Excelente (A / 90%+)',
    de: 'Ausgezeichnet (A / 90%+)',
    zh: '优秀 (全优 A / 90%+)',
    sw: 'Bora Kabisa (A / 90%+)',
  },
  'A (Excellent Progress)': {
    en: 'A (Excellent Progress)',
    am: 'A (እጅግ በጣም ጥሩ)',
    om: 'A (Gamaaggama Gaarii)',
    ti: 'A (ብሉጽ ዕቤት)',
    so: 'A (Horumar Wanaagsan)',
    ar: 'A (تقدم ممتاز)',
    fr: 'A (Progrès Excellent)',
    es: 'A (Excelente Progreso)',
    de: 'A (Hervorragender Fortschritt)',
    zh: 'A (极佳/表现优秀)',
    sw: 'A (Maendeleo Mazuri)'
  },
  'A- (Strong Work)': {
    en: 'A- (Strong Work)',
    am: 'A- (ጠንካራ ስራ)',
    om: 'A- (Hojii Cimsaa)',
    ti: 'A- (ጽቡቕ ስራሕ)',
    so: 'A- (Shaqo Adag)',
    ar: 'A- (عمل قوي ومثابر)',
    fr: 'A- (Travail Solide)',
    es: 'A- (Trabajo Sólido)',
    de: 'A- (Starke Leistung)',
    zh: 'A- (良好/踏实优秀)',
    sw: 'A- (Kazi Imara)'
  }
};

export function getLocalizedScore(score: string | undefined, lang: SupportedLanguage | string = 'en'): string {
  if (!score) return '';
  const clean = score.trim();
  const found = LOCALIZED_SCORES[clean];
  if (found && (found as any)[lang]) {
    return (found as any)[lang];
  }
  return score;
}

// Localize Action Buttons & Table Headers
export const LOCALIZED_ACTIONS: Record<string, Partial<Record<SupportedLanguage, string>>> = {
  approve: {
    en: 'Approve',
    am: 'አጽድቅ',
    om: 'Mirkaneessi',
    ti: 'ኣጽድቕ',
    so: 'Oggolow',
    ar: 'اعتماد',
    fr: 'Approuver',
    es: 'Aprobar',
    de: 'Genehmigen',
    zh: '批准',
    sw: 'Idhinisha',
  },
  reject: {
    en: 'Reject',
    am: 'ውድቅ አድርግ',
    om: 'Kufisi',
    ti: 'ንጸጎ',
    so: 'Diid',
    ar: 'رفض',
    fr: 'Rejeter',
    es: 'Rechazar',
    de: 'Ablehnen',
    zh: '拒绝',
    sw: 'Kataa',
  },
  viewReceipt: {
    en: 'View Receipt',
    am: 'ደረሰኝ እይ',
    om: 'Nagahee Ilaali',
    ti: 'ቅብሊት ርአ',
    so: 'Fiiri Rasiidka',
    ar: 'عرض الإيصال',
    fr: 'Voir le reçu',
    es: 'Ver Recibo',
    de: 'Beleg ansehen',
    zh: '查看收据',
    sw: 'Tazama Risiti',
  },
  readFullReport: {
    en: 'Read Full Report',
    am: 'ሙሉውን ሪፖርት አንብብ',
    om: 'Gabaasa Guutuu Dubbisi',
    ti: 'ምሉእ ጸብጻብ ኣንብብ',
    so: 'Akhri Warbixinta Buuxda',
    ar: 'قراءة التقرير بالكامل',
    fr: 'Lire le rapport complet',
    es: 'Leer Informe Completo',
    de: 'Vollständigen Bericht lesen',
    zh: '阅读完整报告',
    sw: 'Soma Ripoti Kamili',
  },
  collapseView: {
    en: 'Collapse View',
    am: 'እይታን አሳንስ',
    om: 'Gabaabsi',
    ti: 'ኣሕጽር',
    so: 'Soo Koob',
    ar: 'طي العرض',
    fr: 'Réduire',
    es: 'Contraer',
    de: 'Einklappen',
    zh: '折叠视图',
    sw: 'Kunja',
  },
  openInDialog: {
    en: 'Open in Dialog',
    am: 'በመስኮት ክፈት',
    om: 'Foddaadhaan Bani',
    ti: 'ብመስኮት ክፈት',
    so: 'Ku Fur Daaqad',
    ar: 'فتح في نافذة',
    fr: 'Ouvrir en fenêtre',
    es: 'Abrir en Ventana',
    de: 'Im Dialog öffnen',
    zh: '在弹窗中打开',
    sw: 'Fungua Dirishani',
  },
  approveForParent: {
    en: 'Approve & Dispatch to Parent',
    am: 'አጽድቅና ለወላጅ ላክ',
    om: 'Mirkaneessii Warratti Ergi',
    ti: 'ኣጽዲቕካ ናብ ወለዲ ላእኽ',
    so: 'Oggolow oo u dir Waalidka',
    ar: 'اعتماد وإرسال إلى ولي الأمر',
    fr: 'Approuver et envoyer au parent',
    es: 'Aprobar y Enviar al Padre',
    de: 'Genehmigen und an Eltern senden',
    zh: '批准并发送给家长',
    sw: 'Idhinisha na Utume kwa Mzazi',
  },
  close: {
    en: 'Close',
    am: 'ዝጋ',
    om: 'Cufi',
    ti: 'ዕጸው',
    so: 'Xidh',
    ar: 'إغلاق',
    fr: 'Fermer',
    es: 'Cerrar',
    de: 'Schließen',
    zh: '关闭',
    sw: 'Funga',
  },
  statusApproved: {
    en: 'Verified & Approved',
    am: 'የተረጋገጠ እና የጸደቀ',
    om: 'Mirkanaa\'ee Fudhatama Argate',
    ti: 'ዝተረጋገጸን ዝተጸደቐን',
    so: 'La Xaqiijiyay & La Oggolaaday',
    ar: 'تم التحقق والاعتماد',
    fr: 'Vérifié et approuvé',
    es: 'Verificado y Aprobado',
    de: 'Verifiziert und genehmigt',
    zh: '已验证并批准',
    sw: 'Imethibitishwa na Kuidhinishwa',
  },
  statusPending: {
    en: 'Pending Verification',
    am: 'በማረጋገጥ ላይ ያለ',
    om: 'Adeemsa Mirkaneessaa Irra Jira',
    ti: 'ኣብ ምርግጋጽ ዘሎ',
    so: 'Sugaya Xaqiijin',
    ar: 'قيد التحقق',
    fr: 'En attente de vérification',
    es: 'Pendiente de Verificación',
    de: 'Ausstehende Verifizierung',
    zh: '待验证',
    sw: 'Inasubiri Uthibitisho',
  }
};

export function getLocalizedActionText(actionKey: string, lang: SupportedLanguage | string = 'en'): string {
  const found = LOCALIZED_ACTIONS[actionKey];
  if (found && (found as any)[lang]) {
    return (found as any)[lang];
  }
  return actionKey;
}

// Localized Tutor Education Strings
export function getLocalizedTutorEducation(lang: SupportedLanguage | string = 'en'): string {
  switch (lang) {
    case 'am':
      return 'የሂሳብ ትምህርት ሁለተኛ ዲግሪ (አአዩ) • የ5+ ዓመታት የማስተማር ልምድ';
    case 'om':
      return 'Digrii Lammaffaa Herregaan (Yuunivarsiitii Finfinnee) • Muuxannoo Barsiisummaa Waggaa 5+';
    case 'ti':
      return 'ካልኣይ ዲግሪ ብትምህርቲ ሒሳብ (አአዩ) • ናይ 5+ ዓመታት ናይ ምምሃር ተሞክሮ';
    case 'so':
      return 'Shahaadada Labaad ee Xisaabta (Jaamacadda Addis Ababa) • Waayo-aragnimo 5+ Sano';
    case 'ar':
      return 'ماجستير في الرياضيات (جامعة أديس أبابا) • خبرة تدريس لأكثر من 5 سنوات';
    case 'fr':
      return 'Master en Mathématiques (Université d\'Addis-Abeba) • 5+ ans d\'expérience';
    case 'es':
      return 'Maestría en Matemáticas (Universidad de Adís Abeba) • Más de 5 años de experiencia';
    case 'de':
      return 'M.Sc. Mathematik (Universität Addis Abeba) • Über 5 Jahre Unterrichtserfahrung';
    case 'zh':
      return '数学理学硕士 (亚的斯亚贝巴大学) • 5年以上高水平辅导经验';
    case 'sw':
      return 'Shahada ya Uzamili ya Hisabati (Chuo Kikuu cha Addis Ababa) • Uzoefu wa miaka 5+';
    default:
      return 'M.Sc. Mathematics (AAU) • 5+ Years High School & College Tutoring';
  }
}

// Localized Service Badges and Chips (for Image 2 issue fix)
export function getLocalizedProgramChips(programId: 'tech' | 'lang' | 'ethics', lang: SupportedLanguage | string = 'en'): { chips: string[]; badge: string; enrollBtn: string } {
  const isAm = lang === 'am';
  const isOm = lang === 'om';
  const isTi = lang === 'ti';
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const isDe = lang === 'de';
  const isZh = lang === 'zh';
  const isSw = lang === 'sw';

  if (programId === 'tech') {
    let chips = ['Python & Scratch', 'Web Dev', 'MS Office & AI Tools', 'Digital Safety'];
    let badge = 'Certified Mentors';
    let enrollBtn = 'Enroll in Program';

    if (isAm) {
      chips = ['ፓይተን እና ስክራች', 'ዌብ ዲቨሎፕመንት', 'ኤምኤስ ኦፊስ እና AI', 'ዲጂታል ደህንነት'];
      badge = 'ብቁ አሰልጣኞች';
      enrollBtn = 'በፕሮግራሙ ይመዝገቡ';
    } else if (isOm) {
      chips = ['Paayitenii fi Iskiraach', 'Ijaarsa Weebii', 'MS Office fi AI', 'Nageenya Diijitaalaa'];
      badge = 'Leenjistoota Eebbifaman';
      enrollBtn = 'Sagantaa Kanatti Galmaa\'aa';
    } else if (isTi) {
      chips = ['ፓይተንን ስክራችን', 'ዌብ ዲቨሎፕመንት', 'ኤምኤስ ኦፊስን AI', 'ዲጂታል ድሕንነት'];
      badge = 'ብቑዓት መምህራን';
      enrollBtn = 'ኣብዚ መደብ ተመዝገቡ';
    } else if (isAr) {
      chips = ['بايثون وسكراتش', 'تطوير المواقع', 'أوفيس وأدوات AI', 'الأمان الرقمي'];
      badge = 'مدربون معتمدون';
      enrollBtn = 'سجّل في البرنامج';
    } else if (isZh) {
      chips = ['Python与Scratch', '网页开发', 'Office办公与AI工具', '数字安全'];
      badge = '认证导师指导';
      enrollBtn = '立即报名';
    } else if (isFr) {
      chips = ['Python & Scratch', 'Dév Web', 'MS Office & Outils IA', 'Sécurité Numérique'];
      badge = 'Mentors Certifiés';
      enrollBtn = 'S\'inscrire au programme';
    } else if (isSw) {
      chips = ['Python & Scratch', 'Uundaji wa Tovuti', 'MS Office & AI', 'Usalama wa Kidijitali'];
      badge = 'Wakufunzi Walioidhinishwa';
      enrollBtn = 'Jiunge na Mpango';
    }

    return { chips, badge, enrollBtn };
  }

  if (programId === 'lang') {
    let chips = ['English & IELTS', 'Afaan Oromoo', 'Amharic & Tigrinya', 'French & Arabic'];
    let badge = 'Native & Bilingual';
    let enrollBtn = 'Enroll in Program';

    if (isAm) {
      chips = ['እንግሊዝኛ እና IELTS', 'አፋን ኦሮሞ', 'አማርኛ እና ትግርኛ', 'ፈረንሳይኛ እና አረብኛ'];
      badge = 'የአፍ መፍቻ እና የሁለት ቋንቋ';
      enrollBtn = 'በፕሮግራሙ ይመዝገቡ';
    } else if (isOm) {
      chips = ['Afaan Ingilizii fi IELTS', 'Afaan Oromoo', 'Amaaraa fi Tigrinyi', 'Firaansisii fi Arabaa'];
      badge = 'Dubbattoota Dhalootaa';
      enrollBtn = 'Sagantaa Kanatti Galmaa\'aa';
    } else if (isTi) {
      chips = ['እንግሊዝኛን IELTS', 'ኣፋን ኦሮሞ', 'ኣምሓርኛን ትግርኛን', 'ፈረንሳይኛን ዓረብኛን'];
      badge = 'ናይ ቋንቋ መበቆላውያን';
      enrollBtn = 'ኣብዚ መደብ ተመዝገቡ';
    } else if (isAr) {
      chips = ['الإنجليزية وIELTS', 'عفان أورومو', 'الأمهرية والتغرينية', 'الفرنسية والعربية'];
      badge = 'متحدثون أصليون وثنائيو اللغة';
      enrollBtn = 'سجّل في البرنامج';
    } else if (isZh) {
      chips = ['英语与IELTS雅思', '奥罗莫语', '阿姆哈拉语与提格雷语', '法语与阿拉伯语'];
      badge = '母语及双语专家';
      enrollBtn = '立即报名';
    } else if (isFr) {
      chips = ['Anglais & IELTS', 'Afaan Oromo', 'Amharique & Tigrigna', 'Français & Arabe'];
      badge = 'Locuteurs Natifs & Bilingues';
      enrollBtn = 'S\'inscrire au programme';
    } else if (isSw) {
      chips = ['Kiingereza & IELTS', 'Kioromo', 'Kiamhari & Kitigrinya', 'Kifaransa & Kiarabu'];
      badge = 'Wazungumzaji Asilia';
      enrollBtn = 'Jiunge na Mpango';
    }

    return { chips, badge, enrollBtn };
  }

  // ethics
  let chips = ['Academic Integrity', 'Emotional IQ (EQ)', 'Leadership', 'Discipline & Habits'];
  let badge = 'Life-Long Value';
  let enrollBtn = 'Enroll in Program';

  if (isAm) {
    chips = ['የትምህርት ታማኝነት', 'የስሜት ብስለት (EQ)', 'አመራርነት', 'ዲሲፕሊን እና ልማድ'];
    badge = 'ዘላቂ የህይወት እሴት';
    enrollBtn = 'በፕሮግራሙ ይመዝገቡ';
  } else if (isOm) {
    chips = ['Amanamummaa Barnootaa', 'Qalbii Miiraa (EQ)', 'Hoggansa', 'Naamusa fi Amala'];
    badge = 'Gatii Umrii Guutuu';
    enrollBtn = 'Sagantaa Kanatti Galmaa\'aa';
  } else if (isTi) {
    chips = ['ናይ ትምህርቲ ተኣማንነት', 'ስምዒታዊ ብስለት (EQ)', 'መሪሕነት', 'ስነ-ስርዓትን ልምድን'];
    badge = 'ዘላቒ ናይ ህይወት ክብርታት';
    enrollBtn = 'ኣብዚ መደብ ተመዝገቡ';
  } else if (isAr) {
    chips = ['الأمانة الأكاديمية', 'الذكاء العاطفي (EQ)', 'مهارات القيادة', 'الانضباط والعادات'];
    badge = 'قيمة دائمة للحياة';
    enrollBtn = 'سجّل في البرنامج';
  } else if (isZh) {
    chips = ['学术诚信', '情商培养 (EQ)', '领导力提升', '自律与良好习惯'];
    badge = '终身受益的核心价值';
    enrollBtn = '立即报名';
  } else if (isFr) {
    chips = ['Intégrité Académique', 'Quotient Émotionnel (QE)', 'Leadership', 'Discipline & Habitudes'];
    badge = 'Valeur à Vie';
    enrollBtn = 'S\'inscrire au programme';
  } else if (isSw) {
    chips = ['Uadilifu wa Masomo', 'Ukomavu wa Kihisia (EQ)', 'Uongozi', 'Nidhamu na Tabia'];
    badge = 'Thamani ya Kudumu';
    enrollBtn = 'Jiunge na Mpango';
  }

  return { chips, badge, enrollBtn };
}

// Localize user role badge and sub-admin role titles in header / banner / sub-admin roster
export function getLocalizedRoleName(role: string, lang: SupportedLanguage | string = 'en'): string {
  if (!role) return '';
  const r = role.toLowerCase().trim();
  const map: Record<string, Record<string, string>> = {
    tutor: {
      en: 'Tutor', am: 'አስተማሪ', om: 'Barsiisaa', ti: 'መምህር', so: 'Macallin',
      ar: 'معلم', fr: 'Tuteur', es: 'Tutor', de: 'Tutor', zh: '教师', sw: 'Mkufunzi'
    },
    parent: {
      en: 'Parent', am: 'ወላጅ', om: 'Maatii', ti: 'ወላዲ', so: 'Waalid',
      ar: 'ولي أمر', fr: 'Parent', es: 'Padre/Madre', de: 'Elternteil', zh: '家长', sw: 'Mzazi'
    },
    admin: {
      en: 'Admin', am: 'አስተዳዳሪ', om: 'Gulaalaa', ti: 'ኣመሓዳሪ', so: 'Maamule',
      ar: 'مسؤول', fr: 'Administrateur', es: 'Administrador', de: 'Administrator', zh: '管理员', sw: 'Msimamizi'
    },
    'sub-admin': {
      en: 'Sub-Admin', am: 'ንዑስ አስተዳዳሪ', om: 'Bulchaa Itti-aanaa', ti: 'ንኡስ ኣመሓዳሪ', so: 'Maamule Ku-xigeen',
      ar: 'مشرف فرعي', fr: 'Sous-Administrateur', es: 'Subadministrador', de: 'Unteradministrator', zh: '子管理员', sw: 'Msimamizi Msaidizi'
    },
    sub_admin: {
      en: 'Sub-Admin', am: 'ንዑስ አስተዳዳሪ', om: 'Bulchaa Itti-aanaa', ti: 'ንኡስ ኣመሓዳሪ', so: 'Maamule Ku-xigeen',
      ar: 'مشرف فرعي', fr: 'Sous-Administrateur', es: 'Subadministrador', de: 'Unteradministrator', zh: '子管理员', sw: 'Msimamizi Msaidizi'
    },
    subadmin: {
      en: 'Sub-Admin', am: 'ንዑስ አስተዳዳሪ', om: 'Bulchaa Itti-aanaa', ti: 'ንኡስ ኣመሓዳሪ', so: 'Maamule Ku-xigeen',
      ar: 'مشرف فرعي', fr: 'Sous-Administrateur', es: 'Subadministrador', de: 'Unteradministrator', zh: '子管理员', sw: 'Msimamizi Msaidizi'
    },
    academic_coordinator: {
      en: 'Academic Coordinator', am: 'የአካዳሚክ አስተባባሪ', om: 'Qindeessaa Barnootaa', ti: 'ኣካዳሚክ ኣተሓባባሪ', so: 'Isku-duwaha Waxbarashada',
      ar: 'منسق أكاديمي', fr: 'Coordinateur Académique', es: 'Coordinador Académico', de: 'Akademischer Koordinator', zh: '学术教务主管', sw: 'Mratibu wa Taaluma'
    },
    'academic coordinator': {
      en: 'Academic Coordinator', am: 'የአካዳሚክ አስተባባሪ', om: 'Qindeessaa Barnootaa', ti: 'ኣካዳሚክ ኣተሓባባሪ', so: 'Isku-duwaha Waxbarashada',
      ar: 'منسق أكاديمي', fr: 'Coordinateur Académique', es: 'Coordinador Académico', de: 'Akademischer Koordinator', zh: '学术教务主管', sw: 'Mratibu wa Taaluma'
    },
    'academic director & curriculum matcher': {
      en: 'Academic Director & Curriculum Matcher',
      am: 'የአካዳሚክ ዳይሬክተር እና የሥርዓተ-ትምህርት አዛማጅ',
      om: 'Daarektara Barnootaa fi Wal-simsiisaa Sirna Barnootaa',
      ti: 'ኣካዳሚክ ዳይሬክተርን መዛመዲ ስርዓተ-ትምህርትን',
      so: 'Agaasimaha Waxbarashada & Isku-duwaha Manhajka',
      ar: 'المدير الأكاديمي ومنسق المناهج الدراسية',
      fr: 'Directeur Académique & Coordinateur des Programmes',
      es: 'Director Académico y Coordinador Curricular',
      de: 'Akademischer Direktor & Lehrplankoordinator',
      zh: '学术总监兼课程匹配主管',
      sw: 'Mkurugenzi wa Taaluma & Mratibu wa Mitaala'
    },
    'academic coordinator & student matcher': {
      en: 'Academic Coordinator & Student Matcher',
      am: 'የአካዳሚክ አስተባባሪ እና የተማሪ አዛማጅ',
      om: 'Qindeessaa Barnootaa fi Wal-simsiisaa Barattootaa',
      ti: 'ኣካዳሚክ ኣተሓባባሪን መዛመዲ ተምሃሮን',
      so: 'Isku-duwaha Waxbarashada & Meelaynta Ardayda',
      ar: 'المنسق الأكاديمي ومطابق الطلاب',
      fr: 'Coordinateur Académique & Orientation Élèves',
      es: 'Coordinador Académico y Asignación de Estudiantes',
      de: 'Akademischer Koordinator & Schülervermittlung',
      zh: '学术协调员兼学生匹配主管',
      sw: 'Mratibu wa Taaluma & Ulinganishaji wa Wanafunzi'
    },
    finance_officer: {
      en: 'Finance Officer', am: 'የፋይናንስ ኦፊሰር', om: 'Oofisara Faayinaansii', ti: 'ኦፊሰር ፋይናንስ', so: 'Sarkaalka Maaliyadda',
      ar: 'مسؤول المالية', fr: 'Responsable Financier', es: 'Oficial de Finanzas', de: 'Finanzbeauftragter', zh: '财务主管', sw: 'Afisa wa Fedha'
    },
    'finance officer': {
      en: 'Finance Officer', am: 'የፋይናንስ ኦፊሰር', om: 'Oofisara Faayinaansii', ti: 'ኦፊሰር ፋይናንስ', so: 'Sarkaalka Maaliyadda',
      ar: 'مسؤول المالية', fr: 'Responsable Financier', es: 'Oficial de Finanzas', de: 'Finanzbeauftragter', zh: '财务主管', sw: 'Afisa wa Fedha'
    },
    'finance & bank verification officer': {
      en: 'Finance & Bank Verification Officer',
      am: 'የፋይናንስ እና የባንክ ክፍያ ማረጋገጫ ኦፊሰር',
      om: 'Oofisara Faayinaansii fi Mirkaneessa Baankii',
      ti: 'ኦፊሰር ፋይናንስን መረጋገጺ ክፍሊት ባንክን',
      so: 'Sarkaalka Maaliyadda & Xaqiijinta Bangiga',
      ar: 'مسؤول المالية والتحقق من الحسابات البنكية',
      fr: 'Responsable Financier & Vérification Bancaire',
      es: 'Oficial de Finanzas y Verificación Bancaria',
      de: 'Finanz- & Bankverifizierungsbeauftragter',
      zh: '财务与银行凭证核验主管',
      sw: 'Afisa wa Fedha & Uthibitishaji wa Benki'
    },
    counselor: {
      en: 'Academic Counselor', am: 'የአካዳሚክ አማካሪ', om: 'Gorsaa Barnootaa', ti: 'ኣካዳሚክ ኣማኻሪ', so: 'La-taliyaha Waxbarashada',
      ar: 'مستشار أكاديمي', fr: 'Conseiller Pédagogique', es: 'Consejero Académico', de: 'Studienberater', zh: '学术顾问', sw: 'Mshauri wa Taaluma'
    },
    'student & parent academic counselor': {
      en: 'Student & Parent Academic Counselor',
      am: 'የተማሪ እና የወላጅ አካዳሚክ አማካሪ',
      om: 'Gorsaa Barnootaa Barattootaa fi Maatii',
      ti: 'ናይ ተምሃሮን ወለድን ኣካዳሚክ ኣማኻሪ',
      so: 'La-taliyaha Waxbarashada ee Ardayda & Waalidiinta',
      ar: 'المستشار الأكاديمي للطلاب وأولياء الأمور',
      fr: 'Conseiller Pédagogique Élèves & Parents',
      es: 'Consejero Académico de Estudiantes y Padres',
      de: 'Akademischer Berater für Schüler & Eltern',
      zh: '学生与家长学术顾问',
      sw: 'Mshauri wa Kitaaluma wa Wanafunzi na Wazazi'
    },
    operations_manager: {
      en: 'Operations Manager', am: 'የሥራዎች ሥራ አስኪያጅ', om: 'Maneejara Hojiiwwanii', ti: 'ማኔጀር ስርሒታት', so: 'Maareeyaha Hawlgallada',
      ar: 'مدير العمليات', fr: 'Directeur des Opérations', es: 'Gerente de Operaciones', de: 'Betriebsleiter', zh: '运营主管', sw: 'Meneja wa Uendeshaji'
    },
    'operations & job postings manager': {
      en: 'Operations & Job Postings Manager',
      am: 'የሥራ እንቅስቃሴ እና የሥራ ማስታወቂያዎች ሥራ አስኪያጅ',
      om: 'Maneejara Hojiiwwanii fi Beeksisa Hojii',
      ti: 'ማኔጀር ስርሒታትን ምውጻእ ስራሕትን',
      so: 'Maareeyaha Hawlgallada & Shaqo-bixinta',
      ar: 'مدير العمليات وإعلانات الوظائف التعليمية',
      fr: 'Responsable des Opérations & Offres d\'Emploi',
      es: 'Gerente de Operaciones y Ofertas de Tutoría',
      de: 'Betriebs- & Stellenanzeigenleiter',
      zh: '运营与家教职位发布主管',
      sw: 'Meneja wa Uendeshaji na Nafasi za Kazi'
    },
    super_admin: {
      en: 'Super Admin', am: 'ዋና የበላይ አስተዳዳሪ', om: 'Bulchaa Ol\'aanaa', ti: 'ላዕለዋይ ኣመሓዳሪ', so: 'Maamulaha Sare',
      ar: 'المشرف العام', fr: 'Super Admin', es: 'Super Administrador', de: 'Super-Administrator', zh: '超级管理员', sw: 'Msimamizi Mkuu'
    },
    'super administrator': {
      en: 'Super Administrator', am: 'ዋና የበላይ አስተዳዳሪ', om: 'Bulchaa Ol\'aanaa', ti: 'ላዕለዋይ ኣመሓዳሪ', so: 'Maamulaha Sare',
      ar: 'المشرف العام', fr: 'Super Administrateur', es: 'Superadministrador', de: 'Superadministrator', zh: '超级管理员', sw: 'Msimamizi Mkuu'
    },
    'super administrator & founder': {
      en: 'Super Administrator & Founder',
      am: 'ዋና የበላይ አስተዳዳሪ እና መስራች',
      om: 'Bulchaa Ol\'aanaa fi Hundeeffamaa',
      ti: 'ዋና ላዕለዋይ ኣመሓዳርን መስራትን',
      so: 'Maamulaha Sare & Aasaasaha',
      ar: 'المشرف العام والمؤسس الرئيسي',
      fr: 'Super Administrateur & Fondateur',
      es: 'Superadministrador y Fundador',
      de: 'Superadministrator & Gründer',
      zh: '超级管理员兼创始人',
      sw: 'Msimamizi Mkuu na Mwanzilishi'
    },
    'super administrator (full system governance)': {
      en: 'Super Administrator (Full System Governance)',
      am: 'ዋና የበላይ አስተዳዳሪ (ሙሉ የሲስተም ቁጥጥር)',
      om: 'Bulchaa Ol\'aanaa (Bulchiinsa Sirna Guutuu)',
      ti: 'ዋና ላዕለዋይ ኣመሓዳሪ (ምሉእ ምሕደራ ስርዓት)',
      so: 'Maamulaha Sare (Maamulka Guud ee Nidaamka)',
      ar: 'المشرف العام (حوكمة النظام الكاملة)',
      fr: 'Super Administrateur (Gouvernance Complète)',
      es: 'Superadministrador (Gobernanza Total del Sistema)',
      de: 'Superadministrator (Vollständige Systemsteuerung)',
      zh: '超级管理员 (全系统治理权限)',
      sw: 'Msimamizi Mkuu (Utawala Kamili wa Mfumo)'
    }
  };

  if (map[r] && map[r][lang]) {
    return map[r][lang];
  }
  return role;
}

// Localize Ethiopian and international tutoring locations across all supported languages
export function getLocalizedLocation(locationStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!locationStr) return '';
  if (lang === 'en') return locationStr;

  const loc = locationStr.trim();
  const l = lang;

  if (loc.includes('Kazanchis, Addis Ababa')) {
    const map: Record<string, string> = {
      am: 'ካዛንቺስ፣ አዲስ አበባ',
      om: 'Kaazaanchiis, Finfinnee',
      ti: 'ካዛንቺስ፣ ኣዲስ ኣበባ',
      so: 'Kazanchis, Addis Ababa',
      ar: 'كازانتشيس، أديس أبابا',
      fr: 'Kazanchis, Addis-Abeba',
      es: 'Kazanchis, Adís Abeba',
      de: 'Kazanchis, Addis Abeba',
      zh: '卡赞奇斯，亚的斯亚贝巴',
      sw: 'Kazanchis, Addis Ababa',
    };
    return map[l] || loc;
  }

  if (loc.includes('Bole Atlas, Addis Ababa (In-Person)') || loc.includes('Bole Atlas, Addis Ababa')) {
    const hasInPerson = loc.includes('In-Person');
    const map: Record<string, string> = {
      am: hasInPerson ? 'ቦሌ አትላስ፣ አዲስ አበባ (በአካል)' : 'ቦሌ አትላስ፣ አዲስ አበባ',
      om: hasInPerson ? 'Bolee Atlaas, Finfinnee (Qaamaan)' : 'Bolee Atlaas, Finfinnee',
      ti: hasInPerson ? 'ቦሌ ኣትላስ፣ ኣዲስ ኣበባ (ብኣካል)' : 'ቦሌ ኣትላስ፣ ኣዲስ ኣበባ',
      so: hasInPerson ? 'Bole Atlas, Addis Ababa (Qof ahaan)' : 'Bole Atlas, Addis Ababa',
      ar: hasInPerson ? 'بولي أطلس، أديس أبابا (حضورياً)' : 'بولي أطلس، أديس أبابا',
      fr: hasInPerson ? 'Bole Atlas, Addis-Abeba (En présentiel)' : 'Bole Atlas, Addis-Abeba',
      es: hasInPerson ? 'Bole Atlas, Adís Abeba (Presencial)' : 'Bole Atlas, Adís Abeba',
      de: hasInPerson ? 'Bole Atlas, Addis Abeba (Präsenz)' : 'Bole Atlas, Addis Abeba',
      zh: hasInPerson ? '博乐阿特拉斯，亚的斯亚贝巴 (线下)' : '博乐阿特拉斯，亚的斯亚贝巴',
      sw: hasInPerson ? 'Bole Atlas, Addis Ababa (Ana kwa ana)' : 'Bole Atlas, Addis Ababa',
    };
    return map[l] || loc;
  }

  if (loc.includes('CMC Michael, Addis Ababa (In-Person)') || loc.includes('CMC Michael, Addis Ababa')) {
    const hasInPerson = loc.includes('In-Person');
    const map: Record<string, string> = {
      am: hasInPerson ? 'ሲኤምሲ ሚካኤል፣ አዲስ አበባ (በአካል)' : 'ሲኤምሲ ሚካኤል፣ አዲስ አበባ',
      om: hasInPerson ? 'CMC Mikaa\'eel, Finfinnee (Qaamaan)' : 'CMC Mikaa\'eel, Finfinnee',
      ti: hasInPerson ? 'ሲኤምሲ ሚካኤል፣ ኣዲስ ኣበባ (ብኣካል)' : 'ሲኤምሲ ሚካኤል፣ ኣዲስ ኣበባ',
      so: hasInPerson ? 'CMC Michael, Addis Ababa (Qof ahaan)' : 'CMC Michael, Addis Ababa',
      ar: hasInPerson ? 'سي إم سي ميكائيل، أديس أبابا (حضورياً)' : 'سي إم سي ميكائيل، أديس أبابا',
      fr: hasInPerson ? 'CMC Michael, Addis-Abeba (En présentiel)' : 'CMC Michael, Addis-Abeba',
      es: hasInPerson ? 'CMC Michael, Adís Abeba (Presencial)' : 'CMC Michael, Adís Abeba',
      de: hasInPerson ? 'CMC Michael, Addis Abeba (Präsenz)' : 'CMC Michael, Addis Abeba',
      zh: hasInPerson ? 'CMC米迦勒，亚的斯亚贝巴 (线下)' : 'CMC米迦勒，亚的斯亚贝巴',
      sw: hasInPerson ? 'CMC Michael, Addis Ababa (Ana kwa ana)' : 'CMC Michael, Addis Ababa',
    };
    return map[l] || loc;
  }

  if (loc.includes('Sarbet / Old Airport (In-Person or Hybrid)') || loc.includes('Sarbet / Old Airport')) {
    const hasHybrid = loc.includes('Hybrid');
    const map: Record<string, string> = {
      am: hasHybrid ? 'ሳርቤት / ብሉይ አውሮፕላን ማረፊያ (በአካል ወይም ድብልቅ)' : 'ሳርቤት / ብሉይ አውሮፕላን ማረፊያ',
      om: hasHybrid ? 'Saarbeet / Buufata Xiyyara Moofaa (Qaamaan ykn Makuu)' : 'Saarbeet / Buufata Xiyyara Moofaa',
      ti: hasHybrid ? 'ሳርቤት / ብሉይ መዕረፍ ነፈርቲ (ብኣካል ወይ ድቡልቕ)' : 'ሳርቤት / ብሉይ መዕረፍ ነፈርቲ',
      so: hasHybrid ? 'Sarbet / Garoonka Diyaaradaha Hore (Qof ahaan ama Isku-dhafan)' : 'Sarbet / Garoonka Diyaaradaha Hore',
      ar: hasHybrid ? 'ساربيت / المطار القديم (حضورياً أو مدمج)' : 'ساربيت / المطار القديم',
      fr: hasHybrid ? 'Sarbet / Ancien Aéroport (Présentiel ou Hybride)' : 'Sarbet / Ancien Aéroport',
      es: hasHybrid ? 'Sarbet / Antiguo Aeropuerto (Presencial o Híbrido)' : 'Sarbet / Antiguo Aeropuerto',
      de: hasHybrid ? 'Sarbet / Alter Flughafen (Präsenz oder Hybrid)' : 'Sarbet / Alter Flughafen',
      zh: hasHybrid ? '萨尔贝特 / 老机场 (线下或线上混合)' : '萨尔贝特 / 老机场',
      sw: hasHybrid ? 'Sarbet / Uwanja wa Ndege wa Zamani (Ana kwa ana au Mseto)' : 'Sarbet / Uwanja wa Ndege wa Zamani',
    };
    return map[l] || loc;
  }

  if (loc.includes('Addis Ababa, Ethiopia')) {
    const map: Record<string, string> = {
      am: 'አዲስ አበባ፣ ኢትዮጵያ',
      om: 'Finfinnee, Itoophiyaa',
      ti: 'ኣዲስ ኣበባ፣ ኢትዮጵያ',
      so: 'Addis Ababa, Itoobiya',
      ar: 'أديس أبابا، إثيوبيا',
      fr: 'Addis-Abeba, Éthiopie',
      es: 'Adís Abeba, Etiopía',
      de: 'Addis Abeba, Äthiopien',
      zh: '亚的斯亚贝巴，埃塞俄比亚',
      sw: 'Addis Ababa, Ethiopia',
    };
    return map[l] || loc;
  }

  if (loc.includes('Addis Ababa')) {
    const map: Record<string, string> = {
      am: 'አዲስ አበባ',
      om: 'Finfinnee',
      ti: 'ኣዲስ ኣበባ',
      so: 'Addis Ababa',
      ar: 'أديس أبابا',
      fr: 'Addis-Abeba',
      es: 'Adís Abeba',
      de: 'Addis Abeba',
      zh: '亚的斯亚贝巴',
      sw: 'Addis Ababa',
    };
    return loc.replace('Addis Ababa', map[l] || 'Addis Ababa');
  }

  return loc;
}

// Localize tutoring subjects across all supported languages
export function getLocalizedSubject(subjectStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!subjectStr) return '';
  if (lang === 'en') return subjectStr;

  const s = subjectStr.trim();
  const l = lang;

  if (s.includes('Mathematics & Physics') || s.includes('Math & Physics')) {
    const map: Record<string, string> = {
      am: 'ሂሳብ እና ፊዚክስ',
      om: 'Herrega fi Fiiziksii',
      ti: 'ሒሳብን ፊዚክስን',
      so: 'Xisaab & Fiisigis',
      ar: 'الرياضيات والفيزياء',
      fr: 'Mathématiques et Physique',
      es: 'Matemáticas y Física',
      de: 'Mathematik & Physik',
      zh: '数学与物理',
      sw: 'Hisabati na Fizikia',
    };
    return map[l] || s;
  }

  if (s.includes('Physics & Chemistry')) {
    const map: Record<string, string> = {
      am: 'ፊዚክስ እና ኬሚስትሪ',
      om: 'Fiiziksii fi Keemistirii',
      ti: 'ፊዚክስን ኬሚስትሪን',
      so: 'Fiisigis & Kimistari',
      ar: 'الفيزياء والكيمياء',
      fr: 'Physique et Chimie',
      es: 'Física y Química',
      de: 'Physik & Chemie',
      zh: '物理与化学',
      sw: 'Fizikia na Kemia',
    };
    return map[l] || s;
  }

  if (s.includes('Elementary Mathematics & Amharic Reading') || s.includes('Math & Amharic Literacy') || s.includes('Math & Amharic Reading')) {
    const map: Record<string, string> = {
      am: 'የመጀመሪያ ደረጃ ሂሳብ እና አማርኛ ማንበብ/መጻፍ',
      om: 'Herrega Sadarkaa Tokkoffaa fi Dubbisa Afaan Amaaraa',
      ti: 'ናይ ቀዳማይ ብርኪ ሒሳብን ንባብ ኣምሓርኛን',
      so: 'Xisaabta Dugsiga Hoose & Akhriska Amxaariga',
      ar: 'الرياضيات الابتدائية وقراءة اللغة الأمهرية',
      fr: 'Mathématiques Élémentaires et Lecture Amharique',
      es: 'Matemáticas Primarias y Lectura en Amárico',
      de: 'Grundschulmathematik & Amharisch-Lesen',
      zh: '小学数学与阿姆哈拉语阅读',
      sw: 'Hisabati ya Msingi na Kusoma Kiamhari',
    };
    return map[l] || s;
  }

  if (s.includes('Cambridge IGCSE Extended Mathematics & Physics')) {
    const map: Record<string, string> = {
      am: 'ካምብሪጅ IGCSE የተራዘመ ሂሳብ እና ፊዚክስ',
      om: 'Kaambiriij IGCSE Herrega Bal\'aa fi Fiiziksii',
      ti: 'ካምብሪጅ IGCSE ዝተዘርግሐ ሒሳብን ፊዚክስን',
      so: 'Cambridge IGCSE Xisaab & Fiisigis Horumarsan',
      ar: 'كامبريدج IGCSE الرياضيات الموسعة والفيزياء',
      fr: 'Cambridge IGCSE Mathématiques Avancées et Physique',
      es: 'Cambridge IGCSE Matemáticas Avanzadas y Física',
      de: 'Cambridge IGCSE Erweiterte Mathematik & Physik',
      zh: '剑桥IGCSE高级拓展数学与物理',
      sw: 'Cambridge IGCSE Hisabati Iliyopanuliwa na Fizikia',
    };
    return map[l] || s;
  }

  if (s.includes('Grade 8 Ministry Exam Math & General Science')) {
    const map: Record<string, string> = {
      am: 'የ8ኛ ክፍል ሚኒስቴር ፈተና ሂሳብ እና አጠቃላይ ሳይንስ',
      om: 'Qormaata Ministeeraa Kutaa 8ffaa Herrega fi Saayinsii Waligalaa',
      ti: 'ናይ 8ይ ክፍሊ ፈተና ሚኒስቴር ሒሳብን ሓፈሻዊ ሳይንስን',
      so: 'Imtixaanka Wasaaradda Fasalka 8aad Xisaab & Sayniska Guud',
      ar: 'امتحان الوزارة للصف الثامن في الرياضيات والعلوم العامة',
      fr: 'Examen Ministériel 8e Année Mathématiques et Sciences Générales',
      es: 'Examen Ministerial de 8.° Grado: Matemáticas y Ciencias Generales',
      de: 'Ministeriumsprüfung 8. Klasse Mathematik & Allgemeine Naturwissenschaften',
      zh: '八年级统考升学数学与综合科学',
      sw: 'Mtihani wa Wizara wa Kidato cha 8 Hisabati na Sayansi ya Jumla',
    };
    return map[l] || s;
  }

  if (s.includes('English & IELTS')) {
    const map: Record<string, string> = {
      am: 'እንግሊዝኛ እና IELTS',
      om: 'Afaan Ingilizii fi IELTS',
      ti: 'ቋንቋ እንግሊዝን IELTSን',
      so: 'Ingiriisi & IELTS',
      ar: 'اللغة الإنجليزية و IELTS',
      fr: 'Anglais & IELTS',
      es: 'Inglés e IELTS',
      de: 'Englisch & IELTS',
      zh: '英语与雅思 (IELTS)',
      sw: 'Kiingereza na IELTS',
    };
    return map[l] || s;
  }

  // Generic subject replacements
  const words: Record<string, Record<string, string>> = {
    Mathematics: { am: 'ሂሳብ', om: 'Herrega', ti: 'ሒሳብ', so: 'Xisaab', ar: 'الرياضيات', fr: 'Mathématiques', es: 'Matemáticas', de: 'Mathematik', zh: '数学', sw: 'Hisabati' },
    Physics: { am: 'ፊዚክስ', om: 'Fiiziksii', ti: 'ፊዚክስ', so: 'Fiisigis', ar: 'الفيزياء', fr: 'Physique', es: 'Física', de: 'Physik', zh: '物理', sw: 'Fizikia' },
    Chemistry: { am: 'ኬሚስትሪ', om: 'Keemistirii', ti: 'ኬሚስትሪ', so: 'Kimistari', ar: 'الكيمياء', fr: 'Chimie', es: 'Química', de: 'Chemie', zh: '化学', sw: 'Kemia' },
    Biology: { am: 'ባዮሎጂ', om: 'Baayoloojii', ti: 'ባዮሎጂ', so: 'Bayoloji', ar: 'الأحياء', fr: 'Biologie', es: 'Biología', de: 'Biologie', zh: '生物', sw: 'Biolojia' }
  };

  let res = s;
  Object.keys(words).forEach(k => {
    if (res.includes(k) && words[k][l]) {
      res = res.replace(new RegExp(k, 'g'), words[k][l]);
    }
  });

  return res;
}

// Localize tutoring schedules, days, and times
export function getLocalizedSchedule(schedStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!schedStr) return '';
  if (lang === 'en') return schedStr;

  const sch = schedStr.trim();
  const l = lang;

  if (sch.includes('Mon, Wed, Fri afternoons') || sch.includes('Mon, Wed, Fri • 4:30 PM - 6:30 PM')) {
    const map: Record<string, string> = {
      am: 'ሰኞ፣ ረቡዕ፣ አርብ • ከቀኑ 10:30 - 12:30 (ከሰዓት)',
      om: 'Wixata, Roobii, Jimmata waaree booda (10:30 - 12:30)',
      ti: 'ሰኑይ፣ ረቡዕ፣ ዓርቢ ድሕሪ ቐትሪ (10:30 - 12:30)',
      so: 'Isniin, Arbaco, Jimco galabkii (4:30 PM - 6:30 PM)',
      ar: 'الإثنين، الأربعاء، الجمعة بعد الظهر (4:30 م - 6:30 م)',
      fr: 'Lun, Mer, Ven après-midi (16h30 - 18h30)',
      es: 'Lun, Mié, Vie por la tarde (4:30 PM - 6:30 PM)',
      de: 'Mo, Mi, Fr nachmittags (16:30 - 18:30 Uhr)',
      zh: '周一、周三、周五 下午 (4:30 - 6:30)',
      sw: 'Jumatatu, Jumatano, Ijumaa mchana (Saa 10:30 - 12:30)',
    };
    return map[l] || sch;
  }

  if (sch.includes('Monday & Thursday afternoons')) {
    const map: Record<string, string> = {
      am: 'ሰኞ እና ሐሙስ ከሰዓት',
      om: 'Wixata fi Kamisa waaree booda',
      ti: 'ሰኑይን ሓሙስን ድሕሪ ቐትሪ',
      so: 'Isniin & Khamiis galabkii',
      ar: 'الإثنين والخميس بعد الظهر',
      fr: 'Lundi et Jeudi après-midi',
      es: 'Lunes y Jueves por la tarde',
      de: 'Montag & Donnerstag nachmittags',
      zh: '周一和周四 下午',
      sw: 'Jumatatu na Alhamisi mchana',
    };
    return map[l] || sch;
  }

  if (sch.includes('Saturday & Sunday mornings')) {
    const map: Record<string, string> = {
      am: 'ቅዳሜ እና እሁድ ጥዋት',
      om: 'Sanbata fi Dilbata ganama',
      ti: 'ቀዳምን ሰንበትን ንግሆ',
      so: 'Sabti & Axad subaxdii',
      ar: 'السبت والأحد صباحاً',
      fr: 'Samedi et Dimanche matin',
      es: 'Sábado y Domingo por la mañana',
      de: 'Samstag & Sonntag vormittags',
      zh: '周六和周日 上午',
      sw: 'Jumamosi na Jumapili asubuhi',
    };
    return map[l] || sch;
  }

  if (sch.includes('Tuesday, Thursday, Saturday')) {
    const map: Record<string, string> = {
      am: 'ማክሰኞ፣ ሐሙስ፣ ቅዳሜ',
      om: 'Kibxata, Kamisa, Sanbata',
      ti: 'ሰሉስ፣ ሓሙስ፣ ቀዳም',
      so: 'Talaado, Khamiis, Sabti',
      ar: 'الثلاثاء والخميس والسبت',
      fr: 'Mardi, Jeudi, Samedi',
      es: 'Martes, Jueves, Sábado',
      de: 'Dienstag, Donnerstag, Samstag',
      zh: '周二、周四、周六',
      sw: 'Jumanne, Alhamisi, Jumamosi',
    };
    return map[l] || sch;
  }

  return sch;
}

// Localize educational grades
export function getLocalizedGrade(gradeStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!gradeStr) return '';
  if (lang === 'en') return gradeStr;

  const g = gradeStr.trim();
  const l = lang;

  if (g.includes('Grade 12 (Natural Science)') || g.includes('Grade 12')) {
    const hasNatural = g.includes('Natural');
    const map: Record<string, string> = {
      am: hasNatural ? '12ኛ ክፍል (የተፈጥሮ ሳይንስ)' : '12ኛ ክፍል',
      om: hasNatural ? 'Kutaa 12ffaa (Saayinsii Uumamaa)' : 'Kutaa 12ffaa',
      ti: hasNatural ? '12ይ ክፍሊ (ተፈጥሮ ሳይንስ)' : '12ይ ክፍሊ',
      so: hasNatural ? 'Fasalka 12aad (Sayniska Dabiiciga ah)' : 'Fasalka 12aad',
      ar: hasNatural ? 'الصف 12 (العلوم الطبيعية)' : 'الصف 12',
      fr: hasNatural ? '12e Année (Sciences Naturelles)' : '12e Année',
      es: hasNatural ? '12.° Grado (Ciencias Naturales)' : '12.° Grado',
      de: hasNatural ? '12. Klasse (Naturwissenschaften)' : '12. Klasse',
      zh: hasNatural ? '高三/12年级 (理科/自然科学)' : '高三/12年级',
      sw: hasNatural ? 'Kidato cha 12 (Sayansi Asilia)' : 'Kidato cha 12',
    };
    return map[l] || g;
  }

  if (g.includes('Grade 8 (Regional Ministry Exam)') || g.includes('Grade 8')) {
    const hasRegional = g.includes('Regional') || g.includes('Ministry');
    const map: Record<string, string> = {
      am: hasRegional ? '8ኛ ክፍል (የክልል ሚኒስቴር ፈተና)' : '8ኛ ክፍል',
      om: hasRegional ? 'Kutaa 8ffaa (Qormaata Naannoo)' : 'Kutaa 8ffaa',
      ti: hasRegional ? '8ይ ክፍሊ (ፈተና ክልል)' : '8ይ ክፍሊ',
      so: hasRegional ? 'Fasalka 8aad (Imtixaanka Gobolka)' : 'Fasalka 8aad',
      ar: hasRegional ? 'الصف 8 (امتحان الوزارة الإقليمي)' : 'الصف 8',
      fr: hasRegional ? '8e Année (Examen Régional)' : '8e Année',
      es: hasRegional ? '8.° Grado (Examen Ministerial Regional)' : '8.° Grado',
      de: hasRegional ? '8. Klasse (Regionale Ministeriumsprüfung)' : '8. Klasse',
      zh: hasRegional ? '初二/8年级 (区域统考)' : '初二/8年级',
      sw: hasRegional ? 'Kidato cha 8 (Mtihani wa Mkoa)' : 'Kidato cha 8',
    };
    return map[l] || g;
  }

  if (g.includes('Grade 4')) {
    const map: Record<string, string> = {
      am: '4ኛ ክፍል', om: 'Kutaa 4ffaa', ti: '4ይ ክፍሊ', so: 'Fasalka 4aad',
      ar: 'الصف 4', fr: '4e Année', es: '4.° Grado', de: '4. Klasse', zh: '小学四年级', sw: 'Kidato cha 4'
    };
    return map[l] || g;
  }

  if (g.includes('IGCSE')) {
    const map: Record<string, string> = {
      am: 'IGCSE (ዓለም አቀፍ ሥርዓተ ትምህርት)',
      om: 'IGCSE (Sirna Barnootaa Idil-addunyaa)',
      ti: 'IGCSE (ዓለምለኸ ስርዓተ ትምህርቲ)',
      so: 'IGCSE (Manhajka Caalamiga ah)',
      ar: 'IGCSE (المنهج الدولي)',
      fr: 'IGCSE (Programme International)',
      es: 'IGCSE (Currículo Internacional)',
      de: 'IGCSE (Internationales Curriculum)',
      zh: 'IGCSE (国际课程体系)',
      sw: 'IGCSE (Mtaala wa Kimataifa)'
    };
    return map[l] || g;
  }

  if (g.includes('KG') || g.toLowerCase().includes('early childhood') || g.toLowerCase().includes('kindergarten')) {
    const map: Record<string, string> = {
      am: 'KG / ቅድመ መደበኛ (ዕድሜ 3–6)',
      om: 'KG / Barnoota Daa\'immanii (Umrii 3–6)',
      ti: 'KG / ቅድመ ስሩዕ ትምህርቲ (ዕድመ 3–6)',
      so: 'KG / Barbaarinta Carruurta (Da\'da 3–6)',
      ar: 'رياض الأطفال / الطفولة المبكرة (3–6 سنوات)',
      fr: 'Maternelle / Petite Enfance (3–6 ans)',
      es: 'Jardín de Infantes / Primera Infancia (3–6 años)',
      de: 'Kindergarten / Vorschule (3–6 Jahre)',
      zh: '幼儿园 / 早期启蒙 (3–6岁)',
      sw: 'Chekechea / Elimu ya Awali (Miaka 3–6)',
    };
    return map[l] || g;
  }

  if (g.toLowerCase().includes('university') || g.toLowerCase().includes('college')) {
    const map: Record<string, string> = {
      am: 'ዩኒቨርሲቲ / ኮሌጅ',
      om: 'Yuunivarsiitii / Kolleejjii',
      ti: 'ዩኒቨርሲቲ / ኮሌጅ',
      so: 'Jaamacad / Kulliyad',
      ar: 'المرحلة الجامعية / الكلية',
      fr: 'Université / Enseignement Supérieur',
      es: 'Universidad / Educación Superior',
      de: 'Universität / Hochschule',
      zh: '大学 / 高等教育阶段',
      sw: 'Chuo Kikuu / Chuo',
    };
    return map[l] || g;
  }

  // Generic Grade N replacement (e.g., Grade 1 - Grade 12, Grades 1-4, Grades 9-12)
  const gradeRangeMatch = g.match(/Grades?\s+(\d+\s*[–-]\s*\d+)(.*)$/i);
  if (gradeRangeMatch) {
    const range = gradeRangeMatch[1];
    const suffix = gradeRangeMatch[2] || '';
    const map: Record<string, string> = {
      am: `ከ${range}ኛ ክፍል${suffix}`,
      om: `Kutaa ${range}${suffix}`,
      ti: `ካብ ${range}ይ ክፍሊ${suffix}`,
      so: `Fasallada ${range}${suffix}`,
      ar: `الصفوف ${range}${suffix}`,
      fr: `Classes ${range}${suffix}`,
      es: `Grados ${range}${suffix}`,
      de: `Klassen ${range}${suffix}`,
      zh: `${range}年级${suffix}`,
      sw: `Madarasa ya ${range}${suffix}`,
    };
    return map[l] || g;
  }

  const gradeMatch = g.match(/^Grade\s+(\d+)(.*)$/i);
  if (gradeMatch) {
    const num = gradeMatch[1];
    const suffix = gradeMatch[2] || '';
    const map: Record<string, string> = {
      am: `${num}ኛ ክፍል${suffix}`,
      om: `Kutaa ${num}ffaa${suffix}`,
      ti: `${num}ይ ክፍሊ${suffix}`,
      so: `Fasalka ${num}aad${suffix}`,
      ar: `الصف ${num}${suffix}`,
      fr: `${num}e Année${suffix}`,
      es: `Grado ${num}${suffix}`,
      de: `Klasse ${num}${suffix}`,
      zh: `${num}年级${suffix}`,
      sw: `Kidato cha ${num}${suffix}`,
    };
    return map[l] || g;
  }

  return g;
}

// Localize curriculum badges and filter options across all supported languages
export function getLocalizedCurriculum(curriculumStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!curriculumStr) return '';
  if (lang === 'en') return curriculumStr;

  const c = curriculumStr.trim();
  const cl = c.toLowerCase();
  const l = lang;

  if (
    cl.includes('ethiopian national') ||
    cl.includes('national ethiopian') ||
    cl.includes('ethiopian curriculum') ||
    c === 'Ethiopian National' ||
    c === 'National Curriculum'
  ) {
    const map: Record<string, string> = {
      am: 'የኢትዮጵያ ብሔራዊ ሥርዓተ-ትምህርት',
      om: 'Sirna Barnootaa Biyyoolessaa Itoophiyaa',
      ti: 'ሃገራዊ ስርዓተ-ትምህርቲ ኢትዮጵያ',
      so: 'Manhajka Qaranka Itoobiya',
      ar: 'المنهج الوطني الإثيوبي',
      fr: 'Programme National Éthiopien',
      es: 'Currículo Nacional Etíope',
      de: 'Äthiopischer Nationaler Lehrplan',
      zh: '埃塞俄比亚国家课程体系',
      sw: 'Mtaala wa Kitaifa wa Ethiopia',
    };
    return map[l] || c;
  }

  if (cl.includes('cambridge') || cl.includes('igcse')) {
    const map: Record<string, string> = {
      am: 'ካምብሪጅ IGCSE / A-Level (ዓለም አቀፍ)',
      om: 'Kaambiriij IGCSE / A-Level (Idil-addunyaa)',
      ti: 'ካምብሪጅ IGCSE / A-Level (ዓለምለኻዊ)',
      so: 'Cambridge IGCSE / A-Level (Caalami)',
      ar: 'منهج كامبريدج الدولي (IGCSE / A-Level)',
      fr: 'Programme International Cambridge (IGCSE / A-Level)',
      es: 'Currículo Internacional Cambridge (IGCSE / A-Level)',
      de: 'Cambridge International (IGCSE / A-Level)',
      zh: '剑桥国际课程 (Cambridge IGCSE / A-Level)',
      sw: 'Mtaala wa Kimataifa wa Cambridge (IGCSE / A-Level)',
    };
    return map[l] || c;
  }

  if (cl.includes('edexcel') || cl.includes('pearson')) {
    const map: Record<string, string> = {
      am: 'ፒርሰን ኤድኤክሴል (Pearson Edexcel IGCSE / IAL)',
      om: 'Piirsan Edexcel (Sirna Barnootaa UK)',
      ti: 'ፒርሰን ኤድኤክሴል (Pearson Edexcel IGCSE / IAL)',
      so: 'Manhajka Caalamiga ah ee Pearson Edexcel',
      ar: 'منهج بيرسون إدكسل الدولي (Pearson Edexcel)',
      fr: 'Programme International Pearson Edexcel (UK)',
      es: 'Currículo Internacional Pearson Edexcel (UK)',
      de: 'Pearson Edexcel Internationales Curriculum',
      zh: '培生爱德思国际课程 (Pearson Edexcel)',
      sw: 'Mtaala wa Kimataifa wa Pearson Edexcel',
    };
    return map[l] || c;
  }

  if (cl.includes('oxfordaqa') || cl.includes('oxford aqa')) {
    const map: Record<string, string> = {
      am: 'ኦክስፎርድ AQA ዓለም አቀፍ ሥርዓተ-ትምህርት',
      om: 'Sirna Barnootaa Idil-addunyaa OxfordAQA',
      ti: 'ኦክስፎርድ AQA ዓለምለኻዊ ስርዓተ-ትምህርቲ',
      so: 'Manhajka Caalamiga ah ee OxfordAQA',
      ar: 'منهج أوكسفورد الدولي (OxfordAQA)',
      fr: 'Programme International OxfordAQA',
      es: 'Currículo Internacional OxfordAQA',
      de: 'OxfordAQA Internationales Curriculum',
      zh: '牛津 AQA 国际课程 (OxfordAQA)',
      sw: 'Mtaala wa Kimataifa wa OxfordAQA',
    };
    return map[l] || c;
  }

  if (cl.includes('international baccalaureate') || c === 'IB' || cl.includes('(ib)') || cl.startsWith('ib ')) {
    const map: Record<string, string> = {
      am: 'ዓለም አቀፍ ባካሎሬት (IB ሥርዓተ-ትምህርት)',
      om: 'Baakaalooriyaatii Idil-addunyaa (IB)',
      ti: 'ዓለምለኻዊ ባካሎሬት (IB ስርዓተ-ትምህርቲ)',
      so: 'Manhajka Caalamiga ah ee IB',
      ar: 'البكالوريا الدولية (IB)',
      fr: 'Baccalauréat International (IB)',
      es: 'Bachillerato Internacional (IB)',
      de: 'International Baccalaureate (IB)',
      zh: 'IB 国际文凭课程体系',
      sw: 'Stashahada ya Kimataifa (IB)',
    };
    return map[l] || c;
  }

  if (cl.includes('american') || cl.includes('ap / sat') || cl.includes('common core') || cl === 'sat') {
    const map: Record<string, string> = {
      am: 'የአሜሪካ ሥርዓተ-ትምህርት (Common Core / AP / SAT)',
      om: 'Sirna Barnootaa Ameerikaa (AP / SAT)',
      ti: 'ናይ ኣሜሪካ ስርዓተ-ትምህርቲ (AP / SAT)',
      so: 'Manhajka Mareykanka (AP / SAT)',
      ar: 'المنهج الأمريكي الدولي (Common Core / AP / SAT)',
      fr: 'Programme Américain (Common Core / AP / SAT)',
      es: 'Currículo Estadounidense (Common Core / AP / SAT)',
      de: 'Amerikanischer Lehrplan (AP / SAT)',
      zh: '美国国际课程体系 (Common Core / AP / SAT)',
      sw: 'Mtaala wa Kimarekani (AP / SAT)',
    };
    return map[l] || c;
  }

  if (cl.includes('french') || cl.includes('aefe') || cl.includes('baccalauréat français')) {
    const map: Record<string, string> = {
      am: 'የፈረንሳይ ዓለም አቀፍ ሥርዓተ-ትምህርት (AEFE / Bac)',
      om: 'Sirna Barnootaa Faransaayii (AEFE)',
      ti: 'ናይ ፈረንሳይ ዓለምለኻዊ ስርዓተ-ትምህርቲ (AEFE)',
      so: 'Manhajka Faransiiska (AEFE)',
      ar: 'المنهج الفرنسي الدولي (AEFE / البكالوريا الفرنسية)',
      fr: 'Programme Français International (Réseau AEFE / Bac)',
      es: 'Currículo Internacional Francés (AEFE)',
      de: 'Französischer Internationaler Lehrplan (AEFE)',
      zh: '法国国际课程体系 (AEFE / 法国高中文凭)',
      sw: 'Mtaala wa Kimataifa wa Kifaransa (AEFE)',
    };
    return map[l] || c;
  }

  if (cl.includes('german') || cl.includes('abitur') || cl.includes('das / zfa')) {
    const map: Record<string, string> = {
      am: 'የጀርመን ዓለም አቀፍ ሥርዓተ-ትምህርት (Abitur / DAS)',
      om: 'Sirna Barnootaa Jarmanii (Abitur)',
      ti: 'ናይ ጀርመን ዓለምለኻዊ ስርዓተ-ትምህርቲ (Abitur)',
      so: 'Manhajka Jarmalka (Abitur)',
      ar: 'المنهج الألماني الدولي (Abitur / DAS)',
      fr: 'Programme Allemand International (Abitur)',
      es: 'Currículo Internacional Alemán (Abitur)',
      de: 'Deutsches Internationales Abitur (DAS / ZfA)',
      zh: '德国国际课程体系 (Abitur / DAS)',
      sw: 'Mtaala wa Kimataifa wa Kijerumani (Abitur)',
    };
    return map[l] || c;
  }

  if (cl.includes('canadian') || cl.includes('ossd')) {
    const map: Record<string, string> = {
      am: 'የካናዳ ዓለም አቀፍ ሥርዓተ-ትምህርት (OSSD)',
      om: 'Sirna Barnootaa Kaanaadaa (OSSD)',
      ti: 'ናይ ካናዳ ዓለምለኻዊ ስርዓተ-ትምህርቲ (OSSD)',
      so: 'Manhajka Kanada (OSSD)',
      ar: 'المنهج الكندي الدولي (OSSD)',
      fr: 'Programme Canadien International (OSSD)',
      es: 'Currículo Internacional Canadiense (OSSD)',
      de: 'Kanadisches Internationales Programm (OSSD)',
      zh: '加拿大国际课程体系 (OSSD)',
      sw: 'Mtaala wa Kimataifa wa Kanada (OSSD)',
    };
    return map[l] || c;
  }

  if (cl.includes('indian') || cl.includes('cbse') || cl.includes('icse')) {
    const map: Record<string, string> = {
      am: 'የህንድ ዓለም አቀፍ ሥርዓተ-ትምህርት (CBSE / ICSE)',
      om: 'Sirna Barnootaa Hindii (CBSE / ICSE)',
      ti: 'ናይ ህንዲ ዓለምለኻዊ ስርዓተ-ትምህርቲ (CBSE / ICSE)',
      so: 'Manhajka Hindiya (CBSE / ICSE)',
      ar: 'المنهج الهندي الدولي (CBSE / ICSE)',
      fr: 'Programme Indien International (CBSE / ICSE)',
      es: 'Currículo Internacional Indio (CBSE / ICSE)',
      de: 'Indisches Internationales Curriculum (CBSE / ICSE)',
      zh: '印度国际课程体系 (CBSE / ICSE)',
      sw: 'Mtaala wa Kimataifa wa Kihindi (CBSE / ICSE)',
    };
    return map[l] || c;
  }

  return c;
}


// Localize pricing rates
export function getLocalizedRate(rateStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!rateStr) return '';
  if (lang === 'en') return rateStr;

  const l = lang;
  let out = rateStr;

  const perHourMap: Record<string, string> = {
    am: 'ብር / በሰዓት',
    om: 'ETB / sa\'aatiitti',
    ti: 'ብር / ኣብ ሰዓት',
    so: 'ETB / saacaddii',
    ar: 'بر إثيوبي / ساعة',
    fr: 'ETB / heure',
    es: 'ETB / hora',
    de: 'ETB / Stunde',
    zh: '比尔 / 小时',
    sw: 'ETB / saa',
  };

  const perMonthMap: Record<string, string> = {
    am: 'ሰዓት/በወር',
    om: 'sa\'aatii/ji\'atti',
    ti: 'ሰዓታት/ኣብ ወርሒ',
    so: 'saacadood/bishiiba',
    ar: 'ساعة/شهرياً',
    fr: 'h/mois',
    es: 'hrs/mes',
    de: 'Std./Monat',
    zh: '小时/月',
    sw: 'saa/mwezi',
  };

  const daysWeekMap: Record<string, string> = {
    am: 'ቀናት/በሳምንት',
    om: 'guyyoota/torbaanitti',
    ti: 'መዓልትታት/ኣብ ሰሙን',
    so: 'maalmood/todbaadkii',
    ar: 'أيام/أسبوعياً',
    fr: 'jours/semaine',
    es: 'días/semana',
    de: 'Tage/Woche',
    zh: '天/周',
    sw: 'siku/wiki',
  };

  const hrsDayMap: Record<string, string> = {
    am: 'ሰዓት/በቀን',
    om: 'sa\'aatii/guyyaatti',
    ti: 'ሰዓት/ኣብ መዓልቲ',
    so: 'saacadood/maalintii',
    ar: 'ساعة/يومياً',
    fr: 'heures/jour',
    es: 'hrs/día',
    de: 'Std./Tag',
    zh: '小时/天',
    sw: 'saa/siku',
  };

  if (perHourMap[l]) {
    out = out.replace(/ETB\s*\/\s*hour/g, perHourMap[l]);
  }
  if (perMonthMap[l]) {
    out = out.replace(/hrs\/month/g, perMonthMap[l]).replace(/hours\/month/g, perMonthMap[l]);
  }
  if (daysWeekMap[l]) {
    out = out.replace(/days\/week/g, daysWeekMap[l]);
  }
  if (hrsDayMap[l]) {
    out = out.replace(/hrs\/day/g, hrsDayMap[l]);
  }

  return out;
}

// Localize Calendar Dates and Month-Year strings across all supported languages
export function getLocalizedDate(dateStr: string, lang: SupportedLanguage | string = 'en'): string {
  if (!dateStr) return '';
  if (lang === 'en') return dateStr;

  const monthsMap: Record<string, Record<string, string>> = {
    January: { am: 'ጃንዋሪ', om: 'Amajjii', ti: 'ጥሪ', so: 'Janaayo', ar: 'يناير', fr: 'Janvier', es: 'Enero', de: 'Januar', zh: '1月', sw: 'Januari' },
    February: { am: 'ፌብሩዋሪ', om: 'Guraandhala', ti: 'ለካቲት', so: 'Febraayo', ar: 'فبراير', fr: 'Février', es: 'Febrero', de: 'Februar', zh: '2月', sw: 'Februari' },
    March: { am: 'ማርች', om: 'Bitooteessa', ti: 'መጋቢት', so: 'Maarso', ar: 'مارس', fr: 'Mars', es: 'Marzo', de: 'März', zh: '3月', sw: 'Machi' },
    April: { am: 'ኤፕሪል', om: 'Ebla', ti: 'ሚያዝያ', so: 'Abriil', ar: 'أبريل', fr: 'Avril', es: 'Abril', de: 'April', zh: '4月', sw: 'Aprili' },
    May: { am: 'ሜይ', om: 'Caamsaa', ti: 'ግንቦት', so: 'Maajo', ar: 'مايو', fr: 'Mai', es: 'Mayo', de: 'Mai', zh: '5月', sw: 'Mei' },
    June: { am: 'ጁን', om: 'Waxabajjii', ti: 'ሰነ', so: 'Juun', ar: 'يونيو', fr: 'Juin', es: 'Junio', de: 'Juni', zh: '6月', sw: 'Juni' },
    July: { am: 'ጁላይ', om: 'Adoolessa', ti: 'ሓምለ', so: 'Luuliyo', ar: 'يوليو', fr: 'Juillet', es: 'Julio', de: 'Juli', zh: '7月', sw: 'Julai' },
    August: { am: 'ኦገስት', om: 'Hagayya', ti: 'ነሓሰ', so: 'Ogowst', ar: 'أغسطس', fr: 'Août', es: 'Agosto', de: 'August', zh: '8月', sw: 'Agosti' },
    September: { am: 'ሴፕቴምበር', om: 'Fulbaana', ti: 'መስከረም', so: 'Sebteembar', ar: 'سبتمبر', fr: 'Septembre', es: 'Septiembre', de: 'September', zh: '9月', sw: 'Septemba' },
    October: { am: 'ኦክቶበር', om: 'Onkololeessa', ti: 'ጥቅምቲ', so: 'Oktoobar', ar: 'أكتوبر', fr: 'Octobre', es: 'Octubre', de: 'Oktober', zh: '10月', sw: 'Oktoba' },
    November: { am: 'ኖቬምበር', om: 'Sadaasa', ti: 'ሕዳር', so: 'Nofeembar', ar: 'نوفمبر', fr: 'Novembre', es: 'Noviembre', de: 'November', zh: '11月', sw: 'Novemba' },
    December: { am: 'ዲሴምበር', om: 'Muddee', ti: 'ታሕሳስ', so: 'Diseembar', ar: 'ديسمبر', fr: 'Décembre', es: 'Diciembre', de: 'Dezember', zh: '12月', sw: 'Desemba' },
  };

  let res = dateStr;
  Object.keys(monthsMap).forEach(month => {
    if (res.includes(month)) {
      const trans = monthsMap[month][lang];
      if (trans) res = res.replace(new RegExp(month, 'g'), trans);
    }
  });

  return res;
}

// Localize all toast notification messages dynamically across all 11 languages
export function getLocalizedToastMessage(msg: string, lang: SupportedLanguage | string = 'en'): string {
  if (!msg) return '';
  if (lang === 'en') return msg;

  const l = lang;

  // Pattern-based matchers
  if (msg.includes('Monthly payout voucher and receipt screenshot successfully sent to')) {
    const nameMatch = msg.replace('Monthly payout voucher and receipt screenshot successfully sent to ', '').replace('!', '');
    const name = getLocalizedPersonName(nameMatch, lang);
    const map: Record<string, string> = {
      am: `ወርሃዊ የክፍያ ደረሰኝ ስክሪንሾት ለ${name} በተሳካ ሁኔታ ተልኳል!`,
      om: `Nagaheen kaffaltii fi iskiriinshootiin gara ${name}tti milkaa'inaan ergameera!`,
      ti: `ናይ ወርሒ ክፍሊት ደረሰኝ ናብ ${name} ብዓወት ተላኢኹ!`,
      so: `Rasiidka bixinta lacagta ee bisha waxaa si guul leh loogu diray ${name}!`,
      ar: `تم إرسال إيصال الدفع الشهري بنجاح إلى ${name}!`,
      fr: `Le reçu de paiement mensuel a été envoyé avec succès à ${name} !`,
      es: `¡El comprobante de pago mensual se envió con éxito a ${name}!`,
      de: `Monatlicher Auszahlungsbeleg erfolgreich an ${name} gesendet!`,
      zh: `每月导师款项收据与转账凭证已成功发送给 ${name}！`,
      sw: `Stakabadhi ya malipo ya mwezi imetumwa kwa ufanisi kwa ${name}!`,
    };
    return map[l] || msg;
  }

  if (msg.includes('500 ETB membership receipt submitted for admin verification!')) {
    const map: Record<string, string> = {
      am: 'የ 500 ብር የአባልነት ደረሰኝ ለአስተዳዳሪ ማረጋገጫ ገብቷል!',
      om: 'Nagaheen miseensummaa Qarshii 500 mirkaneessaaf dhiyaateera!',
      ti: 'ናይ 500 ብር ኣባልነት ደረሰኝ ንምርግጋጽ ቀሪቡ ኣሎ!',
      so: 'Rasiidka xubinnimada ee 500 ETB waxaa loo gudbiyay xaqiijinta maamulka!',
      ar: 'تم إرسال إيصال عضوية 500 بر لمراجعة الإدارة!',
      fr: 'Reçu d\'adhésion de 500 ETB soumis pour vérification !',
      es: '¡Comprobante de membresía de 500 ETB enviado para verificación!',
      de: 'Mitgliedschaftsbeleg über 500 ETB zur Überprüfung eingereicht!',
      zh: '500比尔教师会员凭证已提交管理员审核！',
      sw: 'Stakabadhi ya uanachama ya 500 ETB imewasilishwa kwa ukaguzi!',
    };
    return map[l] || msg;
  }

  if (msg.includes('500 ETB receipt screenshot loaded!')) {
    const map: Record<string, string> = {
      am: 'የ 500 ብር የክፍያ ደረሰኝ ስክሪንሾት ተጭኗል!',
      om: 'Iskiriinshootiin nagahee Qarshii 500 fe\'ameera!',
      ti: 'ናይ 500 ብር ደረሰኝ ስክሪንሾት ተጻዒኑ!',
      so: 'Sawirka rasiidka 500 ETB waa la soo galiyay!',
      ar: 'تم تحميل لقطة شاشة إيصال 500 بر!',
      fr: 'Capture d\'écran du reçu de 500 ETB chargée !',
      es: '¡Captura del recibo de 500 ETB cargada!',
      de: 'Screenshot des 500-ETB-Belegs geladen!',
      zh: '已上传500比尔收据截图！',
      sw: 'Picha ya stakabadhi ya 500 ETB imepakiwa!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Monthly report submitted to Ador Admin for dispatch to parent!')) {
    const map: Record<string, string> = {
      am: 'ወርሃዊ የሂደት ሪፖርት ለወላጅ እንዲላክ ለአስተዳዳሪ ቀርቧል!',
      om: 'Gabaasni ji\'aa maatiif akka darbuuf maamulaaf dhiyaateera!',
      ti: 'ወርሓዊ ጸብጻብ ናብ ወላዲ ንኽለኣኽ ንኣመሓዳሪ ቀሪቡ!',
      so: 'Warbixinta bisha waxaa loo gudbiyay maamulka si loogu diro waalidka!',
      ar: 'تم إرسال التقرير الشهري للإدارة لإرساله إلى ولي الأمر!',
      fr: 'Rapport mensuel soumis à l\'administration pour transmission aux parents !',
      es: '¡Informe mensual enviado a administración para remitir a los padres!',
      de: 'Monatsbericht an den Administrator zur Weiterleitung an die Eltern übermittelt!',
      zh: '月度学生教学报告已提交管理员审核并转交家长！',
      sw: 'Ripoti ya mwezi imewasilishwa kwa msimamizi kutumwa kwa wazazi!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Placement service fee proof submitted for Ador Admin verification!')) {
    const map: Record<string, string> = {
      am: 'የምደባ የአገልግሎት ክፍያ ማረጋገጫ ለአስተዳዳሪ ምርመራ ገብቷል!',
      om: 'Ragaan kaffaltii tajaajilaa ramaddii mirkaneessaaf maamulaaf dhiyaateera!',
      ti: 'መረዳእታ የአገልግሎት ክፍያ ምደባ ንኣመሓዳሪ ቀሪቡ!',
      so: 'Caddeynta kaffaltii tajaajilaa meeleynta waxaa loo gudbiyay maamulka!',
      ar: 'تم تقديم إثبات عمولة التعيين لمراجعة الإدارة!',
      fr: 'Preuve de service fee de placement soumise à vérification !',
      es: '¡Comprobante de comisión de colocación enviado para verificación!',
      de: 'Vermittlungsprovisionsnachweis zur Prüfung eingereicht!',
      zh: '家教配对佣金转账凭证已提交管理员审核！',
      sw: 'Uthibitisho wa kamisheni ya kazi umewasilishwa kwa msimamizi!',
    };
    return map[l] || msg;
  }

  if (msg.includes('applied for') && msg.includes('successfully!')) {
    const map: Record<string, string> = {
      am: 'ለስራው በተሳካ ሁኔታ አመልክተዋል! ሁኔታ: በአስተዳዳሪ ምርመራ ላይ።',
      om: 'Hojiichaaf milkaa\'inaan iyyattaniittu! Haalli: Qorannoo jala jira.',
      ti: 'ነቲ ስራሕ ብዓወት ኣመሊኽኩም! ኩነታት: ኣብ ምክትታል ይርከብ።',
      so: 'Si guul leh ayaad ugu codsatay shaqada! Xaaladda: Dib u eegis maamul.',
      ar: 'تم التقديم على الوظيفة بنجاح! الحالة: قيد مراجعة الإدارة.',
      fr: 'Candidature enregistrée avec succès ! Statut : en cours d\'examen.',
      es: '¡Postulación enviada con éxito! Estado: En revisión por administración.',
      de: 'Erfolgreich für die Stelle beworben! Status: In Prüfung.',
      zh: '已成功申请该职位！当前状态：管理员审核中。',
      sw: 'Umeomba kazi hii kwa ufanisi! Hali: Inakaguliwa na msimamizi.',
    };
    return map[l] || msg;
  }

  if (msg.includes('Parent payment marked as approved')) {
    const map: Record<string, string> = {
      am: 'የወላጅ ክፍያ ጸድቋል!',
      om: 'Kaffaltiin maatii mirkanaa\'eera!',
      ti: 'ክፍሊት ወላዲ ጸዲቑ!',
      so: 'Lacag-bixinta waalidka waa la oggolaaday!',
      ar: 'تم اعتماد دفع ولي الأمر بنجاح!',
      fr: 'Paiement des parents approuvé !',
      es: '¡Pago del tutor legal aprobado!',
      de: 'Elternzahlung genehmigt!',
      zh: '家长学费支付已确认核准！',
      sw: 'Malipo ya mzazi yameidhinishwa!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Parent payment marked as rejected')) {
    const map: Record<string, string> = {
      am: 'የወላጅ ክፍያ ውድቅ ተደርጓል!',
      om: 'Kaffaltiin maatii kuffifameera!',
      ti: 'ክፍሊት ወላዲ ውድቂ ኾይኑ!',
      so: 'Lacag-bixinta waalidka waa la diiday!',
      ar: 'تم رفض دفعة ولي الأمر!',
      fr: 'Paiement des parents rejeté !',
      es: '¡Pago de padres rechazado!',
      de: 'Elternzahlung abgelehnt!',
      zh: '家长学费支付已标记拒绝！',
      sw: 'Malipo ya mzazi yamekataliwa!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Tutor 500 ETB membership marked as verified')) {
    const map: Record<string, string> = {
      am: 'የአስተማሪ 500 ብር አባልነት ተረጋግጧል!',
      om: 'Miseensummaan barsiisaa Qarshii 500 mirkanaa\'eera!',
      ti: 'ናይ መምህር 500 ብር ኣባልነት ተረጋጊጹ!',
      so: 'Xubinnimada macallinka ee 500 ETB waa la xaqiijiyay!',
      ar: 'تم التحقق من عضوية المعلم 500 بر!',
      fr: 'Adhésion tuteur 500 ETB validée !',
      es: '¡Membresía de tutor de 500 ETB verificada!',
      de: 'Lehrer-Mitgliedschaft (500 ETB) verifiziert!',
      zh: '教师500比尔会员已通过验证！',
      sw: 'Uanachama wa mkufunzi wa 500 ETB umethibitishwa!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Placement service fee marked as approved')) {
    const map: Record<string, string> = {
      am: 'የምደባ የአገልግሎት ክፍያ ጸድቋል! ውሉ ተግባራዊ ተደርጓል።',
      om: 'Kaffaltii Tajaajilaa ramaddii mirkanaa\'eera! Waliigalteen ragga\'eera.',
      ti: 'የአገልግሎት ክፍያ ምደባ ጸዲቑ! ውዕል ተኸቲሉ ኣሎ።',
      so: 'Kaffaltii Tajaajilaa meeleynta waa la oggolaaday! Heshiiskii waa la cusbooneysiiyay.',
      ar: 'تم اعتماد عمولة التعيين وتفعيل العقد!',
      fr: 'Service Fee de placement approuvée ! Contrat actualisé.',
      es: '¡Comisión de colocación aprobada! Contrato actualizado.',
      de: 'Vermittlungsprovision genehmigt! Vertrag aktualisiert.',
      zh: '家教配对佣金已核准！合约已正式生效。',
      sw: 'Kamisheni ya kazi imeidhinishwa! Mkataba umesasishwa.',
    };
    return map[l] || msg;
  }

  if (msg.includes('Report verified by Admin and dispatched to Parent')) {
    const map: Record<string, string> = {
      am: 'ሪፖርቱ በአስተዳዳሪ ተረጋግጦ ለወላጅ ማረጋገጫ ተልኳል!',
      om: 'Gabaasni maamulaan mirkanaa\'ee maatiif ergameera!',
      ti: 'ጸብጻብ ብኣመሓዳሪ ተረጋጊጹ ንወላዲ ተላኢኹ!',
      so: 'Warbixinta waxaa xaqiijiyay maamulka waxaana loo diray waalidka!',
      ar: 'تم اعتماد التقرير من الإدارة وإرساله لولي الأمر للمصادقة!',
      fr: 'Rapport validé par l\'admin et transmis aux parents !',
      es: '¡Informe verificado por administración y enviado a los padres!',
      de: 'Bericht vom Administrator verifiziert und an die Eltern gesendet!',
      zh: '教学报告已由管理员审核并下发给家长！',
      sw: 'Ripoti imethibitishwa na msimamizi na kutumwa kwa wazazi!',
    };
    return map[l] || msg;
  }

  if (msg.includes('Tutor accepted for job!')) {
    const map: Record<string, string> = {
      am: 'አስተማሪው ለስራው ተቀባይነት አግኝቷል! የ 60%/23% የአገልግሎት ክፍያ ካርድ ተከፍቷል።',
      om: 'Barsiisaan hojiichaaf fudhatama argateera! Kaardiin kaffaltii tajaajilaa 60%/23% banameera.',
      ti: 'መምህር ነቲ ስራሕ ተቐባልነት ረኺቡ! ናይ 60%/23% የአገልግሎት ክፍያ ካርድ ተኸፊቱ።',
      so: 'Macallinka waa la aqbalay shaqada! Kaarka kaffaltii tajaajilaa 60%/23% waa la furay.',
      ar: 'تم قبول المعلم للوظيفة! وفُتحت بطاقة العمولة (60% / 23%).',
      fr: 'Tuteur accepté ! Carte de service fee 60%/23% débloquée.',
      es: '¡Tutor aceptado para el puesto! Opciones de comisión 60%/23% habilitadas.',
      de: 'Tutor für die Stelle akzeptiert! Provisionskarte 60%/23% freigeschaltet.',
      zh: '导师已被录用！60%/23%佣金方案已解锁。',
      sw: 'Mkufunzi amekubaliwa kwa kazi! Kadi ya kamisheni 60%/23% imefunguliwa.',
    };
    return map[l] || msg;
  }

  if (msg.includes('Monthly progress report approved and signed off')) {
    const map: Record<string, string> = {
      am: 'ወርሃዊ የሂደት ሪፖርቱ በወላጅ ጸድቆ ተፈርሟል።',
      om: 'Gabaasni ji\'aa maatiidhaan mirkanaa\'ee mallatteeffameera.',
      ti: 'ወርሓዊ ጸብጻብ ብወላዲ ጸዲቑ ተፈሪሙ።',
      so: 'Warbixinta bisha waxaa oggolaaday oo saxiixay waalidka.',
      ar: 'تمت مصادقة التقرير الشهري وتوقيعه من قبل ولي الأمر.',
      fr: 'Rapport mensuel validé et signé par le parent.',
      es: '¡Informe mensual aprobado y firmado por los padres!',
      de: 'Monatlicher Fortschrittsbericht genehmigt und von den Eltern abgezeichnet.',
      zh: '月度学习进展报告已由家长审核并签字确认。',
      sw: 'Ripoti ya maendeleo ya mwezi imeidhinishwa na kusainiwa na mzazi.',
    };
    return map[l] || msg;
  }

  if (msg.includes('Receipt uploaded successfully!')) {
    const map: Record<string, string> = {
      am: 'ደረሰኝ በተሳካ ሁኔታ ተጭኗል! በአዶር አስተዳደር እየተመረመረ ነው።',
      om: 'Nagaheen milkaa\'inaan fe\'ameera! Bulchiinsa Adoriin qoratamaa jira.',
      ti: 'ደረሰኝ ብዓወት ተጻዒኑ! ብኣመሓዳሪ ኣዶር ይምርመር ኣሎ።',
      so: 'Rasiidka si guul leh ayaa loo soo galiyay! Waxaa dib u eegaya maamulka Ador.',
      ar: 'تم تحميل الإيصال بنجاح وهو قيد مراجعة إدارة مركز أدور.',
      fr: 'Reçu téléchargé avec succès ! En cours d\'examen par l\'administration Ador.',
      es: '¡Recibo subido con éxito! En revisión por la administración de Ador.',
      de: 'Beleg erfolgreich hochgeladen! Wird von der Ador-Leitung überprüft.',
      zh: '收据上传成功！Ador中心管理员正在核验中。',
      sw: 'Stakabadhi imepakiwa kwa ufanisi! Inakaguliwa na usimamizi wa Ador.',
    };
    return map[l] || msg;
  }

  if (msg.includes('Copied') && msg.includes('to clipboard')) {
    const map: Record<string, string> = {
      am: 'ወደ ቅንጥብ ሰሌዳ ተገልብጧል!',
      om: 'Gara gabatee garagalchaatti kophifameera!',
      ti: 'ናብ ሰሌዳ ተገሊቢጡ!',
      so: 'Waa la koobiyay!',
      ar: 'تم النسخ إلى الحافظة بنجاح!',
      fr: 'Copié dans le presse-papiers !',
      es: '¡Copiado al portapapeles!',
      de: 'In die Zwischenablage kopiert!',
      zh: '已复制到剪贴板！',
      sw: 'Imenakiliwa kwenye ubao!',
    };
    return map[l] || msg;
  }

  return msg;
}

// Localize toast titles uniformly across all supported languages
export function getLocalizedToastTitle(title: string | undefined, lang: SupportedLanguage | string = 'en'): string | undefined {
  if (!title) return title;
  if (lang === 'en') return title;

  const t = title.trim();
  const l = lang;

  const titles: Record<string, Record<string, string>> = {
    'Verification Pending': {
      am: 'ማረጋገጫ በመጠባበቅ ላይ', om: 'Mirkaneessa Eegaa Jira', ti: 'ምርግጋጽ ዝጽበ',
      so: 'Xaqiijin Sugaysa', ar: 'قيد التحقق', fr: 'Vérification en attente',
      es: 'Verificación pendiente', de: 'Ausstehende Verifizierung', zh: '审核中', sw: 'Inasubiri Uthibitisho'
    },
    'Report Submitted': {
      am: 'ሪፖርት ቀርቧል', om: 'Gabaasni Dhiyaateera', ti: 'ጸብጻብ ቀሪቡ',
      so: 'Warbixin La Gudbiyay', ar: 'تم تقديم التقرير', fr: 'Rapport soumis',
      es: 'Informe presentado', de: 'Bericht übermittelt', zh: '报告已提交', sw: 'Ripoti Imewasilishwa'
    },
    'Service Fee Submitted': {
      am: 'የአገልግሎት ክፍያ ቀርቧል', om: 'Kaffaltii Tajaajilaa Dhiyaateera', ti: 'የአገልግሎት ክፍያ ቀሪቡ',
      so: 'Komishan La Gudbiyay', ar: 'تم تقديم العمولة', fr: 'Service Fee soumise',
      es: 'Comisión enviada', de: 'Provision eingereicht', zh: '佣金凭证已提交', sw: 'Kamisheni Imewasilishwa'
    },
    'Receipt Submitted': {
      am: 'ደረሰኝ ገብቷል', om: 'Nagaheen Dhiyaateera', ti: 'ደረሰኝ ቀሪቡ',
      so: 'Rasiid La Gudbiyay', ar: 'تم إرسال الإيصال', fr: 'Reçu envoyé',
      es: 'Recibo enviado', de: 'Beleg eingereicht', zh: '收据已提交', sw: 'Stakabadhi Imewasilishwa'
    },
    'Report Dispatched': {
      am: 'ሪፖርት ተልኳል', om: 'Gabaasni Ergameera', ti: 'ጸብጻብ ተላኢኹ',
      so: 'Warbixin La Diray', ar: 'تم إرسال التقرير', fr: 'Rapport transmis',
      es: 'Informe despachado', de: 'Bericht versandt', zh: '报告已下发', sw: 'Ripoti Imetumwa'
    },
    'Tutor Accepted': {
      am: 'አስተማሪ ተቀባይነት አግኝቷል', om: 'Barsiisaan Fudhatame', ti: 'መምህር ተቐባልነት ረኺቡ',
      so: 'Macallin La Aqbalay', ar: 'تم قبول المعلم', fr: 'Tuteur accepté',
      es: 'Tutor aceptado', de: 'Tutor akzeptiert', zh: '导师已录用', sw: 'Mkufunzi Amekubaliwa'
    },
    'Report Accepted': {
      am: 'ሪፖርት ጸድቋል', om: 'Gabaasni Mirkanaa\'e', ti: 'ጸብጻብ ጸዲቑ',
      so: 'Warbixin La Oggolaaday', ar: 'تم اعتماد التقرير', fr: 'Rapport accepté',
      es: 'Informe aprobado', de: 'Bericht akzeptiert', zh: '报告已核准', sw: 'Ripoti Imeidhinishwa'
    },
    'Report Disputed': {
      am: 'ሪፖርት ተቃውሞ ቀርቦበታል', om: 'Gabaasarratti Mormiin Dhiyaate', ti: 'ጸብጻብ ተቓውሞ ቀሪቡሉ',
      so: 'Warbixin Lagu Murmay', ar: 'اعتراض على التقرير', fr: 'Rapport contesté',
      es: 'Informe disputado', de: 'Bericht beanstandet', zh: '报告异议已记录', sw: 'Ripoti Imepingwa'
    },
    'Receipt Sent': {
      am: 'ደረሰኝ ተልኳል', om: 'Nagaheen Ergameera', ti: 'ደረሰኝ ተላኢኹ',
      so: 'Rasiid La Diray', ar: 'تم إرسال الإيصال', fr: 'Reçu expédié',
      es: 'Comprobante enviado', de: 'Beleg gesendet', zh: '凭证已发送', sw: 'Stakabadhi Imetumwa'
    },
    'Message Sent': {
      am: 'መልእክት ተልኳል', om: 'Ergaan Ergameera', ti: 'መልእኽቲ ተላኢኹ',
      so: 'Farriin La Diray', ar: 'تم إرسال الرسالة', fr: 'Message envoyé',
      es: 'Mensaje enviado', de: 'Nachricht gesendet', zh: '信息已发送', sw: 'Ujumbe Umetumwa'
    }
  };

  if (titles[t] && titles[t][l]) {
    return titles[t][l];
  }
  return title;
}

// Localize all job application cards, banners, notes, and notices across all 11 languages
export function getLocalizedJobCardNotice(key: string, lang: SupportedLanguage | string = 'en'): string {
  if (lang === 'en') {
    const enMap: Record<string, string> = {
      appliedDatePrefix: 'Applied:',
      placementApproved: 'Placement Approved!',
      readyForTutoring: 'Ready for Tutoring',
      feeConfirmationNotice: 'See accepted placement banner above to submit your 60% or 23% fee confirmation.',
      appliedUnderAdminReview: 'Applied: Under Admin Review',
      applicationSubmittedNotice: 'Application submitted. You will choose your 60% downpayment or 23% monthly fee once approved.',
      applicationReceivedNotice: 'Your application has been received by Ador Academic Dispatch. Once the coordinator approves your assignment, the two service fee fee cards (Option 1: 60% Downpayment vs Option 2: 23% Monthly Service Fee) will unlock below for you to finalize the contract.'
    };
    return enMap[key] || key;
  }

  const map: Record<string, Record<string, string>> = {
    appliedDatePrefix: {
      am: 'የቀረበበት ቀን:', om: 'Guyyaa Iyyatame:', ti: 'ዝተመልከተሉ ዕለት:', so: 'Taariikhda Codsiga:',
      ar: 'تاريخ التقديم:', fr: 'Date de candidature :', es: 'Fecha de solicitud:', de: 'Beworben am:', zh: '申请日期：', sw: 'Tarehe ya Maombi:'
    },
    placementApproved: {
      am: 'ምደባው ጸድቋል!', om: 'Ramaddiin Mirkanaa\'eera!', ti: 'ምደባ ጸዲቑ!', so: 'Meelaynta waa la Anxiyay!',
      ar: 'تمت الموافقة على التعيين!', fr: 'Affectation approuvée !', es: '¡Asignación aprobada!', de: 'Zuweisung genehmigt!', zh: '教学匹配已批准！', sw: 'Uteuzi Umeidhinishwa!'
    },
    readyForTutoring: {
      am: 'ለማስተማር ዝግጁ', om: 'Barsiisuuf Qophii', ti: 'ንምምሃር ድሉው', so: 'Diyaar u ah Waxbaridda',
      ar: 'جاهز لبدء التدريس', fr: 'Prêt pour le tutorat', es: 'Listo para impartir clases', de: 'Bereit für den Unterricht', zh: '随时可开展授课', sw: 'Tayari kwa Mafunzo'
    },
    feeConfirmationNotice: {
      am: 'የ 60% ወይም 23% ክፍያ ማረጋገጫ ለመላክ ከላይ ያለውን ሰሌዳ ይመልከቱ።',
      om: 'Mirkaneessa kaffaltii 60% ykn 23% galchuuf gabatee fudhatama armaan olii ilaalaa.',
      ti: 'ናይ 60% ወይ 23% ክፍሊት መረጋገጺ ንምልኣኽ ነቲ ላዕሊ ዘሎ ሰሌዳ ርኣዩ።',
      so: 'Fiiri boorka sare si aad u gudbiso xaqiijinta khidmadda 60% ama 23%.',
      ar: 'راجع لوحة القبول أعلاه لإرسال تأكيد رسوم العمولة بنسبة 60% أو 23%.',
      fr: 'Consultez la bannière d\'acceptation ci-dessus pour envoyer votre confirmation de frais de 60 % ou 23 %.',
      es: 'Consulte el banner de asignación aceptada arriba para enviar su confirmación del 60% o 23%.',
      de: 'Siehe obiges Banner zur Einreichung der Bestätigung für 60 % oder 23 % Gebühr.',
      zh: '请查看上方已接受聘用横幅，以提交 60% 或 23% 的佣金确认凭证。',
      sw: 'Angalia bango la uteuzi hapo juu ili kuwasilisha uthibitisho wa ada ya 60% au 23%.'
    },
    appliedUnderAdminReview: {
      am: 'የቀረበ: በአስተዳዳሪ ምርመራ ላይ',
      om: 'Iyyatameera: Qorannoo Bulchaa Jalatti',
      ti: 'ተላኢኹ: ብኣመሓዳሪ ኣብ ምምርማር ይርከብ',
      so: 'La Gudbiyay: Dib u eegis Maamul ku jira',
      ar: 'تم التقديم: قيد مراجعة الإدارة',
      fr: 'Candidature envoyée : en cours d\'examen',
      es: 'Postulado: En revisión administrativa',
      de: 'Eingereicht: Wird vom Administrator geprüft',
      zh: '已提交申请：管理员审核中',
      sw: 'Imewasilishwa: Inakaguliwa na Utawala'
    },
    applicationSubmittedNotice: {
      am: 'ማመልከቻዎ ገብቷል። ሲጸድቅ 60% ቅድመ ክፍያ ወይም 23% ወርሃዊ ክፍያዎን ይመርጣሉ።',
      om: 'Iyyanni keessan galeera. Yommuu mirkanaa\'u kaffaltii dursaa 60% ykn kaffaltii ji\'aa 23% filattu.',
      ti: 'መልከቲኹም ኣትዩ ኣሎ። ምስ ጸደቐ ናይ 60% ቅድመ ክፍሊት ወይ 23% ወርሓዊ ክፍሊት ክትመርጹ ኢኹም።',
      so: 'Codsigaagii waa la helay. Waxaad dooran doontaa 60% horumaris ah ama 23% bishii marka la oggolaado.',
      ar: 'تم إرسال طلبك. ستختار بين دفعة أولى 60% أو عمولة شهرية 23% بمجرد الموافقة.',
      fr: 'Candidature soumise. Vous choisirez votre acompte de 60 % ou 23 % mensuel une fois approuvé.',
      es: 'Solicitud enviada. Elegirá su anticipo del 60% o tarifa mensual del 23% una vez aprobada.',
      de: 'Bewerbung eingereicht. Sie wählen Ihre 60 % Anzahlung oder 23 % Monatsgebühr, sobald diese genehmigt ist.',
      zh: '申请已提交。审核通过后，您可以选择 60% 首月定金或 23% 按月佣金模式。',
      sw: 'Maombi yamewasilishwa. Utachagua malipo ya awali ya 60% au ada ya 23% ya kila mwezi pindi yatakapoidhinishwa.'
    },
    applicationReceivedNotice: {
      am: 'ማመልከቻዎ በአዶር አካዳሚክ መላኪያ ደርሷል። አስተባባሪው ምደባዎን ሲያጸድቁ፣ ውሉን ለመጨረስ ሁለቱ የአገልግሎት ክፍያ አማራጮች (አማራጭ 1: 60% ቅድመ ክፍያ ወይም አማራጭ 2: 23% ወርሃዊ የአገልግሎት ክፍያ) ከዚህ በታች ይከፈታሉ።',
      om: 'Iyyanni keessan kutaa barnootaa Adooriin ga\'eera. Qindeessaan yommuu mirkaneessu, kaardiiwwan kaffaltii kaffaltii tajaajilaa lamaan (Filannoo 1: 60% Dursaa fi Filannoo 2: 23% Ji\'aa) waliigaltee xumuruuf ni banamu.',
      ti: 'መልከቲኹም ናብ ኣካዳሚክ መላእኺ ኣዶር በጺሑ ኣሎ። ኣተሓባባሪ ምደባኹም ምስ ኣጽደቖ፡ ነቲ ውዕል ንምዝዛም ክልቲኦም ናይ የአገልግሎት ክፍያ ኣማራጺታት (ኣማራጺ 1: 60% ቅድመ ክፍሊት ወይ ኣማራጺ 2: 23% ወርሓዊ የአገልግሎት ክፍያ) ኣብ ታሕቲ ክኽፈቱ እዮም።',
      so: 'Codsigaaga waxaa helay Xafiiska Waxbarashada Ador. Marka isuduwaha uu oggolaado, labada kaadh ee khidmadda (Doorashada 1: 60% Hormaris ah iyo Doorashada 2: 23% Bishii) ayaa hoos ka furmi doona si aad u dhammaystirto heshiiska.',
      ar: 'تم استلام طلبك من قِبل إدارة التوجيه الأكاديمي في أَدور. بمجرد موافقة المنسق على تعيينك، سيتم فتح بطاقتي رسوم العمولة أدناه (الخيار 1: دفعة أولى 60% أو الخيار 2: 23% عمولة شهرية) لإتمام العقد.',
      fr: 'Votre candidature a été reçue par le service académique d\'Ador. Une fois que le coordinateur aura validé votre affectation, les deux options de service fee (Option 1 : acompte de 60 % ou Option 2 : 23 % mensuel) s\'afficheront ci-dessous pour finaliser votre contrat.',
      es: 'Su solicitud ha sido recibida por la Coordinación Académica de Ador. Una vez que el coordinador apruebe su asignación, se desbloquearán las tarjetas de comisión (Opción 1: anticipo del 60% u Opción 2: 23% mensual) para finalizar el contrato.',
      de: 'Ihre Bewerbung ist beim Akademischen Koordinator von Ador eingegangen. Sobald der Koordinator Ihren Einsatz genehmigt, werden unten die Provisionskarten freigeschaltet (Option 1: 60 % Anzahlung vs. Option 2: 23 % Monatsprovision), um den Vertrag abzuschließen.',
      zh: '您的申请已成功提交至 ADOR 学术调度中心。协调员核准后，系统将解锁下方两种佣金方案（方案 1：60% 首月定金；方案 2：23% 按月佣金），以便您最终确认契约。',
      sw: 'Maombi yako yamepokelewa na Kitengo cha Masomo cha Ador. Mara tu mratibu atakapoidhinisha uteuzi wako, kadi mbili za ada ya kamisheni (Chaguo 1: 60% Malipo ya Awali au Chaguo 2: 23% Kamisheni ya Mwezi) zitafunguliwa hapa chini ili ukamilishe mkataba.'
    }
  };

  if (map[key] && map[key][lang]) {
    return map[key][lang];
  }
  return key;
}


export interface OurJourneyMilestone {
  year: string;
  title: string;
  subtitle: string;
  desc: string;
  metrics: string[];
}

export interface OurJourneyContent {
  badge: string;
  title: string;
  desc: string;
  yearLabel: string;
  milestones: OurJourneyMilestone[];
}

export const getLocalizedOurJourney = (lang: SupportedLanguage | string = 'en'): OurJourneyContent => {
  const isAm = lang === 'am';
  const isOm = lang === 'om';
  const isTi = lang === 'ti';
  const isSo = lang === 'so';
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const isDe = lang === 'de';
  const isZh = lang === 'zh';
  const isSw = lang === 'sw';

  if (isAm) {
    return {
      badge: 'በ2020 ዓ.ም (እ.ኤ.አ) የተጀመረ • ከ5+ ዓመታት በላይ ተከታታይ አገልግሎት',
      title: 'ጉዞአችን እና የታመነ የትምህርት መሪነት ታሪካችን',
      desc: 'የአዶር የማጠናከሪያ ማዕከል በ2020 (እ.ኤ.አ) የተመሰረተው የኢትዮጵያ ተማሪዎችን በግል የ1-ለ-1 ማስተማር ለማብቃት ባለው ጽኑ ቁርጠኝነት ነው። በእያንዳንዱ ተከታታይ ዓመት የትምህርት ጥራት ደረጃዎቻችንን፣ የቴክኖሎጂ መስፈርቶቻችንን እና የክልል ሽፋን አድማሳችንን አሳድገናል።',
      yearLabel: 'የተመሰረተበት ዓመት',
      milestones: [
        {
          year: '2020 (እ.ኤ.አ)',
          title: 'ጅምር እና ተቋማዊ ምስረታ',
          subtitle: 'የምስረታ ቻርተር እና የጥራት ደረጃ',
          desc: 'የአዶር የማጠናከሪያ ማዕከል በአዲስ አበባ 5 ደረጃ ያለው ጥብቅ የመምህራን ምዘና ሥርዓት፣ የቅድመ-ትምህርት የምርመራ ፈተና እና ከKG እስከ 12ኛ ክፍል ለሚገኙ ተማሪዎች የተዘጋጀ የ1-ለ-1 የቤት ለቤት የማስተማሪያ መርሐ-ግብር ይዞ ስራውን ጀመረ።',
          metrics: ['100% የተረጋገጡ መምህራን', 'የ1-ለ-1 የቤት ለቤት ሞዴል', 'የቅድመ-ትምህርት ምዘና']
        },
        {
          year: '2021 (እ.ኤ.አ)',
          title: 'የአዲስ አበባ እና ክፍለ ከተሞች መስፋፋት',
          subtitle: 'የከተማ አቀፍ ሽፋን',
          desc: 'በአዲስ አበባ ሁሉም ክፍለ ከተሞች እና ዋና ዋና አካባቢዎች (ቦሌ፣ ሲኤምሲ፣ ብሉይ አውሮፕላን ማረፊያ፣ ካዛንቺስ እና አያት) በዞን የትምህርት አስተባባሪዎች የተደገፈ የተጠናከረ የ1-ለ-1 የቤት ለቤት ትምህርት ተዳረሰ።',
          metrics: ['ሁሉም ክፍለ ከተሞች ተሸፍነዋል', 'የዞን አስተባባሪዎች', 'ፈጣን የመምህር ምደባ']
        },
        {
          year: '2022 (እ.ኤ.አ)',
          title: 'የዲጂታል እና የቴክኖሎጂ መስፈርት',
          subtitle: 'የኦንላይን ትምህርት መሠረተ ልማት',
          desc: 'ለሁሉም የኦንላይን መምህራን ከፍተኛ ጥራት ያላቸው የኮምፒውተር እና የኔትወርክ መስፈርቶች—ዘመናዊ Core-i ኮምፒውተሮች፣ ዲጂታል የሂሳብ መጻፊያ ታብሌቶች፣ ድምጽ አጣሪ ማይክሮፎኖች እና ፈጣን ኢንተርኔት—በይፋ ተተገበሩ።',
          metrics: ['HD ዲጂታል ታብሌቶች', 'ፈጣን የኢንተርኔት መስፈርት', 'የኦንላይን ጥራት ቁጥጥር']
        },
        {
          year: '2023 (እ.ኤ.አ)',
          title: 'ተከታታይ የትምህርት ግምገማ ሥርዓት',
          subtitle: 'የጥራት ማረጋገጫ እና የወላጅ ሪፖርት',
          desc: 'ሳምንታዊ የተማሪ የትምህርት እድገት ክትትል፣ ዕለታዊ የሰዓት እና የحضور ማረጋገጫ እንዲሁም ባለ 7 ገጽ ወርሃዊ የወላጅ ግምገማ ሪፖርት ከቀጥታ የአስተባባሪ የስልክ ክትትል ጋር ተዘረጋ።',
          metrics: ['ሳምንታዊ የሂደት ክትትል', 'ወርሃዊ የወላጅ ሪፖርት', 'የተረጋገጠ የሰዓት ቁጥጥር']
        },
        {
          year: '2024 (እ.ኤ.አ)',
          title: 'የብሔራዊ እና ዓለም አቀፍ ሥርዓተ-ትምህርት ልህቀት',
          subtitle: 'ዓለም አቀፍ እና ብሔራዊ የፈተና ዝግጅት',
          desc: 'የኢትዮጵያ ብሔራዊ ሚኒስትሪ እና የ12ኛ ክፍል ዩኒቨርሲቲ መግቢያ (ESSLCE) ፈተናዎች ዝግጅት ከዓለም አቀፍ የብሪቲሽ ካምብሪጅ IGCSE፣ AS/A-Level፣ IB ዲፕሎማ እና የአሜሪካ AP ሥርዓተ-ትምህርቶች ጋር ተቀናጅቶ ተሰጠ።',
          metrics: ['ካምብሪጅ እና IB ዝግጅት', 'የ6ኛ፣ 8ኛ እና 12ኛ ክፍል ፈተና', 'ልዩ የፈተና አሰልጣኞች']
        },
        {
          year: '2025 (እ.ኤ.አ)',
          title: 'የክልል የትምህርት ማስተባበሪያ ማዕከላት',
          subtitle: 'አገር አቀፍ የትምህርት ኔትወርክ',
          desc: 'በሐዋሳ፣ ቢሾፍቱ፣ ባህር ዳር እና አዳማ ከተሞች በኢትዮጵያ ለሚገኙ ቤተሰቦች ወጥ የሆነ ተቋማዊ የትምህርት ጥራት ለማቅረብ አዳዲስ የክልል የትምህርት ማስተባበሪያ ማዕከላት እና የተረጋገጡ መምህራን መረቦች ተቋቋሙ።',
          metrics: ['4 የክልል ማዕከላት', 'አገር አቀፍ ተደራሽነት', 'ወጥ የጥራት ደረጃ']
        },
        {
          year: '2026 (እ.ኤ.አ)',
          title: 'ያልተቋረጠ የስራ እና የትምህርት ልህቀት',
          subtitle: 'ከ5+ ዓመታት በላይ ተቋማዊ መሪነት',
          desc: 'በ100% ብቃታቸው በተረጋገጡ የBSc፣ MSc እና PhD መምህራን፣ በዘመናዊ የወላጅ-መምህር-አስተዳዳሪ ፖርታሎች እና በ100% ነፃ የመምህር ቅያሪ ዋስትና የተደገፈ ከ5+ ዓመታት በላይ ያልተቋረጠ የትምህርት መሪነት።',
          metrics: ['5+ ተከታታይ ዓመታት', 'BSc / MSc / PhD መምህራን', 'ነፃ የመምህር ቅያሪ ዋስትና']
        }
      ]
    };
  }

  if (isOm) {
    return {
      badge: 'Bara 2020tti Jalqabame • Waggoota 5+ Walitti Fufiinsaan Tajaajila Kenne',
      title: 'Imala Keenya & Seenaa Hogganummaa Barnootaa Amanamaa',
      desc: 'Giddugalli Barnootaa Adoor bara 2020tti barattoota Itoophiyaa barnoota dhuunfaa 1-irratti-1 kenneen dandeettii isaanii gabbisuuf hundeeffame.',
      yearLabel: 'Bara Hundeeffamaa',
      milestones: [
        { year: '2020', title: 'Jalqaba fi Hundeeffama', subtitle: 'Hundeeffama Dhaabbataa', desc: 'Giddugalli Adoor qulqullina barnootaa olkaasuuf tajaajila qo’annoo dhuunfaa 1-irratti-1 jalqabe.', metrics: ['Barsiisota 100% Mirkanaa\'an', 'Moodeela Manaa 1-irratti-1', 'Qorannoo Jalqabaa'] },
        { year: '2021', title: "Babal'ina Biyyoolessaa", subtitle: 'Uwwisa Magaalaa', desc: 'Kutaalee magaalaa fi naannolee Finfinnee hunda keessatti barnoota manaa gara manaatti babal’ise.', metrics: ['Kutaalee Magaalaa Hunda', 'Qindeessitoota Zoonii', 'Ramaddii Ariifachiisaa'] },
        { year: '2022', title: 'Ulaagaa Teeknoolojii', subtitle: 'Bu\'uura Barnoota Tooraa', desc: 'Barnoota toora interneetii qulqullina olaanaa qabuuf meeshaalee teeknoolojii ammayyaa dirqama godhe.', metrics: ['Taableetii Diijitaalaa HD', 'Interneetii Ariifataa', 'To\'annoo Qulqullinaa'] },
        { year: '2023', title: 'Hordoffii Walirraa Hincinne', subtitle: 'Gabaasa Maatii fi Mirkaneessa', desc: 'Sirna hordoffii guddina barattootaa torbanii fi duub-deebii maatii ji’aa hojiirra oolche.', metrics: ['Hordoffii Torbanii', 'Gabaasa Maatii Ji\'aa', 'Mirkaneessa Sa\'aatii'] },
        { year: '2024', title: 'Sirna Barnootaa Addunyaa', subtitle: 'Sirna Biyyoolessaa fi Idil-addunyaa', desc: 'Qophii qormaata biyyoolessaa fi sirna barnootaa idil-addunyaa Cambridge fi IB walitti makuun kenne.', metrics: ['Cambridge & IB', 'Qormaata Kutaa 6, 8 & 12', 'Leenjistoota Addaa'] },
        { year: '2025', title: "Babal'ina Naannolee", subtitle: 'Neetworkii Biyyoolessaa', desc: 'Magaalota Hawaasaa, Bishooftuu, Baahir Daar fi Adaamaatti giddugala qindeessaa haaraa bane.', metrics: ['Giddugaloota Naannoo 4', 'Qaqqabiinsa Biyyoolessaa', 'Qulqullina Walqixa'] },
        { year: '2026', title: 'Gahumsa Hojii Olaanaa', subtitle: 'Hoogganummaa Waggoota 5+', desc: "Barsiisota 100% dandeettiin isaanii mirkanaa'een tajaajila barnootaa addaan hin cinne kenne.", metrics: ['Waggoota 5+ Walitti Fufaa', 'Barsiisota BSc / MSc / PhD', 'Wabiin Jijjiirraa Bilisaa'] }
      ]
    };
  }

  if (isTi) {
    return {
      badge: 'ኣብ 2020 ዝተጀመረ • ልዕሊ 5+ ዓመታት ቀጻሊ ኣገልግሎት',
      title: 'ጉዕዞናን ታሪኽ ዝተኣማመነ ናይ ትምህርቲ መሪሕነትናን',
      desc: 'ማእከል መምህራን ኣዶር ኣብ 2020 ብቐጥታ ንተምሃሮ ብሉጽ ናይ 1-ን-1 ትምህርቲ ንምሃብ ተመስሪቱ።',
      yearLabel: 'ዝተመስረተሉ ዓመት',
      milestones: [
        { year: '2020', title: 'ምስረታን ምጅማርን', subtitle: 'ናይ ምስረታ ቻርተር', desc: 'ማእከል ኣዶር ብሉጽን ዘተኣማምንን ናይ 1-ን-1 ናይ ገዛ ንገዛ ትምህርቲ ኣብ ኣዲስ ኣበባ ብወግዒ ጀመረ።', metrics: ['100% ዝተረጋገጹ መማህራን', '1-ን-1 ናይ ገዛ ሞዴል', 'ናይ መጀመርታ ምዘና'] },
        { year: '2021', title: 'ምስፍሕፋሕ ክፍለ ከተማታት', subtitle: 'ሽፋን ከተማ', desc: 'ኣብ ኩሉ ክፍለ ከተማታትን ከባቢታትን ኣዲስ ኣበባ ዝተጠናኸረ ናይ ገዛ ንገዛ ትምህርቲ ተዘርግሐ።', metrics: ['ኩሉ ክፍለ ከተማታት', 'ናይ ዞባ ኣተሓባበርቲ', 'ቅልጡፍ ምደባ'] },
        { year: '2022', title: 'መለክዒ ቴክኖሎጂ', subtitle: 'መሰረተ ልምዓት ኦንላይን', desc: 'ንኦንላይን ትምህርቲ ዝኸውን ዝለዓለ ናይ ኮምፒውተርን መርበብ ሓበሬታን መሳርሒታት ተተገበረ።', metrics: ['HD ዲጂታል ታብሌት', 'ቅልጡፍ ኢንተርኔት', 'ቁጽጽር ፅሬት'] },
        { year: '2023', title: 'ቀጻሊ ምግምጋም', subtitle: 'ናይ ወለዲ ጸብጻብ', desc: 'ሰሙናዊ ናይ ተምሃሮ ምዕባለ ምክትታልን ወርሓዊ ናይ ወለዲ ርእይቶ መስርሕን ብዕቱብ ተጀመረ።', metrics: ['ሰሙናዊ ክትትል', 'ወርሓዊ ጸብጻብ ወለዲ', 'ዝተረጋገጸ ሰዓት'] },
        { year: '2024', title: 'ናይ ስርዓተ-ትምህርቲ ብቕዓት', subtitle: 'ዓለምለኻውን ሃገራውን ስርዓተ-ትምህርቲ', desc: 'ሃገራዊ ናይ ሚኒስትሪ ፈተናታትን ዓለምለኻዊ ስርዓተ-ትምህርቲ ካምብሪጅን IBን ብምሉእነት ተወሃሃደ።', metrics: ['ካምብሪጅን IBን', 'ፈተና 6ይ፣ 8ይን 12ን ክፍሊ', 'ፍሉያት ኣሰልጠንቲ'] },
        { year: '2025', title: 'ዞባዊ ምስፍሕፋሕ', subtitle: 'ሃገራዊ መርበብ ትምህርቲ', desc: 'ኣብ ከተማታት ሃዋሳ፣ ቢሾፍቱ፣ ባሕሪ ዳርን ኣዳማን ሓደሽቲ ናይ ትምህርቲ ማእከላት ተኸፈቱ።', metrics: ['4 ዞባዊ ማእከላት', 'ሃገራዊ ተበጻሕነት', 'ማዕረ ፅሬት ትምህርቲ'] },
        { year: '2026', title: 'ናይ ስራሕ ብሉጽነት', subtitle: 'ልዕሊ 5+ ዓመታት መሪሕነት', desc: 'ብ100% ብቕዓቶም ዝተረጋገጹ ምኩራት መማህራን ዝተዋህበ ዘይቋርጽ ቀጻሊ ናይ ትምህርቲ ኣገልግሎት።', metrics: ['5+ ተኸታታሊ ዓመታት', 'BSc / MSc / PhD መማህራን', 'ነፃ ናይ መምህር ቅያር ውሕስነት'] }
      ]
    };
  }

  if (isSo) {
    return {
      badge: 'La Bilaabay 2020 • In ka badan 5+ Sano oo Adeeg Joogto ah',
      title: 'Halgankayaga & Taariikhda Hoggaaminta Tacliinta La Aaminsan Yahay',
      desc: 'Xarunta Waxbarashada Ador waxaa la aasaasay 2020 si loo xoojiyo ardayda iyada oo la siinayo casharro gaar ah oo 1-ku-1 ah. Sannad kasta waxaan sii ballaadhinay heerarkayaga waxbarasho.',
      yearLabel: 'Sannadkii La Aasaasay',
      milestones: [
        { year: '2020', title: 'Bilowgii & Aasaaskii', subtitle: 'Aasaaska Xarunta', desc: 'Xarunta Ador waxay si rasmi ah u bilowday casharrada gaarka ah ee 1-ku-1 ee tayada sare leh.', metrics: ['100% Macallimiin La Hubiyay', 'Waxbarasho 1-ku-1 Guri ah', 'Qiimeynta Bilowga'] },
        { year: '2021', title: 'Ballaarinta Qaranka', subtitle: 'Gaaritaanka Magaalada', desc: 'Waxbarasho guri-ilaa-guri ah oo lagu fidiyay dhammaan degmooyinka iyo xaafadaha kala duwan.', metrics: ['Dhammaan Degmooyinka', 'Isuduwaha Degmada', 'Meelayn Degdeg ah'] },
        { year: '2022', title: 'Heerka Qalabka Farsamada', subtitle: 'Waxbarashada Dijitaalka ah', desc: 'Shuruudo adag oo dhanka qalabka internetka iyo kombiyuutarrada casriga ah ee waxbarashada.', metrics: ['Kiniiniga Qoraalka HD', 'Internet Xawaare Sare leh', 'Hubinta Tayada'] },
        { year: '2023', title: 'Qiimeyn Joogto ah', subtitle: 'Warbixinta Waalidka', desc: 'Hirgelinta daba-galka toddobaadlaha ah ee ardayda iyo ururinta ra\'yiga waalidiinta.', metrics: ['Raadraaca Toddobaadlaha', 'Warbixinta Waalidka', 'Xaqiijinta Joogitaanka'] },
        { year: '2024', title: 'Manhajyada Caalamiga ah', subtitle: 'Imtixaanaadka Qaranka & Caalamiga', desc: 'Isku-darka diyaargarowga imtixaanaadka qaranka iyo manhajyada caalamiga ah ee Cambridge/IB.', metrics: ['Cambridge & IB', 'Fasallada 6, 8 & 12', 'Tababarayaasha Imtixaanka'] },
        { year: '2025', title: 'Xarumaha Gobollada', subtitle: 'Shabakadda Gobollada', desc: 'Furitaanka xarumaha cusub ee isku-dubaridka waxbarashada ee Hawasa, Bishoftu, Bahir Dar iyo Adama.', metrics: ['4 Xarumood oo Gobol', 'Gaaritaanka Dalka', 'Tayo Mideysan'] },
        { year: '2026', title: 'Tayada Hawsha Sare', subtitle: '5+ Sano oo Hoggaamin ah', desc: 'Adeeg waxbarasho oo aan kala go\' lahayn oo ay bixiyaan macallimiin 100% la hubiyey tayadooda.', metrics: ['5+ Sano oo Xiriir ah', 'Macallimiin BSc/MSc/PhD', 'Dammaanad Beddelaad Bilaash ah'] }
      ]
    };
  }

  if (isAr) {
    return {
      badge: 'انطلق في 2020 • أكثر من 5 سنوات متواصلة من التميز التعليمي',
      title: 'مسيرتنا وتاريخنا الرائد في تقديم التعليم الأكاديمي الموثوق',
      desc: 'تأسس مركز أدور للدروس الخصوصية في عام 2020 بالتزام راسخ بتمكين الطلاب عبر نظام الدروس الفردية المباشرة (1 إلى 1). على مدار كل عام، واصلنا رفع معاييرنا التدريسية وتوسيع تغطيتنا الجغرافية.',
      yearLabel: 'سنة التأسيس',
      milestones: [
        { year: '2020', title: 'التأسيس والانطلاق', subtitle: 'ميثاق التأسيس والجودة', desc: 'تأسيس مركز أدور وإطلاق نظام الدروس الخصوصية الفردية المباشرة (1 إلى 1) بمعايير أكاديمية رفيعة.', metrics: ['معلمون معتمدون 100%', 'نظام فردي 1 إلى 1', 'تقييم تشخيصي شامل'] },
        { year: '2021', title: 'التوسع الوطني', subtitle: 'تغطية شاملة للعاصمة', desc: 'توسيع نطاق الدروس الخصوصية المنزلية لتشمل كافة الأحياء والمناطق الفرعية في العاصمة.', metrics: ['تغطية كافة الأحياء', 'منسقون أكاديميون', 'تعيين فوري للمعلمين'] },
        { year: '2022', title: 'معايير التقنية الإلزامية', subtitle: 'البنية التحتية للتعليم الرقمي', desc: 'اعتماد مواصفات تقنية وأجهزة رقمية صارمة لضمان جودة فائقة في حصص التدريس عن بُعد.', metrics: ['ألواح كتابة رقمية HD', 'اتصال إنترنت فائق السرعة', 'رقابة جودة البث'] },
        { year: '2023', title: 'التقييم المستمر', subtitle: 'تقارير أولياء الأمور الدورية', desc: 'تطبيق نظام المتابعة الأسبوعية الدقيقة لمستوى الطالب والتواصل الدوري مع أولياء الأمور.', metrics: ['متابعة أسبوعية دقيقة', 'تقرير شهري لولي الأمر', 'توثيق الحضور الفعلي'] },
        { year: '2024', title: 'إتقان المناهج المتقدمة', subtitle: 'المناهج الدولية والوطنية', desc: 'دمج التحضير الشامل للامتحانات الوزارية الوطنية مع المناهج الدولية المعتمدة كيمبريدج وIB.', metrics: ['مناهج كامبريدج و IB', 'امتحانات الصفوف 6 و8 و12', 'نخبة مدربي الامتحانات'] },
        { year: '2025', title: 'التوسع الإقليمي', subtitle: 'شبكة التنسيق الإقليمية', desc: 'افتتاح وتجهيز مراكز تنسيق إقليمية متكاملة في مدن هواسا وبيشوفتو وبحر دار وأداما.', metrics: ['4 مراكز إقليمية', 'تغطية وطنية شاملة', 'جودة تعليمية موحدة'] },
        { year: '2026', title: 'التميز التشغيلي', subtitle: 'أكثر من 5 سنوات من الريادة', desc: 'مسيرة تعليمية متواصلة دون انقطاع بإشراف نخبة من المعلمين المعتمدين والمؤهلين بنسبة 100%.', metrics: ['5+ سنوات متواصلة', 'حملة BSc و MSc و PhD', 'ضمان استبدال مجاني 100%'] }
      ]
    };
  }

  if (isFr) {
    return {
      badge: 'Initié en 2020 • Plus de 5 années consécutives de service éducatif',
      title: 'Notre Parcours & Héritage d\'Excellence Pédagogique Reconnue',
      desc: 'Le Centre de Tutorat Ador a été fondé en 2020 avec l\'engagement indéfectible d\'accompagner les élèves par un enseignement personnalisé en tête-à-tête (1-sur-1). Chaque année consécutive, nous élevons nos standards d\'enseignement.',
      yearLabel: 'Année de Fondation',
      milestones: [
        { year: '2020', title: 'Création & Lancement', subtitle: 'Charte Fondatrice', desc: 'Fondation du Centre Ador avec des normes rigoureuses de tutorat personnalisé 1-sur-1 à domicile.', metrics: ['Tuteurs 100% Vérifiés', 'Modèle 1-sur-1 à Domicile', 'Diagnostic Initial'] },
        { year: '2021', title: 'Expansion Métropolitaine', subtitle: 'Couverture Urbaine Complète', desc: 'Déploiement complet du soutien scolaire à domicile dans tous les arrondissements et quartiers.', metrics: ['Tous Quartiers Couverts', 'Coordinateurs de Zone', 'Affectation Rapide'] },
        { year: '2022', title: 'Exigences Technologiques', subtitle: 'Infrastructure Numérique', desc: 'Mise en place de spécifications matérielles strictes pour l\'enseignement numérique interactif.', metrics: ['Tablettes Graphiques HD', 'Connexion Haut Débit', 'Contrôle Audio/Vidéo'] },
        { year: '2023', title: 'Évaluation Continue', subtitle: 'Suivi & Rapports Parents', desc: 'Instauration du suivi hebdomadaire des acquis et des bilans mensuels avec les familles.', metrics: ['Suivi Hebdomadaire', 'Bilan Mensuel Détaillé', 'Présence Vérifiée'] },
        { year: '2024', title: 'Maîtrise des Programmes', subtitle: 'Cursus Nationaux & Internationaux', desc: 'Intégration complète des examens nationaux et des cursus internationaux Cambridge et IB.', metrics: ['Cursus Cambridge & IB', 'Examens 6e, 8e & 12e', 'Préparation Certifiée'] },
        { year: '2025', title: 'Pôles Régionaux', subtitle: 'Réseau Académique Régional', desc: 'Ouverture d\'antennes régionales dédiées à Hawasa, Bishoftu, Bahir Dar et Adama.', metrics: ['4 Pôles Régionaux', 'Portée Nationale', 'Qualité Uniforme'] },
        { year: '2026', title: 'Excellence Opérationnelle', subtitle: '5+ Ans de Leadership', desc: 'Service pédagogique ininterrompu assuré par un corps enseignant 100% certifié et qualifié.', metrics: ['5+ Années Consécutives', 'Diplômés BSc / MSc / PhD', 'Remplacement Gratuit 100%'] }
      ]
    };
  }

  if (isEs) {
    return {
      badge: 'Iniciado en 2020 • Más de 5 años consecutivos de servicio educativo',
      title: 'Nuestra Trayectoria y Legado de Liderazgo Académico de Confianza',
      desc: 'El Centro de Tutoría Ador fue fundado en 2020 con el firme compromiso de empoderar a los estudiantes mediante tutorías personalizadas 1 a 1. Cada año consecutivo hemos ampliado nuestros estándares pedagógicos.',
      yearLabel: 'Año de Inicio',
      milestones: [
        { year: '2020', title: 'Inicio y Fundación', subtitle: 'Carta Fundacional', desc: 'Fundación de Ador Tutorial Center estableciendo rigurosos estándares de tutoría personalizada 1 a 1.', metrics: ['Tutores 100% Verificados', 'Modelo 1 a 1 en Casa', 'Evaluación Diagnóstica'] },
        { year: '2021', title: 'Expansión Nacional', subtitle: 'Cobertura Metropolitana', desc: 'Ampliación de las tutorías a domicilio en todos los sub-distritos y vecindarios regionales.', metrics: ['Todos los Distritos', 'Coordinadores de Zona', 'Asignación Rápida'] },
        { year: '2022', title: 'Estándar Tecnológico', subtitle: 'Infraestructura de Tutoría Virtual', desc: 'Implementación de requisitos técnicos estrictos de hardware para sesiones educativas digitales.', metrics: ['Tabletas Digitales HD', 'Internet de Alta Velocidad', 'Auditoría de Calidad'] },
        { year: '2023', title: 'Evaluación Constante', subtitle: 'Informes Mensuales a Padres', desc: 'Despliegue de seguimiento académico semanal y retroalimentación estructurada con los padres.', metrics: ['Seguimiento Semanal', 'Informe Mensual a Padres', 'Asistencia Verificada'] },
        { year: '2024', title: 'Dominio Curricular', subtitle: 'Currículos Internacionales y Nacionales', desc: 'Integración de preparación para exámenes nacionales y programas internacionales Cambridge e IB.', metrics: ['Cambridge e IB', 'Exámenes Grado 6, 8 y 12', 'Preparación Especializada'] },
        { year: '2025', title: 'Sedes Regionales', subtitle: 'Red Académica Nacional', desc: 'Establecimiento de centros de coordinación académica en Hawasa, Bishoftu, Bahir Dar y Adama.', metrics: ['4 Sedes Regionales', 'Alcance Nacional', 'Calidad Institucional'] },
        { year: '2026', title: 'Excelencia Operativa', subtitle: '5+ Años de Liderazgo', desc: 'Trayectoria continua e ininterrumpida respaldada por tutores 100% verificados y acreditados.', metrics: ['5+ Años Consecutivos', 'Educadores BSc/MSc/PhD', 'Reemplazo Gratuito 100%'] }
      ]
    };
  }

  if (isDe) {
    return {
      badge: 'Gegründet 2020 • Über 5 aufeinanderfolgende Jahre bewährter Service',
      title: 'Unsere Reise & unser Erbe vertrauenswürdiger akademischer Führung',
      desc: 'Das Ador Tutorial Center wurde 2020 gegründet, um Schüler durch individuellen 1-zu-1-Einzelunterricht optimal zu fördern.',
      yearLabel: 'Gründungsjahr',
      milestones: [
        { year: '2020', title: 'Gründung & Start', subtitle: 'Gründungsurkunde', desc: 'Gründung des Ador Tutorial Centers mit erstklassigen Standards für den 1-zu-1-Einzelunterricht.', metrics: ['100% Geprüfte Lehrkräfte', '1-zu-1 Hausunterricht', 'Eingangsdiagnostik'] },
        { year: '2021', title: 'Nationale Expansion', subtitle: 'Stadtweite Abdeckung', desc: 'Ausweitung des individuellen Hausunterrichts auf sämtliche Bezirke und Wohngebiete der Stadt.', metrics: ['Alle Stadtbezirke', 'Zonen-Koordinatoren', 'Schnelle Vermittlung'] },
        { year: '2022', title: 'Technologie-Standard', subtitle: 'Digitale Lehrinfrastruktur', desc: 'Einführung verbindlicher Hardware- und Netzwerkstandards für den digitalen Online-Unterricht.', metrics: ['HD-Grafiktabletts', 'Glasfaser-Standard', 'Audio-/Video-Prüfung'] },
        { year: '2023', title: 'Kontinuierliche Prüfung', subtitle: 'Qualitätssicherung & Elternberichte', desc: 'Etablierung wöchentlicher Lernzielkontrollen sowie strukturierter Eltern-Feedbackgespräche.', metrics: ['Wöchentliche Meilensteine', 'Monatlicher Elternbericht', 'Anwesenheitskontrolle'] },
        { year: '2024', title: 'Lehrplan-Exzellenz', subtitle: 'Internationale & Nationale Lehrpläne', desc: 'Umfassende Vorbereitung auf nationale Abschlussprüfungen sowie internationale Cambridge/IB-Kurse.', metrics: ['Cambridge & IB Kurse', 'Prüfungen Klasse 6, 8 & 12', 'Prüfungsexperten'] },
        { year: '2025', title: 'Regionale Zentren', subtitle: 'Überregionales Bildungsnetzwerk', desc: 'Eröffnung neuer regionaler Koordinationszentren in Hawasa, Bishoftu, Bahir Dar und Adama.', metrics: ['4 Regionale Zentren', 'Landesweite Präsenz', 'Einheitliche Qualität'] },
        { year: '2026', title: 'Operative Spitzenleistung', subtitle: '5+ Jahre Bildungsführung', desc: 'Durchgehender Qualitätsunterricht mit 100% fachlich geprüften und zertifizierten Lehrkräften.', metrics: ['5+ Jahre in Folge', 'BSc / MSc / PhD Tutoren', 'Kostenloser Lehrerwechsel'] }
      ]
    };
  }

  if (isZh) {
    return {
      badge: '始于2020年 • 连续5年以上卓越教学服务',
      title: '我们的历程与备受信赖的学术领导力',
      desc: 'Ador辅导中心创立于2020年，坚定致力于通过个性化一对一辅导赋能埃塞俄比亚学子。历经每一个连续年度，我们持续拓展教学标准与区域覆盖。',
      yearLabel: '创立年份',
      milestones: [
        { year: '2020', title: '初创与奠基', subtitle: '创立宪章与严选标准', desc: 'Ador辅导中心正式成立，确立高标准、严要求的一对一上门与个性化教学服务体系。', metrics: ['100% 严选认证导师', '一对一上门教学', '入学学术诊断测评'] },
        { year: '2021', title: '全城拓展', subtitle: '首都全境教学网络', desc: '将个性化一对一上门家教服务全面拓展至亚的斯亚贝巴各大行政分市与核心社区。', metrics: ['覆盖全部行政区', '专属区域协调员', '极速精准师资匹配'] },
        { year: '2022', title: '严苛设备规范', subtitle: '在线数字化教学标准', desc: '针对远程在线辅导制定严格的高性能电脑硬件、数位手写板及高速网络准入标准。', metrics: ['HD 高清数位手写板', '高速光纤网络标准', '实时音视频质检'] },
        { year: '2023', title: '持续学业评估', subtitle: '质量闭环与家长月报', desc: '全面推行每周学业里程碑跟踪机制，建立规范的月度家长评估报告与反馈闭环。', metrics: ['每周学业进度追踪', '月度家长评估档案', '实名考勤打卡核验'] },
        { year: '2024', title: '课程体系完备', subtitle: '国际与国家课程双轨精通', desc: '深度整合埃塞俄比亚国家部考备考方案与剑桥IGCSE及IB国际文凭课程辅导体系。', metrics: ['剑桥 IGCSE 与 IB 课程', '6、8、12年级全国统考', '资深考纲专家团队'] },
        { year: '2025', title: '区域中心成立', subtitle: '全国四大区域协调中心', desc: '在哈瓦萨、比绍夫图、巴赫达尔与阿达马四大重点城市设立区域学术协调分支中心。', metrics: ['4 大区域协调中心', '辐射全国核心城市', '统一高标准教学品质'] },
        { year: '2026', title: '卓越运营典范', subtitle: '连续5年以上行业领航', desc: '保持连续多年不间断的高品质教学纪录，所有在册导师均100%通过严格资质核验。', metrics: ['连续5+年卓越运营', '本硕博名师团队', '100%免费更换导师保障'] }
      ]
    };
  }

  if (isSw) {
    return {
      badge: 'Ilianza 2020 • Miaka 5+ ya Huduma Endelevu na Bora',
      title: 'Safari Yetu na Historia ya Uongozi wa Kielimu Unaotegemewa',
      desc: 'Kituo cha Mafunzo cha Ador kilianzishwa mwaka 2020 kikiwa na dhamira thabiti ya kuwawezesha wanafunzi kupitia mafunzo binafsi ya ana kwa ana (1-kwa-1). Katika kila mwaka unaofuata, tumepanua viwango vyetu vya ufundishaji na wigo wa kijiografia.',
      yearLabel: 'Mwaka wa Kuanzishwa',
      milestones: [
        { year: '2020', title: 'Mwanzo na Uanzilishi', subtitle: 'Msingi wa Taasisi', desc: 'Kituo cha Mafunzo cha Ador kilianzishwa rasmi kwa kiwango cha juu cha ufundishaji wa 1-kwa-1.', metrics: ['Walimu Waliothibitishwa 100%', 'Mafunzo ya 1-kwa-1 Nyumbani', 'Tathmini ya Awali'] },
        { year: '2021', title: 'Upanuzi wa Kitaifa', subtitle: 'Huduma Jijini Kote', desc: 'Kupanga na kusambaza huduma za mafunzo ya nyumbani katika wilaya na mitaa yote mikuu.', metrics: ['Wilaya Zote Zimefikiwa', 'Waratibu wa Kanda', 'Upangaji wa Haraka'] },
        { year: '2022', title: 'Viwango vya Kiteknolojia', subtitle: 'Miundombinu ya Mtandaoni', desc: 'Kuanzisha masharti magumu ya vifaa vya kisasa vya kidijitali kwa ajili ya masomo ya mtandaoni.', metrics: ['Tableti za Kidijitali HD', 'Mtandao wa Kasi ya Juu', 'Ukaguzi wa Ubora'] },
        { year: '2023', title: 'Tathmini Endelevu', subtitle: 'Ripoti za Wazazi za Kila Mwezi', desc: 'Kuzindua mfumo wa ufuatiliaji wa maendeleo ya kila wiki pamoja na ripoti za maoni ya wazazi.', metrics: ['Ufuatiliaji wa Kila Wiki', 'Ripoti ya Mwezi kwa Mzazi', 'Uthibitisho wa Mahudhurio'] },
        { year: '2024', title: 'Umahiri wa Mitaala', subtitle: 'Mitaala ya Kimataifa na Kitaifa', desc: 'Kuunganisha maandalizi ya mitihani ya kitaifa pamoja na mitaala ya kimataifa ya Cambridge na IB.', metrics: ['Mitaala ya Cambridge na IB', 'Mitihani ya Darasa 6, 8 na 12', 'Wataalamu wa Mitihani'] },
        { year: '2025', title: 'Vituo vya Mikoani', subtitle: 'Mtandao wa Kitaifa', desc: 'Kufungua vituo vipya vya uratibu wa kitaaluma katika miji ya Hawasa, Bishoftu, Bahir Dar na Adama.', metrics: ['Vituo 4 vya Mikoani', 'Ufikiaji wa Kitaifa', 'Ubora Sawa wa Elimu'] },
        { year: '2026', title: 'Ubora wa Uendeshaji', subtitle: 'Miaka 5+ ya Uongozi Bora', desc: 'Kutoa huduma endelevu isiyokatizwa kupitia timu ya walimu waliokaguliwa na kuidhinishwa 100%.', metrics: ['Miaka 5+ Mfululizo', 'Walimu wa BSc / MSc / PhD', 'Dhamana ya Kubadilisha Mwalimu'] }
      ]
    };
  }

  // English fallback + matches other languages smoothly
  return {
    badge: 'Initiated in 2020 • 5+ Consecutive Service Giving Years',
    title: 'Our Journey & Legacy of Trusted Academic Leadership',
    desc: 'Ador Tutorial Center was founded in 2020 with an unwavering commitment to empowering Ethiopian students through personalized 1-on-1 tutoring. Across every consecutive year, we have steadily expanded our pedagogical standards, technology requirements, and regional coverage.',
    yearLabel: 'Year of Initiation',
    milestones: [
      {
        year: '2020',
        title: 'Initiation & Institutional Inception',
        subtitle: 'Founding Charter & Pedagogical Standard',
        desc: 'Founded Ador Tutorial Center in Addis Ababa with a rigorous 5-stage educator vetting protocol, diagnostic baseline testing, and individualized 1-on-1 home tutoring syllabi for KG through Grade 12 learners.',
        metrics: ['100% Vetted Tutors', '1-on-1 Home Model', 'Diagnostic Intake']
      },
      {
        year: '2021',
        title: 'Metropolitan & Sub-City Expansion',
        subtitle: 'City-Wide Dispatch Network',
        desc: 'Extended personalized 1-on-1 home tutoring across all Addis Ababa sub-cities and metropolitan neighborhoods (Bole, CMC, Old Airport, Kazanchis, and Ayat) with dedicated zone academic coordinators.',
        metrics: ['All Sub-Cities Covered', 'Zone Coordinators', 'Rapid Home Dispatch']
      },
      {
        year: '2022',
        title: 'Mandated Digital & Hardware Standard',
        subtitle: 'Virtual Instruction Infrastructure',
        desc: 'Introduced mandatory hardware and connectivity specifications for all virtual educators—including Core-i series workstations, digital stylus math tablets, noise-isolating HD headsets, and high-speed fiber links.',
        metrics: ['HD Stylus Tablets', 'Fiber-Grade Uplink', 'Live Audio/Video Audit']
      },
      {
        year: '2023',
        title: 'Consistent Pedagogical Evaluation',
        subtitle: 'Quality Assurance & Parent Reporting',
        desc: 'Implemented structured weekly academic milestone tracking, time-stamped daily attendance verification, and comprehensive 7-page monthly parent evaluation dossiers with direct coordinator follow-up calls.',
        metrics: ['Weekly Milestones', '7-Page Parent Dossier', 'Verified Attendance']
      },
      {
        year: '2024',
        title: 'International & National Curricula Mastery',
        subtitle: 'Global & Ministry Curriculum Alignment',
        desc: 'Integrated comprehensive Ethiopian National Ministry (Grades 6, 8, and 12 ESSLCE) exam preparation with specialized international curricula coaching for British Cambridge IGCSE, AS/A-Level, IB Diploma, and AP courses.',
        metrics: ['Cambridge & IB Tracks', 'ESSLCE & Ministry Prep', 'Past-Paper Mastery']
      },
      {
        year: '2025',
        title: 'Regional Academic Coordination Hubs',
        subtitle: 'Nationwide Educational Footprint',
        desc: 'Established dedicated regional academic coordination hubs and vetted educator networks in Hawasa, Bishoftu, Bahir Dar, and Adama to serve families across Ethiopia with uniform institutional quality.',
        metrics: ['4 Regional Hubs', 'Multi-City Network', 'Uniform Vetting']
      },
      {
        year: '2026',
        title: 'Unbroken Operational Excellence',
        subtitle: '5+ Years of Institutional Leadership',
        desc: 'Maintained 5+ consecutive years of unbroken academic leadership powered by 100% verified BSc, MSc, and PhD educators, real-time parent-tutor-admin portals, and our 100% complimentary tutor replacement guarantee.',
        metrics: ['5+ Consecutive Years', 'BSc / MSc / PhD Faculty', 'Free Replacement Guarantee']
      }
    ]
  };
};

export interface HowWeDoItPillar {
  num: string;
  title: string;
  desc: string;
  badge: string;
}

export interface HowWeDoItContent {
  tag: string;
  title: string;
  desc: string;
  pillars: HowWeDoItPillar[];
}

export const getLocalizedHowWeDoIt = (lang: SupportedLanguage | string = 'en'): HowWeDoItContent => {
  const isAm = lang === 'am';
  const isOm = lang === 'om';
  const isTi = lang === 'ti';
  const isSo = lang === 'so';
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const isDe = lang === 'de';
  const isZh = lang === 'zh';
  const isSw = lang === 'sw';

  if (isAm) {
    return {
      tag: 'የአሰራር ጥራት እና የአገልግሎት ማረጋገጫ',
      title: 'እንዴት እንደምንሰራው፡ የአዶር የጥራት አሰራር ደረጃ',
      desc: 'እያንዳንዱ የማጠናከሪያ ክፍለ-ጊዜ በኩባንያው የተደነገጉ ከፍተኛ ጥራት ባላቸው የቴክኖሎጂ መሳሪያዎች፣ በተከታታይ የመምህራን ግምገማ እና እጅግ በተደራጀ እና ኃላፊነት በሚሰማው አስተዳደራዊ መዋቅር የሚመራ ነው።',
      pillars: [
        {
          num: '01',
          title: 'ብቁ እና የተመረጡ መምህራን',
          desc: 'አዶር በBSc፣ MSc፣ MA እና PhD የተረጋገጠ የትምህርት ዝግጅት ያላቸውን ከፍተኛ መምህራን ያቀርባል። እያንዳንዱ መምህር ከመመደቡ በፊት ጥብቅ የጀርባ ምርመራ፣ የትምህርት ብቃት ፈተና እና የቃለ-መጠይቅ ማጣሪያ ያልፋል።',
          badge: 'የተረጋገጠ የትምህርት ማስረጃ'
        },
        {
          num: '02',
          title: 'ግዴታ የተደረጉ ጥራት ያላቸው የቴክኖሎጂ መሳሪያዎች',
          desc: 'ለኦንላይን ትምህርት ማዕከላችን ሁሉም መምህራን ጥራት ያላቸውን መሳሪያዎች እንዲጠቀሙ በጥብቅ ይደነግጋል፡- Core-i ተከታታይ ላፕቶፖች፣ ለቀጥታ የሂሳብና ሳይንስ ስሌት ዲጂታል ብዕር እና ታብሌት፣ ፈጣን ፋይበር ኢንተርኔት እና የድምፅ ማጣሪያ ያላቸው ሄድሴቶች።',
          badge: 'ያለ መቆራረጥ ጥራት ያለው ኦዲዮ እና ቪዲዮ'
        },
        {
          num: '03',
          title: 'ተከታታይ የመምህራን ግምገማ',
          desc: 'መምህራን ያለማቋረጥ ይገመገማሉ። የአካዳሚክ አስተባባሪዎች ሳምንታዊ የተማሪዎችን የትምህርት እድገት ይመረምራሉ፣ ወርሃዊ ሪፖርቶችን ያጸድቃሉ፣ እና የማስተማር ጥራትን ለመጠበቅ ከወላጆች ጋር ቀጥተኛ የስልክ ውይይት ያደርጋሉ።',
          badge: 'ቀጣይነት ያለው የማስተማር ጥራት ቁጥጥር'
        },
        {
          num: '04',
          title: 'የአዶር ማዕከል ምን ያህል የተደራጀ እንደሆነ',
          desc: 'አዶር በከፍተኛ ስነ-ስርዓት ይሰራል፡ ዲጂታላይዝድ የተደረጉ የማስተማሪያ ከሪኩለሞች፣ ከቀን መቁጠሪያ ጋር የተገናኘ የሰዓት መደብ፣ የሰዓት ማህተም ያለው የክትትል ማረጋገጫ እና ግልጽ የክፍያ አሰራር።',
          badge: 'ማዕከላዊ የአሰራር እና የሰዓት ቁጥጥር'
        },
        {
          num: '05',
          title: 'የአዶር ማዕከል ምን ያህል ኃላፊነት የሚሰማው እንደሆነ',
          desc: 'ለልጅዎ የትምህርት ጉዞ ሙሉ ተቋማዊ ኃላፊነት እንወስዳለን። የተመደበው መምህር ከጠበቁት በታች ከሆነ ወዲያውኑ ያለ ተጨማሪ ክፍያ ሌላ መምህር እንተካለን። የተማሪዎችን ደህንነት፣ የስነ-ምግባር ደንቦችን እና ግልጽ የፋይናንስ አሰራርን እናከብራለን።',
          badge: '100% ተጠያቂነት እና የተማሪዎች ደህንነት ቁርጠኝነት'
        }
      ]
    };
  }

  if (isOm) {
    return {
      tag: 'Qulqullina Hojii fi Mirkaneessa Tajaajilaa',
      title: 'Akkaataa Itti Hojjennu: Sadarkaa Hojii Adoor',
      desc: "Kutaan barnoota dabalataa hundi meeshaalee teeknoolojii qulqullina qabaniin, gamaaggama barsiisotaa walirraa hin cinneen fi caasaa bulchiinsaa qindaa'ee fi itti gaafatamummaa qabuun hoogganama.",
      pillars: [
        {
          num: '01',
          title: 'Barsiisota Gahumsa Qaban',
          desc: 'Adoor barsiisota BSc, MSc, MA fi PhD qaban dhiyeessa. Barsiisaan kamiyyuu ramadamuu dura qorannoo ragaa fi qormaata dandeettii ni darba.',
          badge: "Ragaa Barnootaa Mirkanaa'e"
        },
        {
          num: '02',
          title: 'Meeshaalee Teeknoolojii Qulqullina Qaban',
          desc: 'Barnoota toora interneetiitiif barsiisonni laappitooppii gaarii, iskiriinii harkaan barreeffamu fi sarara interneetii saffisaa akka fayyadaman dirqama godha.',
          badge: 'Viidiyoo fi Sagalee Qulqulluu'
        },
        {
          num: '03',
          title: 'Barsiisota Walitti Fufiinsaan Gamaaggamuu',
          desc: "Qindeessitoonni barnootaa gabaasa torbanii qoratu, gabaasa ji'aa mirkaneessu, fi maatii waliin bilbilaan qunnamtii taasisu.",
          badge: 'Qulqullina Barnootaa Hordofuu'
        },
        {
          num: '04',
          title: "Giddugalli Adoor Hammam Akka Qindaa'e",
          desc: "Adoor sagantaa sirriin hojjeta: sagantaa barumsaa diijitaalaa, sa'aatii sirrii, fi hordoffii hirmaannaa amansiisaa.",
          badge: "Hoggansa Sa'aatii fi Hojii Qindaa'aa"
        },
        {
          num: '05',
          title: 'Giddugalli Adoor Hammam Itti Gaafatamummaa Qaba',
          desc: "Barnoota daa'ima keessaniif itti gaafatamummaa guutuu fudhanna. Barsiisaan ramadame yoo isin hin gammachiifne yeruma sana jijjiirra.",
          badge: '100% Itti Gaafatamummaa'
        }
      ]
    };
  }

  if (isTi) {
    return {
      tag: 'ጽሬት ኣሰራርሓን ውሕስነት ኣገልግሎትን',
      title: 'ከመይ ጌርና ንሰርሖ፡ መለክዒ ብቕዓት ኣዶር',
      desc: 'ነፍሲ ወከፍ ናይ ትምህርቲ ክፍለ-ግዜ ብዝለዓለ ቴክኖሎጂን ብቑዕ ምምሕዳርን ዝተሓገዘ እዩ።',
      pillars: [
        {
          num: '01',
          title: 'ብቑዓት መማህራን',
          desc: 'ኣዶር ናይ ዲግሪን ማስተርስን ዶክተሬትን ዘለዎም ብቑዓት መማህራን የቕርብ።',
          badge: 'ዝተረጋገጸ ናይ ትምህርቲ ደረጃ'
        },
        {
          num: '02',
          title: 'ግዴታ ዝኾኑ ናይ ቴክኖሎጂ መሳርሒታት',
          desc: 'ንኦንላይን ትምህርቲ ዝኸውን ዘመናዊ ኮምፒተርን ቅልጡፍ ኢንተርኔትን ብግዴታ ንጥቀም።',
          badge: 'ጽሬት ዘለዎ ድምጽን ምስልን'
        },
        {
          num: '03',
          title: 'ቀጻሊ ናይ መማህራን ምግምጋም',
          desc: 'መማህራን ቀጻሊ ይግምገሙ፡ ካብ ወለዲ ድማ ስሩዕ ርእይቶ ይውሰድ።',
          badge: 'ቀጻሊ ናይ ጽሬት ቁጽጽር'
        },
        {
          num: '04',
          title: 'ኣዶር ክሳብ ክንደይ ውዱብ ምዃኑ',
          desc: 'ኣዶር ብዝለዓለ ስርዓት ይሰርሕ፡ ጽፉፍ ናይ ሰዓታት ምሕደራን ግሉጽ ኣሰራርሓን።',
          badge: 'ማእከላይ ናይ ግዜን ስራሕን ቁጽጽር'
        },
        {
          num: '05',
          title: 'ኣዶር ክሳብ ክንደይ ሓላፍነታዊ ምዃኑ',
          desc: 'ንትምህርቲ ውላድኩም ምሉእ ሓላፍነት ንወስድ። እንተዘይተሰማሚዕኩም ድማ ብቕጽበት ካልእ መምህር ንትክእ።',
          badge: '100% ተሓታትነትን ሓላፍነትን'
        }
      ]
    };
  }

  if (isSo) {
    return {
      tag: 'Tayo Shaqo & Dammaanad Adeeg',
      title: 'Sida Aan u Shaqeyno: Heerka Shaqo ee Ador',
      desc: 'Kalfadhi kasta oo cashar ah waxaa hagaya qalab farsamo oo tayo sare leh, qiimeyn joogto ah oo lagu sameeyo macallimiinta, iyo qaab-dhismeed maamul oo nidaamsan.',
      pillars: [
        {
          num: '01',
          title: 'Macallimiin Khibrad Leh oo La Xaqiijiyey',
          desc: 'Ador waxay bixisaa macallimiin leh shahaadooyinka BSc, MSc, MA iyo PhD. Macallin kasta waxaa lagu sameeyaa baaritaan qoto dheer.',
          badge: 'Shahaado Tacliimeed oo La Xaqiijiyey'
        },
        {
          num: '02',
          title: 'Qalab Farsamo oo Qasab Ah',
          desc: 'Waxbarashada tooska ah waxay u baahan tahay laptops wanaagsan, qalin dijitaal ah oo xisaabta lagu qoro, iyo internet dheereeya.',
          badge: 'Cod & Muuqaal Aad u Cad'
        },
        {
          num: '03',
          title: 'Qiimeynta Joogtada ah ee Macallimiinta',
          desc: 'Isku-duwayaasha tacliinta waxay kormeeraan horumarka toddobaadlaha ah waxayna la xiriiraan waalidiinta.',
          badge: 'Kormeer Tayada Waxbarashada'
        },
        {
          num: '04',
          title: 'Sida Xarunta Ador u Nidaamsan Tahay',
          desc: 'Ador waxay ku shaqeysaa nidaam sax ah: jadwal digitalka ah, xaqiijinta imaanshaha, iyo hufnaan buuxda.',
          badge: 'Maamul Dhexe oo Nidaamsan'
        },
        {
          num: '05',
          title: 'Mas\'uuliyadda Xarunta Ador Qaadato',
          desc: 'Waxaan mas\'uuliyad buuxda ka qaadanaa waxbarashada ilmahaaga. Haddii aadan ku qancin macallinka, waxaan ku beddeleynaa si degdeg ah.',
          badge: '100% Mas\'uuliyad & Daryeel Arday'
        }
      ]
    };
  }

  if (isAr) {
    return {
      tag: 'الانضباط التشغيلي وضمان الجودة المعتمدة',
      title: 'كيف نعمل: معايير التشغيل المعتمدة في مركز أدور',
      desc: 'تدار جميع الجلسات التعليمية باستخدام أجهزة تقنية عالية الجودة ملزمة، وتقييم مستمر للمعلمين، وهيكل إداري منظم ومسؤول بأعلى درجات الاحترافية.',
      pillars: [
        {
          num: '01',
          title: 'معلمون خبراء ومعتمدون',
          desc: 'يوفر أدور نخبة من المعلمين الحاصلين على شهادات البكالوريوس والماجستير والدكتوراه مع فحص دقيق للكفاءة والسيرة الذاتية.',
          badge: 'مؤهلات أكاديمية موثقة'
        },
        {
          num: '02',
          title: 'أجهزة تقنية عالية المواصفات إلزامية',
          desc: 'يلتزم معلمونا باستخدام حواسيب حديثة، وشاشات رسم وكتابة رقمية لحل مسائل الرياضيات، واتصال فائق السرعة عبر الألياف البصرية.',
          badge: 'صوت وفيديو عالي الدقة دون انقطاع'
        },
        {
          num: '03',
          title: 'تقييم مستمر ودقيق للمعلمين',
          desc: 'تدقيق أسبوعي لسجلات تقدم الطلاب واعتماد التقارير الشهرية وإجراء اتصالات مباشرة مع أولياء الأمور لضمان أعلى مستويات الجودة.',
          badge: 'تدقيق تربوي دوري'
        },
        {
          num: '04',
          title: 'قمة التنظيم والانضباط المؤسسي',
          desc: 'يعمل مركز أدور بنظام محكم: مناهج مرقمنة، جداول زمنية متزامنة بدقة، وتوثيق وقت الحضور بنظام رقمي شفاف.',
          badge: 'إدارة مركزية دقيقة للمواعيد'
        },
        {
          num: '05',
          title: 'المسؤولية الكاملة والالتزام تجاه الطالب',
          desc: 'نتحمل المسؤولية المؤسسية الكاملة عن رحلة تعلم طفلك، مع ضمان استبدال المعلم فوراً ومجاناً في حال عدم الرضا.',
          badge: 'مسؤولية 100% ورعاية مكرسة للطلاب'
        }
      ]
    };
  }

  if (isFr) {
    return {
      tag: 'Rigueur Opérationnelle & Garantie Qualité',
      title: 'Comment Nous Procédons : Les Normes Opérationnelles Ador',
      desc: 'Chaque séance de tutorat s\'appuie sur des équipements technologiques de pointe obligatoires, une évaluation pédagogique continue et une organisation administrative irréprochable.',
      pillars: [
        {
          num: '01',
          title: 'Enseignants Experts Certifiés',
          desc: 'Ador sélectionne des éducateurs qualifiés (Licence, Master, Doctorat). Chaque tuteur réussit un test de compétences approfondi.',
          badge: 'Diplômes Académiques Vérifiés'
        },
        {
          num: '02',
          title: 'Équipements Technologiques Requis',
          desc: 'Pour les cours en ligne, nos tuteurs utilisent des ordinateurs performants, des tablettes graphiques interactives et une connexion fibre.',
          badge: 'Audio/Vidéo HD sans Latence'
        },
        {
          num: '03',
          title: 'Évaluation Pédagogique Continue',
          desc: 'Les coordinateurs pédagogiques analysent les progrès hebdomadaires et échangent régulièrement avec les parents d\'élèves.',
          badge: 'Audit Qualité Pédagogique Permanent'
        },
        {
          num: '04',
          title: 'Une Organisation Méthodique & Rigoureuse',
          desc: 'Ador fonctionne avec une rigueur absolue : programmes numérisés, planification synchronisée et horodatage certifié des présences.',
          badge: 'Pilotage Opérationnel Centralisé'
        },
        {
          num: '05',
          title: 'Engagement Institutionnel & Responsabilité',
          desc: 'Nous assumons l\'entière responsabilité du parcours éducatif de votre enfant, incluant le remplacement immédiat sans frais si nécessaire.',
          badge: '100% de Responsabilité & Éthique'
        }
      ]
    };
  }

  if (isEs) {
    return {
      tag: 'Rigor Operativo y Mandato de Calidad',
      title: 'Cómo lo Hacemos: El Estándar Operativo de Ador',
      desc: 'Cada sesión de tutoría está respaldada por dispositivos tecnológicos de alta calidad obligatorios, evaluación continua de los docentes y una estructura administrativa transparente.',
      pillars: [
        {
          num: '01',
          title: 'Tutores Expertos Verificados',
          desc: 'Ador proporciona educadores de primer nivel con títulos de Licenciatura, Maestría y Doctorado verificados y exámenes de idoneidad pedagógica.',
          badge: 'Credenciales Académicas Verificadas'
        },
        {
          num: '02',
          title: 'Dispositivos Tecnológicos Obligatorios',
          desc: 'Exigimos computadoras portátiles potentes, tabletas gráficas digitales para resolver ciencias/matemáticas en vivo e internet de alta velocidad.',
          badge: 'Audio y Video Cristalinos sin Retardo'
        },
        {
          num: '03',
          title: 'Evaluación Constante de Tutores',
          desc: 'Supervisión pedagógica continua con auditorías de progreso semanal y contacto directo telefónico con los padres de familia.',
          badge: 'Auditorías Pedagógicas Periódicas'
        },
        {
          num: '04',
          title: 'Una Estructura Altamente Organizada',
          desc: 'Operamos con precisión: planes de estudio digitalizados, calendarios sincronizados y control de asistencia con sello temporal.',
          badge: 'Control Centralizado de Horarios'
        },
        {
          num: '05',
          title: 'Responsabilidad Institucional Total',
          desc: 'Asumimos total responsabilidad por el aprendizaje de su hijo, garantizando el reemplazo inmediato del tutor si no cumple sus expectativas.',
          badge: '100% Compromiso y Rendición de Cuentas'
        }
      ]
    };
  }

  if (isDe) {
    return {
      tag: 'Operative Strenge & Qualitätsgarantie',
      title: 'Wie wir arbeiten: Der operative Ador-Standard',
      desc: 'Jede Unterrichtsstunde basiert auf verbindlichen High-Tech-Geräten, kontinuierlicher Evaluierung und einer vorbildlich organisierten Administration.',
      pillars: [
        {
          num: '01',
          title: 'Geprüfte Fachlehrkräfte',
          desc: 'Ador stellt hochqualifizierte Lehrkräfte mit akademischen Abschlüssen (BSc, MSc, Promotion) nach strenger Eignungsprüfung.',
          badge: 'Verifizierte Universitätsabschlüsse'
        },
        {
          num: '02',
          title: 'Verbindliche High-End-Technik',
          desc: 'Pflichtausstattung für Online-Lehre: Leistungsfähige Laptops, Grafiktabletts für mathematische Rechnungen und Highspeed-Internet.',
          badge: 'Glasklare Audio- & Videoübertragung'
        },
        {
          num: '03',
          title: 'Regelmäßige Lehrerevaluierung',
          desc: 'Akademische Koordinatoren prüfen wöchentliche Lernfortschritte und führen regelmäßige Feedbackgespräche mit den Eltern.',
          badge: 'Laufende Qualitätsaudits'
        },
        {
          num: '04',
          title: 'Höchste organisatorische Präzision',
          desc: 'Ador arbeitet mit digitalisierten Lehrplänen, synchronisierten Stundenplänen und manipulationssicheren Anwesenheitsnachweisen.',
          badge: 'Zentralisierte Stundenplankontrolle'
        },
        {
          num: '05',
          title: 'Volle institutionelle Verantwortung',
          desc: 'Wir übernehmen die volle Verantwortung für den Bildungserfolg Ihres Kindes inklusive kostenlosem Lehrkraftwechsel bei Bedarf.',
          badge: '100% Verlässlichkeit & Sorgfaltspflicht'
        }
      ]
    };
  }

  if (isZh) {
    return {
      tag: '严谨教学运营体系与品质保障',
      title: '我们如何践行：Ador标准化教学运营体系',
      desc: '每一节辅导课均配备公司强制规范的高性能数码教学设备、实行持续的教职人员考核机制，并由严密有序、高度负责的行政架构全程护航。',
      pillars: [
        {
          num: '01',
          title: '严选名校资深师资',
          desc: 'Ador选拔持有理学/文学学士、硕士乃至博士学位的名师，所有任课教师入驻前均通过严格背景调查与专业试讲评估。',
          badge: '官方学历与资质双重认证'
        },
        {
          num: '02',
          title: '强制规范高规格教学硬件',
          desc: '针对线上课程，全面强制配备Core-i系列高性能电脑、数位手写板、光纤高速宽带与高清降噪耳麦，确保课堂如临现场。',
          badge: '零延迟超高清音视频体验'
        },
        {
          num: '03',
          title: '全周期教师考核与辅导督导',
          desc: '教学督导每周审核学生进步记录，审阅月度评测，并与家长直接沟通回访，全方位把控教学质量。',
          badge: '定期教学质量全维度审计'
        },
        {
          num: '04',
          title: '井然有序的现代化行政架构',
          desc: 'Ador实施标准化运作：数字化教案、日程表精准同步、课堂出勤时间戳即时认证，以及透明化的课时核算系统。',
          badge: '中枢化课程与考勤精密管控'
        },
        {
          num: '05',
          title: '全方位的机构担当与信誉保障',
          desc: '我们对孩子的学业成长负全部机构责任。如对辅导效果未达预期，承诺立即免费调换教师，全心护航学生成长。',
          badge: '100% 责任担当与学生福祉承诺'
        }
      ]
    };
  }

  if (isSw) {
    return {
      tag: 'Kiwango cha Uendeshaji & Uhakikisho wa Ubora',
      title: 'Jinsi Tunavyofanya Kazi: Kiwango cha Utendaji cha Ador',
      desc: 'Kila kipindi cha masomo kinaendeshwa kwa kutumia vifaa bora vya kiteknolojia vilivyowekwa kisheria, tathmini endelevu ya walimu, na muundo thabiti wa kiutawala.',
      pillars: [
        {
          num: '01',
          title: 'Walimu Waliobobea na Walioidhinishwa',
          desc: 'Ador hutoa walimu wenye shahada za BSc, MSc, MA na PhD walioidhinishwa baada ya kupitia usaili mgumu wa umahiri.',
          badge: 'Vyeti vya Kielimu Vilivyothibitishwa'
        },
        {
          num: '02',
          title: 'Vifaa Bora vya Teknolojia vya Lazima',
          desc: 'Kwa masomo ya mtandaoni, kampuni yetu inalazimisha matumizi ya kompyuta za kisasa, kalamu za kidijitali za masuala ya hisabati, na mtandao wa kasi.',
          badge: 'Sauti na Picha Safi Bila Kukwama'
        },
        {
          num: '03',
          title: 'Tathmini Endelevu ya Walimu',
          desc: 'Waratibu wa masomo huchunguza maendeleo ya wanafunzi kila wiki na kupiga simu kwa wazazi ili kudumisha ubora wa juu wa ufundishaji.',
          badge: 'Ukaguzi wa Mara kwa Mara wa Ubora'
        },
        {
          num: '04',
          title: 'Kiwango cha Juu cha Mpangilio wa Kazi',
          desc: 'Ador inafanya kazi kwa mpangilio makini: mitaala ya kidijitali, ratiba zilizosawazishwa, na uthibitisho wa mahudhurio ya kila siku.',
          badge: 'Udhibiti Mkuu wa Ratiba na Uendeshaji'
        },
        {
          num: '05',
          title: 'Uwajibikaji Kamili wa Kituo cha Ador',
          desc: 'Tunachukua uwajibikaji kamili wa safari ya kielimu ya mtoto wako. Ikiwa mwalimu hakidhi matarajio yako, tunambadilisha mara moja bila gharama ya ziada.',
          badge: 'Uwajibikaji wa 100% kwa Ustawi wa Mwanafunzi'
        }
      ]
    };
  }

  return {
    tag: 'Operational Rigor & Quality Mandate',
    title: 'How We Do It: The Ador Operational Standard',
    desc: 'Every tutorial session is powered by company-mandated high quality tech devices, continuous tutor evaluation, and an exceptionally organized and responsible administrative structure.',
    pillars: [
      {
        num: '01',
        title: 'Vetted Expert Tutors',
        desc: 'Ador provides top-tier educators with verified BSc, MSc, MA, and PhD qualifications. Every tutor undergoes rigorous background screening, subject competency examinations, and pedagogical interview checks before placement.',
        badge: 'Verified Academic Credentials'
      },
      {
        num: '02',
        title: 'Mandated High-Quality Tech Devices',
        desc: 'For online tutoring, our company strictly mandates that all tutors use high-quality tech devices: core-i series laptops, digital drawing stylus pads for live math/science solving, high-speed fiber internet, and HD noise-isolation headsets.',
        badge: 'Zero Latency & Crystal Clear Audio/Video'
      },
      {
        num: '03',
        title: 'Tutors Evaluated Consistently',
        desc: 'Tutors are evaluated continuously. Academic coordinators audit weekly student progress logs, review monthly evaluations, and conduct direct parent feedback calls to maintain peak teaching effectiveness.',
        badge: 'Ongoing Pedagogical Quality Audits'
      },
      {
        num: '04',
        title: 'How Organized We Are',
        desc: 'Ador operates with military precision: digitized lesson syllabi, calendar-synced scheduling, time-stamped attendance verification, and transparent tuition dropbox systems. Everything is monitored in real-time.',
        badge: 'Centralized Operations & Timetable Control'
      },
      {
        num: '05',
        title: 'How Responsible Ador Tutorial Center Is',
        desc: "We take full institutional responsibility for your child's learning journey. If an assigned tutor does not meet your expectations, we immediately provide a complimentary replacement. We uphold child safety ethics, code of conduct compliance, and transparent financial reporting across all engagements.",
        badge: '100% Accountability & Student Welfare Commitment'
      }
    ]
  };
};

// ============================================================================
// CENTRALIZED 11-LANGUAGE DYNAMIC RECORD TRANSLATOR & RTL ENGINE
// ============================================================================

export const SUPPORTED_PLATFORM_LANGUAGES: readonly SupportedLanguage[] = [
  'en', 'am', 'om', 'ti', 'so', 'ar', 'fr', 'es', 'de', 'zh', 'sw'
] as const;

/**
 * Clean RTL direction detection for Arabic ('ar') while preserving the
 * two-tone #004AAD / #FFFFFF layout across all 11 languages.
 */
export function isRtlLanguage(lang: SupportedLanguage | string = 'en'): boolean {
  return String(lang).toLowerCase().trim() === 'ar';
}

export function getLanguageDirection(lang: SupportedLanguage | string = 'en'): 'rtl' | 'ltr' {
  return isRtlLanguage(lang) ? 'rtl' : 'ltr';
}

export function getRtlLayoutAttrs(lang: SupportedLanguage | string = 'en'): {
  dir: 'rtl' | 'ltr';
  lang: string;
} {
  const rtl = isRtlLanguage(lang);
  return {
    dir: rtl ? 'rtl' : 'ltr',
    lang: String(lang || 'en').toLowerCase().trim(),
  };
}

/**
 * Translates dynamic status pills across all 11 platform languages:
 * Pending Verification, Approved, Declined, Open, Filled, Active,
 * Under Review, Dispatched, Verified, Rejected, Unpaid, Cleared, Assigned, etc.
 */
const STATUS_PILL_DICTIONARY: Record<string, Record<SupportedLanguage, string>> = {
  'pending verification': {
    en: 'Pending Verification',
    am: 'ማረጋገጫ በመጠባበቅ ላይ',
    om: 'Mirkaneessa Eegaa Jira',
    ti: 'ምርግጋጽ ይጽበ ኣሎ',
    so: 'Sugaya Xaqiijinta',
    ar: 'قيد التحقق والمراجعة',
    fr: 'En attente de vérification',
    es: 'Pendiente de verificación',
    de: 'Verifizierung ausstehend',
    zh: '待核验',
    sw: 'Inasubiri Uthibitisho',
  },
  'pending review': {
    en: 'Pending Review',
    am: 'ምርመራ በመጠባበቅ ላይ',
    om: 'Qorannoo Eegaa Jira',
    ti: 'ምርመራ ይጽበ ኣሎ',
    so: 'Sugaya Dib-u-eegista',
    ar: 'قيد المراجعة',
    fr: 'En attente d\'examen',
    es: 'Pendiente de revisión',
    de: 'Prüfung ausstehend',
    zh: '待审核',
    sw: 'Inasubiri Ukaguzi',
  },
  'pending admin review': {
    en: 'Pending Admin Review',
    am: 'በአስተዳዳሪ ምርመራ ላይ',
    om: 'Qorannoo Bulchiinsaa Eegaa Jira',
    ti: 'ብኣመሓዳሪ ኣብ ምምርማር ይርከብ',
    so: 'Sugaya Dib-u-eegista Maamulka',
    ar: 'في انتظار مراجعة الإدارة',
    fr: 'En attente de revue admin',
    es: 'Pendiente de revisión administrativa',
    de: 'Prüfung durch Admin ausstehend',
    zh: '等待管理员审核',
    sw: 'Inasubiri Ukaguzi wa Utawala',
  },
  'pending parent approval': {
    en: 'Pending Parent Approval',
    am: 'የወላጅ ማረጋገጫ በመጠባበቅ ላይ',
    om: 'Mirkaneessa Maatii Eegaa Jira',
    ti: 'መረጋገጺ ወላዲ ይጽበ ኣሎ',
    so: 'Sugaya Oggolaanshaha Waalidka',
    ar: 'في انتظار موافقة ولي الأمر',
    fr: 'En attente d\'approbation parentale',
    es: 'Pendiente de aprobación de los padres',
    de: 'Elternfreigabe ausstehend',
    zh: '等待家长确认',
    sw: 'Inasubiri Idhini ya Mzazi',
  },
  'pending': {
    en: 'Pending',
    am: 'በመጠባበቅ ላይ',
    om: 'Eeggachaa Jira',
    ti: 'ይጽበ ኣሎ',
    so: 'Sugaya',
    ar: 'قيد الانتظار',
    fr: 'En attente',
    es: 'Pendiente',
    de: 'Ausstehend',
    zh: '待处理',
    sw: 'Inasubiri',
  },
  'approved': {
    en: 'Approved',
    am: 'የጸደቀ',
    om: 'Mirkanaa\'eera',
    ti: 'ዝጸደቐ',
    so: 'La Oggolaaday',
    ar: 'معتمد',
    fr: 'Approuvé',
    es: 'Aprobado',
    de: 'Genehmigt',
    zh: '已批准',
    sw: 'Imeidhinishwa',
  },
  'accepted': {
    en: 'Accepted',
    am: 'ተቀባይነት ያገኘ',
    om: 'Fudhatameera',
    ti: 'ተቐባልነት ዝረኸበ',
    so: 'La Aqbalay',
    ar: 'مقبول',
    fr: 'Accepté',
    es: 'Aceptado',
    de: 'Angenommen',
    zh: '已接受',
    sw: 'Imekubaliwa',
  },
  'accepted by parent': {
    en: 'Accepted by Parent',
    am: 'በወላጅ የጸደቀ',
    om: 'Maatiin Fudhatameera',
    ti: 'ብወላዲ ዝጸደቐ',
    so: 'Waalidku Aqbalay',
    ar: 'معتمد من ولي الأمر',
    fr: 'Accepté par le parent',
    es: 'Aceptado por el padre',
    de: 'Von Eltern akzeptiert',
    zh: '家长已核准',
    sw: 'Imekubaliwa na Mzazi',
  },
  'declined': {
    en: 'Declined',
    am: 'ውድቅ የተደረገ',
    om: 'Kufifameera',
    ti: 'ዝተነጸገ',
    so: 'La Diiday',
    ar: 'مرفوض',
    fr: 'Refusé',
    es: 'Rechazado',
    de: 'Abgelehnt',
    zh: '已拒绝',
    sw: 'Imekataliwa',
  },
  'declined by parent': {
    en: 'Declined by Parent',
    am: 'በወላጅ ውድቅ የተደረገ',
    om: 'Maatiin Kufifameera',
    ti: 'ብወላዲ ዝተነጸገ',
    so: 'Waalidku Diiday',
    ar: 'مرفوض من ولي الأمر',
    fr: 'Refusé par le parent',
    es: 'Rechazado por el padre',
    de: 'Von Eltern abgelehnt',
    zh: '家长已驳回',
    sw: 'Imekataliwa na Mzazi',
  },
  'rejected': {
    en: 'Rejected',
    am: 'ውድቅ የተደረገ',
    om: 'Kufifameera',
    ti: 'ዝተነጸገ',
    so: 'La Diiday',
    ar: 'مرفوض',
    fr: 'Rejeté',
    es: 'Rechazado',
    de: 'Abgelehnt',
    zh: '已驳回',
    sw: 'Imekataliwa',
  },
  'disputed': {
    en: 'Disputed',
    am: 'ቅሬታ የቀረበበት',
    om: 'Komii Qaba',
    ti: 'ተቓውሞ ዝቐረበሉ',
    so: 'Lagu Murmay',
    ar: 'معترض عليه',
    fr: 'Contesté',
    es: 'En disputa',
    de: 'Beanstandet',
    zh: '存在异议',
    sw: 'Imepingwa',
  },
  'open': {
    en: 'Open',
    am: 'ክፍት',
    om: 'Banaa',
    ti: 'ክፉት',
    so: 'Furan',
    ar: 'مفتوح',
    fr: 'Ouvert',
    es: 'Abierto',
    de: 'Offen',
    zh: '开放中',
    sw: 'Wazi',
  },
  'filled': {
    en: 'Filled',
    am: 'ተይዟል / ተሟልቷል',
    om: 'Guutameera',
    ti: 'ተታሒዙ / ተመሊኡ',
    so: 'Buuxsamay',
    ar: 'مكتمل / تم الشغل',
    fr: 'Pourvu',
    es: 'Cubierto',
    de: 'Besetzt',
    zh: '已满员',
    sw: 'Imejaa',
  },
  'closed': {
    en: 'Closed',
    am: 'ተዘግቷል',
    om: 'Cufameera',
    ti: 'ተዓጽዩ',
    so: 'Xiran',
    ar: 'مغلق',
    fr: 'Fermé',
    es: 'Cerrado',
    de: 'Geschlossen',
    zh: '已关闭',
    sw: 'Imefungwa',
  },
  'active': {
    en: 'Active',
    am: 'ንቁ',
    om: 'Hojirra Jira',
    ti: 'ንጡፍ',
    so: 'Firfircoon',
    ar: 'نشط',
    fr: 'Actif',
    es: 'Activo',
    de: 'Aktiv',
    zh: '活跃',
    sw: 'Inatumika',
  },
  'under review': {
    en: 'Under Review',
    am: 'በምርመራ ላይ',
    om: 'Qorannoo Jalatti',
    ti: 'ኣብ ምምርማር',
    so: 'Dib-u-eegis ku Jira',
    ar: 'قيد المراجعة والتدقيق',
    fr: 'En cours d\'examen',
    es: 'En revisión',
    de: 'In Überprüfung',
    zh: '审核中',
    sw: 'Inakaguliwa',
  },
  'dispatched': {
    en: 'Dispatched',
    am: 'ተልኳል',
    om: 'Ergameera',
    ti: 'ተላኢኹ',
    so: 'La Diray',
    ar: 'تم الإرسال',
    fr: 'Transmis',
    es: 'Enviado',
    de: 'Versandt',
    zh: '已下发',
    sw: 'Imetumwa',
  },
  'dispatched to parent': {
    en: 'Dispatched to Parent',
    am: 'ለወላጅ ተልኳል',
    om: 'Maatiif Ergameera',
    ti: 'ናብ ወላዲ ተላኢኹ',
    so: 'Waalidka loo Diray',
    ar: 'تم الإرسال لولي الأمر',
    fr: 'Transmis au parent',
    es: 'Enviado al padre',
    de: 'An Eltern versandt',
    zh: '已发送至家长',
    sw: 'Imetumwa kwa Mzazi',
  },
  'verified': {
    en: 'Verified',
    am: 'የተረጋገጠ',
    om: 'Mirkanaa\'eera',
    ti: 'ዝተረጋገጸ',
    so: 'La Xaqiijiyay',
    ar: 'موثق ومعتمد',
    fr: 'Vérifié',
    es: 'Verificado',
    de: 'Verifiziert',
    zh: '已认证',
    sw: 'Imethibitishwa',
  },
  'verified member': {
    en: 'Verified Member',
    am: 'የተረጋገጠ አባል',
    om: 'Miseensa Mirkanaa\'e',
    ti: 'ዝተረጋገጸ ኣባል',
    so: 'Xubin La Xaqiijiyay',
    ar: 'عضو معتمد',
    fr: 'Membre vérifié',
    es: 'Miembro verificado',
    de: 'Verifiziertes Mitglied',
    zh: '已认证会员',
    sw: 'Mwanachama Aliyethibitishwa',
  },
  'unpaid': {
    en: 'Unpaid',
    am: 'ያልተከፈለ',
    om: 'Hin Kaffalamne',
    ti: 'ዘይተኸፍለ',
    so: 'Aan La Bixin',
    ar: 'غير مدفوع',
    fr: 'Non payé',
    es: 'No pagado',
    de: 'Unbezahlt',
    zh: '未支付',
    sw: 'Haijalipwa',
  },
  'unpaid / pending': {
    en: 'Unpaid / Pending',
    am: 'ያልተከፈለ / በመጠባበቅ ላይ',
    om: 'Hin Kaffalamne / Eegaa',
    ti: 'ዘይተኸፍለ / ይጽበ',
    so: 'Aan La Bixin / Sugaya',
    ar: 'غير مدفوع / قيد الانتظار',
    fr: 'Non payé / En attente',
    es: 'No pagado / Pendiente',
    de: 'Unbezahlt / Ausstehend',
    zh: '未支付 / 待处理',
    sw: 'Haijalipwa / Inasubiri',
  },
  'paid': {
    en: 'Paid',
    am: 'ተከፍሏል',
    om: 'Kaffalameera',
    ti: 'ተኸፊሉ',
    so: 'La Bixiyay',
    ar: 'مدفوع',
    fr: 'Payé',
    es: 'Pagado',
    de: 'Bezahlt',
    zh: '已支付',
    sw: 'Imelipwa',
  },
  'cleared': {
    en: 'Cleared',
    am: 'የጸዳ / የተረጋገጠ',
    om: 'Qulqullaa\'eera',
    ti: 'ዝጸረየ / ዝተረጋገጸ',
    so: 'La Fasaxay',
    ar: 'تمت التصفية والاعتماد',
    fr: 'Apuré / Validé',
    es: 'Liquidado',
    de: 'Freigegeben',
    zh: '已结清',
    sw: 'Imeidhinishwa',
  },
  'assigned': {
    en: 'Assigned',
    am: 'ተመድቧል',
    om: 'Ramadameera',
    ti: 'ተመዲቡ',
    so: 'La Meel-dhigay',
    ar: 'تم التعيين',
    fr: 'Assigné',
    es: 'Asignado',
    de: 'Zugewiesen',
    zh: '已指派',
    sw: 'Imepangiwa',
  },
  'suspended': {
    en: 'Suspended',
    am: 'ታግዷል',
    om: 'Dhorkameera',
    ti: 'ተኣጊዱ',
    so: 'La Hakiyay',
    ar: 'موقوف مؤقتاً',
    fr: 'Suspendu',
    es: 'Suspendido',
    de: 'Gesperrt',
    zh: '已暂停',
    sw: 'Imesimamishwa',
  },
  'sent': {
    en: 'Sent',
    am: 'ተልኳል',
    om: 'Ergameera',
    ti: 'ተላኢኹ',
    so: 'La Diray',
    ar: 'تم الإرسال',
    fr: 'Envoyé',
    es: 'Enviado',
    de: 'Gesendet',
    zh: '已发送',
    sw: 'Imetumwa',
  },
  'received': {
    en: 'Received',
    am: 'ደርሷል',
    om: 'Ga\'eera',
    ti: 'በጺሑ',
    so: 'La Helay',
    ar: 'تم الاستلام',
    fr: 'Reçu',
    es: 'Recibido',
    de: 'Erhalten',
    zh: '已收到',
    sw: 'Imepokelewa',
  },
  'confirmed': {
    en: 'Confirmed',
    am: 'ተረጋግጧል',
    om: 'Mirkanaa\'eera',
    ti: 'ተረጋጊጹ',
    so: 'La Xaqiijiyay',
    ar: 'مؤكد',
    fr: 'Confirmé',
    es: 'Confirmado',
    de: 'Bestätigt',
    zh: '已确认',
    sw: 'Imethibitishwa',
  },
  'unconfirmed': {
    en: 'Unconfirmed',
    am: 'ያልተረጋገጠ',
    om: 'Hin Mirkanaa\'in',
    ti: 'ዘይተረጋገጸ',
    so: 'Aan La Xaqiijin',
    ar: 'غير مؤكد',
    fr: 'Non confirmé',
    es: 'Sin confirmar',
    de: 'Unbestätigt',
    zh: '未确认',
    sw: 'Haijathibitishwa',
  },
  'new': {
    en: 'New',
    am: 'አዲስ',
    om: 'Haaraa',
    ti: 'ሓድሽ',
    so: 'Cusub',
    ar: 'جديد',
    fr: 'Nouveau',
    es: 'Nuevo',
    de: 'Neu',
    zh: '新提交',
    sw: 'Mpya',
  },
  'contacted': {
    en: 'Contacted',
    am: 'ግንኙነት ተደርጓል',
    om: 'Qunnamameera',
    ti: 'ተዘራሪቡ',
    so: 'Lala Xiriiray',
    ar: 'تم التواصل',
    fr: 'Contacté',
    es: 'Contactado',
    de: 'Kontaktiert',
    zh: '已联系',
    sw: 'Amewasiliana',
  },
  'resolved': {
    en: 'Resolved',
    am: 'ተፈትቷል',
    om: 'Furmaata Argateera',
    ti: 'ተፈቲሑ',
    so: 'La Xalliyay',
    ar: 'تم الحل',
    fr: 'Résolu',
    es: 'Resuelto',
    de: 'Gelöst',
    zh: '已解决',
    sw: 'Imetatuliwa',
  },
  'contract active': {
    en: 'Contract Active',
    am: 'ውል ንቁ ነው',
    om: 'Waliigalteen Hojjataa Jira',
    ti: 'ውዕል ንጡፍ እዩ',
    so: 'Heshiisku waa Firfircoon yahay',
    ar: 'العقد نشط ومفعّل',
    fr: 'Contrat actif',
    es: 'Contrato activo',
    de: 'Vertrag aktiv',
    zh: '合同生效中',
    sw: 'Mkataba Unaendelea',
  },
  'restored': {
    en: 'Restored',
    am: 'ወደ ነበረበት ተመልሷል',
    om: 'Bakka Duraatti Deebi\'eera',
    ti: 'ናብ ዝነበሮ ተመሊሱ',
    so: 'Dib Loo Soo Celiyay',
    ar: 'تمت الاستعادة',
    fr: 'Restauré',
    es: 'Restaurado',
    de: 'Wiederhergestellt',
    zh: '已恢复',
    sw: 'Imerejeshwa',
  },
  'deleted': {
    en: 'Deleted',
    am: 'ተሰርዟል',
    om: 'Haqameera',
    ti: 'ተሰሪዙ',
    so: 'La Tirtiray',
    ar: 'محذوف',
    fr: 'Supprimé',
    es: 'Eliminado',
    de: 'Gelöscht',
    zh: '已删除',
    sw: 'Imefutwa',
  },
};

export function getLocalizedStatusPill(status: string | undefined | null, lang: SupportedLanguage | string = 'en'): string {
  if (!status) return '';
  const l = (SUPPORTED_PLATFORM_LANGUAGES.includes(lang as SupportedLanguage) ? lang : 'en') as SupportedLanguage;
  const raw = String(status).trim();
  const normalized = raw.toLowerCase().replace(/\s+/g, ' ');

  if (STATUS_PILL_DICTIONARY[normalized]?.[l]) {
    return STATUS_PILL_DICTIONARY[normalized][l];
  }

  // Handle composite status strings or emoji-prefixed statuses
  const stripped = normalized.replace(/^[^\w]+/, '').trim();
  if (STATUS_PILL_DICTIONARY[stripped]?.[l]) {
    return STATUS_PILL_DICTIONARY[stripped][l];
  }

  // Partial match for compound status labels
  for (const [key, translations] of Object.entries(STATUS_PILL_DICTIONARY)) {
    if (normalized === key || normalized.includes(key)) {
      if (normalized === key) return translations[l];
    }
  }

  return raw;
}

/**
 * Translates gender preferences across all 11 languages:
 * Male, Female, Both / No Preference, Any Gender, Male Only, Female Only
 */
const GENDER_PREFERENCE_DICTIONARY: Record<string, Record<SupportedLanguage, string>> = {
  'male': {
    en: 'Male', am: 'ወንድ', om: 'Dhiira', ti: 'ተባዕታይ', so: 'Lab',
    ar: 'ذكر', fr: 'Homme / Masculin', es: 'Masculino', de: 'Männlich', zh: '男', sw: 'Mwanaume'
  },
  'male only': {
    en: 'Male Only', am: 'ወንድ ብቻ', om: 'Dhiira Qofa', ti: 'ተባዕታይ ጥራይ', so: 'Lab Kaliya',
    ar: 'معلم ذكر فقط', fr: 'Homme uniquement', es: 'Solo masculino', de: 'Nur männlich', zh: '仅限男导师', sw: 'Mwanaume Pekee'
  },
  'male tutor': {
    en: 'Male Tutor', am: 'ወንድ መምህር', om: 'Barsiisaa Dhiiraa', ti: 'ተባዕታይ መምህር', so: 'Macallin Lab',
    ar: 'معلم ذكر', fr: 'Tuteur masculin', es: 'Tutor masculino', de: 'Männlicher Tutor', zh: '男导师', sw: 'Mwalimu wa Kiume'
  },
  'female': {
    en: 'Female', am: 'ሴት', om: 'Dubara', ti: 'ኣንስተይቲ', so: 'Dheddig',
    ar: 'أنثى', fr: 'Femme / Féminin', es: 'Femenino', de: 'Weiblich', zh: '女', sw: 'Mwanamke'
  },
  'female only': {
    en: 'Female Only', am: 'ሴት ብቻ', om: 'Dubara Qofa', ti: 'ኣንስተይቲ ጥራይ', so: 'Dheddig Kaliya',
    ar: 'معلمة أنثى فقط', fr: 'Femme uniquement', es: 'Solo femenino', de: 'Nur weiblich', zh: '仅限女导师', sw: 'Mwanamke Pekee'
  },
  'female tutor': {
    en: 'Female Tutor', am: 'ሴት መምህር', om: 'Barsiistuu Dubaraa', ti: 'ኣንስተይቲ መምህር', so: 'Macallimad Dheddig',
    ar: 'معلمة أنثى', fr: 'Tutrice féminine', es: 'Tutora femenina', de: 'Weibliche Tutorin', zh: '女导师', sw: 'Mwalimu wa Kike'
  },
  'any': {
    en: 'Both / No Preference', am: 'ሁለቱም / ምርጫ የለም', om: 'Lamaanuu / Filannoo Hin Qabu', ti: 'ክልቲኡ / ምርጫ የለን', so: 'Labadaba / Doorasho Malaha',
    ar: 'كلاهما / بدون تفضيل', fr: 'Les deux / Sans préférence', es: 'Ambos / Sin preferencia', de: 'Beide / Keine Präferenz', zh: '男女不限', sw: 'Wote / Bila Upendeleo'
  },
  'any gender': {
    en: 'Any Gender', am: 'ማንኛውም ፆታ', om: 'Saala Kamiyyuu', ti: 'ዝኾነ ፆታ', so: 'Jinsi Kasta',
    ar: 'أي جنس (ذكر أو أنثى)', fr: 'Tout genre (Indifférent)', es: 'Cualquier género', de: 'Beliebiges Geschlecht', zh: '性别不限', sw: 'Jinsia Yoyote'
  },
  'both': {
    en: 'Both / No Preference', am: 'ሁለቱም / ምርጫ የለም', om: 'Lamaanuu / Filannoo Hin Qabu', ti: 'ክልቲኡ / ምርጫ የለን', so: 'Labadaba / Doorasho Malaha',
    ar: 'كلاهما / بدون تفضيل', fr: 'Les deux / Sans préférence', es: 'Ambos / Sin preferencia', de: 'Beide / Keine Präferenz', zh: '男女不限', sw: 'Wote / Bila Upendeleo'
  },
  'both / no preference': {
    en: 'Both / No Preference', am: 'ሁለቱም / ምርጫ የለም', om: 'Lamaanuu / Filannoo Hin Qabu', ti: 'ክልቲኡ / ምርጫ የለን', so: 'Labadaba / Doorasho Malaha',
    ar: 'كلاهما / بدون تفضيل', fr: 'Les deux / Sans préférence', es: 'Ambos / Sin preferencia', de: 'Beide / Keine Präferenz', zh: '男女不限', sw: 'Wote / Bila Upendeleo'
  },
  'no preference': {
    en: 'No Preference', am: 'ምርጫ የለም', om: 'Filannoo Hin Qabu', ti: 'ምርጫ የለን', so: 'Doorasho Malaha',
    ar: 'بدون تفضيل', fr: 'Sans préférence', es: 'Sin preferencia', de: 'Keine Präferenz', zh: '无偏好', sw: 'Bila Upendeleo'
  },
};

export function getLocalizedGenderPreference(gender: string | undefined | null, lang: SupportedLanguage | string = 'en'): string {
  if (!gender) return '';
  const l = (SUPPORTED_PLATFORM_LANGUAGES.includes(lang as SupportedLanguage) ? lang : 'en') as SupportedLanguage;
  const raw = String(gender).trim();
  const normalized = raw.toLowerCase().replace(/\s+/g, ' ');
  if (GENDER_PREFERENCE_DICTIONARY[normalized]?.[l]) {
    return GENDER_PREFERENCE_DICTIONARY[normalized][l];
  }
  if (normalized.includes('female')) return GENDER_PREFERENCE_DICTIONARY['female only'][l];
  if (normalized.includes('male')) return GENDER_PREFERENCE_DICTIONARY['male only'][l];
  if (normalized.includes('any') || normalized.includes('both') || normalized.includes('no preference')) {
    return GENDER_PREFERENCE_DICTIONARY['both / no preference'][l];
  }
  return raw;
}

/**
 * Translates delivery modes across all 11 languages:
 * In-Person, Online, In-Home, Hybrid, Home-to-Home
 */
const DELIVERY_MODE_DICTIONARY: Record<string, Record<SupportedLanguage, string>> = {
  'in-person': {
    en: 'In-Person (Home Tutoring)', am: 'በአካል (የቤት ለቤት ትምህርት)', om: 'Qaamaan (Barnoota Manaa)', ti: 'ብኣካል (ናይ ገዛ ትምህርቲ)', so: 'Goob-joog (Cashar Guri)',
    ar: 'حضوري (تدريس منزلي)', fr: 'En présentiel (À domicile)', es: 'Presencial (A domicilio)', de: 'Präsenz (Hausunterricht)', zh: '线下上门面授', sw: 'Ana kwa Ana (Nyumbani)'
  },
  'in person': {
    en: 'In-Person', am: 'በአካል', om: 'Qaamaan', ti: 'ብኣካል', so: 'Goob-joog',
    ar: 'حضوري', fr: 'En présentiel', es: 'Presencial', de: 'Präsenzunterricht', zh: '线下面授', sw: 'Ana kwa Ana'
  },
  'in-home': {
    en: 'In-Home', am: 'የቤት ለቤት', om: 'Mana Keessatti', ti: 'ኣብ ገዛ', so: 'Guriga Dhexdiisa',
    ar: 'في المنزل', fr: 'À domicile', es: 'En casa', de: 'Zu Hause', zh: '上门家教', sw: 'Nyumbani'
  },
  'home tutoring': {
    en: 'Home Tutoring', am: 'የቤት ለቤት ማጠናከሪያ', om: 'Barnoota Manaa', ti: 'ናይ ገዛ መጽናዕቲ', so: 'Waxbarashada Guriga',
    ar: 'تدريس منزلي خاص', fr: 'Soutien à domicile', es: 'Tutoría a domicilio', de: 'Hausunterricht', zh: '上门一对一辅导', sw: 'Mafunzo ya Nyumbani'
  },
  'online': {
    en: 'Online', am: 'በኦንላይን (በኢንተርኔት)', om: 'Toora Interneetiin (Online)', ti: 'ብኦንላይን (ብኢንተርኔት)', so: 'Onlayn (Internet)',
    ar: 'عن بُعد (أونلاين)', fr: 'En ligne', es: 'En línea (Online)', de: 'Online-Unterricht', zh: '线上远程辅导', sw: 'Mtandaoni (Online)'
  },
  'online tutoring': {
    en: 'Online Tutoring', am: 'የኦንላይን ማጠናከሪያ ትምህርት', om: 'Barnoota Toora Interneetii', ti: 'ናይ ኦንላይን ትምህርቲ', so: 'Waxbarashada Onlaynka',
    ar: 'تدريس تفاعلي عن بُعد', fr: 'Tutorat en ligne', es: 'Tutoría en línea', de: 'Online-Nachhilfe', zh: '在线互动辅导', sw: 'Mafunzo ya Mtandaoni'
  },
  'hybrid': {
    en: 'Hybrid (In-Person & Online)', am: 'ቅይጥ (በአካል እና በኦንላይን)', om: 'Makaa (Qaamaan fi Online)', ti: 'ሕውስዋስ (ብኣካልን ኦንላይንን)', so: 'Isku-dhaf (Goob-joog & Onlayn)',
    ar: 'مدمج (حضوري وأونلاين)', fr: 'Hybride (Présentiel & En ligne)', es: 'Híbrido (Presencial y Online)', de: 'Hybrid (Präsenz & Online)', zh: '混合模式（线下+线上）', sw: 'Mseto (Nyumbani na Mtandaoni)'
  },
};

export function getLocalizedDeliveryMode(mode: string | undefined | null, lang: SupportedLanguage | string = 'en'): string {
  if (!mode) return '';
  const l = (SUPPORTED_PLATFORM_LANGUAGES.includes(lang as SupportedLanguage) ? lang : 'en') as SupportedLanguage;
  const raw = String(mode).trim();
  const normalized = raw.toLowerCase().replace(/\s+/g, ' ');
  if (DELIVERY_MODE_DICTIONARY[normalized]?.[l]) {
    return DELIVERY_MODE_DICTIONARY[normalized][l];
  }
  if (normalized.includes('hybrid') || (normalized.includes('online') && (normalized.includes('person') || normalized.includes('home')))) {
    return DELIVERY_MODE_DICTIONARY['hybrid'][l];
  }
  if (normalized.includes('online') || normalized.includes('virtual')) {
    return DELIVERY_MODE_DICTIONARY['online'][l];
  }
  if (normalized.includes('in-person') || normalized.includes('in person') || normalized.includes('home')) {
    return DELIVERY_MODE_DICTIONARY['in-person'][l];
  }
  return raw;
}

/**
 * Translates frequency, days/week, hours/day, and session schedules across all 11 languages.
 */
export function getLocalizedFrequency(freq: string | undefined | null, lang: SupportedLanguage | string = 'en'): string {
  if (!freq) return '';
  return getLocalizedSchedule(String(freq), lang);
}

const ROLE_TRANSLATIONS: Record<string, Record<SupportedLanguage, string>> = {
  'Admin': {
    en: 'Admin', am: 'አስተዳዳሪ', om: 'Bulchaa', ti: 'ኣመሓዳሪ', so: 'Maamule',
    ar: 'مسؤول', fr: 'Administrateur', es: 'Administrador', de: 'Administrator', zh: '管理员', sw: 'Msimamizi'
  },
  'Executive Admin': {
    en: 'Executive Admin', am: 'ዋና አስተዳዳሪ', om: 'Bulchaa Ol-aanaa', ti: 'ዋና ኣመሓዳሪ', so: 'Maamulaha Sare',
    ar: 'المسؤول التنفيذي', fr: 'Administrateur Exécutif', es: 'Administrador Ejecutivo', de: 'Exekutiv-Administrator', zh: '行政总管', sw: 'Msimamizi Mkuu'
  },
  'Sub-Admin': {
    en: 'Sub-Admin', am: 'ንዑስ-አስተዳዳሪ', om: 'Itti-Aanaa Bulchaa', ti: 'ንኡስ-ኣመሓዳሪ', so: 'Maamule Ku-xigeen',
    ar: 'مسؤول فرعي', fr: 'Sous-Administrateur', es: 'Subadministrador', de: 'Sub-Administrator', zh: '子管理员', sw: 'Msimamizi Msaidizi'
  },
  'Tutor': {
    en: 'Tutor', am: 'አስጠኚ', om: 'Barsiisaa', ti: 'መምህር', so: 'Macallin',
    ar: 'معلم خصوصي', fr: 'Tuteur', es: 'Tutor', de: 'Tutor', zh: '导师', sw: 'Mwalimu'
  },
  'Parent': {
    en: 'Parent', am: 'ወላጅ', om: 'Maatii', ti: 'ወላዲ', so: 'Waalid',
    ar: 'ولي أمر', fr: 'Parent', es: 'Padre / Madre', de: 'Elternteil', zh: '家长', sw: 'Mzazi'
  },
  'Student': {
    en: 'Student', am: 'ተማሪ', om: 'Barataa', ti: 'ተምሃራይ', so: 'Arday',
    ar: 'طالب', fr: 'Élève', es: 'Estudiante', de: 'Schüler', zh: '学生', sw: 'Mwanafunzi'
  }
};

export function getLocalizedRole(role: string | undefined | null, lang: SupportedLanguage | string = 'en'): string {
  if (!role) return '';
  const trimmed = role.trim();
  const normalizedLang = (SUPPORTED_PLATFORM_LANGUAGES.includes(lang as SupportedLanguage) ? lang : 'en') as SupportedLanguage;
  if (ROLE_TRANSLATIONS[trimmed]) {
    return ROLE_TRANSLATIONS[trimmed][normalizedLang] || ROLE_TRANSLATIONS[trimmed].en || trimmed;
  }
  const lower = trimmed.toLowerCase();
  for (const [key, map] of Object.entries(ROLE_TRANSLATIONS)) {
    if (key.toLowerCase() === lower) {
      return map[normalizedLang] || map.en || trimmed;
    }
  }
  return trimmed;
}

/**
 * Unified dynamic record field translator for desk table rows and cards across all 11 languages.
 */
export type DynamicRecordFieldCategory =
  | 'status'
  | 'curriculum'
  | 'grade'
  | 'subject'
  | 'gender'
  | 'deliveryMode'
  | 'schedule'
  | 'location'
  | 'role'
  | 'rate'
  | 'date'
  | 'name'
  | 'auto';

export function translateDynamicRecordValue(
  value: string | undefined | null,
  category: DynamicRecordFieldCategory = 'auto',
  lang: SupportedLanguage | string = 'en'
): string {
  if (value === undefined || value === null) return '';
  const str = String(value).trim();
  if (!str) return '';

  switch (category) {
    case 'status':
      return getLocalizedStatusPill(str, lang);
    case 'curriculum':
      return getLocalizedCurriculum(str, lang);
    case 'grade':
      return getLocalizedGrade(str, lang);
    case 'subject':
      return getLocalizedSubject(str, lang);
    case 'gender':
      return getLocalizedGenderPreference(str, lang);
    case 'deliveryMode':
      return getLocalizedDeliveryMode(str, lang);
    case 'schedule':
      return getLocalizedSchedule(str, lang);
    case 'location':
      return getLocalizedLocation(str, lang);
    case 'role':
      return getLocalizedRole(str, lang);
    case 'rate':
      return getLocalizedRate(str, lang);
    case 'date':
      return getLocalizedDate(str, lang);
    case 'name':
      return getLocalizedPersonName(str, lang);
    case 'auto':
    default: {
      const statusTry = getLocalizedStatusPill(str, lang);
      if (statusTry !== str) return statusTry;
      const genderTry = getLocalizedGenderPreference(str, lang);
      if (genderTry !== str) return genderTry;
      const modeTry = getLocalizedDeliveryMode(str, lang);
      if (modeTry !== str) return modeTry;
      const currTry = getLocalizedCurriculum(str, lang);
      if (currTry !== str) return currTry;
      const gradeTry = getLocalizedGrade(str, lang);
      if (gradeTry !== str) return gradeTry;
      const subjTry = getLocalizedSubject(str, lang);
      if (subjTry !== str) return subjTry;
      const schedTry = getLocalizedSchedule(str, lang);
      if (schedTry !== str) return schedTry;
      const locTry = getLocalizedLocation(str, lang);
      if (locTry !== str) return locTry;
      return str;
    }
  }
}

/**
 * Translates an entire desk record object's displayable fields (status, curriculum, grade,
 * subject, genderPreference, deliveryMode, schedule, location, rate) into the active language
 * while preserving raw IDs and action keys.
 */
export function translateDeskRecord<T extends Record<string, any>>(
  record: T,
  lang: SupportedLanguage | string = 'en'
): T & {
  _localized?: {
    status?: string;
    curriculum?: string;
    grade?: string;
    subject?: string;
    genderPreference?: string;
    deliveryMode?: string;
    schedule?: string;
    location?: string;
    rate?: string;
  };
} {
  if (!record || typeof record !== 'object') return record;
  return {
    ...record,
    _localized: {
      status: record.status ? getLocalizedStatusPill(String(record.status), lang) : undefined,
      curriculum: record.curriculum ? getLocalizedCurriculum(String(record.curriculum), lang) : undefined,
      grade: (record.grade || record.studentGrade || record.gradeLevel)
        ? getLocalizedGrade(String(record.grade || record.studentGrade || record.gradeLevel), lang)
        : undefined,
      subject: (record.subject || record.subjects)
        ? getLocalizedSubject(
            Array.isArray(record.subjects) ? record.subjects.join(', ') : String(record.subject || record.subjects),
            lang
          )
        : undefined,
      genderPreference: (record.genderPreference || record.preferredGender || record.gender)
        ? getLocalizedGenderPreference(String(record.genderPreference || record.preferredGender || record.gender), lang)
        : undefined,
      deliveryMode: (record.deliveryMode || record.mode)
        ? getLocalizedDeliveryMode(String(record.deliveryMode || record.mode), lang)
        : undefined,
      schedule: (record.schedule || record.frequency)
        ? getLocalizedSchedule(String(record.schedule || record.frequency), lang)
        : undefined,
      location: (record.location || record.subCity || record.area)
        ? getLocalizedLocation(String(record.location || record.subCity || record.area), lang)
        : undefined,
      rate: (record.rate || record.salary)
        ? getLocalizedRate(String(record.rate || record.salary), lang)
        : undefined,
    },
  };
}

export function getLocalizedDeliveryModeOptions(lang: SupportedLanguage) {
  const map: Record<SupportedLanguage, { id: string; label: string; desc: string }[]> = {
    en: [
      { id: 'in-person', label: 'In-Person / Physical', desc: 'Tutors go to the student\'s home' },
      { id: 'online', label: 'Online', desc: 'Live Zoom Study' },
    ],
    am: [
      { id: 'in-person', label: 'በአካል / ፊዚካል', desc: 'መምህራን ቤትዎ ድረስ በመምጣት' },
      { id: 'online', label: 'በበይነመረብ', desc: 'በZoom የቀጥታ ትምህርት' },
    ],
    om: [
      { id: 'in-person', label: 'Qaamaan / Qaamii', desc: 'Barsiisota mana barataatti dhufan' },
      { id: 'online', label: 'Toora Interneetiin', desc: 'Barnoota Zoom kallattii' },
    ],
    ti: [
      { id: 'in-person', label: 'ብኣካል / ፊዚካል', desc: 'መምህራን ናብ ገዛኹም ይመጹ' },
      { id: 'online', label: 'ብኢንተርኔት', desc: 'ብZoom ቀጥታዊ ትምህርቲ' },
    ],
    so: [
      { id: 'in-person', label: 'Goob-joog / Jiritaan', desc: 'Macallimiintu waxay aadaan guriga' },
      { id: 'online', label: 'Onlayn', desc: 'Darsiga Zoom ee tooska ah' },
    ],
    ar: [
      { id: 'in-person', label: 'حضوري / فعلي', desc: 'المعلمون يذهبون إلى منزل الطالب' },
      { id: 'online', label: 'عن بُعد', desc: 'دراسة عبر زوم المباشرة' },
    ],
    fr: [
      { id: 'in-person', label: 'En présentiel / Physique', desc: 'Les tuteurs se déplacent à domicile' },
      { id: 'online', label: 'En ligne', desc: 'Étude en direct via Zoom' },
    ],
    es: [
      { id: 'in-person', label: 'Presencial / Físico', desc: 'Los tutores van al domicilio' },
      { id: 'online', label: 'En línea', desc: 'Estudio en vivo por Zoom' },
    ],
    de: [
      { id: 'in-person', label: 'Präsenz / Physisch', desc: 'Tutoren kommen nach Hause' },
      { id: 'online', label: 'Online', desc: 'Live-Zoom-Unterricht' },
    ],
    zh: [
      { id: 'in-person', label: '线下上门面授', desc: '老师上门面对面辅导' },
      { id: 'online', label: '线上远程', desc: 'Zoom 直播互动学习' },
    ],
    sw: [
      { id: 'in-person', label: 'Ana kwa Ana / Nyumbani', desc: 'Wakufunzi wanafika nyumbani kwa mwanafunzi' },
      { id: 'online', label: 'Mtandaoni', desc: 'Masomo ya Zoom ya Moja kwa Moja' },
    ]
  };
  return map[lang] || map.en;
}


