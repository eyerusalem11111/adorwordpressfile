import { SupportedLanguage } from '../types';

export interface AgreementCardTexts {
  cardTitle: string;
  cardDesc: string;
  btnText: string;
  bankTransferNoticeLabel: string;
  bankAccountText: string;
  bankTransferHint: string;
  paymentMethodLabel: string;
  txRefLabel: string;
  txRefPlaceholder: string;
  receiptScreenshotLabel: string;
  receiptAttachedText: string;
  changeImageText: string;
  attachScreenshotText: string;
  submitProofBtnText: string;
  agreementRequiredToast: string;
  refRequiredToast: string;
  receiptRequiredToast: string;
  signedSuccessToast: string;
}

export interface AgreementModalTexts {
  legalAgreementBadge: string;
  selectedLabel: string;
  agreement1Label: string;
  agreement2Label: string;
  docHeaderTitle: string;
  pageIndicator: (current: number, total: number) => string;
  docAcademyBrand: string;
  docAcademyBrandSub: string;
  docWarningNotice: string;
  viewModePaginated: string;
  viewModeScroll: string;
  dualLangToggleDual: string;
  dualLangToggleClean: string;
  plan1Header: string;
  plan1ExampleLabel: string;
  plan1ExampleText: string;
  plan2Header: string;
  plan2ExampleLabel: string;
  plan2ExampleText: string;
  paymentNoticeBanner: string;
  sec2Title: string;
  sec3Title: string;
  sec4Title: string;
  sec5Title: string;
  sec6Title: string;
  sec7Title: string;
  sec8Title: string;
  sec9Title: string;
  signatureSectionTitle: string;
  signatureLabel: string;
  modeDraw: string;
  modeType: string;
  clearBtn: string;
  drawPlaceholder: string;
  typePlaceholder: string;
  typeNote: string;
  consentCheckbox: string;
  reviewPrompt: string;
  signedOnLabel: (dateStr: string) => string;
  closeBtn: string;
  cancelBtn: string;
  submitSignBtn: string;
  errorConsent: string;
  errorCbeAccount: string;
  errorCbeHolder: string;
  errorDrawSignature: string;
  errorTypeSignature: string;
}

