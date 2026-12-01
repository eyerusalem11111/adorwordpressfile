import { SupportedLanguage } from '../types';

export interface MultilingualSubItem {
  id: string;
  canonicalAmharic: string;
  label: Record<SupportedLanguage, string>;
}

export interface MultilingualServiceCategory {
  id: string;
  catIndex: number;
  title: Record<SupportedLanguage, string>;
  subItems: MultilingualSubItem[];
}

export const MULTILINGUAL_SERVICES: MultilingualServiceCategory[] = [
  {
    id: 'cat_1_curriculum',
    catIndex: 0,
    title: {
      en: '1. Educational Curriculum',
      am: '1. የትምህርት ካሪኩለም',
      om: '1. Sirna Barnootaa (Curriculum)',
      ti: '1. ስርዓተ ትምህርቲ (Curriculum)',
      so: '1. Manhajka Waxbarashada',
      ar: '1. المناهج التعليمية',
      fr: '1. Programmes éducatifs',
      es: '1. Currículo Educativo',
      de: '1. Bildungscurriculum',
      zh: '1. 教育课程',
      sw: '1. Mtaala wa Elimu'
    },
    subItems: [
      {
        id: 'nat_curr',
        canonicalAmharic: 'ከኬጂ-ዩንቨርስቲ ለመደበኛ ካሪኩለም',
        label: {
          en: 'KG to University for National Ethiopian Curriculum',
          am: 'ከኬጂ-ዩንቨርስቲ ለመደበኛ ካሪኩለም',
          om: 'KG hanga Yuunvarsiitii Sirna Barnoota Biyyaalessaa',
          ti: 'ካብ ኬጂ ክሳብ ዩኒቨርሲቲ ስሩዕ ስርዓተ ትምህርቲ',
          so: 'KG ilaa Jaamacadda Manhajka Qaranka Itoobiya',
          ar: 'من الروضة إلى الجامعة للمنهج الوطني الإثيوبي',
          fr: 'De la maternelle à l\'université pour le programme national',
          es: 'De KG a Universidad para Currículo Nacional Etíope',
          de: 'KG bis Universität für das nationale äthiopische Curriculum',
          zh: '从幼儿园到大学（国家标准课程）',
          sw: 'Kuanzia KG hadi Chuo Kikuu kwa Mtaala wa Kitaifa'
        }
      },
      {
        id: 'intl_curr',
        canonicalAmharic: 'ከPlaybased School ጀምሮ ለኢንተርናሽናል ካሪኩለም',
        label: {
          en: 'From Play-based School onwards for International Curriculum',
          am: 'ከPlaybased School ጀምሮ ለኢንተርናሽናል ካሪኩለም',
          om: 'Mana Barumsaa Tapha irraa kaasee Sirna Barnoota Idil-addunyaa',
          ti: 'ካብ መጻወቲ ቤት ትምህርቲ ንዓለም ለኸ ስርዓተ ትምህርቲ',
          so: 'Laga bilaabo Dugsiga Ciyaarta Manhajka Caalamiga ah',
          ar: 'بدءاً من مدارس اللعب للمناهج الدولية',
          fr: 'Dès l\'école par le jeu pour le programme international',
          es: 'Desde preescolar lúdico para Currículo Internacional',
          de: 'Ab spielbasierter Vorschule für internationale Lehrpläne',
          zh: '从游戏式幼儿园起步（国际课程）',
          sw: 'Kuanzia Shule ya Michezo kwa Mtaala wa Kimataifa'
        }
      }
    ]
  },
  {
    id: 'cat_2_exam_prep',
    catIndex: 1,
    title: {
      en: '2. Exam Preparation & Tutoring',
      am: '2. የፈተና ዝግጅት',
      om: '2. Qophii Qormaataa',
      ti: '2. ምድላው ፈተና',
      so: '2. Diyaarinta Imtixaanka',
      ar: '2. الإعداد للاختبارات',
      fr: '2. Préparation aux examens',
      es: '2. Preparación para Exámenes',
      de: '2. Prüfungsvorbereitung',
      zh: '2. 考试备考辅导',
      sw: '2. Maandalizi ya Mitihani'
    },
    subItems: [
      {
        id: 'nat_exam',
        canonicalAmharic: 'ለ6፣8ኛ እና 12 ክፍል ሀገር አቀፍና ክልል አቀፍ ተፈታኞች ለ መደበኛ ካሪኩለም',
        label: {
          en: 'Grades 6, 8, & 12 National & Regional Exam Preparation',
          am: 'ለ6፣8ኛ እና 12 ክፍል ሀገር አቀፍና ክልል አቀፍ ተፈታኞች ለ መደበኛ ካሪኩለም',
          om: 'Qormaata Biyyaalessaa fi Naannoo Kutaa 6, 8 fi 12',
          ti: 'ን6፣ 8ን 12ን ክፍሊ ሃገራውን ዞባውን ተፈተንቲ',
          so: 'Diyaarinta Imtixaanaadka Fasallada 6, 8 & 12 ee Qaranka',
          ar: 'الإعداد لامتحانات الشهادات الوطنية للصفوف 6 و8 و12',
          fr: 'Préparation aux examens nationaux et régionaux (6e, 8e et 12e)',
          es: 'Preparación de exámenes nacionales para Grados 6, 8 y 12',
          de: 'Nationale Prüfungsvorbereitung für Klassen 6, 8 und 12',
          zh: '第6、8、12年级全国及地区统考备考',
          sw: 'Maandalizi ya Mitihani ya Kitaifa ya Darasa la 6, 8 na 12'
        }
      },
      {
        id: 'intl_checkpoint',
        canonicalAmharic: 'ለCheck-point exam ለኢንተርናሽናል ካሪኩለም',
        label: {
          en: 'Checkpoint & Board Exam Prep for International Curriculum',
          am: 'ለCheck-point exam ለኢንተርናሽናል ካሪኩለም',
          om: 'Qormaata Check-point Sirna Barnoota Idil-addunyaa',
          ti: 'ንCheck-point ፈተና ዓለም ለኸ ስርዓተ ትምህርቲ',
          so: 'Imtixaanaadka Checkpoint ee Manhajka Caalamiga ah',
          ar: 'امتحانات نقطة التفتيش (Checkpoint) للمناهج الدولية',
          fr: 'Examens Checkpoint pour programmes internationaux',
          es: 'Exámenes Checkpoint para currículos internacionales',
          de: 'Checkpoint- und Abschlussprüfungen für internationale Curricula',
          zh: '国际课程 Checkpoint 与标化统考备考',
          sw: 'Mitihani ya Checkpoint ya Mitaala ya Kimataifa'
        }
      }
    ]
  },
  {
    id: 'cat_3_digital',
    catIndex: 2,
    title: {
      en: '3. Digital Skills & Tech Training',
      am: '3. ዲጂታል ስልጠና/ማስጠናት',
      om: '3. Leenjii Dijitaalaa & Teeknoolojii',
      ti: '3. ዲጂታል ስልጠና/ምስትምሃር',
      so: '3. Xirfadaha Dijitaalka ah',
      ar: '3. المهارات الرقمية والتدريب التقني',
      fr: '3. Compétences numériques et informatiques',
      es: '3. Habilidades Digitales y Tecnología',
      de: '3. Digitale Kompetenzen & IT-Schulung',
      zh: '3. 数字技能与技术培训',
      sw: '3. Ujuzi wa Kidijitali na Mafunzo ya Teknolojia'
    },
    subItems: [
      {
        id: 'comp_basic',
        canonicalAmharic: 'መሰረታዊ ኮምፒውተር ክህሎት',
        label: {
          en: 'Basic Computer Literacy & Office Tools',
          am: 'መሰረታዊ ኮምፒውተር ክህሎት',
          om: 'Beekumsa Bu\'uuraa Kompiitaraa',
          ti: 'መሰረታዊ ናይ ኮምፒውተር ፍልጠት',
          so: 'Aqoonta Aasaasiga ah ee Kumbuyuutarka',
          ar: 'أساسيات استخدام الحاسوب والتطبيقات المكتبية',
          fr: 'Compétences informatiques de base',
          es: 'Alfabetización Digital Básica',
          de: 'Grundlegende Computerkenntnisse',
          zh: '基础计算机素养与办公软件',
          sw: 'Ujuzi wa Msingi wa Kompyuta'
        }
      },
      {
        id: 'graphics',
        canonicalAmharic: 'ግራፊክስ ዲዛይን',
        label: {
          en: 'Graphic Design & Creative Media',
          am: 'ግራፊክስ ዲዛይን',
          om: 'Dizaayinii Giraafiksii',
          ti: 'ግራፊክስ ዲዛይን',
          so: 'Naqshadaynta Sawirrada (Graphic Design)',
          ar: 'التصميم الجرافيكي والوسائط الرقمية',
          fr: 'Design graphique et multimédia',
          es: 'Diseño Gráfico y Medios Creativos',
          de: 'Grafikdesign & visuelle Medien',
          zh: '平面设计与创意多媒体',
          sw: 'Muundo wa Michoro (Graphic Design)'
        }
      },
      {
        id: 'video_edit',
        canonicalAmharic: 'ቪድዮ ኤዲቲንግ',
        label: {
          en: 'Video Editing & Production',
          am: 'ቪድዮ ኤዲቲንግ',
          om: 'Gulaallii Viidiyoo',
          ti: 'ምዕራይ ቪድዮ',
          so: 'Hagaajinta Muuqaallada (Video Editing)',
          ar: 'تحرير الفيديو والمونتاج',
          fr: 'Montage et production vidéo',
          es: 'Edición y Producción de Video',
          de: 'Videobearbeitung & Produktion',
          zh: '视频剪辑与后期制作',
          sw: 'Uhariri wa Video'
        }
      },
      {
        id: 'web_dev',
        canonicalAmharic: 'ድህረገፅ ግንባታ(Web development)',
        label: {
          en: 'Web Development & Frontend Design',
          am: 'ድህረገፅ ግንባታ(Web development)',
          om: 'Ijaarsa Weebsaayitii (Web Development)',
          ti: 'ህንጸት መርበብ ሓበሬታ (Web Development)',
          so: 'Dhisidda Mareegaha (Web Development)',
          ar: 'تطوير وتصميم المواقع الإلكترونية',
          fr: 'Développement web et conception frontend',
          es: 'Desarrollo Web y Diseño Frontend',
          de: 'Webentwicklung & Design',
          zh: '网页开发与前端设计',
          sw: 'Utengenezaji wa Tovuti'
        }
      },
      {
        id: 'coding',
        canonicalAmharic: 'Coding',
        label: {
          en: 'Coding, Python & Algorithms',
          am: 'Coding (ኮዲንግ እና ፕሮግራሚንግ)',
          om: 'Koodingii fi Piroogiraamiingii',
          ti: 'ኮዲንግን ፕሮግራሚንግን',
          so: 'Barashada Coding-ka',
          ar: 'البرمجة وكتابة الأكواد (Coding)',
          fr: 'Programmation et algorithmes',
          es: 'Programación y Algoritmos',
          de: 'Programmierung & Algorithmen',
          zh: '少儿及青少年编程与算法',
          sw: 'Programu na Uandishi wa Kanuni (Coding)'
        }
      }
    ]
  },
  {
    id: 'cat_4_languages',
    catIndex: 3,
    title: {
      en: '4. Languages & Linguistics',
      am: '4. የተለያዩ ቋንቋዎች',
      om: '4. Afaanota Adda Addaa',
      ti: '4. ዝተፈላለዩ ቋንቋታት',
      so: '4. Barashada Luqadaha Kala Duwan',
      ar: '4. اللغات واللسانيات',
      fr: '4. Langues et linguistique',
      es: '4. Idiomas y Lingüística',
      de: '4. Sprachen & Sprachkurse',
      zh: '4. 多语言辅导',
      sw: '4. Lugha na Isimu'
    },
    subItems: [
      {
        id: 'lang_am',
        canonicalAmharic: 'አማርኛ',
        label: {
          en: 'Amharic Language & Literature',
          am: 'አማርኛ',
          om: 'Afaan Amaaraa',
          ti: 'ኣምሓርኛ',
          so: 'Af-Axmaari',
          ar: 'اللغة الأمهرية وآدابها',
          fr: 'Amharique',
          es: 'Amárico',
          de: 'Amharisch',
          zh: '阿姆哈拉语',
          sw: 'Kiamhari'
        }
      },
      {
        id: 'lang_om',
        canonicalAmharic: 'ኦሮምኛ',
        label: {
          en: 'Afaan Oromoo',
          am: 'ኦሮምኛ',
          om: 'Afaan Oromoo',
          ti: 'ኦሮምኛ',
          so: 'Af-Oromo',
          ar: 'لغة أورومو',
          fr: 'Afaan Oromo',
          es: 'Afaan Oromo',
          de: 'Oromo',
          zh: '奥罗莫语',
          sw: 'Kioromo'
        }
      },
      {
        id: 'lang_ti',
        canonicalAmharic: 'ትግረኛ',
        label: {
          en: 'Tigrinya',
          am: 'ትግረኛ',
          om: 'Afaan Tigree',
          ti: 'ትግርኛ',
          so: 'Af-Tigrinya',
          ar: 'اللغة التغرينية',
          fr: 'Tigrigna',
          es: 'Tigriña',
          de: 'Tigrinya',
          zh: '提格利尼亚语',
          sw: 'Kitigrinya'
        }
      },
      {
        id: 'lang_en',
        canonicalAmharic: 'እንግሊዝኛ',
        label: {
          en: 'English (Fluency, Grammar & TOEFL/IELTS)',
          am: 'እንግሊዝኛ',
          om: 'Afaan Ingilizii',
          ti: 'እንግሊዝኛ',
          so: 'Af-Ingiriisi',
          ar: 'اللغة الإنجليزية',
          fr: 'Anglais',
          es: 'Inglés',
          de: 'Englisch',
          zh: '英语（流利口语与雅思/托福）',
          sw: 'Kiingereza'
        }
      },
      {
        id: 'lang_zh',
        canonicalAmharic: 'ቻይንኛ',
        label: {
          en: 'Mandarin Chinese (HSK Prep)',
          am: 'ቻይንኛ',
          om: 'Afaan Chaayinaa',
          ti: 'ቻይንኛ',
          so: 'Af-Shiinaha',
          ar: 'اللغة الصينية (الماندرين)',
          fr: 'Chinois mandarin',
          es: 'Chino Mandarín',
          de: 'Chinesisch (Mandarin)',
          zh: '中文普通话（HSK备考）',
          sw: 'Kichina (Mandarin)'
        }
      },
      {
        id: 'lang_ar',
        canonicalAmharic: 'አረብኛ',
        label: {
          en: 'Arabic (Classical & Conversational)',
          am: 'አረብኛ',
          om: 'Afaan Arabaa',
          ti: 'ዓረብኛ',
          so: 'Af-Carabi',
          ar: 'اللغة العربية الفصحى والمحادثة',
          fr: 'Arabe',
          es: 'Árabe',
          de: 'Arabisch',
          zh: '阿拉伯语（标准与日常会话）',
          sw: 'Kiarabu'
        }
      },
      {
        id: 'lang_it',
        canonicalAmharic: 'ጣልያንኛ',
        label: {
          en: 'Italian',
          am: 'ጣልያንኛ',
          om: 'Afaan Xaaliyaanii',
          ti: 'ጣልያንኛ',
          so: 'Af-Talyaani',
          ar: 'اللغة الإيطالية',
          fr: 'Italien',
          es: 'Italiano',
          de: 'Italienisch',
          zh: '意大利语',
          sw: 'Kiitaliano'
        }
      },
      {
        id: 'lang_de',
        canonicalAmharic: 'ጀርመንኛ',
        label: {
          en: 'German (Goethe-Zertifikat Prep)',
          am: 'ጀርመንኛ',
          om: 'Afaan Jarmanii',
          ti: 'ጀርመንኛ',
          so: 'Af-Jarmal',
          ar: 'اللغة الألمانية',
          fr: 'Allemand',
          es: 'Alemán',
          de: 'Deutsch',
          zh: '德语（歌德等级备考）',
          sw: 'Kijerumani'
        }
      },
      {
        id: 'lang_other',
        canonicalAmharic: 'በተጨማሪም ሌሎች',
        label: {
          en: 'Other World Languages & French',
          am: 'በተጨማሪም ሌሎች',
          om: 'Afaanota Biyyaa Biroo Dabalataan',
          ti: 'ካልኦት ተወሳኺ ቋንቋታት',
          so: 'Luqado Kale Oo Dheeraad Ah',
          ar: 'لغات عالمية أخرى إضافية',
          fr: 'Autres langues du monde',
          es: 'Otros Idiomas del Mundo',
          de: 'Weitere Weltsprachen',
          zh: '其他语种（法语、西班牙语等）',
          sw: 'Lugha Nyinginezo za Ulimwengu'
        }
      }
    ]
  },
  {
    id: 'cat_5_special_needs',
    catIndex: 4,
    title: {
      en: '5. Special Needs Education Support',
      am: '5. ልዩ ፍላጎት ትምህርት',
      om: '5. Deeggarsa Barnoota Addaa',
      ti: '5. ፍሉይ ድጋፍ ትምህርቲ',
      so: '5. Taageerada Waxbarashada Gaarka ah',
      ar: '5. دعم التربية الخاصة',
      fr: '5. Soutien à l\'éducation spécialisée',
      es: '5. Apoyo de Educación Especial',
      de: '5. Sonderpädagogische Unterstützung',
      zh: '5. 特殊教育支持',
      sw: '5. Msaada wa Elimu Maalum'
    },
    subItems: [
      {
        id: 'special_needs_support',
        canonicalAmharic: "ልዩ ፍላጎት ትምህርት(Special need education support(down's syndrome))",
        label: {
          en: 'Special Needs Education Support (All Developmental & Learning Areas)',
          am: 'ልዩ ፍላጎት ትምህርት(Special need education support(down\'s syndrome))',
          om: 'Deeggarsa Barnoota Addaa (Down\'s Syndrome fi kkf)',
          ti: 'ፍሉይ ድጋፍ ትምህርቲ (Special Needs Support)',
          so: 'Taageerada Waxbarashada Gaarka ah ee Carruurta',
          ar: 'دعم التربية والتعليم الخاص لجميع الحالات',
          fr: 'Soutien à l\'éducation spécialisée',
          es: 'Apoyo Integral para Necesidades Educativas Especiales',
          de: 'Sonderpädagogische Förderung & Begleitung',
          zh: '特殊教育支持（涵盖自闭症、唐氏综合征等各领域）',
          sw: 'Msaada wa Elimu Maalum kwa Mahitaji Mbalimbali'
        }
      }
    ]
  },
  {
    id: 'cat_6_spiritual',
    catIndex: 5,
    title: {
      en: '6. Spiritual & Religious Studies',
      am: '6. መንፈሳዊ ትምህርት',
      om: '6. Barnoota Amantaa & Hafuuraa',
      ti: '6. መንፈሳዊ ትምህርቲ',
      so: '6. Waxbarashada Diinta & Ruuxiga ah',
      ar: '6. الدراسات الروحية والدينية',
      fr: '6. Éducation spirituelle et religieuse',
      es: '6. Estudios Espirituales y Religiosos',
      de: '6. Spirituelle & religiöse Bildung',
      zh: '6. 灵性与宗教教育',
      sw: '6. Masomo ya Kiroho na Dini'
    },
    subItems: [
      {
        id: 'spiritual_abnet',
        canonicalAmharic: 'አብነት',
        label: {
          en: 'Abnet (Orthodox Church Traditional Education & Ge\'ez)',
          am: 'አብነት (የቤተክርስቲያን ትምህርት እና ግዕዝ)',
          om: 'Barnoota Abinnet (Ortodooksii & Geez)',
          ti: 'ትምህርቲ ኣብነትን ግእዝን',
          so: 'Waxbarashada Dhaqanka ee Kaniisadda (Abnet)',
          ar: 'تعليم الكنيسة التقليدي واللغة الجعزية (أبنت)',
          fr: 'Éducation traditionnelle de l\'Église (Abnet et Guèze)',
          es: 'Educación Tradicional de la Iglesia (Abnet y Ge\'ez)',
          de: 'Traditionelle kirchliche Bildung (Abnet & Ge\'ez)',
          zh: '教会传统经典教育与吉兹语 (Abnet)',
          sw: 'Elimu ya Jadi ya Kanisa (Abnet na Ge\'ez)'
        }
      },
      {
        id: 'spiritual_bible',
        canonicalAmharic: 'መፅሐፍ ቅዱስ ጥናት',
        label: {
          en: 'Bible Study & Christian Scripture',
          am: 'መፅሐፍ ቅዱስ ጥናት',
          om: 'Qo\'annaa Kitaaba Qulqulluu',
          ti: 'መጽናዕቲ መጽሓፍ ቅዱስ',
          so: 'Darasada Kitaabka Quduuska ah',
          ar: 'دراسات الكتاب المقدس',
          fr: 'Étude biblique et chrétienne',
          es: 'Estudio Bíblico y Escrituras',
          de: 'Bibelstudium & christliche Lehre',
          zh: '圣经研读与信仰辅导',
          sw: 'Mafunzo ya Biblia'
        }
      },
      {
        id: 'spiritual_quran',
        canonicalAmharic: 'ቁርዐን',
        label: {
          en: 'Quran & Islamic Studies (Tajweed & Arabic)',
          am: 'ቁርዐን (ተጅዊድ እና ኢስላማዊ ጥናት)',
          om: 'Qur\'aana fi Barnoota Islaamaa',
          ti: 'ቁርኣንን እስላማዊ ትምህርትን',
          so: 'Qur\'aanka & Barashada Diinta Islaamka (Tajwiid)',
          ar: 'القرآن الكريم والتجويد والدراسات الإسلامية',
          fr: 'Coran et études islamiques (Tajwid)',
          es: 'Corán y Estudios Islámicos (Taywid)',
          de: 'Koran & Islamwissenschaften (Tadschwid)',
          zh: '古兰经诵读与伊斯兰文化 (Tajweed)',
          sw: 'Qur\'ani na Mafunzo ya Kiislamu'
        }
      }
    ]
  },
  {
    id: 'cat_7_arts',
    catIndex: 6,
    title: {
      en: '7. Arts, Music & Instruments',
      am: '7. እደጥበባት',
      om: '7. Og-aartii & Meeshaalee Muuziqaa',
      ti: '7. ስነ-ጥበብን ሙዚቃዊ መሳርሕታትን',
      so: '7. Farshaxanka & Qalabka Muusigga',
      ar: '7. الفنون والآلات الموسيقية',
      fr: '7. Arts et instruments de musique',
      es: '7. Artes e Instrumentos Musicales',
      de: '7. Kunst & Musikinstrumente',
      zh: '7. 艺术与乐器教学',
      sw: '7. Sanaa na Ala za Muziki'
    },
    subItems: [
      {
        id: 'art_kirar',
        canonicalAmharic: 'የክራር',
        label: {
          en: 'Kirar (Traditional 5/6-String Lyre)',
          am: 'የክራር ሙዚቃ መሳሪያ',
          om: 'Kiraara (Meeshaa Muuziqaa)',
          ti: 'ክራር ሙዚቃ',
          so: 'Qalabka Kirar-ka',
          ar: 'آلة الكرار الوترية التقليدية',
          fr: 'Krar (Lyre traditionnelle)',
          es: 'Kirar (Lira tradicional)',
          de: 'Kirar (traditionelle Leier)',
          zh: '克拉尔琴 (Kirar 传统弹拨乐器)',
          sw: 'Kirar (Ala ya Jadi)'
        }
      },
      {
        id: 'art_masinko',
        canonicalAmharic: 'መሰንቆ',
        label: {
          en: 'Masinko (Single-String Bowed Lute)',
          am: 'መሰንቆ',
          om: 'Masanqoo',
          ti: 'ማሲንቆ',
          so: 'Qalabka Masinqo',
          ar: 'آلة الماسينكو التقليدية ذات الوتر الواحد',
          fr: 'Masenqo (Luth traditionnel à une corde)',
          es: 'Masinko (Laúd tradicional de una cuerda)',
          de: 'Masenqo (traditionelle Einzelsaitenlaute)',
          zh: '马辛科琴 (Masinko 单弦拉弦乐器)',
          sw: 'Masinko (Ala ya Kamba Moja)'
        }
      },
      {
        id: 'art_guitar',
        canonicalAmharic: 'ጊታር',
        label: {
          en: 'Acoustic & Electric Guitar',
          am: 'ጊታር',
          om: 'Giitaara',
          ti: 'ጊታር',
          so: 'Gitaarka',
          ar: 'عزف الجيتار (كلاسيكي وكهربائي)',
          fr: 'Guitare acoustique et électrique',
          es: 'Guitarra Acústica y Eléctrica',
          de: 'Akustik- & E-Gitarre',
          zh: '原声与电吉他演奏',
          sw: 'Gitaa'
        }
      },
      {
        id: 'art_keyboard',
        canonicalAmharic: 'ኪይቦርድ',
        label: {
          en: 'Piano & Electronic Keyboard',
          am: 'ኪይቦርድ / ፒያኖ',
          om: 'Kiyboordii & Piyaanoo',
          ti: 'ኪይቦርድ / ፒያኖ',
          so: 'Kiiboodhka / Biyaano',
          ar: 'البيانو والكيبورد الموسيقي',
          fr: 'Piano et clavier électronique',
          es: 'Piano y Teclado Electrónico',
          de: 'Klavier & Keyboard',
          zh: '钢琴与电子琴弹奏',
          sw: 'Kinanda na Piano'
        }
      },
      {
        id: 'art_drawing',
        canonicalAmharic: 'ስዕል',
        label: {
          en: 'Drawing, Painting & Fine Art',
          am: 'ስዕል እና ስነ-ስዕል',
          om: 'Fakkii fi Aartii',
          ti: 'ስእልን ስነ-ጥበብን',
          so: 'Sawir-gacmeedka & Rinjiyeynta',
          ar: 'الرسم التشكيلي والتلوين والفنون الجميلة',
          fr: 'Dessin, peinture et arts plastiques',
          es: 'Dibujo, Pintura y Bellas Artes',
          de: 'Zeichnen, Malerei & Bildende Kunst',
          zh: '素描、水彩与创意绘画美术',
          sw: 'Uchoraji na Sanaa za Uumbaji'
        }
      }
    ]
  },
  {
    id: 'cat_8_psychological',
    catIndex: 7,
    title: {
      en: '8. Psychological Support & Mentorship',
      am: '8. ስነ-ልቦና ድጋፍ',
      om: '8. Deeggarsa Xiinsammuu & Gorsaa',
      ti: '8. ስነ-ኣእምሮኣዊ ድጋፍን ምኽርን',
      so: '8. Taageerada Cilmi-nafsiga & Talada',
      ar: '8. الدعم النفسي والإرشاد',
      fr: '8. Soutien psychologique et mentorat',
      es: '8. Apoyo Psicológico y Mentoría',
      de: '8. Psychologische Unterstützung & Mentoring',
      zh: '8. 心理支持与课外辅导',
      sw: '8. Msaada wa Kisaikolojia na Ushauri'
    },
    subItems: [
      {
        id: 'psych_confidence',
        canonicalAmharic: 'በራስ መተማመን ማዳበር',
        label: {
          en: 'Building Self-Confidence & Academic Motivation',
          am: 'በራስ መተማመን ማዳበር',
          om: 'Of-itti-amanamummaa Ijaaruu fi Kaka\'umsa',
          ti: 'ምዕባይ ርእሰ-ምትእምማንን ተበግሶን',
          so: 'Dhisidda Kalsoonida & Dhiirrigelinta Waxbarashada',
          ar: 'بناء الثقة بالنفس والتحفيز الأكاديمي',
          fr: 'Développement de la confiance en soi et motivation',
          es: 'Desarrollo de Autoconfianza y Motivación Académica',
          de: 'Stärkung des Selbstvertrauens & Lernmotivation',
          zh: '建立自信心与自主学习动力',
          sw: 'Kujenga Kujiamini na Motisha ya Kitaaluma'
        }
      },
      {
        id: 'psych_exam_prep',
        canonicalAmharic: 'ለተፈታኝ ተማሪዎች ልዩ የስነ ልቦና ድጋፍ',
        label: {
          en: 'Special Exam Anxiety & Mental Readiness Counseling',
          am: 'ለተፈታኝ ተማሪዎች ልዩ የስነ ልቦና ድጋፍ',
          om: 'Deggersa Xiinsammuu Qormaataaf Qophaa\'an',
          ti: 'ፍሉይ ስነ-ኣእምሮኣዊ ደገፍ ንተፈተንቲ',
          so: 'Taageerada Cilmi-nafsiga ee Ardayda Imtixaanka Galaysa',
          ar: 'الدعم النفسي وإدارة القلق لطلاب الامتحانات',
          fr: 'Gestion du stress et préparation mentale aux examens',
          es: 'Apoyo Psicológico para Manejo de Ansiedad ante Exámenes',
          de: 'Prüfungsangst-Bewältigung & mentale Vorbereitung',
          zh: '临考心理疏导与应试压力减负支持',
          sw: 'Msaada wa Kisaikolojia kwa Wanafunzi Wanaofanya Mitihani'
        }
      }
    ]
  }
];

