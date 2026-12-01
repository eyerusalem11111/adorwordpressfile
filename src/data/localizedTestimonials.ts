import { SupportedLanguage } from '../types';

export interface LocalizedTestimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarUrl: string;
  textKey: string;
  rating: number;
  highlight: string;
  quote?: string;
}

export const PARENT_PHOTOS = {
  addisAbaba: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTufd2l5_4DD8HsSqaZZsDjcU5NsHjbhw6dJ1Cc0RVBUA&s=10',
  hawasa: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAUCb_Jl_I-KJsCrNNugigMCIu7uaM2p6o3A6JDbblUw&s=10',
  bishoftu: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS97XRpRprQuyMTkLKT_W-j-rx0B6eQomODazZN-mHodQ&s=10',
  bahirDar: '/parents/bahirdar.jpg',
  adama: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROVpZ0AMYxa2MxpLeNjauTlwpoqRWiWRPS4QQifvyjww&s=10',
};

export const LOCALIZED_TESTIMONIALS: Record<SupportedLanguage, LocalizedTestimonial[]> = {
  en: [
    {
      id: 't-1',
      name: 'Dr. Elias Solomon',
      role: 'Parent of Grade 4 & 7 Students',
      location: 'Addis Ababa',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Kindergarten & Primary Success',
      quote: 'Ador Tutorial Center transformed my children\'s academic focus. The 1-on-1 personalized tutoring and structured weekly evaluations made an incredible difference in their test scores.'
    },
    {
      id: 't-2',
      name: 'Wro. Tigist Hailu',
      role: 'Mother of High School Candidate',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Grade 8 & 12 Ministry Prep',
      quote: 'The educator assigned to our daughter in Hawasa was extraordinary. The mandatory high-quality tech devices ensured smooth online sessions with zero interruptions.'
    },
    {
      id: 't-3',
      name: 'Gemechis Kuma',
      role: 'Parent & Civil Engineer',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Reliable Progress Reports',
      quote: 'What impressed me most is how organized and responsible Ador Tutorial Center is. Every month we receive comprehensive evaluations detailing strengths and growth areas.'
    },
    {
      id: 't-4',
      name: 'Wro. Bethlehem Tadesse',
      role: 'Parent of Cambridge Curriculum Student',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'International Curriculum Fluency',
      quote: 'We have boundless admiration for Ador Tutorial Center! Their tutors showed incredible dedication, unmatched patience, and profound academic mastery. Ador completely revitalized our child\'s confidence and academic performance. They are truly the gold standard in tutoring!'
    },
    {
      id: 't-5',
      name: 'Mr. Dawit Yohannes',
      role: 'Parent of STEM Student',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Mathematics & Science Excellence',
      quote: 'I hold the deepest admiration and praise for Ador Tutorial Center. The professionalism of their administration and the exceptional quality of their educators have exceeded every expectation. Our son\'s academic breakthrough in physics and calculus is extraordinary thanks to Ador!'
    }
  ],
  am: [
    {
      id: 't-1',
      name: 'ዶ/ር ኤልያስ ሰለሞን',
      role: 'የ4ኛ እና 7ኛ ክፍል ተማሪዎች ወላጅ',
      location: 'አዲስ አበባ (Addis Ababa)',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'የመጀመሪያ እና የሁለተኛ ደረጃ የትምህርት ስኬት',
      quote: 'የአዶር የማጠናከሪያ ማዕከል የልጆቼን የትምህርት ትኩረት ሙሉ ለሙሉ ለውጦታል። የተሰጠው የ1-ለ-1 ማስተማር እና ተከታታይ ግምገማዎች በውጤታቸው ላይ ትልቅ ለውጥ አምጥተዋል።'
    },
    {
      id: 't-2',
      name: 'ወ/ሮ ትዕግስት ኃይሉ',
      role: 'የሁለተኛ ደረጃ ተማሪ እናት',
      location: 'ሐዋሳ (Hawasa)',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'የ8ኛ እና 12ኛ ክፍል ፈተና ዝግጅት',
      quote: 'በሐዋሳ ለልጃችን የተመደበው መምህር እጅግ ብቁ ነበር። በማዕከሉ የተደነገጉ ጥራት ያላቸው የቴክኖሎጂ መሳሪያዎች የኦንላይን ትምህርቱን ያለ ምንም መቆራረጥ እንዲካሄድ አስችለዋል።'
    },
    {
      id: 't-3',
      name: 'ገመቺስ ኩማ',
      role: 'ወላጅ እና ሲቪል መሃንዲስ',
      location: 'ቢሾፍቱ (Bishoftu)',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'ተከታታይ የእድገት ሪፖርቶች',
      quote: 'በጣም ያስደነቀኝ የአዶር ማዕከል ምን ያህል የተደራጀና ኃላፊነት የሚሰማው መሆኑ ነው። በየወሩ ጥንካሬዎችንና ማሻሻያዎችን የሚገልጽ ዝርዝር ግምገማ ይደርሰናል።'
    },
    {
      id: 't-4',
      name: 'ወ/ሮ ቤተልሔም ታደሰ',
      role: 'የአለምአቀፍ ስርዓተ ትምህርት ተማሪ ወላጅ',
      location: 'ባህር ዳር (Bahir Dar)',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'የአለምአቀፍ ስርዓተ-ትምህርት ብቃት',
      quote: 'ለአዶር የማጠናከሪያ ማዕከል ያለን አድናቆት እና አክብሮት ወደር የለውም! የተመደቡልን መምህራን ያሳዩት ተወዳዳሪ የሌለው ትጋት፣ ትዕግስት እና ጥልቅ እውቀት የልጃችንን ውጤትና በራስ መተማመን ሙሉ ለሙሉ ቀይሮታል። አዶር እውነተኛ የትምህርት ጥራት መሪ ነው!'
    },
    {
      id: 't-5',
      name: 'አቶ ዳዊት ዮሐንስ',
      role: 'የሳይንስና የሂሳብ ተማሪ ወላጅ',
      location: 'አዳማ (Adama)',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'የሂሳብ እና ፊዚክስ የላቀ ውጤት',
      quote: 'ለአዶር የትምህርት ማዕከል ያለኝ አድናቆት እጅግ የላቀ ነው! የማዕከሉ አስተዳደር ሙያዊ ጥራት፣ ግልጽነት እና የመምህራኑ ከፍተኛ ብቃት ቤተሰባችንን አስደስቶናል። ልጃችን በፊዚክስና በካልኩለስ ያመጣው አስደናቂ ለውጥ የአዶርን የላቀ ስራ ያረጋግጣል!'
    }
  ],
  om: [
    {
      id: 't-1',
      name: 'Dr. Eliyaas Solomoon',
      role: 'Maatii Barattoota Kutaa 4 fi 7',
      location: 'Finfinnee (Addis Ababa)',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Milkaa’ina Barnootaa Sadarkaa 1ffaa',
      quote: 'Giddugalli Barnootaa Adoor xiyyeeffannoo barnoota ijoollee kootii jijjiireera. Barsiisummaan dhuunfaa fi hordoffiin torbanii qabxii isaanii irratti jijjiirama guddaa fide.'
    },
    {
      id: 't-2',
      name: 'Aadde Tigist Haayiluu',
      role: 'Haadha Barataa Sadarkaa 2ffaa',
      location: 'Hawaasaa (Hawasa)',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Qophii Qormaata Kutaa 8 fi 12',
      quote: 'Barsiisaan Hawaasatti intala keenyaaf ramadame baay\'ee beekaa ture. Meeshaaleen teeknoolojii qulqullina qaban barnoota toora interneetii addaan citee hin beekne mirkaneessaniiru.'
    },
    {
      id: 't-3',
      name: 'Obbo Gamachiis Kumaa',
      role: 'Maatii fi Injiineera Siivilii',
      location: 'Bishooftuu (Bishoftu)',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Gabaasa Torbanii Amanamaa',
      quote: 'Wanti na ajaa\'ibe giddugalli Adoor hammam akka qindaa\'ee fi itti gaafatamummaa qabuudha. Ji\'a ji\'aan gabaasa bal\'aa cimaa fi bakka fooyya\'iinsaa ibsu nuuf ergu.'
    },
    {
      id: 't-4',
      name: 'Aadde Beeteliheem Taaddasaa',
      role: 'Maatii Barataa Sagantaa Addunyaa',
      location: 'Baahir Daar (Bahir Dar)',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Dandeettii Sirna Barnoota Idil-addunyaa',
      quote: 'Barsiisota sirna barnootaa idil-addunyaa sirriitti beekan argachuun ulfaataa ture; hamma Adoor arganneetti amanamummaan isaanii adda.'
    },
    {
      id: 't-5',
      name: 'Obbo Daawit Yohaannis',
      role: 'Maatii Barataa Saayinsii',
      location: 'Adaamaa (Adama)',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Cimina Fiiziksii fi Herregaa',
      quote: 'Adaamaa keessatti karaa Adooriin barsiisota gurguddoo argachuun keenya ilmi keenya herregaa fi fiiziksii irratti ofitti amanamummaa guddaa akka qabaatu godheera.'
    }
  ],
  ti: [
    {
      id: 't-1',
      name: 'ዶ/ር ኤልያስ ሰሎሞን',
      role: 'ወላዲ ተምሃሮ 4ይን 7ይን ክፍሊ',
      location: 'ኣዲስ ኣበባ (Addis Ababa)',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'ናይ ትምህርቲ ዓወት',
      quote: 'ማእከል ምምሃር ኣዶር ናይ ደቀይ ናይ ትምህርቲ ትኹረት ቀይርዎ እዩ። እቲ ናይ 1-ን-1 ትምህርትን ቀጻሊ ገምጋማትን ኣብ ውጽኢቶም ዓቢ ለውጢ ኣምጺኡ።'
    },
    {
      id: 't-2',
      name: 'ወ/ሮ ትዕግስቲ ኃይሉ',
      role: 'ኣደ ተምሃሪት 2ይ ብርኪ',
      location: 'ሓዋሳ (Hawasa)',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'ምድላው ፈተና 8ይን 12ይን ክፍሊ',
      quote: 'ኣብ ሓዋሳ ንጓልና ዝተመደበ መምህር ብጣዕሚ ብቑዕ እዩ ነይሩ። ብማእከል ዝተኣዘዙ ናይ ቴክኖሎጂ መሳርሒታት እቲ ናይ ኦንላይን ትምህርቲ ብዘይ ምቁራጽ ክካየድ ሓጊዞም።'
    },
    {
      id: 't-3',
      name: 'ገመቺስ ኩማ',
      role: 'ወላድን ሲቪል መሃንድስን',
      location: 'ቢሾፍቱ (Bishoftu)',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'እሙን ናይ ምዕባለ ጸብጻብ',
      quote: 'ዘገረመኒ ማእከል ኣዶር ክሳብ ክንደይ ዝተወደበን ሓላፍነት ዝስምዖን ምዃኑ እዩ። ኣብ ወርሒ ዝርዝር ጸብጻብ ይበጽሓና።'
    },
    {
      id: 't-4',
      name: 'ወ/ሮ ቤተልሄም ታደሰ',
      role: 'ወላዲት ተምሃራይ ዓለም-ለኸ ትምህርቲ',
      location: 'ባሕሪ ዳር (Bahir Dar)',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'ዓለም-ለኸ ስርዓተ-ትምህርቲ ብቕዓት',
      quote: 'ዓለም-ለኸ ስርዓተ-ትምህርቲ ዝፈልጡ ብቑዓት መምህራን ምርካብ ኣጸጋሚ ነይሩ፤ ኣዶር ግን ፍጹም እሙን እዩ።'
    },
    {
      id: 't-5',
      name: 'ኣቶ ዳዊት ዮሃንስ',
      role: 'ወላዲ ተምሃራይ ሳይንስ',
      location: 'ኣዳማ (Adama)',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'ብሉጽ ውጽኢት ፊዚክስን ሒሳብን',
      quote: 'ኣብ ኣዳማ ብኣዶር ኣቢልና ብሉጻት መምህራን ምርካብና ንወድና ዓቢ ናይ ገዛእ ርእሲ ምትእምማን ፈጢሩሉ።'
    }
  ],
  so: [
    {
      id: 't-1',
      name: 'Dr. Elias Solomon',
      role: 'Waalidka Ardayda Fasalka 4 & 7',
      location: 'Addis Ababa',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Guusha Waxbarashada Carruurta',
      quote: 'Xarunta Ador waxay wax weyn ka beddeshay waxbarashada carruurtayda. Casharrada 1-ku-1 ah iyo warbixinnada joogtada ah ayaa kor u qaaday buundooyinkooda.'
    },
    {
      id: 't-2',
      name: 'Wro. Tigist Hailu',
      role: 'Hooyada Ardayad Dugsiga Sare ah',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Diyaargarowga Imtixaannada',
      quote: 'Macallinkii gabadheenna looga qoondeeyay Hawasa wuxuu ahaa mid heersare ah. Qalabka casriga ah ayaa xaqiijiyay in casharrada online-ka ah ay si habsami leh u socdaan.'
    },
    {
      id: 't-3',
      name: 'Gemechis Kuma',
      role: 'Waalid & Injineer',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Warbixinno Horumarineed oo La Isku Halleyn Karo',
      quote: 'Waxa ugu weyn ee i cajabiyay waa sida ay xarunta Ador u nidaamsan tahay una mas\'uuliyad weyn tahay. Bil kasta waxaan helnaa warbixin faahfaahsan.'
    },
    {
      id: 't-4',
      name: 'Wro. Bethlehem Tadesse',
      role: 'Waalidka Arday Cambridge Dhigta',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Manhajka Caalamiga ah',
      quote: 'Helitaanka macallimiin aqoon u leh manhajka caalamiga ah way adkayd ilaa aan ka helnay Ador.'
    },
    {
      id: 't-5',
      name: 'Ato Dawit Yohannes',
      role: 'Waalidka Arday Saynis ah',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Xisaabta iyo Fiisigiska',
      quote: 'Magaalada Adama, helitaanka macallimiinta Ador waxay wiilkayaga siisay kalsooni buuxda xagga xisaabta iyo fiisigiska.'
    }
  ],
  ar: [
    {
      id: 't-1',
      name: 'د. إلياس سولومون',
      role: 'ولي أمر لطلاب الصفين 4 و7',
      location: 'أديس أبابا (Addis Ababa)',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'تفوق أكاديمي ملموس',
      quote: 'أحدث مركز أَدور التعليمي نقلة نوعية في تركيز أطفالي الدراسي. التدريس الفردي والتقييمات الدورية أحدثت فرقاً هائلاً في درجاتهم.'
    },
    {
      id: 't-2',
      name: 'السيدة تيغيست هايلو',
      role: 'والدة طالبة في المرحلة الثانوية',
      location: 'حواسا (Hawasa)',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'إعداد الامتحانات الوطنية',
      quote: 'المعلم المخصص لابنتنا في حواسا كان رائعاً للغاية. الأجهزة التقنية المعتمدة ضمنت تقديم حصص تفاعلية دون انقطاع.'
    },
    {
      id: 't-3',
      name: 'السيد غيميتشيس كوما',
      role: 'ولي أمر ومهندس مدني',
      location: 'بيشوفتو (Bishoftu)',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'تقارير متابعة دورية وموثوقة',
      quote: 'أكثر ما أثار إعجابي هو الانضباط والمسؤولية العالية في إدارة أَدور. نتلقى شهرياً تقييماً شاملاً يوضح نقاط القوة والتطوير.'
    },
    {
      id: 't-4',
      name: 'السيدة بيت لحم تاديسي',
      role: 'والدة طالب في المناهج الدولية',
      location: 'بحر دار (Bahir Dar)',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'إتقان المناهج الدولية كامبريدج',
      quote: 'كان من الصعب العثور على معلمين معتمدين يفهمون المناهج الدولية حتى تعرفنا على مركز أَدور.'
    },
    {
      id: 't-5',
      name: 'السيد داويت يوهانس',
      role: 'ولي أمر طالب مسار العلوم والرياضيات',
      location: 'أداما (Adama)',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'تميز في الفيزياء والرياضيات المتقدمة',
      quote: 'في مدينة أداما، منحنا معلمو أَدور المتميزون ثقة هائلة لابننا في حل المسائل المتقدمة في الفيزياء والرياضيات.'
    }
  ],
  fr: [
    {
      id: 't-1',
      name: 'Dr. Elias Solomon',
      role: 'Parent d\'élèves de 4e et 7e année',
      location: 'Addis-Abeba',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Réussite académique sur mesure',
      quote: 'Le centre Ador a transformé l\'engagement scolaire de mes enfants. Le suivi personnalisé en tête-à-tête et les bilans réguliers ont fait toute la différence.'
    },
    {
      id: 't-2',
      name: 'Mme Tigist Hailu',
      role: 'Mère d\'une lycéenne',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Préparation aux examens d\'État',
      quote: 'L\'éducateur affecté à notre fille à Hawasa a été exceptionnel. L\'utilisation obligatoire de matériel informatique de pointe garantit des cours en ligne parfaits.'
    },
    {
      id: 't-3',
      name: 'M. Gemechis Kuma',
      role: 'Parent et ingénieur civil',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Rapports de progression fiables',
      quote: 'J\'ai été impressionné par l\'organisation exemplaire et le sens des responsabilités d\'Ador. Chaque mois, nous recevons une évaluation rigoureuse.'
    },
    {
      id: 't-4',
      name: 'Mme Bethlehem Tadesse',
      role: 'Parent d\'un élève en cursus international',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Maîtrise des cursus internationaux',
      quote: 'Trouver des tuteurs certifiés capables d\'enseigner le programme Cambridge était un défi jusqu\'à ce que nous fassions appel à Ador.'
    },
    {
      id: 't-5',
      name: 'M. Dawit Yohannes',
      role: 'Parent d\'un élève scientifique',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Excellence en mathématiques et physique',
      quote: 'À Adama, avoir accès à des tuteurs rigoureusement sélectionnés par Ador a apporté à notre fils une assurance remarquable en sciences.'
    }
  ],
  es: [
    {
      id: 't-1',
      name: 'Dr. Elias Solomon',
      role: 'Padre de estudiantes de 4.º y 7.º grado',
      location: 'Adís Abeba',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Éxito académico personalizado',
      quote: 'El Centro de Tutoría Ador transformó el rendimiento de mis hijos. La tutoría personalizada 1 a 1 y los informes semanales impulsaron notablemente sus calificaciones.'
    },
    {
      id: 't-2',
      name: 'Sra. Tigist Hailu',
      role: 'Madre de estudiante de secundaria',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Preparación para exámenes nacionales',
      quote: 'El docente asignado a nuestra hija en Hawasa fue extraordinario. Los dispositivos tecnológicos exigidos por la empresa aseguran clases en línea sin interrupciones.'
    },
    {
      id: 't-3',
      name: 'Sr. Gemechis Kuma',
      role: 'Padre e ingeniero civil',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Informes de progreso detallados',
      quote: 'Lo que más me impresionó fue la organización y responsabilidad del Centro Ador. Cada mes recibimos una evaluación integral con objetivos claros.'
    },
    {
      id: 't-4',
      name: 'Sra. Bethlehem Tadesse',
      role: 'Madre de alumno de currículo internacional',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Fluidez en currículo Cambridge',
      quote: 'Encontrar profesores acreditados para currículos internacionales era muy difícil hasta que conocimos Ador.'
    },
    {
      id: 't-5',
      name: 'Sr. Dawit Yohannes',
      role: 'Padre de estudiante STEM',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Excelencia en física y matemáticas',
      quote: 'En Adama, contar con el respaldo de tutores seleccionados por Ador le dio a nuestro hijo una gran solidez académica.'
    }
  ],
  de: [
    {
      id: 't-1',
      name: 'Dr. Elias Solomon',
      role: 'Vater von Schülern der 4. und 7. Klasse',
      location: 'Addis Abeba',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Gezielter Schulerfolg',
      quote: 'Das Ador Tutorial Center hat die schulische Entwicklung meiner Kinder grundlegend verbessert. Der 1-zu-1-Unterricht und die wöchentlichen Berichte brachten hervorragende Noten.'
    },
    {
      id: 't-2',
      name: 'Frau Tigist Hailu',
      role: 'Mutter einer Oberschülerin',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Vorbereitung auf nationale Prüfungen',
      quote: 'Der für unsere Tochter in Hawasa ausgewählte Tutor war herausragend. Die vom Unternehmen vorgeschriebene moderne Technik garantiert einwandfreie Online-Stunden.'
    },
    {
      id: 't-3',
      name: 'Herr Gemechis Kuma',
      role: 'Bauingenieur und Vater',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Verlässliche Fortschrittsberichte',
      quote: 'Besonders beeindruckt hat mich die strukturierte und verantwortungsbewusste Arbeitsweise des Ador Centers. Monatlich erhalten wir detaillierte Auswertungen.'
    },
    {
      id: 't-4',
      name: 'Frau Bethlehem Tadesse',
      role: 'Mutter eines Cambridge-Schülers',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Internationale Lehrplankompetenz',
      quote: 'Qualifizierte Tutoren für internationale Curricula zu finden war schwierig, bis wir Ador kennenlernten.'
    },
    {
      id: 't-5',
      name: 'Herr Dawit Yohannes',
      role: 'Vater eines Naturwissenschaftsschülers',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Spitzenleistungen in Physik und Mathe',
      quote: 'In Adama gab der Zugang zu den geprüften Tutoren von Ador unserem Sohn enorme Sicherheit in fortgeschrittener Mathematik.'
    }
  ],
  zh: [
    {
      id: 't-1',
      name: '埃利亚斯·索罗门 博士',
      role: '四年级与七年级学员家长',
      location: '亚的斯亚贝巴 (Addis Ababa)',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: '定制化培优显著提分',
      quote: '阿多尔辅导中心彻底改变了我孩子的学业习惯。一对一专属授课与系统的周报反馈让他们的考试成绩有了跨越式提升。'
    },
    {
      id: 't-2',
      name: '蒂吉斯特·海卢 女士',
      role: '高中统考学员母亲',
      location: '哈瓦萨 (Hawasa)',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: '八年级与十二年级毕业冲刺',
      quote: '中心为我们在哈瓦萨安排的辅导老师极为优秀。机构统一规范的高清数码教学设备确保了在线课堂丝滑稳定。'
    },
    {
      id: 't-3',
      name: '吉梅奇斯·库马 先生',
      role: '土木工程师、学员家长',
      location: '比绍夫图 (Bishoftu)',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: '透明详实的学情反馈机制',
      quote: '阿多尔辅导中心的专业性与高度责任感令人信服。每月我们都能收到清晰列明学员薄弱点与进步空间的正式报告。'
    },
    {
      id: 't-4',
      name: '伯利恒·塔德塞 女士',
      role: '国际课程学员家长',
      location: '巴赫达尔 (Bahir Dar)',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: '剑桥国际体系专业辅导',
      quote: '在遇到阿多尔之前，在当地寻找精通国际课程的认证教师非常困难。这里的教师水平令人非常满意。'
    },
    {
      id: 't-5',
      name: '达维特·约翰内斯 先生',
      role: '数理化培优学员家长',
      location: '阿达马 (Adama)',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: '高等数学与物理学突破',
      quote: '在阿达马，阿多尔严选的名师让我们儿子在高中物理和高阶微积分学习中建立起了极大自信。'
    }
  ],
  sw: [
    {
      id: 't-1',
      name: 'Dkt. Elias Solomon',
      role: 'Mzazi wa Wanafunzi wa Darasa la 4 & 7',
      location: 'Addis Ababa',
      avatarUrl: PARENT_PHOTOS.addisAbaba,
      textKey: 'testimonial1',
      rating: 5,
      highlight: 'Mafanikio ya Elimu ya Msingi',
      quote: 'Kituo cha Mafunzo cha Ador kilibadilisha mtazamo wa watoto wangu kimasomo. Mafunzo ya 1-kwa-1 na tathmini za kila wiki zilileta matokeo bora sana.'
    },
    {
      id: 't-2',
      name: 'Bi. Tigist Hailu',
      role: 'Mama wa Mwanafunzi wa Sekondari',
      location: 'Hawasa',
      avatarUrl: PARENT_PHOTOS.hawasa,
      textKey: 'testimonial2',
      rating: 5,
      highlight: 'Maandalizi ya Mitihani ya Kitaifa',
      quote: 'Mwalimu aliyepewa binti yetu kule Hawasa alikuwa mwenye weledi wa hali ya juu. Vifaa vya teknolojia vilivyowekwa na kituo vilihakikisha vipindi vinaenda vizuri.'
    },
    {
      id: 't-3',
      name: 'Bw. Gemechis Kuma',
      role: 'Mzazi na Mhandisi wa Ujenzi',
      location: 'Bishoftu',
      avatarUrl: PARENT_PHOTOS.bishoftu,
      textKey: 'testimonial3',
      rating: 5,
      highlight: 'Ripoti za Maendeleo Zenye Uhakika',
      quote: 'Kile kilichonivutia zaidi ni jinsi Kituo cha Ador kilivyo na mpangilio mzuri na uwajibikaji. Kila mwezi tunapata tathmini ya kina.'
    },
    {
      id: 't-4',
      name: 'Bi. Bethlehem Tadesse',
      role: 'Mzazi wa Mwanafunzi wa Mtaala wa Cambridge',
      location: 'Bahir Dar',
      avatarUrl: PARENT_PHOTOS.bahirDar,
      textKey: 'testimonial4',
      rating: 5,
      highlight: 'Umahiri wa Mtaala wa Kimataifa',
      quote: 'Kupata walimu wenye vyeti wanaoelewa mtaala wa kimataifa ilikuwa vigumu hadi tulipopata kituo cha Ador.'
    },
    {
      id: 't-5',
      name: 'Bw. Dawit Yohannes',
      role: 'Mzazi wa Mwanafunzi wa Sayansi na Hisabati',
      location: 'Adama',
      avatarUrl: PARENT_PHOTOS.adama,
      textKey: 'testimonial5',
      rating: 5,
      highlight: 'Umahiri wa Fizikia na Hisabati',
      quote: 'Kule Adama, kupata walimu waliohakikiwa kupitia Ador kulimpa mwanetu ujasiri mkubwa katika masomo magumu ya sayansi.'
    }
  ]
};

export const getLocalizedTestimonials = (lang: SupportedLanguage | string = 'en'): LocalizedTestimonial[] => {
  return (LOCALIZED_TESTIMONIALS as any)[lang] || LOCALIZED_TESTIMONIALS.en;
};