export function getLocalizedAgreementCardTexts(
  lang: SupportedLanguage = 'en',
  options: {
    isSigned: boolean;
    chosenOption: '60_percent_first_month' | '23_percent_monthly';
    agreementNo?: string;
    fullName?: string;
    signedDate?: string;
    cbeAccountNo?: string;
    cbeAccountHolderName?: string;
    telebirrPhone?: string;
    abyssiniaAccount?: string;
  }
): AgreementCardTexts {
  const {
    isSigned,
    chosenOption,
    agreementNo = 'Agreement',
    fullName = '',
    signedDate = '',
    cbeAccountNo = '',
    cbeAccountHolderName = '',
    telebirrPhone = '',
    abyssiniaAccount = '',
  } = options;

  const is60 = chosenOption === '60_percent_first_month';

  const localizedAgreementTitles: Record<SupportedLanguage, { opt60: string; opt23: string }> = {
    am: { opt60: 'ስምምነት 2 (60% ቅድመ ክፍያ)', opt23: 'ስምምነት 1 (23% ወርሃዊ)' },
    om: { opt60: 'Waliigaltee 2 (Dursanii 60%)', opt23: "Waliigaltee 1 (Ji'a Ji'aan 23%)" },
    ti: { opt60: 'ስምምዕ 2 (60% ቅድመ ክፍሊት)', opt23: 'ስምምዕ 1 (23% ወርሓዊ)' },
    so: { opt60: 'Heshiiska 2 (60% Horemarin)', opt23: 'Heshiiska 1 (23% Bishii)' },
    ar: { opt60: 'الاتفاقية 2 (60% مقدماً)', opt23: 'الاتفاقية 1 (23% شهرياً)' },
    fr: { opt60: "Accord 2 (60% d'avance)", opt23: 'Accord 1 (23% mensuel)' },
    es: { opt60: 'Acuerdo 2 (60% por adelantado)', opt23: 'Acuerdo 1 (23% mensual)' },
    de: { opt60: 'Vereinbarung 2 (60% Vorschuss)', opt23: 'Vereinbarung 1 (23% monatlich)' },
    zh: { opt60: '协议 2 (60% 预付)', opt23: '协议 1 (23% 每月)' },
    sw: { opt60: 'Mkataba 2 (60% Awali)', opt23: 'Mkataba 1 (23% Kila Mwezi)' },
    en: { opt60: 'Agreement 2 (60% Advance)', opt23: 'Agreement 1 (23% Monthly)' },
  };

  const localizedAgreementNo = localizedAgreementTitles[lang]
    ? (is60 ? localizedAgreementTitles[lang].opt60 : localizedAgreementTitles[lang].opt23)
    : (is60 ? 'Agreement 2 (60% Advance)' : 'Agreement 1 (23% Monthly)');

  switch (lang) {
    case 'am':
      return {
        cardTitle: isSigned
          ? 'ይፋዊ የቅጥር ስምምነት ተፈርሟል ✓'
          : 'ግዴታ ደረጃ፡ ይፋዊውን 9 ገጽ የቅጥር ስምምነት ሰነድ ያንብቡና ይፈርሙ',
        cardDesc: isSigned
          ? `${localizedAgreementNo} በ${fullName} በቀን ${signedDate} ተፈርሟል። ንግድ ባንክ (CBE)፦ ${cbeAccountNo} (${cbeAccountHolderName})።`
          : is60
          ? 'የክፍያ ማረጋገጫ ከማስገባትዎ በፊት ሁሉንም 9 ገጽ የአዶር ቲዩቶሪያል ሴንተር የቅጥር ስምምነት ሰነድ አንብበው ለስምምነት 2 (60% ቅድመ ክፍያ) መፈረም አለብዎት።'
          : 'የክፍያ ማረጋገጫ ከማስገባትዎ በፊት ሁሉንም 9 ገጽ የአዶር ቲዩቶሪያል ሴንተር የቅጥር ስምምነት ሰነድ አንብበው ለስምምነት 1 (23% ወርሃዊ) መፈረም አለብዎት።',
        btnText: isSigned ? 'የተፈረመውን ስምምነት ይመልከቱ' : 'ስምምነቱን ያንብቡና ይፈርሙ (9 ገጽ)',
        bankTransferNoticeLabel: 'ወደ አዶር የባንክ ሂሳብ ያስተላልፉ፦',
        bankAccountText: 'የኢትዮጵያ ንግድ ባንክ (CBE)፦ 1000164108035 (አዶር ቲዩቶሪያል ሴንተር)',
        bankTransferHint: 'ይፋዊ የንግድ ባንክ (CBE) የዝውውር ደረሰኝ ምስል ከታች ያያይዙ።',
        paymentMethodLabel: 'የክፍያ ዘዴ',
        txRefLabel: 'የግብይት ማጣቀሻ ቁጥር',
        txRefPlaceholder: 'ምሳሌ TXN98765',
        receiptScreenshotLabel: 'የክፍያ ደረሰኝ ምስል',
        receiptAttachedText: 'የክፍያ ደረሰኝ ምስል ተያይዟል',
        changeImageText: 'ምስሉን ቀይር',
        attachScreenshotText: 'የዝውውር ደረሰኝ ምስል ያያይዙ (CBE 1000164108035)',
        submitProofBtnText: 'የምደባ ክፍያ ማረጋገጫ አስገባ',
        agreementRequiredToast: 'እባክዎ መጀመሪያ የ60% ወይም 23% የክፍያ ስምምነት ካርዱን ከመረጡ በኋላ ይፋዊውን 9 ገጽ የቅጥር ስምምነት ሰነድ አንብበው ይፈርሙ!',
        refRequiredToast: 'እባክዎ የግብይት ማጣቀሻ ቁጥር (Transaction Reference) ያስገቡ።',
        receiptRequiredToast: 'እባክዎ የክፍያ ማረጋገጫ ደረሰኝ ምስል (CBE 1000164108035) ያያይዙ። ፋይል ማያያዝ ግዴታ ነው።',
        signedSuccessToast: 'የአስተማሪ ቅጥር ስምምነት በተሳካ ሁኔታ ተፈርሞ ከማመልከቻዎ ጋር ተያይዟል!',
      };

    case 'om':
      return {
        cardTitle: isSigned
          ? 'Waliigaltee Qacarrii Seera Qabeessa Mallatteeffameera ✓'
          : 'Tarkaanfii Dirqamaa: Waliigaltee Qacarrii Fuula 9 Dubbisaatii Mallatteessaa',
        cardDesc: isSigned
          ? `${agreementNo} kan mallatteeffame ${fullName}n gaafa ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Ragaa kaffaltii erguun dura fuula 9 waliigaltee qacarrii Wiirtuu Barnootaa Adoori hunda dubbisuun Waliigaltee 2 (Dursanii Kaffaluu 60%) mallatteessuu qabdu.'
          : 'Ragaa kaffaltii erguun dura fuula 9 waliigaltee qacarrii Wiirtuu Barnootaa Adoori hunda dubbisuun Waliigaltee 1 (Ji\'a Ji\'aan 23%) mallatteessuu qabdu.',
        btnText: isSigned ? 'Waliigaltee Mallatteeffame Ilaali' : 'Waliigaltee Dubbisaatii Mallatteessaa (Fuula 9)',
        bankTransferNoticeLabel: 'Gara Herrega Baankii Adooritti dabrsaa:',
        bankAccountText: 'Baankii Daldala Itoophiyaa (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Iskiriinshootii nagahee dabarsa baankii (CBE) armaan gaditti maxxansaa.',
        paymentMethodLabel: 'Mala Kaffaltii',
        txRefLabel: 'Lakkoofsa Ragaa Dabarsaa (Transaction Reference)',
        txRefPlaceholder: 'fk. TXN98765',
        receiptScreenshotLabel: 'Iskiriinshootii Nagahee Kaffaltii',
        receiptAttachedText: 'Iskiriinshootiin nagahee kaffaltii qabsiifameera',
        changeImageText: 'Suuraa Jijjiiri',
        attachScreenshotText: 'Iskiriinshootii Nagahee Kaffaltii Maxxansaa (CBE 1000164108035)',
        submitProofBtnText: 'Ragaa Kaffaltii Qacarrii Ergi',
        agreementRequiredToast: 'Dirqama: Kaffaltii dura fuula 9 waliigaltee qacarrii dubbisaatii mallatteessaa!',
        refRequiredToast: 'Moo deebisaa: Lakkoofsa ragaa dabarsa baankii galchaa.',
        receiptRequiredToast: 'Iskiriinshootii nagahee kaffaltii (CBE 1000164108035) maxxansuun dirqama.',
        signedSuccessToast: 'Waliigalteen qacarrii milkaa\'inaan mallatteeffamee iyyannoo keessanitti qabsiifameera!',
      };

    case 'ti':
      return {
        cardTitle: isSigned
          ? 'ወግዓዊ ናይ ስራሕ ውዕል ተፈሪሙ ኣሎ ✓'
          : 'ግዴታዊ ደረጃ፡ ወግዓዊ 9 ገጽ ናይ ስራሕ ውዕል ኣንቢብኩም ፍረሙ',
        cardDesc: isSigned
          ? `${agreementNo} ብ${fullName} ኣብ ዕለት ${signedDate} ተፈሪሙ። ንግዲ ባንክ (CBE)፦ ${cbeAccountNo} (${cbeAccountHolderName})።`
          : is60
          ? 'ናይ ክፍሊት መረጋገጺ ቅድሚ ምእታውኩም፡ ናይ ኣዶር ቱቶርያል ሰንተር ኩሉ 9 ገጽ ናይ ስራሕ ውዕል ኣንቢብኩም ንውዕል 2 (60% ቅድመ ክፍሊት) ክፍርሙ ኣለኩም።'
          : 'ናይ ክፍሊት መረጋገጺ ቅድሚ ምእታውኩም፡ ናይ ኣዶር ቱቶርያል ሰንተር ኩሉ 9 ገጽ ናይ ስራሕ ውዕል ኣንቢብኩም ንውዕል 1 (23% ወርሓዊ) ክፍርሙ ኣለኩም።',
        btnText: isSigned ? 'እተፈረመ ውዕል ርአ' : 'ውዕሉ ኣንብብኩም ፍረሙ (9 ገጽ)',
        bankTransferNoticeLabel: 'ናብ ናይ ኣዶር ሕሳብ የሕልፉ፦',
        bankAccountText: 'ንግዲ ባንኪ ኢትዮጵያ (CBE)፦ 1000164108035 (ኣዶር ቱቶርያል ሰንተር)',
        bankTransferHint: 'ናይ ንግዲ ባንክ (CBE) ናይ ምትሕልላፍ ደረሰኝ ስእሊ ኣብ ታሕቲ ኣተሓሕዙ።',
        paymentMethodLabel: 'ናይ ክፍሊት ኣገባብ',
        txRefLabel: 'ናይ ክፍሊት መወከሲ ቁጽሪ (Tx Ref)',
        txRefPlaceholder: 'ንኣብነት TXN98765',
        receiptScreenshotLabel: 'ናይ ክፍሊት ደረሰኝ ስእሊ',
        receiptAttachedText: 'ናይ ክፍሊት ደረሰኝ ስእሊ ተተሓሒዙ ኣሎ',
        changeImageText: 'ስእሊ ቀይር',
        attachScreenshotText: 'ናይ ደረሰኝ ስእሊ ኣተሓሕዝ (CBE 1000164108035)',
        submitProofBtnText: 'ናይ ክፍሊት መረጋገጺ ኣእቱ',
        agreementRequiredToast: 'ግዴታ፡ ናይ ክፍሊት መረጋገጺ ቅድሚ ምእታውኩም ወግዓዊ ናይ ስራሕ ውዕል ኣንቢብኩም ፍረሙ!',
        refRequiredToast: 'በጃኹም ናይ ክፍሊት መወከሲ ቁጽሪ ኣእትዉ።',
        receiptRequiredToast: 'ናይ ደረሰኝ ስእሊ ምትሕሓዝ ግዴታ እዩ (CBE 1000164108035)።',
        signedSuccessToast: 'ናይ መምህርነት ውዕል ብዕዉት ተፈሪሙ ምስ ምልክታኹም ተተሓሒዙ ኣሎ!',
      };

    case 'so':
      return {
        cardTitle: isSigned
          ? 'Heshiiska Shaqada ee Rasmiga ah waa la Saxiixay ✓'
          : 'Tallaabo Qasab ah: Akhri oo Saxiix Heshiiska Shaqada ee Rasmiga ah (Bogga 9)',
        cardDesc: isSigned
          ? `${agreementNo} waxa saxiixay ${fullName} taariikhda ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Waa inaad akhrisaa dhammaan 9-ka bog ee heshiiska shaqada xarunta Ador oo aad saxiixdo Heshiiska 2 (60% Horemarin) ka hor intaadan gudbin caddaynta lacag bixinta.'
          : 'Waa inaad akhrisaa dhammaan 9-ka bog ee heshiiska shaqada xarunta Ador oo aad saxiixdo Heshiiska 1 (23% Bishii) ka hor intaadan gudbin caddaynta lacag bixinta.',
        btnText: isSigned ? 'Eeg Heshiiska Saxiixan' : 'Akhri oo Saxiix Heshiiska (9 Bog)',
        bankTransferNoticeLabel: 'U wareeji Akoonka Ador:',
        bankAccountText: 'Commercial Bank of Ethiopia (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Ku soo lifaaq sawirka rasiidka CBE hoos.',
        paymentMethodLabel: 'Habka Lacag-bixinta',
        txRefLabel: 'Tixraaca Lacag-bixinta (Tx Ref)',
        txRefPlaceholder: 'tusaale TXN98765',
        receiptScreenshotLabel: 'Sawirka Rasiidka Lacag-bixinta',
        receiptAttachedText: 'Sawirka rasiidka lacag-bixinta waa lagu lifaaqay',
        changeImageText: 'Beddel Sawirka',
        attachScreenshotText: 'Lifaaq Rasiidka Wareejinta (CBE 1000164108035)',
        submitProofBtnText: 'Gudbi Caddaynta Lacag-bixinta',
        agreementRequiredToast: 'Shardi Qasab ah: Fadlan akhri oo saxiix heshiiska 9-ka bog ah ka hor intaadan gudbin lacagta!',
        refRequiredToast: 'Fadlan geli lambarka tixraaca lacag-bixinta.',
        receiptRequiredToast: 'Sawirka rasiidka bangiga (CBE 1000164108035) waa qasab.',
        signedSuccessToast: 'Heshiiska shaqada macallinka si guul leh ayaa loo saxiixay oo loogu lifaaqay codsigaaga!',
      };

    case 'ar':
      return {
        cardTitle: isSigned
          ? 'تم توقيع اتفاقية التوظيف الرسمية ✓'
          : 'خطوة إلزامية: قراءة وتوقيع اتفاقية التوظيف الرسمية (9 صفحات)',
        cardDesc: isSigned
          ? `تم توقيع ${agreementNo} بواسطة ${fullName} بتاريخ ${signedDate}. البنك التجاري الإثيوبي (CBE): ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'يجب قراءة جميع الصفحات التسع لاتفاقية التوظيف الرسمية لمركز أدور والتوقيع على الاتفاقية 2 (60% دفعة مقدمة) قبل إرسال إثبات الدفع.'
          : 'يجب قراءة جميع الصفحات التسع لاتفاقية التوظيف الرسمية لمركز أدور والتوقيع على الاتفاقية 1 (23% شهرياً) قبل إرسال إثبات الدفع.',
        btnText: isSigned ? 'عرض الاتفاقية الموقعة' : 'قراءة وتوقيع الاتفاقية (9 صفحات)',
        bankTransferNoticeLabel: 'التحويل إلى حساب أدور:',
        bankAccountText: 'البنك التجاري الإثيوبي (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'أرفق لقطة شاشة لإيصال تحويل البنك التجاري الإثيوبي (CBE) أدناه.',
        paymentMethodLabel: 'طريقة الدفع',
        txRefLabel: 'الرقم المرجعي للمعاملة',
        txRefPlaceholder: 'مثال TXN98765',
        receiptScreenshotLabel: 'صورة إيصال التحويل',
        receiptAttachedText: 'تم إرفاق صورة إيصال التحويل',
        changeImageText: 'تغيير الصورة',
        attachScreenshotText: 'إرفاق إيصال التحويل البنكي (CBE 1000164108035)',
        submitProofBtnText: 'إرسال إثبات دفع رسوم التعيين',
        agreementRequiredToast: 'مطلب إلزامي: يجب قراءة وتوقيع اتفاقية التوظيف الرسمية المكونة من 9 صفحات قبل إرسال إثبات الدفع!',
        refRequiredToast: 'يرجى إدخال الرقم المرجعي للمعاملة البنكية.',
        receiptRequiredToast: 'إرفاق لقطة شاشة لإيصال التحويل (CBE 1000164108035) إلزامي تماماً.',
        signedSuccessToast: 'تم توقيع اتفاقية توظيف المعلم بنجاح وإرفاقها بطلبك!',
      };

    case 'fr':
      return {
        cardTitle: isSigned
          ? 'Contrat de travail officiel signé ✓'
          : 'Étape obligatoire : Lire et signer le contrat de travail officiel (9 pages)',
        cardDesc: isSigned
          ? `${agreementNo} signé par ${fullName} le ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Vous devez lire les 9 pages du contrat officiel et signer pour l\'Option 2 (60% d\'avance) avant de soumettre la preuve de paiement.'
          : 'Vous devez lire les 9 pages du contrat officiel et signer pour l\'Option 1 (23% mensuel) avant de soumettre la preuve de paiement.',
        btnText: isSigned ? 'Voir le contrat signé' : 'Lire et signer l\'accord (9 pages)',
        bankTransferNoticeLabel: 'Transférer à Ador :',
        bankAccountText: 'Commercial Bank of Ethiopia (CBE) : 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Joignez la capture d\'écran du reçu de transfert CBE ci-dessous.',
        paymentMethodLabel: 'Mode de paiement',
        txRefLabel: 'Référence de transaction',
        txRefPlaceholder: 'ex. TXN98765',
        receiptScreenshotLabel: 'Capture d\'écran du reçu de paiement',
        receiptAttachedText: 'Capture d\'écran du reçu attachée',
        changeImageText: 'Changer l\'image',
        attachScreenshotText: 'Joindre le reçu de virement CBE (1000164108035)',
        submitProofBtnText: 'Soumettre la preuve de paiement',
        agreementRequiredToast: 'Exigence obligatoire : Vous devez lire et signer le contrat de travail officiel avant de soumettre la preuve de paiement !',
        refRequiredToast: 'Veuillez fournir le numéro de référence de transaction.',
        receiptRequiredToast: 'La capture du reçu de virement CBE (1000164108035) est strictement obligatoire.',
        signedSuccessToast: 'Le contrat de travail a été signé avec succès et joint à votre candidature !',
      };

    case 'es':
      return {
        cardTitle: isSigned
          ? 'Acuerdo de empleo oficial firmado ✓'
          : 'Paso obligatorio: Leer y firmar el acuerdo de empleo oficial (9 páginas)',
        cardDesc: isSigned
          ? `${agreementNo} firmado por ${fullName} el ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Debe leer las 9 páginas del acuerdo oficial y firmar para el Acuerdo 2 (60% anticipo) antes de enviar el comprobante de pago.'
          : 'Debe leer las 9 páginas del acuerdo oficial y firmar para el Acuerdo 1 (23% mensual) antes de enviar el comprobante de pago.',
        btnText: isSigned ? 'Ver acuerdo firmado' : 'Leer y firmar acuerdo (9 páginas)',
        bankTransferNoticeLabel: 'Transferir a Ador:',
        bankAccountText: 'Commercial Bank of Ethiopia (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Adjunte la captura del comprobante de transferencia CBE a continuación.',
        paymentMethodLabel: 'Método de pago',
        txRefLabel: 'Referencia de transacción',
        txRefPlaceholder: 'ej. TXN98765',
        receiptScreenshotLabel: 'Captura de pantalla del comprobante de pago',
        receiptAttachedText: 'Captura del comprobante adjunta',
        changeImageText: 'Cambiar imagen',
        attachScreenshotText: 'Adjuntar comprobante de transferencia (CBE 1000164108035)',
        submitProofBtnText: 'Enviar comprobante de pago',
        agreementRequiredToast: 'Requisito obligatorio: ¡Debe leer y firmar el acuerdo oficial antes de enviar el comprobante de pago!',
        refRequiredToast: 'Por favor, ingrese el número de referencia de la transacción.',
        receiptRequiredToast: 'La captura del comprobante de transferencia CBE (1000164108035) es obligatoria.',
        signedSuccessToast: '¡El acuerdo de empleo del tutor ha sido firmado con éxito y adjuntado a su solicitud!',
      };

    case 'de':
      return {
        cardTitle: isSigned
          ? 'Offizieller Arbeitsvertrag unterzeichnet ✓'
          : 'Pflichtschritt: Offiziellen Arbeitsvertrag lesen und unterzeichnen (9 Seiten)',
        cardDesc: isSigned
          ? `${agreementNo} unterzeichnet von ${fullName} am ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Sie müssen alle 9 Seiten des offiziellen Arbeitsvertrags lesen und für Vereinbarung 2 (60% Anzahlung) unterzeichnen, bevor Sie den Zahlungsbeleg einreichen.'
          : 'Sie müssen alle 9 Seiten des offiziellen Arbeitsvertrags lesen und für Vereinbarung 1 (23% monatlich) unterzeichnen, bevor Sie den Zahlungsbeleg einreichen.',
        btnText: isSigned ? 'Unterzeichneten Vertrag anzeigen' : 'Vertrag lesen & unterschreiben (9 Seiten)',
        bankTransferNoticeLabel: 'Überweisung an Ador:',
        bankAccountText: 'Commercial Bank of Ethiopia (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Fügen Sie unten den Screenshot des CBE-Überweisungsbelegs an.',
        paymentMethodLabel: 'Zahlungsmethode',
        txRefLabel: 'Transaktionsreferenz',
        txRefPlaceholder: 'z.B. TXN98765',
        receiptScreenshotLabel: 'Screenshot des Zahlungsbelegs',
        receiptAttachedText: 'Zahlungsbeleg-Screenshot angehängt',
        changeImageText: 'Bild ändern',
        attachScreenshotText: 'CBE-Überweisungsbeleg anhängen (1000164108035)',
        submitProofBtnText: 'Zahlungsnachweis einreichen',
        agreementRequiredToast: 'Pflichtvoraussetzung: Sie müssen den offiziellen Vertrag lesen und unterzeichnen, bevor Sie den Zahlungsnachweis einreichen!',
        refRequiredToast: 'Bitte geben Sie die Transaktionsreferenznummer an.',
        receiptRequiredToast: 'Der Überweisungsbeleg der CBE (1000164108035) ist zwingend erforderlich.',
        signedSuccessToast: 'Der Arbeitsvertrag wurde erfolgreich unterzeichnet und Ihrer Bewerbung beigefügt!',
      };

    case 'zh':
      return {
        cardTitle: isSigned
          ? '官方聘用协议已签署 ✓'
          : '必填步骤：阅读并签署官方聘用协议（共9页）',
        cardDesc: isSigned
          ? `${agreementNo} 由 ${fullName} 于 ${signedDate} 签署。商业银行 (CBE): ${cbeAccountNo} (${cbeAccountHolderName})。`
          : is60
          ? '在提交付款凭证之前，您必须阅读官方阿多辅导中心聘用协议的全部9页，并签署协议二（60%首付预付款）。'
          : '在提交付款凭证之前，您必须阅读官方阿多辅导中心聘用协议的全部9页，并签署协议一（23%按月分成）。',
        btnText: isSigned ? '查看已签署协议' : '阅读并签署协议（9页）',
        bankTransferNoticeLabel: '转账至阿多中心：',
        bankAccountText: '埃塞俄比亚商业银行 (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: '在下方附上官方CBE转账凭证截图。',
        paymentMethodLabel: '支付方式',
        txRefLabel: '交易参考号 (Transaction Ref)',
        txRefPlaceholder: '例如 TXN98765',
        receiptScreenshotLabel: '付款凭证截图',
        receiptAttachedText: '已成功附加付款凭证截图',
        changeImageText: '更换图片',
        attachScreenshotText: '附加转账收据截图 (CBE 1000164108035)',
        submitProofBtnText: '提交安置费付款凭证',
        agreementRequiredToast: '强制要求：在提交付款凭证之前，必须先选择60%或23%卡片并签署9页官方聘用协议！',
        refRequiredToast: '请提供银行转账的交易参考号。',
        receiptRequiredToast: '必须上传埃塞商业银行 (CBE 1000164108035) 转账收据截图。',
        signedSuccessToast: '导师聘用协议已成功签署并附加至您的申请中！',
      };

    case 'sw':
      return {
        cardTitle: isSigned
          ? 'Mkataba Rasmi wa Ajira Umesainiwa ✓'
          : 'Hatua ya Lazima: Soma na Utie Sahihi Mkataba Rasmi wa Ajira (Kurasa 9)',
        cardDesc: isSigned
          ? `${agreementNo} imesainiwa na ${fullName} mnamo ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName}).`
          : is60
          ? 'Lazima usome kurasa zote 9 za mkataba rasmi na utie saini kwa Mkataba 2 (60% Malipo ya Awali) kabla ya kuwasilisha uthibitisho wa malipo.'
          : 'Lazima usome kurasa zote 9 za mkataba rasmi na utie saini kwa Mkataba 1 (23% Kila Mwezi) kabla ya kuwasilisha uthibitisho wa malipo.',
        btnText: isSigned ? 'Tazama Mkataba Uliosainiwa' : 'Soma na Utie Sahihi Mkataba (Kurasa 9)',
        bankTransferNoticeLabel: 'Hamisha kwa Ador:',
        bankAccountText: 'Benki ya Biashara ya Ethiopia (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Ambatisha picha ya risiti ya uhamisho ya CBE hapa chini.',
        paymentMethodLabel: 'Njia ya Malipo',
        txRefLabel: 'Nambari ya Kumbukumbu ya Muamala',
        txRefPlaceholder: 'mfano TXN98765',
        receiptScreenshotLabel: 'Picha ya Risiti ya Malipo',
        receiptAttachedText: 'Picha ya risiti ya malipo imeambatishwa',
        changeImageText: 'Badilisha Picha',
        attachScreenshotText: 'Ambatisha Risiti ya Uhamisho (CBE 1000164108035)',
        submitProofBtnText: 'Wasilisha Uthibitisho wa Malipo',
        agreementRequiredToast: 'Sharti la Lazima: Lazima usome na kusaini mkataba rasmi wa kurasa 9 kabla ya kuwasilisha malipo!',
        refRequiredToast: 'Tafadhali toa nambari ya kumbukumbu ya muamala.',
        receiptRequiredToast: 'Picha ya risiti ya benki ya CBE (1000164108035) ni ya lazima kabisa.',
        signedSuccessToast: 'Mkataba wa ajira ya mwalimu umesainiwa kwa mafanikio na kuambatishwa kwenye ombi lako!',
      };

    case 'en':
    default:
      const extraEn = `${telebirrPhone ? ` | Telebirr: ${telebirrPhone}` : ''}${abyssiniaAccount ? ` | Abyssinia: ${abyssiniaAccount}` : ''}`;
      return {
        cardTitle: isSigned
          ? 'Official Employment Agreement Signed ✓'
          : 'Mandatory Step: Read & Sign Official Employment Agreement (9 Pages)',
        cardDesc: isSigned
          ? `${agreementNo} signed by ${fullName} on ${signedDate}. CBE: ${cbeAccountNo} (${cbeAccountHolderName})${extraEn}.`
          : is60
          ? 'You must read all 9 pages of the official Ador Tutorial Center employment agreement and sign for Agreement 2 (60% Advance) before submitting payment proof.'
          : 'You must read all 9 pages of the official Ador Tutorial Center employment agreement and sign for Agreement 1 (23% Monthly) before submitting payment proof.',
        btnText: isSigned ? 'View Signed Agreement' : 'Read & Sign Agreement (9 Pages)',
        bankTransferNoticeLabel: 'Transfer to Ador:',
        bankAccountText: 'Commercial Bank of Ethiopia (CBE): 1000164108035 (Ador Tutorial Center)',
        bankTransferHint: 'Attach your official CBE transfer receipt screenshot below.',
        paymentMethodLabel: 'Payment Method',
        txRefLabel: 'Transaction Reference',
        txRefPlaceholder: 'e.g. TXN98765',
        receiptScreenshotLabel: 'Payment Receipt Screenshot',
        receiptAttachedText: 'Payment Receipt Screenshot Attached',
        changeImageText: 'Change Image',
        attachScreenshotText: 'Attach Transfer Receipt Screenshot (CBE 1000164108035)',
        submitProofBtnText: 'Submit Placement Payment Proof',
        agreementRequiredToast: 'Mandatory Requirement: You must read and sign the official 9-page Employment Agreement after choosing your 60% / 23% card before submitting payment proof!',
        refRequiredToast: 'Please provide the transaction reference number from your transfer.',
        receiptRequiredToast: 'Payment receipt screenshot is strictly mandatory. Please attach your bank transfer proof.',
        signedSuccessToast: 'Tutor Employment Agreement successfully signed and attached to your application!',
      };
  }
}

