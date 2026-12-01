import { SupportedLanguage } from '../types';

export interface SpecialNeedsOption {
  id: string;
  labels: Record<SupportedLanguage, string>;
}

export const SPECIAL_NEEDS_OPTIONS: SpecialNeedsOption[] = [
  {
    id: 'Visual Impairment / Blindness',
    labels: {
      en: 'Visual Impairment / Blindness',
      am: 'የእይታ እክል / ዓይነ ስውርነት',
      om: 'Rakkoo Ijaa / Jaamaa',
      ti: 'ናይ ዓይኒ ጸገም / ዕዉርነት',
      so: 'Dhibaatada Indhaha / Indha-la\'aan',
      ar: 'ضعف البصر / العمى',
      fr: 'Déficience visuelle / Cécité',
      es: 'Discapacidad visual / Ceguera',
      de: 'Sehbehinderung / Blindheit',
      zh: '视力障碍 / 失明',
      sw: 'Ulemavu wa Kuona / Upofu'
    }
  },
  {
    id: 'Hearing Impairment / Deafness',
    labels: {
      en: 'Hearing Impairment / Deafness',
      am: 'የመስማት እክል / መስማት የተሳናቸው',
      om: 'Rakkoo Dhageettii / Gufuu Dhageettii',
      ti: 'ናይ ምስማዕ ጸገም / ተጸማማማዕቲ',
      so: 'Dhibaatada Maqalka / Dhego-la\'aan',
      ar: 'ضعف السمع / الصمم',
      fr: 'Déficience auditive / Surdité',
      es: 'Discapacidad auditiva / Sordera',
      de: 'Hörschädigung / Taubheit',
      zh: '听力障碍 / 耳聋',
      sw: 'Ulemavu wa Kusikia / Viziwi'
    }
  },
  {
    id: 'Down Syndrome',
    labels: {
      en: 'Down Syndrome',
      am: 'ዳውን ሲንድሮም',
      om: 'Daawn Siindiroom',
      ti: 'ዳውን ሲንድሮም',
      so: 'Down Syndrome',
      ar: 'متلازمة داون',
      fr: 'Syndrome de Down',
      es: 'Síndrome de Down',
      de: 'Down-Syndrom',
      zh: '唐氏综合症',
      sw: 'Down Syndrome'
    }
  },
  {
    id: 'Autism Spectrum Support',
    labels: {
      en: 'Autism Spectrum Support',
      am: 'ኦቲዝም',
      om: 'Deggersa Ootizimii',
      ti: 'ኦቲዝም ደገፍ',
      so: 'Taageerada Autism-ka',
      ar: 'دعم اضطراب طيف التوحد',
      fr: 'Soutien aux troubles du spectre autistique',
      es: 'Apoyo para el espectro autista',
      de: 'Unterstützung bei Autismus-Spektrum',
      zh: '自闭症谱系支持',
      sw: 'Msaada wa Autism Spectrum'
    }
  },
  {
    id: 'Speech & Language Delay',
    labels: {
      en: 'Speech & Language Delay',
      am: 'የንግግር እና የቋንቋ መዘግየት',
      om: 'Lafa Afaanii fi Dubbii',
      ti: 'ናይ መዛረቢን ቋንቋን ዘገምቲ',
      so: 'Daahitaanka Hadalka & Luqadda',
      ar: 'تأخر النطق واللغة',
      fr: 'Retard de langage et de parole',
      es: 'Retraso en el habla y lenguaje',
      de: 'Sprach- und Sprechverzögerung',
      zh: '言语和语言发育迟缓',
      sw: 'Kuchelewa kwa Usemi na Lugha'
    }
  },
  {
    id: 'Learning Disabilities / Dyslexia',
    labels: {
      en: 'Learning Disabilities / Dyslexia',
      am: 'የመማር እክል / ዲስሌክሲያ',
      om: 'Rakkoo Barachuu / Disileeksiyaa',
      ti: 'ናይ ትምህርቲ ጸገም / ዲስሌክሲያ',
      so: 'Dhibaatooyinka Waxbarashada / Dyslexia',
      ar: 'صعوبات التعلم / عسر القراءة',
      fr: 'Troubles d\'apprentissage / Dyslexie',
      es: 'Dificultades de aprendizaje / Dislexia',
      de: 'Lernschwierigkeiten / Legasthenie',
      zh: '学习障碍 / 读写困难',
      sw: 'Ulemavu wa Kujifunza / Dyslexia'
    }
  },
  {
    id: 'Attention & Hyperactivity Support / ADHD',
    labels: {
      en: 'Attention & Hyperactivity Support / ADHD',
      am: 'የትኩረት እጥረት / ADHD',
      om: 'Deggersa Xiyyeeffannoo / ADHD',
      ti: 'ትኩረት ስእነት / ADHD',
      so: 'Taageerada Fikirka & ADHD',
      ar: 'دعم نقص الانتباه وفرط الحركة / ADHD',
      fr: 'Soutien au TDAH',
      es: 'Apoyo para TDAH',
      de: 'ADHS-Unterstützung',
      zh: '注意力缺陷多动障碍支持 (ADHD)',
      sw: 'Msaada wa Upungufu wa Uangalifu / ADHD'
    }
  },
  {
    id: 'Physical / Mobility Support',
    labels: {
      en: 'Physical / Mobility Support',
      am: 'የአካል እንቅስቃሴ ድጋፍ',
      om: 'Deggersa Sochii Qaamaa',
      ti: 'ናይ ኣካላት ምንቅስቓስ ደገፍ',
      so: 'Taageerada Dhaqdhaqaaqa Jirka',
      ar: 'الدعم الجسدي / الحركي',
      fr: 'Soutien physique et à la mobilité',
      es: 'Apoyo físico y de movilidad',
      de: 'Körperliche / Mobilitätsunterstützung',
      zh: '肢体 / 行动支持',
      sw: 'Msaada wa Kimwili / Uhamaji'
    }
  },
  {
    id: 'Other (Please specify)',
    labels: {
      en: 'Other (Please specify)',
      am: 'ሌሎች (እባክዎ ይግለጹ)',
      om: 'Kan biroo (Maaloo ibsaa)',
      ti: 'ካልኦት (ብኽብሪ ግለጹ)',
      so: 'Kuwo kale (Fadlan qor)',
      ar: 'أخرى (يرجى التحديد)',
      fr: 'Autre (Veuillez préciser)',
      es: 'Otro (Especifique)',
      de: 'Sonstiges (Bitte angeben)',
      zh: '其他（请注明）',
      sw: 'Nyingine (Tafadhali taja)'
    }
  }
];