export function getLocalizedServiceCategoryTitle(catId: string, lang: SupportedLanguage): string {
  const cat = MULTILINGUAL_SERVICES.find(c => c.id === catId);
  if (cat && cat.title[lang]) return cat.title[lang];
  return cat?.title.en || catId;
}

export function getLocalizedSubItemText(subIdOrCanonical: string, lang: SupportedLanguage): string {
  for (const cat of MULTILINGUAL_SERVICES) {
    const item = cat.subItems.find(s => s.id === subIdOrCanonical || s.canonicalAmharic === subIdOrCanonical);
    if (item && item.label[lang]) return item.label[lang];
  }
  return subIdOrCanonical;
}

export function getServicesSectionTitle(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: 'Services & Educational Categories',
    am: 'የአገልግሎት ዘርፎችና ንዑስ ክፍሎች',
    om: 'Gosa Tajaajilaa fi Dameewwan Barnootaa',
    ti: 'ዓውድታትን ንኡሳን ክፍልታትን ኣገልግሎት',
    so: 'Adeegyada & Qaybaha Waxbarashada',
    ar: 'الخدمات والمجالات التعليمية',
    fr: 'Services et catégories éducatives',
    es: 'Servicios y Categorías Educativas',
    de: 'Dienstleistungen & Bildungsbereiche',
    zh: '服务领域与教育门类',
    sw: 'Huduma na Vitengo vya Elimu'
  };
  return map[lang] || map.en;
}