const modalExtras: Record<SupportedLanguage, {
  docAcademyBrand: string;
  docAcademyBrandSub: string;
  docWarningNotice: string;
  viewModePaginated: string;
  viewModeScroll: string;
  dualLangToggleDual: string;
  dualLangToggleClean: string;
  plan1Header: string;
  plan1ExampleLabel: string;
  plan1ExampleText: string;
  plan2Header: string;
  plan2ExampleLabel: string;
  plan2ExampleText: string;
  paymentNoticeBanner: string;
}> = {
  am: {
    docAcademyBrand: 'አዶር ቤት ለቤት አስጠኚ አካዳሚ',
    docAcademyBrandSub: 'ይፋዊ የቅጥር ስምምነት ሰነድ',
    docWarningNotice: 'እባኮትን በጥንቃቄ ያንብቡ!!!',
    viewModePaginated: 'ገጽ በገጽ',
    viewModeScroll: 'ሙሉ 9 ገጽ',
    dualLangToggleDual: 'ሁለት ቋንቋ (Dual)',
    dualLangToggleClean: 'ነጠላ ቋንቋ (Clean)',
    plan1Header: '4.1 የታመነ የክፍያ ስምምነት 1',
    plan1ExampleLabel: 'ምሳሌ (Example):',
    plan1ExampleText: 'ስምምነት 3,000 ብር → ተቆራጭ 690 ብር → ክፍያ 2,310 ብር',
    plan2Header: '4.2 የታመነ የክፍያ ስምምነት 2',
    plan2ExampleLabel: 'ምሳሌ (Example):',
    plan2ExampleText: 'ስምምነት 3,000 ብር → ቅድሚያ 1,800 ብር → ቀጣይ ሙሉ 3,000 ብር',
    paymentNoticeBanner: '*ክፍያ ሁልጊዜ በኢትዮጵያ ንግድ ባንክ ወሩ ካለቀ በኋላ ከ1-5 ቀናት ውስጥ የሚፈጸም ሲሆን ያለ አቴንዳንስ ወረቀት ማረጋገጫ ምንም ክፍያ አይፈጸምም*',
  },
  om: {
    docAcademyBrand: 'WIIRTUU BARNOOTAA ADOOR',
    docAcademyBrandSub: 'Waliigaltee Qacarrii Barsiisaa Seera Qabeessa',
    docWarningNotice: 'Maaloo Of Eeggannoodhaan Dubbisaa!!!',
    viewModePaginated: 'Fuulaan Fuulatti',
    viewModeScroll: 'Fuula 9 Guutuu',
    dualLangToggleDual: 'Afaan Lamaan',
    dualLangToggleClean: 'Afaan Filatame Qofa',
    plan1Header: '4.1 Waliigaltee Kafaltii Amanamaa 1',
    plan1ExampleLabel: 'Fakkeenya:',
    plan1ExampleText: 'Waliigaltee 3,000 ETB → Hir\'ifama 690 ETB → Mindaa Qulqulluu 2,310 ETB',
    plan2Header: '4.2 Waliigaltee Kafaltii Amanamaa 2',
    plan2ExampleLabel: 'Fakkeenya:',
    plan2ExampleText: 'Waliigaltee 3,000 ETB → Dursanii 1,800 ETB → Ji\'oota Itti Aanan Guutuu 3,000 ETB',
    paymentNoticeBanner: '*Kafaltiin yeroo hunda Baankii Daldala Itoophiyaatiin ji\'i erga xumuramee booda guyyoota 1-5 keessatti raawwatama; waraqaa argamaatiin ala kafaltiin hin raawwatamu*',
  },
  ti: {
    docAcademyBrand: 'ኣዶር ናይ ገዛ ንገዛ መምህራን ኣካዳሚ',
    docAcademyBrandSub: 'ወግዓዊ ናይ ስራሕ ውዕል ሰነድ',
    docWarningNotice: 'ብጥንቃቐ ይንበቡ!!!',
    viewModePaginated: 'ገጽ ብገጽ',
    viewModeScroll: 'ምሉእ 9 ገጽ',
    dualLangToggleDual: 'ክልተ ቋንቋ',
    dualLangToggleClean: 'ንጹር ቋንቋ',
    plan1Header: '4.1 ዝእመን ናይ ክፍሊት ስምምዕ 1',
    plan1ExampleLabel: 'ኣብነት:',
    plan1ExampleText: 'ስምምዕ 3,000 ብር → ቅነሳ 690 ብር → ዝኽፈል 2,310 ብር',
    plan2Header: '4.2 ዝእመን ናይ ክፍሊት ስምምዕ 2',
    plan2ExampleLabel: 'ኣብነት:',
    plan2ExampleText: 'ስምምዕ 3,000 ብር → ቅድመ ክፍሊት 1,800 ብር → ቀጻሊ ምሉእ 3,000 ብር',
    paymentNoticeBanner: '*ክፍሊት ወርሒ ምስ ተዛዘመ ኣብ ውሽጢ 1-5 መዓልታት ብንግዲ ባንኪ ኢትዮጵያ ዝፍጸም ኮይኑ ብዘይ ናይ ኣቴንዳንስ ሰነድ ምርግጋጽ ክፍሊት ኣይፍጸምን*',
  },
  so: {
    docAcademyBrand: 'XARUNTA TABABARKA EE ADOR',
    docAcademyBrandSub: 'Heshiiska Shaqaalaysiinta Macallinka ee Rasmiga ah',
    docWarningNotice: 'Fadlan Si Taxadir leh u Akhriso!!!',
    viewModePaginated: 'Bog-Bog',
    viewModeScroll: 'Dhammaan 9-ka Bog',
    dualLangToggleDual: 'Labo Luqadood',
    dualLangToggleClean: 'Luqad Keliya',
    plan1Header: '4.1 Heshiiska Lacag-bixinta La Aaminsan yahay 1',
    plan1ExampleLabel: 'Tusaale:',
    plan1ExampleText: 'Heshiis 3,000 ETB → Goyn 690 ETB → Mushahar Saafi ah 2,310 ETB',
    plan2Header: '4.2 Heshiiska Lacag-bixinta La Aaminsan yahay 2',
    plan2ExampleLabel: 'Tusaale:',
    plan2ExampleText: 'Heshiis 3,000 ETB → Horemarin 1,800 ETB → Bilaha Xiga Buuxa 3,000 ETB',
    paymentNoticeBanner: '*Lacag-bixinta waxaa mar kasta lagu bixiyaa Bangiga Ganacsiga Itoobiya 1-5 maalmood gudahood ka dib dhammaadka wareegga mana jiro lacag-bixin la\'aan xaadiris la xaqiijiyay*',
  },
  ar: {
    docAcademyBrand: 'مركز أدور للدروس الخصوصية',
    docAcademyBrandSub: 'عقد توظيف المعلم الرسمي',
    docWarningNotice: 'يرجى القراءة بعناية فائقة!!!',
    viewModePaginated: 'صفحة بصفحة',
    viewModeScroll: 'كامل الصفحات (9 صفحات)',
    dualLangToggleDual: 'عرض ثنائي اللغة',
    dualLangToggleClean: 'لغة واحدة نقية',
    plan1Header: '4.1 اتفاقية الدفع الموثوقة 1',
    plan1ExampleLabel: 'مثال:',
    plan1ExampleText: 'الاتفاقية 3,000 بر → استقطاع 690 بر → صافي الراتب 2,310 بر',
    plan2Header: '4.2 اتفاقية الدفع الموثوقة 2',
    plan2ExampleLabel: 'مثال:',
    plan2ExampleText: 'الاتفاقية 3,000 بر → دفعة مقدمة 1,800 بر → الأشهر التالية 3,000 بر كاملة',
    paymentNoticeBanner: '*يتم الدفع دائماً عبر البنك التجاري الإثيوبي خلال 1-5 أيام من نهاية الشهر ولا يتم صرف أي مستحقات بدون كشف الحضور المعتمد*',
  },
  fr: {
    docAcademyBrand: 'ADOR TUTORIAL CENTER',
    docAcademyBrandSub: 'Contrat Officiel d\'Engagement du Tuteur',
    docWarningNotice: 'Veuillez lire attentivement !!!',
    viewModePaginated: 'Page par page',
    viewModeScroll: 'Défilement complet (9 pages)',
    dualLangToggleDual: 'Bilingue',
    dualLangToggleClean: 'Vue claire',
    plan1Header: '4.1 Accord de Rémunération de Confiance 1',
    plan1ExampleLabel: 'Exemple :',
    plan1ExampleText: 'Accord 3 000 ETB → Déduction 690 ETB → Salaire Net 2 310 ETB',
    plan2Header: '4.2 Accord de Rémunération de Confiance 2',
    plan2ExampleLabel: 'Exemple :',
    plan2ExampleText: 'Accord 3 000 ETB → Avance 1 800 ETB → Mois suivants 3 000 ETB complet',
    paymentNoticeBanner: '*Le paiement est toujours effectué par la Commercial Bank of Ethiopia dans les 1 à 5 jours suivant la fin de cycle, sur présentation de la feuille de présence*',
  },
  es: {
    docAcademyBrand: 'ADOR TUTORIAL CENTER',
    docAcademyBrandSub: 'Acuerdo Oficial de Contratación de Tutores',
    docWarningNotice: '¡Por favor lea cuidadosamente!',
    viewModePaginated: 'Página por página',
    viewModeScroll: 'Desplazamiento completo (9 páginas)',
    dualLangToggleDual: 'Bilingüe',
    dualLangToggleClean: 'Vista limpia',
    plan1Header: '4.1 Acuerdo de Pago de Confianza 1',
    plan1ExampleLabel: 'Ejemplo:',
    plan1ExampleText: 'Acuerdo 3,000 ETB → Deducción 690 ETB → Salario Neto 2,310 ETB',
    plan2Header: '4.2 Acuerdo de Pago de Confianza 2',
    plan2ExampleLabel: 'Ejemplo:',
    plan2ExampleText: 'Acuerdo 3,000 ETB → Anticipo 1,800 ETB → Meses siguientes 3,000 ETB completo',
    paymentNoticeBanner: '*El pago se realiza mediante Commercial Bank of Ethiopia de 1 a 5 días después de terminar el ciclo según hoja de asistencia verificada*',
  },
  de: {
    docAcademyBrand: 'ADOR TUTORIAL CENTER',
    docAcademyBrandSub: 'Offizieller Tutor-Anstellungsvertrag',
    docWarningNotice: 'Bitte aufmerksam lesen!',
    viewModePaginated: 'Seite für Seite',
    viewModeScroll: 'Vollständige 9 Seiten',
    dualLangToggleDual: 'Zweisprachig',
    dualLangToggleClean: 'Einsprachig',
    plan1Header: '4.1 Vertrauens-Zahlungsvereinbarung 1',
    plan1ExampleLabel: 'Beispiel:',
    plan1ExampleText: 'Vereinbarung 3.000 ETB → Abzug 690 ETB → Nettogehalt 2.310 ETB',
    plan2Header: '4.2 Vertrauens-Zahlungsvereinbarung 2',
    plan2ExampleLabel: 'Beispiel:',
    plan2ExampleText: 'Vereinbarung 3.000 ETB → Vorschuss 1.800 ETB → Folgemonate voll 3.000 ETB',
    paymentNoticeBanner: '*Zahlung erfolgt stets über die Commercial Bank of Ethiopia 1–5 Tage nach Monatsende gegen bestätigten Anwesenheitsnachweis*',
  },
  zh: {
    docAcademyBrand: '阿多尔辅导中心 (ADOR TUTORIAL CENTER)',
    docAcademyBrandSub: '官方导师聘用协议',
    docWarningNotice: '请务必仔细阅读！',
    viewModePaginated: '分页阅读',
    viewModeScroll: '完整 9 页滑动',
    dualLangToggleDual: '双语对照',
    dualLangToggleClean: '单语纯净',
    plan1Header: '4.1 诚信薪资结算方案 1',
    plan1ExampleLabel: '示例：',
    plan1ExampleText: '协议总额 3,000 ETB → 扣除 690 ETB → 实发薪资 2,310 ETB',
    plan2Header: '4.2 诚信薪资结算方案 2',
    plan2ExampleLabel: '示例：',
    plan2ExampleText: '协议总额 3,000 ETB → 首付 1,800 ETB → 后续月份全额 3,000 ETB',
    paymentNoticeBanner: '*薪资周期结束后 1-5 天内通过埃塞俄比亚商业银行 (CBE) 发放，无签到考勤表核验恕不发放*',
  },
  sw: {
    docAcademyBrand: 'ADOR TUTORIAL CENTER',
    docAcademyBrandSub: 'Mkataba Rasmi wa Ajira ya Mwalimu',
    docWarningNotice: 'Tafadhali Soma kwa Uangalifu Sana!',
    viewModePaginated: 'Ukurasa kwa Ukurasa',
    viewModeScroll: 'Kurasa Zote 9',
    dualLangToggleDual: 'Lugha Mbili',
    dualLangToggleClean: 'Lugha Safi',
    plan1Header: '4.1 Mkataba wa Malipo ya Kuaminika 1',
    plan1ExampleLabel: 'Mfano:',
    plan1ExampleText: 'Mkataba 3,000 ETB → Punguzo 690 ETB → Mshahara Halisi 2,310 ETB',
    plan2Header: '4.2 Mkataba wa Malipo ya Kuaminika 2',
    plan2ExampleLabel: 'Mfano:',
    plan2ExampleText: 'Mkataba 3,000 ETB → Awali 1,800 ETB → Miezi Inayofuata Kamili 3,000 ETB',
    paymentNoticeBanner: '*Malipo hufanyika kila mara kupitia Commercial Bank of Ethiopia ndani ya siku 1-5 baada ya mzunguko kukamilika, baada ya uthibitisho wa fomu ya mahudhurio*',
  },
  en: {
    docAcademyBrand: 'ADOR TUTORIAL CENTER',
    docAcademyBrandSub: 'Official Tutor Employment Agreement',
    docWarningNotice: 'Please Read Carefully!',
    viewModePaginated: 'Page-by-Page',
    viewModeScroll: 'Full Scroll (9 Pages)',
    dualLangToggleDual: 'Dual Language',
    dualLangToggleClean: 'Clean View',
    plan1Header: '4.1 Trusted Payment Agreement 1',
    plan1ExampleLabel: 'Example:',
    plan1ExampleText: 'Agreement 3,000 ETB → Deduction 690 ETB → Net Salary 2,310 ETB',
    plan2Header: '4.2 Trusted Payment Agreement 2',
    plan2ExampleLabel: 'Example:',
    plan2ExampleText: 'Agreement 3,000 ETB → Upfront 1,800 ETB → Next Months Full 3,000 ETB',
    paymentNoticeBanner: '*Payment is made via Commercial Bank of Ethiopia within 1–5 days after cycle end based on start date & No Payment without Attendance sheet verification*',
  },
};