export function getLocalizedSpecialNeedsOption(optionId: string, lang: SupportedLanguage): string {
  const found = SPECIAL_NEEDS_OPTIONS.find(
    o => o.id === optionId || 
    (optionId.includes('ADHD') && o.id.includes('ADHD')) ||
    (optionId.includes('Other') && o.id.includes('Other'))
  );
  if (found && found.labels[lang]) {
    return found.labels[lang];
  }
  return optionId;
}

export function getLocalizedSpecialNeedsPrompt(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: 'Specify exact type of Special Needs Education Support required:',
    am: 'እባክዎ የሚፈልጉትን የልዩ ፍላጎት ትምህርት ድጋፍ ዓይነት ይግለጹ:',
    om: 'Gosa deeggarsa barnoota addaa barbaachisu ibsaa:',
    ti: 'እባክዎ ዝደልዩዎ ዓይነት ፍሉይ ድጋፍ ትምህርቲ ግለጹ:',
    so: 'Fadlan qor nooca taageerada waxbarashada gaarka ah ee loo baahan yahay:',
    ar: 'يرجى تحديد نوع دعم التربية الخاصة المطلوب:',
    fr: 'Veuillez spécifier le type exact de soutien à l\'éducation spécialisée requis :',
    es: 'Especifique el tipo exacto de apoyo de educación especial requerido:',
    de: 'Bitte geben Sie die genaue Art der benötigten Sonderpädagogischen Unterstützung an:',
    zh: '请指定所需的具体特殊教育支持类型：',
    sw: 'Tafadhali taja aina halisi ya msaada wa elimu maalum unaohitajika:'
  };
  return map[lang] || map.en;
}