export function getServicesInstructionText(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: 'Select required service categories and specific tutoring needs:',
    am: 'እባክዎ የሚፈልጉትን ምድብና ንዑስ ክፍሎች ይምረጡ:',
    om: 'Maaloo damee fi qabxiilee tajaajilaa barbaaddan filadhaa:',
    ti: 'እባክዎ ዝደልዩዎ ምድብን ንኡስ ክፍሊን ምረጹ:',
    so: 'Fadlan dooro qaybaha adeegga iyo baahiyahaaga gaarka ah:',
    ar: 'يرجى تحديد الفئات والاحتياجات التعليمية المطلوبة:',
    fr: 'Sélectionnez les catégories et besoins d\'apprentissage requis :',
    es: 'Seleccione las categorías y necesidades específicas de tutoría:',
    de: 'Wählen Sie die gewünschten Bildungsbereiche und Nachhilfeanforderungen:',
    zh: '请选择所需辅导的服务类别与具体需求：',
    sw: 'Tafadhali chagua vitengo vya huduma na mahitaji yako maalum ya mafunzo:'
  };
  return map[lang] || map.en;
}

export function getSubSelectorPrompts(lang: SupportedLanguage) {
  const natGradePrompt: Record<SupportedLanguage, string> = {
    en: 'Specify exact Ethiopian Grade/Level:',
    am: 'መደበኛ የኢትዮጵያ የክፍል ደረጃ ይምረጡ:',
    om: 'Sadarkaa kutaa barnootaa biyyaalessaa filadhaa:',
    ti: 'ስሩዕ ናይ ኢትዮጵያ ናይ ክፍሊ ደረጃ ምረጹ:',
    so: 'Dooro heerka fasalka ee manhajka qaranka:',
    ar: 'حدد المرحلة أو الصف الدراسي للمنهج الوطني الإثيوبي:',
    fr: 'Précisez le niveau scolaire éthiopien exact :',
    es: 'Especifique el grado/nivel escolar etíope exacto:',
    de: 'Geben Sie die genaue äthiopische Klassenstufe an:',
    zh: '请指定具体的埃塞俄比亚国家课程年级：',
    sw: 'Taja darasa halisi la mtaala wa kitaifa wa Ethiopia:'
  };

  const intlCurrPrompt: Record<SupportedLanguage, string> = {
    en: 'Select International Curriculum:',
    am: 'ዓለም አቀፍ ካሪኩለም ይምረጡ:',
    om: 'Sirna barnootaa idil-addunyaa filadhaa:',
    ti: 'ዓለም ለኸ ስርዓተ ትምህርቲ ምረጹ:',
    so: 'Dooro manhajka caalamiga ah:',
    ar: 'اختر المنهج الدراسي الدولي:',
    fr: 'Sélectionnez le programme international :',
    es: 'Seleccione el currículo internacional:',
    de: 'Wählen Sie das internationale Curriculum:',
    zh: '请选择国际课程体系：',
    sw: 'Chagua mtaala wa kimataifa:'
  };

  const intlGradePrompt: Record<SupportedLanguage, string> = {
    en: 'Write exact grade / year level:',
    am: 'ትክክለኛ ክፍል ወይም የዓመት ደረጃ ይፃፉ:',
    om: 'Kutaa yookiin waggaa sirrii barreessaa:',
    ti: 'ትክክለኛ ክፍሊ ወይ ናይ ዓመት ደረጃ ጽሓፉ:',
    so: 'Qor fasalka saxda ah ama heerka sanadka:',
    ar: 'اكتب الصف أو المستوى الدراسي بدقة:',
    fr: 'Indiquez la classe ou le niveau d\'année exact :',
    es: 'Escriba el grado o año escolar exacto:',
    de: 'Tragen Sie die genaue Klassenstufe/das Schuljahr ein:',
    zh: '请填写具体年级或 Year/Grade 级别：',
    sw: 'Andika darasa au mwaka halisi wa masomo:'
  };

  const natExamPrompt: Record<SupportedLanguage, string> = {
    en: 'Select National Exam Grade:',
    am: 'የፈተና ክፍል ይምረጡ:',
    om: 'Kutaa qormaata biyyaalessaa filadhaa:',
    ti: 'ናይ ፈተና ክፍሊ ምረጹ:',
    so: 'Dooro fasalka imtixaanka qaranka:',
    ar: 'اختر صف الامتحان الوطني:',
    fr: 'Sélectionnez la classe de l\'examen national :',
    es: 'Seleccione el grado del examen nacional:',
    de: 'Wählen Sie die Prüfungsklasse:',
    zh: '请选择国家会考年级：',
    sw: 'Chagua darasa la mtihani wa kitaifa:'
  };

  const checkpointPrompt: Record<SupportedLanguage, string> = {
    en: 'Select International Curriculum for Checkpoint:',
    am: 'ለቼክፖይንት ካሪኩለም ይምረጡ:',
    om: 'Check-point-f sirna barnootaa filadhaa:',
    ti: 'ንቼክፖይንት ስርዓተ ትምህርቲ ምረጹ:',
    so: 'Dooro manhajka Checkpoint:',
    ar: 'اختر منهج اختبار نقطة التفتيش (Checkpoint):',
    fr: 'Sélectionnez le programme pour l\'examen Checkpoint :',
    es: 'Seleccione el currículo para Checkpoint:',
    de: 'Wählen Sie das Curriculum für Checkpoint:',
    zh: '请选择 Checkpoint 考试所属国际课程：',
    sw: 'Chagua mtaala wa Checkpoint:'
  };

  const checkpointGradePrompt: Record<SupportedLanguage, string> = {
    en: 'Write exact grade / check-point level:',
    am: 'የፈተና ደረጃ ወይም ክፍል ይፃፉ:',
    om: 'Sadarkaa qormaata Check-point barreessaa:',
    ti: 'ናይ ፈተና ደረጃ ጽሓፉ:',
    so: 'Qor heerka imtixaanka Checkpoint:',
    ar: 'اكتب مستوى أو صف اختبار نقطة التفتيش بدقة:',
    fr: 'Indiquez le niveau ou l\'année du Checkpoint :',
    es: 'Escriba el nivel de examen Checkpoint exacto:',
    de: 'Tragen Sie die genaue Checkpoint-Stufe ein:',
    zh: '请填写具体 Checkpoint 考试级别：',
    sw: 'Andika kiwango cha mtihani wa Checkpoint:'
  };

  return {
    natGradePrompt: natGradePrompt[lang] || natGradePrompt.en,
    intlCurrPrompt: intlCurrPrompt[lang] || intlCurrPrompt.en,
    intlGradePrompt: intlGradePrompt[lang] || intlGradePrompt.en,
    natExamPrompt: natExamPrompt[lang] || natExamPrompt.en,
    checkpointPrompt: checkpointPrompt[lang] || checkpointPrompt.en,
    checkpointGradePrompt: checkpointGradePrompt[lang] || checkpointGradePrompt.en
  };
}