export function getLocalizedAgreementModalTexts(lang: SupportedLanguage = 'en'): AgreementModalTexts {
  const extras = modalExtras[lang] || modalExtras.en;
  const getCore = (): any => {
    switch (lang) {
      case 'am':
        return {
        legalAgreementBadge: 'ይፋዊ ህጋዊ ስምምነት',
        selectedLabel: 'የተመረጠው',
        agreement1Label: 'ስምምነት 1 (23% ወርሃዊ)',
        agreement2Label: 'ስምምነት 2 (60% ቅድመ ክፍያ)',
        docHeaderTitle: 'የቅጥር ስምምነት ሰነድ',
        pageIndicator: (current, total) => `ገጽ ${current} ከ ${total}`,
        sec2Title: '2. የሠራተኛ ግዴታዎች',
        sec3Title: '3. የአቴንዳንስ ሪፖርት',
        sec4Title: '4. የክፍያ ስምምነት',
        sec5Title: '5. የሥራ መቋረጥ እና መቀጮ',
        sec6Title: '6. የድርጅቱ መብቶች',
        sec7Title: '7. የሠራተኛው መብቶች',
        sec8Title: '8. ምስጢራዊነት እና የውል መተዳደሪያ',
        sec9Title: '9. ስምምነቱን ስለማሟላት',
        signatureSectionTitle: '➢ 9.2 ፊርማ',
        signatureLabel: 'ይፋዊ ፊርማ',
        modeDraw: 'ይሳሉ (Draw)',
        modeType: 'ይተይቡ (Type)',
        clearBtn: 'አጽዳ (Clear)',
        drawPlaceholder: 'ፊርማዎን በጣትዎ ወይም በኮምፒውተር አይጥ እዚህ ይሳሉ',
        typePlaceholder: 'ሙሉ ህጋዊ ስምዎን እንደ ፊርማ እዚህ ይተይቡ',
        typeNote: 'ህጋዊ ተቀባይነት ያለው የዲጂታል ፊርማ ለውልዎ ይዘጋጃል።',
        consentCheckbox: 'ከላይ የተጠቀሱትን ሁሉንም ሁኔታዎች (ገጽ 1 እስከ 9) አንብቤ ተረድቼ፣ ተስማምቼ ፊርማዬን አስቀምጣለሁ።',
        reviewPrompt: 'ሁሉንም ገጾች ይገምግሙ፣ ከዚያ ለመፈረም ገጽ 9ን ያጠናቅቁ',
        signedOnLabel: (dateStr) => `በቀን ${dateStr} ተፈርሟል`,
        closeBtn: 'ዝጋ',
        cancelBtn: 'ይቅር',
        submitSignBtn: 'የቅጥር ስምምነቱን ፈርመው ያጠናቁ',
        errorConsent: 'እባክዎ ሁሉንም ገጾች አንብበው መስማማትዎን የሚያረጋግጠውን ሳጥን ምልክት ያድርጉ።',
        errorCbeAccount: 'እባክዎ ትክክለኛ የኢትዮጵያ ንግድ ባንክ (CBE) የሂሳብ ቁጥርዎን ያስገቡ።',
        errorCbeHolder: 'እባክዎ የባንክ ሂሳብ ባለቤቱን ስም ያስገቡ።',
        errorDrawSignature: 'እባክዎ ይፋዊ ዲጂታል ፊርማዎን በሳጥኑ ውስጥ ይሳሉ።',
        errorTypeSignature: 'እባክዎ ህጋዊ የፊርማ ስምዎን ይተይቡ።',
      };

    case 'om':
      return {
        legalAgreementBadge: 'Waliigaltee Seera Qabeessa',
        selectedLabel: 'Filatame',
        agreement1Label: 'Waliigaltee 1 (Ji\'a Ji\'aan 23%)',
        agreement2Label: 'Waliigaltee 2 (Dursanii 60%)',
        docHeaderTitle: 'WALIIGALTEE QACARRII BARSIISAA',
        pageIndicator: (current, total) => `Fuula ${current} keessaa ${total}`,
        sec2Title: '2. Dirqamoota Hojjetaa',
        sec3Title: '3. Gabaasa Hojii fi Argama',
        sec4Title: '4. Waliigaltee Kafaltii',
        sec5Title: '5. Hojii Dhaabuu fi Adabbii',
        sec6Title: '6. Mirgoota Dhaabbatichaa',
        sec7Title: '7. Mirgoota Hojjetaa',
        sec8Title: '8. Iccitiisaa fi Seera Waliigaltee',
        sec9Title: '9. Unka Mirkaneessuu fi Waliigaltee',
        signatureSectionTitle: '➢ 9.2 MALLATTOO',
        signatureLabel: 'Mallattoo Seera Qabeessa',
        modeDraw: 'Fakkaasaa (Draw)',
        modeType: 'Barreessaa (Type)',
        clearBtn: 'Haqi (Clear)',
        drawPlaceholder: 'Mallattoo keessan qubaan ykn maawusiin asitti fakkaasaa',
        typePlaceholder: 'Maqaa keessan guutuu akka mallattootti barreessaa',
        typeNote: 'Mallattoon dijitaalaa seera qabeessi waliigaltee keessaniif ni tolfama.',
        consentCheckbox: 'Ulaagaalee armaan olii hunda (fuula 1-9) dubbisee, hubadhee, walii galee mallatteesseera.',
        reviewPrompt: 'Fuula hunda ilaalaatii, mallatteessuuf fuula 9 xumuraa',
        signedOnLabel: (dateStr) => `Guyyaa ${dateStr} mallatteeffameera`,
        closeBtn: 'Cufi',
        cancelBtn: 'Dhiisi',
        submitSignBtn: 'Waliigaltee Qacarrii Mallatteessii Xumuri',
        errorConsent: 'Maaloo saanduqa waliigaltee dubbisuu fi itti amanuu agarsiisu mallatteessaa.',
        errorCbeAccount: 'Maaloo lakkoofsa herrega Baankii Daldala Itoophiyaa (CBE) sirrii galchaa.',
        errorCbeHolder: 'Maaloo maqaa abbaa herrega baankii galchaa.',
        errorDrawSignature: 'Maaloo mallattoo keessan saanduqa keessatti fakkaasaa.',
        errorTypeSignature: 'Maaloo maqaa mallattoo keessan barreessaa.',
      };

    case 'ti':
      return {
        legalAgreementBadge: 'ወግዓዊ ሕጋዊ ውዕል',
        selectedLabel: 'እተመርጸ',
        agreement1Label: 'ውዕል 1 (23% ወርሓዊ)',
        agreement2Label: 'ውዕል 2 (60% ቅድመ ክፍሊት)',
        docHeaderTitle: 'ናይ ስራሕ ውዕል ሰነድ መምህር',
        pageIndicator: (current, total) => `ገጽ ${current} ካብ ${total}`,
        sec2Title: '2. ግዴታታት ሰራሕተኛ',
        sec3Title: '3. ሪፖርት ህላወን ስራሕን',
        sec4Title: '4. ስምምዕ ክፍሊት',
        sec5Title: '5. ምስራዝን መቕጻዕትን',
        sec6Title: '6. መሰላት ትካል',
        sec7Title: '7. መሰላት ሰራሕተኛ',
        sec8Title: '8. ምስጢራውነትን ሕጋዊ ውዕልን',
        sec9Title: '9. መረጋገጺን ቅጥዒ ስምምዕን',
        signatureSectionTitle: '➢ 9.2 ፊርማ',
        signatureLabel: 'ወግዓዊ ፊርማ',
        modeDraw: 'ሳኣል (Draw)',
        modeType: 'ጽሓፍ (Type)',
        clearBtn: 'ኣጽሪ (Clear)',
        drawPlaceholder: 'ፊርማኹም ብኣጻብዕትኹም ወይ ብማውስ ኣብዚ ስኣሉ',
        typePlaceholder: 'ምሉእ ሕጋዊ ስምኩም ከም ፊርማ ኣብዚ ጽሓፉ',
        typeNote: 'ሕጋዊ ተፈላጥነት ዘለዎ ዲጂታል ፊርማ ንውዕልኩም ክዳሎ እዩ።',
        consentCheckbox: 'ንኹሉ ላዕሊ እተጠቕሰ ረቛሒታት (ገጽ 1 ክሳብ 9) ኣንቢበ፣ ተረዲአ፣ ተሰማሚዐ ፈሪመ ኣለኹ።',
        reviewPrompt: 'ንኹሉ ገጻት ርኣዩ፡ ድሕሪኡ ንምፍራም ገጽ 9 ኣማልኡ',
        signedOnLabel: (dateStr) => `ኣብ ዕለት ${dateStr} ተፈሪሙ`,
        closeBtn: 'ዕጾ',
        cancelBtn: 'ይትረፍ',
        submitSignBtn: 'ናይ ስራሕ ውዕል ፈሪምካ ኣጽድቕ',
        errorConsent: 'በጃኹም ኩሉ ውዕል ምንባብኩም ዘረጋግጽ ሳጹን ምልክት ግበሩሉ።',
        errorCbeAccount: 'ትክክለኛ ናይ ንግዲ ባንኪ ኢትዮጵያ (CBE) ሕሳብ ቁጽሪ ኣእትዉ።',
        errorCbeHolder: 'ናይ ባንኪ ሕሳብ ዋና ስም ኣእትዉ።',
        errorDrawSignature: 'በጃኹም ኣብቲ ሳጹን ወግዓዊ ፊርማኹም ስኣሉ።',
        errorTypeSignature: 'በጃኹም ሕጋዊ ናይ ፊርማ ስምኩም ጽሓፉ።',
      };

    case 'so':
      return {
        legalAgreementBadge: 'Heshiis Sharci ah oo Rasmi ah',
        selectedLabel: 'La doortay',
        agreement1Label: 'Heshiiska 1 (23% Bishii)',
        agreement2Label: 'Heshiiska 2 (60% Horemarin)',
        docHeaderTitle: 'HESHIISKA SHAQADA MACALLINKA',
        pageIndicator: (current, total) => `Bogga ${current} ee ${total}`,
        sec2Title: '2. Waajibaadka Shaqaalaha',
        sec3Title: '3. Warbixinta Joogitaanka',
        sec4Title: '4. Heshiiska Lacag-bixinta',
        sec5Title: '5. Joojinta Shaqada & Ganaaxa',
        sec6Title: '6. Xuquuqda Shirkadda',
        sec7Title: '7. Xuquuqda Shaqaalaha',
        sec8Title: '8. Qarsoodiga & Shuruudaha Guud',
        sec9Title: '9. Foomka Oggolaanshaha & Saxiixa',
        signatureSectionTitle: '➢ 9.2 SAXIIXYADA',
        signatureLabel: 'Saxiixa Rasmiga ah',
        modeDraw: 'Sawir (Draw)',
        modeType: 'Qor (Type)',
        clearBtn: 'Tirtir (Clear)',
        drawPlaceholder: 'Ku sawir saxiixaaga fartaada ama jiirka halkan',
        typePlaceholder: 'Ku qor magacaaga buuxa ee sharciga ah sida saxiix',
        typeNote: 'Saxiix dhijitaal ah oo sharci ahaan ansax ah ayaa loo samayn doonaa qandaraaskaaga.',
        consentCheckbox: 'Waxaan xaqiijinayaa inaan akhriyey dhammaan 9-ka bog, fahmay, oo aan oggolaaday dhammaan qodobbada shaqada.',
        reviewPrompt: 'Dib u eeg dhammaan boggaga, kadibna buuxi Bogga 9 si aad u saxiixdo',
        signedOnLabel: (dateStr) => `Waxaa la saxiixay ${dateStr}`,
        closeBtn: 'Xidh',
        cancelBtn: 'Jooji',
        submitSignBtn: 'Saxiix oo Dhameystir Heshiiska Shaqada',
        errorConsent: 'Fadlan sax sanduuqa qirashada ee xaqiijinaya inaad akhriday shuruudaha.',
        errorCbeAccount: 'Fadlan geli lambarka koontada saxda ah ee Bangiga Ganacsiga Itoobiya (CBE).',
        errorCbeHolder: 'Fadlan geli magaca mulkiilaha koontada CBE.',
        errorDrawSignature: 'Fadlan ku sawir saxiixaaga dhijitaalka ah sanduuqa dhexdiisa.',
        errorTypeSignature: 'Fadlan ku qor magacaaga saxiixa sharciga ah.',
      };

    case 'ar':
      return {
        legalAgreementBadge: 'اتفاقية قانونية رسمية',
        selectedLabel: 'المحدد',
        agreement1Label: 'الاتفاقية 1 (23% شهرياً)',
        agreement2Label: 'الاتفاقية 2 (60% دفعة مقدمة)',
        docHeaderTitle: 'اتفاقية توظيف المعلم الخصوصي',
        pageIndicator: (current, total) => `الصفحة ${current} من ${total}`,
        sec2Title: '2. التزامات المعلم',
        sec3Title: '3. الحضور والتقارير الشهرية',
        sec4Title: '4. اتفاقية السداد والدفع',
        sec5Title: '5. إنهاء الخدمة والغرامات',
        sec6Title: '6. حقوق الأكاديمية',
        sec7Title: '7. حقوق المعلم',
        sec8Title: '8. السرية والشروط الحاكمة',
        sec9Title: '9. الإقرار ونموذج التوقيع',
        signatureSectionTitle: '➢ 9.2 التوقيعات',
        signatureLabel: 'التوقيع الرسمي',
        modeDraw: 'رسم (Draw)',
        modeType: 'كتابة (Type)',
        clearBtn: 'مسح (Clear)',
        drawPlaceholder: 'ارسم توقيعك بإصبعك أو بالفأرة هنا',
        typePlaceholder: 'اكتب اسمك القانوني الكامل كتوقيع',
        typeNote: 'سيتم إنشاء تمثيل رقمي معتمد قانونياً لعقدك.',
        consentCheckbox: 'أؤكد بموجب هذا أنني قرأت جميع الصفحات التسع وفهمت ووافقت على كافة التزامات العمل والدفع.',
        reviewPrompt: 'راجع جميع الصفحات ثم أكمل الصفحة 9 للتوقيع',
        signedOnLabel: (dateStr) => `تم التوقيع بتاريخ ${dateStr}`,
        closeBtn: 'إغلاق',
        cancelBtn: 'إلغاء',
        submitSignBtn: 'توقيع وإتمام اتفاقية التوظيف',
        errorConsent: 'يرجى تحديد مربع الإقرار الذي يفيد بأنك قرأت جميع الشروط ووافقت عليها.',
        errorCbeAccount: 'يرجى إدخال رقم حساب البنك التجاري الإثيوبي (CBE) الصالح.',
        errorCbeHolder: 'يرجى إدخال اسم صاحب الحساب البنكي.',
        errorDrawSignature: 'يرجى رسم توقيعك الرقمي في المربع.',
        errorTypeSignature: 'يرجى كتابة اسمك القانوني للتوقيع.',
      };

    case 'fr':
      return {
        legalAgreementBadge: 'Accord Juridique Officiel',
        selectedLabel: 'Sélectionné',
        agreement1Label: 'Accord 1 (23% Mensuel)',
        agreement2Label: 'Accord 2 (60% Avance)',
        docHeaderTitle: 'CONTRAT DE TRAVAIL DES TUTEURS',
        pageIndicator: (current, total) => `Page ${current} sur ${total}`,
        sec2Title: '2. Obligations de l\'Employé',
        sec3Title: '3. Présence et Rapports Mensuels',
        sec4Title: '4. Accord de Rémunération',
        sec5Title: '5. Résiliation et Pénalités',
        sec6Title: '6. Droits de l\'Entreprise',
        sec7Title: '7. Droits de l\'Employé',
        sec8Title: '8. Confidentialité et Conditions Générales',
        sec9Title: '9. Formulaire de Consentement et Signature',
        signatureSectionTitle: '➢ 9.2 SIGNATURES',
        signatureLabel: 'Signature Officielle',
        modeDraw: 'Dessiner (Draw)',
        modeType: 'Taper (Type)',
        clearBtn: 'Effacer (Clear)',
        drawPlaceholder: 'Dessinez votre signature avec votre doigt ou la souris ici',
        typePlaceholder: 'Tapez votre nom légal complet comme signature',
        typeNote: 'Une représentation scripturale numérique légalement valide sera générée pour votre contrat.',
        consentCheckbox: 'Je confirme avoir lu les 9 pages, tout compris et accepter toutes les obligations d\'emploi et de rémunération.',
        reviewPrompt: 'Consultez toutes les pages, puis complétez la page 9 pour signer',
        signedOnLabel: (dateStr) => `Signé le ${dateStr}`,
        closeBtn: 'Fermer',
        cancelBtn: 'Annuler',
        submitSignBtn: 'Signer & Valider le Contrat de Travail',
        errorConsent: 'Veuillez cocher la case confirmant que vous avez lu et accepté toutes les conditions.',
        errorCbeAccount: 'Veuillez fournir un numéro de compte Commercial Bank of Ethiopia (CBE) valide.',
        errorCbeHolder: 'Veuillez indiquer le nom du titulaire du compte CBE.',
        errorDrawSignature: 'Veuillez dessiner votre signature numérique dans la boîte.',
        errorTypeSignature: 'Veuillez taper votre nom légal pour la signature.',
      };

    case 'es':
      return {
        legalAgreementBadge: 'Acuerdo Legal Oficial',
        selectedLabel: 'Seleccionado',
        agreement1Label: 'Acuerdo 1 (23% Mensual)',
        agreement2Label: 'Acuerdo 2 (60% Anticipo)',
        docHeaderTitle: 'ACUERDO DE EMPLEO DE TUTOR',
        pageIndicator: (current, total) => `Página ${current} de ${total}`,
        sec2Title: '2. Obligaciones del Empleado',
        sec3Title: '3. Asistencia e Informes Mensuales',
        sec4Title: '4. Acuerdo de Pago',
        sec5Title: '5. Terminación y Penalizaciones',
        sec6Title: '6. Derechos de la Empresa',
        sec7Title: '7. Derechos del Empleado',
        sec8Title: '8. Confidencialidad y Términos Aplicables',
        sec9Title: '9. Formulario de Consentimiento y Firma',
        signatureSectionTitle: '➢ 9.2 FIRMAS',
        signatureLabel: 'Firma Oficial',
        modeDraw: 'Dibujar (Draw)',
        modeType: 'Escribir (Type)',
        clearBtn: 'Borrar (Clear)',
        drawPlaceholder: 'Dibuje su firma con el dedo o el ratón aquí',
        typePlaceholder: 'Escriba su nombre legal completo como firma',
        typeNote: 'Se generará una representación digital legalmente vinculante para su contrato.',
        consentCheckbox: 'Confirmo haber leído las 9 páginas, comprender plenamente y aceptar todas las obligaciones de empleo y pago.',
        reviewPrompt: 'Revise todas las páginas y complete la página 9 para firmar',
        signedOnLabel: (dateStr) => `Firmado el ${dateStr}`,
        closeBtn: 'Cerrar',
        cancelBtn: 'Cancelar',
        submitSignBtn: 'Firmar y Completar Acuerdo de Empleo',
        errorConsent: 'Marque la casilla indicando que ha leído y aceptado todos los términos.',
        errorCbeAccount: 'Proporcione su número de cuenta de Commercial Bank of Ethiopia (CBE) válido.',
        errorCbeHolder: 'Proporcione el nombre del titular de la cuenta CBE.',
        errorDrawSignature: 'Por favor dibuje su firma digital en el cuadro.',
        errorTypeSignature: 'Por favor escriba su nombre legal de firma.',
      };

    case 'de':
      return {
        legalAgreementBadge: 'Offizielle Rechtliche Vereinbarung',
        selectedLabel: 'Ausgewählt',
        agreement1Label: 'Vereinbarung 1 (23% Monatlich)',
        agreement2Label: 'Vereinbarung 2 (60% Anzahlung)',
        docHeaderTitle: 'ARBEITSVERTRAG FÜR LEHRKRÄFTE',
        pageIndicator: (current, total) => `Seite ${current} von ${total}`,
        sec2Title: '2. Pflichten der Lehrkraft',
        sec3Title: '3. Anwesenheit & Monatsberichte',
        sec4Title: '4. Vergütungsvereinbarung',
        sec5Title: '5. Kündigung und Vertragsstrafen',
        sec6Title: '6. Rechte des Unternehmens',
        sec7Title: '7. Rechte der Lehrkraft',
        sec8Title: '8. Vertraulichkeit & Rechtliche Bestimmungen',
        sec9Title: '9. Einverständnis & Unterschriftenformular',
        signatureSectionTitle: '➢ 9.2 UNTERSCHRIFTEN',
        signatureLabel: 'Offizielle Unterschrift',
        modeDraw: 'Zeichnen (Draw)',
        modeType: 'Tippen (Type)',
        clearBtn: 'Löschen (Clear)',
        drawPlaceholder: 'Zeichnen Sie Ihre Unterschrift hier mit Finger oder Maus',
        typePlaceholder: 'Geben Sie Ihren vollständigen Namen als Unterschrift ein',
        typeNote: 'Für Ihren Vertrag wird eine rechtlich bindende digitale Skriptdarstellung generiert.',
        consentCheckbox: 'Ich bestätige, dass ich alle 9 Seiten gelesen, verstanden und allen Verpflichtungen zugestimmt habe.',
        reviewPrompt: 'Prüfen Sie alle Seiten und füllen Sie Seite 9 zur Unterschrift aus',
        signedOnLabel: (dateStr) => `Unterzeichnet am ${dateStr}`,
        closeBtn: 'Schließen',
        cancelBtn: 'Abbrechen',
        submitSignBtn: 'Arbeitsvertrag unterschreiben & abschließen',
        errorConsent: 'Bitte bestätigen Sie das Kontrollkästchen für die Annahme der Bedingungen.',
        errorCbeAccount: 'Bitte geben Sie Ihre gültige CBE-Kontonummer an.',
        errorCbeHolder: 'Bitte geben Sie den Namen des CBE-Kontoinhabers an.',
        errorDrawSignature: 'Bitte zeichnen Sie Ihre Unterschrift in das vorgesehene Feld.',
        errorTypeSignature: 'Bitte geben Sie Ihren Namen als Unterschrift ein.',
      };

    case 'zh':
      return {
        legalAgreementBadge: '官方法律协议',
        selectedLabel: '已选协议',
        agreement1Label: '协议一（23% 按月分成）',
        agreement2Label: '协议二（60% 首付预付款）',
        docHeaderTitle: '导师聘用协议',
        pageIndicator: (current, total) => `第 ${current} 页，共 ${total} 页`,
        sec2Title: '2. 导师职责与义务',
        sec3Title: '3. 出勤考核与月度报告',
        sec4Title: '4. 薪酬分配与分成协议',
        sec5Title: '5. 合同解除与违约责任',
        sec6Title: '6. 机构法定权利',
        sec7Title: '7. 导师合法权益',
        sec8Title: '8. 保密义务与管辖条款',
        sec9Title: '9. 签署确认与法定意向书',
        signatureSectionTitle: '➢ 9.2 官方签署',
        signatureLabel: '官方签署',
        modeDraw: '手写签名 (Draw)',
        modeType: '键入姓名 (Type)',
        clearBtn: '清除重绘 (Clear)',
        drawPlaceholder: '在此处用手指或鼠标绘制您的签名',
        typePlaceholder: '键入您的法定全名作为电子签名',
        typeNote: '系统将为您的合同生成具有法律效力的正规手写字体数字化签名。',
        consentCheckbox: '我特此确认已通读全部9页协议，完全理解并同意所有聘用职责及分成支付义务。',
        reviewPrompt: '请审阅全部页面，并在第9页完成签署',
        signedOnLabel: (dateStr) => `于 ${dateStr} 签署完成`,
        closeBtn: '关闭',
        cancelBtn: '取消',
        submitSignBtn: '签署并完成聘用协议',
        errorConsent: '请勾选确认框，表明您已阅读并同意所有条款。',
        errorCbeAccount: '请输入有效的埃塞俄比亚商业银行 (CBE) 账号。',
        errorCbeHolder: '请输入商业银行开户人姓名。',
        errorDrawSignature: '请在签名框中手写绘制您的官方数字签名。',
        errorTypeSignature: '请输入您的法定姓名作为签名。',
      };

    case 'sw':
      return {
        legalAgreementBadge: 'Mkataba Rasmi wa Kisheria',
        selectedLabel: 'Iliyochaguliwa',
        agreement1Label: 'Mkataba 1 (23% Kila Mwezi)',
        agreement2Label: 'Mkataba 2 (60% Awali)',
        docHeaderTitle: 'MKATABA WA AJIRA YA MWALIMU',
        pageIndicator: (current, total) => `Ukurasa wa ${current} kati ya ${total}`,
        sec2Title: '2. Wajibu wa Mwalimu',
        sec3Title: '3. Mahudhurio na Taarifa za Kila Mwezi',
        sec4Title: '4. Mkataba wa Malipo',
        sec5Title: '5. Kusitisha Mkataba na Adhabu',
        sec6Title: '6. Haki za Kituo',
        sec7Title: '7. Haki za Mwalimu',
        sec8Title: '8. Usiri na Masharti ya Kisheria',
        sec9Title: '9. Fomu ya Ridhaa na Sahihi',
        signatureSectionTitle: '➢ 9.2 SAHIHI',
        signatureLabel: 'Sahihi Rasmi',
        modeDraw: 'Chora (Draw)',
        modeType: 'Chapa (Type)',
        clearBtn: 'Futa (Clear)',
        drawPlaceholder: 'Chora sahihi yako kwa kidole au kipanya hapa',
        typePlaceholder: 'Andika jina lako kamili la kisheria kama sahihi',
        typeNote: 'Uwakilishi halali wa kidijitali utatengenezwa kwa ajili ya mkataba wako.',
        consentCheckbox: 'Nathibitisha kuwa nimesoma kurasa zote 9, kuelewa na kukubali majukumu yote ya ajira na malipo.',
        reviewPrompt: 'Kagua kurasa zote, kisha kamilisha Ukurasa wa 9 ili kusaini',
        signedOnLabel: (dateStr) => `Imesainiwa tarehe ${dateStr}`,
        closeBtn: 'Funga',
        cancelBtn: 'Ghairi',
        submitSignBtn: 'Saini & Kamilisha Mkataba wa Ajira',
        errorConsent: 'Tafadhali weka alama kwenye kisanduku cha kukiri kwamba umesoma na kukubali masharti.',
        errorCbeAccount: 'Tafadhali weka nambari halali ya akaunti ya Commercial Bank of Ethiopia (CBE).',
        errorCbeHolder: 'Tafadhali weka jina la mmiliki wa akaunti ya CBE.',
        errorDrawSignature: 'Tafadhali chora sahihi yako rasmi ya kidijitali kwenye sanduku.',
        errorTypeSignature: 'Tafadhali chapa jina lako la kisheria kama sahihi.',
      };

    case 'en':
    default:
      return {
        legalAgreementBadge: 'Official Legal Agreement',
        selectedLabel: 'Selected',
        agreement1Label: 'Agreement 1 (23% Monthly)',
        agreement2Label: 'Agreement 2 (60% Advance)',
        docHeaderTitle: 'TUTOR EMPLOYMENT AGREEMENT',
        pageIndicator: (current, total) => `Page ${current} of ${total}`,
        sec2Title: '2. EMPLOYEE OBLIGATIONS',
        sec3Title: '3. ATTENDANCE & REPORTING',
        sec4Title: '4. PAYMENT AGREEMENT',
        sec5Title: '5. TERMINATION & PENALTIES',
        sec6Title: '6. COMPANY RIGHTS',
        sec7Title: '7. EMPLOYEE RIGHTS',
        sec8Title: '8. CONFIDENTIALITY & GOVERNING TERMS',
        sec9Title: '9. ACKNOWLEDGMENT & CONSENT FORM',
        signatureSectionTitle: '➢ 9.2 SIGNATURES',
        signatureLabel: 'Official Signature',
        modeDraw: 'Draw',
        modeType: 'Type',
        clearBtn: 'Clear',
        drawPlaceholder: 'Draw your signature with finger or mouse here',
        typePlaceholder: 'Type your full legal name as signature',
        typeNote: 'A legally binding digital script representation will be generated for your contract.',
        consentCheckbox: 'I hereby confirm that I have read all 9 pages, fully understand, and consent to all employment and payment obligations.',
        reviewPrompt: 'Review all pages, then complete Page 9 to sign',
        signedOnLabel: (dateStr) => `Signed on ${dateStr}`,
        closeBtn: 'Close',
        cancelBtn: 'Cancel',
        submitSignBtn: 'Sign & Complete Employment Agreement',
        errorConsent: 'Please check the acknowledgment box stating you have read and agreed to all terms.',
        errorCbeAccount: 'Please provide your valid Commercial Bank of Ethiopia (CBE) account number.',
        errorCbeHolder: 'Please provide the CBE account holder name.',
        errorDrawSignature: 'Please draw your official digital signature in the box.',
        errorTypeSignature: 'Please type your legal signature name.',
      };
    }
  };

  return {
    ...extras,
    ...getCore(),
  };
}