export function getLocalizedCustomPlaceholder(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: 'Type exact special need description in your own words...',
    am: 'ልዩ ፍላጎትዎን በራስዎ ቃላት ይፃፉ...',
    om: 'Yaada dabalataa kee barreessi...',
    ti: 'ናይ ፍሉይ ድጋፍ መግለጺ ጽሓፉ...',
    so: 'Qor faahfaahinta baahida gaarka ah ereyadaada...',
    ar: 'اكتب وصف الاحتياج الخاص بكلماتك الخاصة...',
    fr: 'Saisissez la description du besoin particulier...',
    es: 'Escriba la descripción de la necesidad especial...',
    de: 'Geben Sie die Beschreibung des speziellen Bedarfs ein...',
    zh: '请用您自己的话输入特殊需求描述...',
    sw: 'Andika maelezo ya hitaji maalum kwa maneno yako...'
  };
  return map[lang] || map.en;
}

export function getLocalizedSpecialNeedsCategoryTitle(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: '5. Special Needs Education Support',
    am: '5. ልዩ ፍላጎት ትምህርት (Special Needs Education Support)',
    om: '5. Deeggarsa Barnoota Addaa (Special Needs)',
    ti: '5. ፍሉይ ድጋፍ ትምህርቲ (Special Needs Support)',
    so: '5. Taageerada Waxbarashada Gaarka ah (Special Needs)',
    ar: '5. دعم التربية الخاصة (Special Needs Education Support)',
    fr: '5. Soutien à l\'éducation spécialisée (Special Needs)',
    es: '5. Apoyo de Educación Especial (Special Needs)',
    de: '5. Sonderpädagogische Unterstützung (Special Needs)',
    zh: '5. 特殊教育支持 (Special Needs Education Support)',
    sw: '5. Msaada wa Elimu Maalum (Special Needs Support)'
  };
  return map[lang] || map.en;
}

export function getLocalizedSpecialNeedsToggleLabel(active: boolean, lang: SupportedLanguage): string {
  if (active) {
    const activeMap: Record<SupportedLanguage, string> = {
      en: 'Active (Click to Hide)',
      am: 'ነቅቷል (ለመደበቅ ጠቅ ያድርጉ)',
      om: 'Banaa (Dhaabsiisuuf cuqqaasaa)',
      ti: 'ተኸፊቱ (ንምዕጻው ጠውቑ)',
      so: 'Furan (Guji si aad u qariso)',
      ar: 'نشط (انقر للإخفاء)',
      fr: 'Actif (Cliquer pour masquer)',
      es: 'Activo (Haga clic para ocultar)',
      de: 'Aktiv (Zum Ausblenden klicken)',
      zh: '已启用（点击隐藏）',
      sw: 'Imewashwa (Bofya ili Kuficha)'
    };
    return activeMap[lang] || activeMap.en;
  }
  const inactiveMap: Record<SupportedLanguage, string> = {
    en: '+ Select Special Needs Support',
    am: '+ ልዩ ፍላጎት ትምህርት ይምረጡ',
    om: '+ Deeggarsa Addaa Filadhu',
    ti: '+ ፍሉይ ድጋፍ ምረጽ',
    so: '+ Dooro Taageerada Gaarka ah',
    ar: '+ اختر دعم الاحتياجات الخاصة',
    fr: '+ Sélectionner le soutien spécialisé',
    es: '+ Seleccionar apoyo especial',
    de: '+ Sonderpädagogische Unterstützung wählen',
    zh: '+ 选择特殊教育支持',
    sw: '+ Chagua Msaada Maalum'
  };
  return inactiveMap[lang] || inactiveMap.en;
}
