import { SupportedLanguage } from '../types';

export interface AuthTranslations {
  // Key exact phrases requested
  regStaffCredentials: string;
  forgotPassword: string;
  newAdminOfficerOrCoordinator: string;

  // Account recovery / Forgot password flow (Google-Style)
  accountRecoveryTitle: string;
  accountRecoverySubtitle: string;
  stepFindAccount: string;
  stepVerifyCode: string;
  stepResetPassword: string;
  stepComplete: string;

  // Step 1: Find Account
  findAccountLabel: string;
  findAccountPlaceholder: string;
  findAccountBtn: string;
  searchingAccount: string;
  accountIdentified: string;
  accountNotFoundNotice: string;
  invalidEmailOrPhone: string;

  // Step 2: Verification Code
  codeSentTitle: string;
  codeSentSubtitle: string;
  codeLabel: string;
  codePlaceholder: string;
  resendCountdown: string;
  resendBtn: string;
  realtimeDispatchNotice: string;
  autoFillBtn: string;
  verifyCodeBtn: string;
  codeVerifiedSuccess: string;
  invalidCodeError: string;

  // Step 3: Reset Password
  newPasswordLabel: string;
  newPasswordPlaceholder: string;
  confirmPasswordLabel: string;
  confirmPasswordPlaceholder: string;
  passwordMatchSuccess: string;
  passwordMismatchError: string;
  passwordRulesTitle: string;
  saveNewPasswordBtn: string;

  // Step 4: Completion
  resetCompleteTitle: string;
  resetCompleteDesc: string;
  signInWithNewPasswordBtn: string;
  backToSignInBtn: string;

  // Sign In Modal & Error handling
  incorrectPasswordAlert: string;
  accountRegisteredSuccess: string;
  passwordFieldLabel: string;
  confirmPasswordFieldLabel: string;

  // Admin Registration Modal
  adminRegHeaderBadge: string;
  adminRegTitle: string;
  adminRegSubtitle: string;
  adminCredentialsSection: string;
  adminLocationSection: string;
  adminCityLabel: string;
  adminSubcityLabel: string;
  adminAreaLabel: string;
  adminLandmarkLabel: string;
  adminCompleteBtn: string;
  adminRegisteringBtn: string;
  adminSuccessTitle: string;
  adminSuccessDesc: string;
  telegramLabel?: string;

  // Role select admin card
  roleSelectAdminTitle: string;
  roleSelectAdminBadge: string;
  roleSelectAdminDesc: string;
  roleSelectAdminBtn: string;
}

export const AUTH_TRANSLATIONS: Record<SupportedLanguage, AuthTranslations> = {
  en: {
    regStaffCredentials: 'Registration New Staff / Admin Credentials',
    forgotPassword: 'Forgot password',
    newAdminOfficerOrCoordinator: 'New Administration Officer or Coordinator',

    accountRecoveryTitle: 'Google-Style Account Recovery',
    accountRecoverySubtitle: 'Real-time security verification to recover your Ador Tutorial Center account',
    stepFindAccount: 'Find Account',
    stepVerifyCode: 'Verify Code',
    stepResetPassword: 'Reset Password',
    stepComplete: 'Done',

    findAccountLabel: 'Account Email Address or Phone Number',
    findAccountPlaceholder: 'e.g. name@adortutorial.com or +251 9...',
    findAccountBtn: 'Send Firebase Password Reset Link',
    searchingAccount: 'Checking account in Ador registry...',
    accountIdentified: 'Account verified in system',
    accountNotFoundNotice: 'No account found with this email. Password reset is only available for registered accounts.',
    invalidEmailOrPhone: 'Please provide a valid email address or phone number.',

    codeSentTitle: 'Security Code Dispatched',
    codeSentSubtitle: 'Google-style real-time verification code sent to your account.',
    codeLabel: 'Enter 6-Digit Verification Code',
    codePlaceholder: 'G-749201 or 6-digit code',
    resendCountdown: 'Resend code in',
    resendBtn: 'Resend Security Code',
    realtimeDispatchNotice: 'Real-Time Dispatch',
    autoFillBtn: '1-Click Auto-Fill Code',
    verifyCodeBtn: 'Verify Code',
    codeVerifiedSuccess: 'Verification code confirmed!',
    invalidCodeError: 'Invalid verification code or link from email. Please check or click Resend.',

    newPasswordLabel: 'New Strong Password',
    newPasswordPlaceholder: 'New secure password (9-14 chars)',
    confirmPasswordLabel: 'Confirm New Password',
    confirmPasswordPlaceholder: 'Re-enter new password to verify',
    passwordMatchSuccess: 'Passwords match perfectly ✓',
    passwordMismatchError: 'Passwords do not match.',
    passwordRulesTitle: 'Security Checklist (Google Standard):',
    saveNewPasswordBtn: 'Update & Save New Password',

    resetCompleteTitle: 'Password Changed Successfully!',
    resetCompleteDesc: 'Your account credentials have been securely updated in real-time. You can now sign in immediately.',
    signInWithNewPasswordBtn: 'Sign In Now With New Password',
    backToSignInBtn: 'Back to Sign In',

    incorrectPasswordAlert: 'Incorrect password entered. Click "Forgot password" below to recover your account in real-time.',
    accountRegisteredSuccess: 'Account and password created successfully! Please sign in.',
    passwordFieldLabel: 'Account Password',
    confirmPasswordFieldLabel: 'Confirm Password',

    adminRegHeaderBadge: 'Authorized Staff Intake',
    adminRegTitle: 'Registration New Staff / Admin Credentials',
    adminRegSubtitle: 'New Administration Officer or Coordinator',
    adminCredentialsSection: '1. Staff Credentials & Security Password',
    adminLocationSection: '2. Ethiopian Residence Location (Adaptive Sub-City & Landmark)',
    adminCityLabel: 'City',
    adminSubcityLabel: 'Sub-City / Kifle Ketema',
    adminAreaLabel: 'Specific Living Area / Neighborhood',
    adminLandmarkLabel: 'Notable Landmark / Reference Point',
    adminCompleteBtn: 'Complete Staff / Admin Registration',
    adminRegisteringBtn: 'Registering Authorized Staff...',
    adminSuccessTitle: 'Staff / Admin Registered Successfully!',
    adminSuccessDesc: 'Your staff credentials and password have been stored securely. You can now access executive operations.',

    roleSelectAdminTitle: 'Administration & Staff Registration',
    roleSelectAdminBadge: 'Staff',
    roleSelectAdminDesc: 'Register as an academic coordinator, finance officer, or executive staff with Ethiopian residence verification.',
    roleSelectAdminBtn: 'Register as Admin / Staff →',
  },

  am: {
    regStaffCredentials: 'የአዲስ ሠራተኞች / የአስተዳዳሪ ምስክር ወረቀቶች ምዝገባ',
    forgotPassword: 'የይለፍ ቃል ረሱ?',
    newAdminOfficerOrCoordinator: 'አዲስ የአስተዳደር ኃላፊ ወይም አስተባባሪ ነዎት?',

    accountRecoveryTitle: 'የጎግል ዓይነት የመለያ መልሶ ማግኛ',
    accountRecoverySubtitle: 'የአዶር ትምህርት ማዕከል መለያዎን መልሶ ለማግኘት ፈጣን የቀጥታ የደህንነት ማረጋገጫ',
    stepFindAccount: 'መለያ ፈልግ',
    stepVerifyCode: 'ኮድ አረጋግጥ',
    stepResetPassword: 'ይለፍ ቃል ቀይር',
    stepComplete: 'ተጠናቋል',

    findAccountLabel: 'የመለያ ኢሜይል ወይም ስልክ ቁጥር',
    findAccountPlaceholder: 'ለምሳሌ name@adortutorial.com ወይም +251 9...',
    findAccountBtn: 'በፋየርቤዝ (Firebase) የይለፍ ቃል መቀየሪያ ሊንክ ላክ',
    searchingAccount: 'መለያውን በመፈለግ ላይ...',
    accountIdentified: 'መለያው በስርዓቱ ውስጥ ተረጋግጧል',
    accountNotFoundNotice: 'በዚህ ኢሜይል አድራሻ የተመዘገበ አካውንት አልተገኘም። የይለፍ ቃል መቀየር የሚቻለው ለተመዘገቡ መለያዎች ብቻ ነው።',
    invalidEmailOrPhone: 'እባክዎ ትክክለኛ ኢሜይል ወይም ስልክ ቁጥር ያስገቡ።',

    codeSentTitle: 'የደህንነት ማረጋገጫ ኮድ ተልኳል',
    codeSentSubtitle: 'የጎግል ዓይነት 6-አሃዝ የቀጥታ ማረጋገጫ ኮድ ተልኮልዎታል።',
    codeLabel: 'የ6-አሃዝ ማረጋገጫ ኮድ ያስገቡ',
    codePlaceholder: 'G-749201 ወይም 6 አሃዝ ኮድ',
    resendCountdown: 'ኮዱን በድጋሚ ለመላክ',
    resendBtn: 'ኮዱን በድጋሚ ላክ',
    realtimeDispatchNotice: 'የቀጥታ ማሳወቂያ',
    autoFillBtn: 'በ1-ጠቅታ ኮዱን ሙላ',
    verifyCodeBtn: 'ኮዱን አረጋግጥ',
    codeVerifiedSuccess: 'የማረጋገጫ ኮዱ ተረጋግጧል!',
    invalidCodeError: 'የተሳሳተ የማረጋገጫ ኮድ። እባክዎ እንደገና ይሞክሩ።',

    newPasswordLabel: 'አዲስ ጠንካራ የይለፍ ቃል',
    newPasswordPlaceholder: 'አዲስ አስተማማኝ የይለፍ ቃል (ከ9-14 ፊደላት)',
    confirmPasswordLabel: 'አዲሱን የይለፍ ቃል ያረጋግጡ',
    confirmPasswordPlaceholder: 'ለማረጋገጥ አዲሱን የይለፍ ቃል በድጋሚ ያስገቡ',
    passwordMatchSuccess: 'የይለፍ ቃሎቹ በትክክል ይጣጣማሉ ✓',
    passwordMismatchError: 'የይለፍ ቃሎቹ አይጣጣሙም።',
    passwordRulesTitle: 'የደህንነት መስፈርቶች (የጎግል ደረጃ):',
    saveNewPasswordBtn: 'አዲሱን የይለፍ ቃል አዘምንና አስቀምጥ',

    resetCompleteTitle: 'የይለፍ ቃል በተሳካ ሁኔታ ተቀይሯል!',
    resetCompleteDesc: 'የመለያ ይለፍ ቃልዎ ወዲያውኑ ተዘምኗል። አሁን በአዲሱ የይለፍ ቃል መግባት ይችላሉ።',
    signInWithNewPasswordBtn: 'በአዲሱ የይለፍ ቃል አሁን ግባ',
    backToSignInBtn: 'ወደ መግቢያ ተመለስ',

    incorrectPasswordAlert: 'የተሳሳተ የይለፍ ቃል አስገብተዋል። መለያዎን በቀጥታ መልሶ ለማግኘት ከታች "የይለፍ ቃል ረሱ?" የሚለውን ይጫኑ።',
    accountRegisteredSuccess: 'መለያ እና የይለፍ ቃል በተሳካ ሁኔታ ተፈጥሯል! እባክዎ ይግቡ።',
    passwordFieldLabel: 'የመለያ ይለፍ ቃል',
    confirmPasswordFieldLabel: 'የይለፍ ቃል አረጋግጥ',

    adminRegHeaderBadge: 'የተፈቀደላቸው ሠራተኞች ምዝገባ',
    adminRegTitle: 'የአዲስ ሠራተኞች / የአስተዳዳሪ ምስክር ወረቀቶች ምዝገባ',
    adminRegSubtitle: 'አዲስ የአስተዳደር ኃላፊ ወይም አስተባባሪ',
    adminCredentialsSection: '1. የሠራተኞች መረጃ እና የይለፍ ቃል ደህንነት',
    adminLocationSection: '2. የኢትዮጵያ የመኖሪያ አድራሻ (ክፍለ ከተማ እና አካባቢ)',
    adminCityLabel: 'ከተማ',
    adminSubcityLabel: 'ክፍለ ከተማ',
    adminAreaLabel: 'ልዩ የመኖሪያ ሰፈር / አካባቢ',
    adminLandmarkLabel: 'የሚታወቅ መለያ ምልክት',
    adminCompleteBtn: 'የሠራተኞች / አስተዳዳሪ ምዝገባ አጠናቅቅ',
    adminRegisteringBtn: 'በመመዝገብ ላይ...',
    adminSuccessTitle: 'ሠራተኛ / አስተዳዳሪ በተሳካ ሁኔታ ተመዝግቧል!',
    adminSuccessDesc: 'የእርስዎ ምስክር ወረቀቶች እና የይለፍ ቃል በደህንነት ተቀምጠዋል።',

    roleSelectAdminTitle: 'የአስተዳደር እና ሠራተኞች ምዝገባ',
    roleSelectAdminBadge: 'ሠራተኞች',
    roleSelectAdminDesc: 'እንደ አካዳሚክ አስተባባሪ፣ የፋይናንስ ኃላፊ ወይም አስተዳዳሪ ሆነው ይመዝገቡ።',
    roleSelectAdminBtn: 'እንደ አስተዳዳሪ / ሠራተኛ ተመዝገብ →',
  },

  om: {
    regStaffCredentials: 'Galmee Ragaalee Hojjattoota Haaraa / Bulchiinsaa',
    forgotPassword: 'Jecha darbii irraanfattanii?',
    newAdminOfficerOrCoordinator: 'Ogeessa Bulchiinsaa ykn Qindeessaa Haaraa?',

    accountRecoveryTitle: 'Deebisanii Argachuu Herregaa (Google Style)',
    accountRecoverySubtitle: 'Herrega Giddugala Barnootaa Adoor keessan deebisanii argachuuf mirkaneessa saffisaa',
    stepFindAccount: 'Herrega Barbaadi',
    stepVerifyCode: 'Koodii Mirkaneessi',
    stepResetPassword: 'Jecha Darbii Jijjiiri',
    stepComplete: 'Xumurame',

    findAccountLabel: 'Imeelii Herregaa ykn Lakkoofsa Bilbilaa',
    findAccountPlaceholder: 'fkn name@adortutorial.com ykn +251 9...',
    findAccountBtn: 'Liinkii Jecha Darbii Firebase Ergi',
    searchingAccount: 'Herrega sirna keessatti barbaadaa jira...',
    accountIdentified: 'Herregni sirna keessatti mirkanaa\'eera',
    accountNotFoundNotice: 'Herregni iimeelii kanaan galmaa\'e hin argamne. Jecha darbinaa jijjiiruun herregoota galmaa\'aniif qofa.',
    invalidEmailOrPhone: 'Mee imeelii ykn bilbila sirrii galchaa.',

    codeSentTitle: 'Koodiin Nageenyaa Ergameera',
    codeSentSubtitle: 'Koodiin mirkaneessaa arfiilee 6 qabu ergameera.',
    codeLabel: 'Koodii Mirkaneessaa Arfiilee 6 Galchaa',
    codePlaceholder: 'G-749201 ykn koodii 6',
    resendCountdown: 'Koodii irra deebi\'anii erguuf',
    resendBtn: 'Koodii Irra Deebi\'ii Ergi',
    realtimeDispatchNotice: 'Beeksisa Yeroo Qabatamaa',
    autoFillBtn: 'Cuqaasa 1n Koodii Guuti',
    verifyCodeBtn: 'Koodii Mirkaneessi',
    codeVerifiedSuccess: 'Koodiin mirkaneessaa mirkanaa\'eera!',
    invalidCodeError: 'Koodiin mirkaneessaa dogoggora.',

    newPasswordLabel: 'Jecha Darbii Cimaa Haaraa',
    newPasswordPlaceholder: 'Jecha darbii nageenya qabu (9-14)',
    confirmPasswordLabel: 'Jecha Darbii Haaraa Mirkaneessi',
    confirmPasswordPlaceholder: 'Mirkaneessuuf irra deebi\'aa galchaa',
    passwordMatchSuccess: 'Jechi darbii wal simata ✓',
    passwordMismatchError: 'Jechi darbii wal hin simne.',
    passwordRulesTitle: 'Ulaagaalee Nageenyaa:',
    saveNewPasswordBtn: 'Jecha Darbii Haaraa Olkaawi',

    resetCompleteTitle: 'Jechi Darbii Milkaa\'inaan Jijjiirameera!',
    resetCompleteDesc: 'Ragaan keessan yeroo qabatamaatti haareffameera. Amma seenuu dandeessu.',
    signInWithNewPasswordBtn: 'Jecha Darbii Haaraan Amma Seeni',
    backToSignInBtn: 'Gara Seensaa Deebi\'i',

    incorrectPasswordAlert: 'Jecha darbii dogoggoraa galchitan. Herrega keessan deebisanii argachuuf "Jecha darbii irraanfattanii?" cuqaasaa.',
    accountRegisteredSuccess: 'Herregni fi jechi darbii milkaa\'inaan uumameera! Mee seenaa.',
    passwordFieldLabel: 'Jecha Darbii Herregaa',
    confirmPasswordFieldLabel: 'Jecha Darbii Mirkaneessi',

    adminRegHeaderBadge: 'Galmee Hojjattoota Eeyyamameef',
    adminRegTitle: 'Galmee Ragaalee Hojjattoota Haaraa / Bulchiinsaa',
    adminRegSubtitle: 'Ogeessa Bulchiinsaa ykn Qindeessaa Haaraa',
    adminCredentialsSection: '1. Ragaalee Hojjattootaa fi Jecha Darbii',
    adminLocationSection: '2. Bakka Jireenyaa Itoophiyaa (Kifla Ketemaa fi Naannoo)',
    adminCityLabel: 'Magaalaa',
    adminSubcityLabel: 'Kifla Ketemaa',
    adminAreaLabel: 'Naannoo Jireenyaa Addaa',
    adminLandmarkLabel: 'Mallattoo Beekamaa',
    adminCompleteBtn: 'Galmee Hojjataa / Bulchiinsaa Xumuri',
    adminRegisteringBtn: 'Galmeessaa jira...',
    adminSuccessTitle: 'Hojjataa / Bulchaan Milkaa\'inaan Galmaa\'eera!',
    adminSuccessDesc: 'Ragaaleen keessan amansiisummaan olkaawameera.',

    roleSelectAdminTitle: 'Galmee Bulchiinsaa fi Hojjattootaa',
    roleSelectAdminBadge: 'Hojjattoota',
    roleSelectAdminDesc: 'Akka qindeessaa barnootaa, ogeessa faayinaansii ykn bulchaatti galmaa\'aa.',
    roleSelectAdminBtn: 'Akka Bulchaatti Galmaa\'i →',
  },

  ti: {
    regStaffCredentials: 'ምዝገባ ሓደስቲ ሰራሕተኛታት / መረዳእታ ኣመሓዳሪ',
    forgotPassword: 'መሕለፊ ቓል ረስዕኩምዶ?',
    newAdminOfficerOrCoordinator: 'ሓድሽ ናይ ምምሕዳር መኮንን ወይ ኣተሓባባሪ?',

    accountRecoveryTitle: 'ናይ ጎግል ቅዲ ሕሳብ መሊስካ ምርካብ',
    accountRecoverySubtitle: 'ናይ ኣዶር ትምህርቲ ማእከል ሕሳብኩም መሊስኩም ንምርካብ ቅልጡፍ ናይ ድሕንነት መረጋገጺ',
    stepFindAccount: 'ሕሳብ ድለዩ',
    stepVerifyCode: 'ኮድ ኣረጋግጹ',
    stepResetPassword: 'መሕለፊ ቓል ቀይሩ',
    stepComplete: 'ተወዲኡ',

    findAccountLabel: 'ኢመይል ወይ ቑጽሪ ስልኪ',
    findAccountPlaceholder: 'ንኣብነት name@adortutorial.com ወይ +251 9...',
    findAccountBtn: 'ብቐጥታ መረጋገጺ ቐጽሉ',
    searchingAccount: 'ሕሳብ ይድለ ኣሎ...',
    accountIdentified: 'ሕሳብ ተረኺቡ ተረጋጊጹ እዩ',
    accountNotFoundNotice: 'ሕሳብ ብቐጥታ ኮድ ክረጋገጽ እዩ።',
    invalidEmailOrPhone: 'ትክክለኛ ኢመይል ወይ ቑጽሪ ስልኪ የእትዉ።',

    codeSentTitle: 'ናይ ድሕንነት ኮድ ተላኢኹ እዩ',
    codeSentSubtitle: 'ናይ 6 ኣሃዝ መረጋገጺ ኮድ ተላኢኹልኩም ኣሎ።',
    codeLabel: 'ናይ 6 ኣሃዝ መረጋገጺ ኮድ የእትዉ',
    codePlaceholder: 'G-749201 ወይ 6 ኣሃዝ',
    resendCountdown: 'ኮድ ዳግማይ ንምልኣኽ',
    resendBtn: 'ኮድ ዳግማይ ለኣኽ',
    realtimeDispatchNotice: 'ናይ ቀጥታ መልእኽቲ',
    autoFillBtn: 'ብሓደ ጠውቂ ምላእ',
    verifyCodeBtn: 'ኮድ ኣረጋግጽ',
    codeVerifiedSuccess: 'መረጋገጺ ኮድ ተረጋጊጹ!',
    invalidCodeError: 'ጌጋ መረጋገጺ ኮድ።',

    newPasswordLabel: 'ሓድሽ ድልዱል መሕለፊ ቓል',
    newPasswordPlaceholder: 'ሓድሽ መሕለፊ ቓል (ካብ 9-14 ፊደላት)',
    confirmPasswordLabel: 'ሓድሽ መሕለፊ ቓል ኣረጋግጽ',
    confirmPasswordPlaceholder: 'ንምርግጋጽ መሊስኩም የእትዉ',
    passwordMatchSuccess: 'መሕለፊ ቓላት ማዕረ እዮም ✓',
    passwordMismatchError: 'መሕለፊ ቓላት ኣይተመሳሰሉን።',
    passwordRulesTitle: 'ናይ ድሕንነት ሕግታት:',
    saveNewPasswordBtn: 'ሓድሽ መሕለፊ ቓል ኣቐምጥ',

    resetCompleteTitle: 'መሕለፊ ቓል ተቐይሩ!',
    resetCompleteDesc: 'መረዳእታኹም ብደሓን ተመሓይሹ ኣሎ። ሕጂ ክትኣትዉ ትኽእሉ ኢኹም።',
    signInWithNewPasswordBtn: 'ብሓድሽ መሕለፊ ቓል ሕጂ እቶ',
    backToSignInBtn: 'ናብ መእተዊ ተመለስ',

    incorrectPasswordAlert: 'ጌጋ መሕለፊ ቓል ኣእቲኹም። ሕሳብኩም መሊስኩም ንምርካብ "መሕለፊ ቓል ረስዕኩምዶ?" ጠውቑ።',
    accountRegisteredSuccess: 'ሕሳብን መሕለፊ ቓልን ተፈጢሩ እዩ! ሕጂ እተዉ።',
    passwordFieldLabel: 'መሕለፊ ቓል',
    confirmPasswordFieldLabel: 'መሕለፊ ቓል ኣረጋግጽ',

    adminRegHeaderBadge: 'ምዝገባ ዝተፈቕደሎም ሰራሕተኛታት',
    adminRegTitle: 'ምዝገባ ሓደስቲ ሰራሕተኛታት / መረዳእታ ኣመሓዳሪ',
    adminRegSubtitle: 'ሓድሽ ናይ ምምሕዳር መኮንን ወይ ኣተሓባባሪ',
    adminCredentialsSection: '1. መረዳእታ ሰራሕተኛን መሕለፊ ቓልን',
    adminLocationSection: '2. ኣብ ኢትዮጵያ ዝርከብ ኣድራሻ',
    adminCityLabel: 'ከተማ',
    adminSubcityLabel: 'ክፍለ ከተማ',
    adminAreaLabel: 'ፍሉይ ከባቢ / ሰፈር',
    adminLandmarkLabel: 'ዝፍለጥ ምልክት',
    adminCompleteBtn: 'ምዝገባ ሰራሕተኛ / ኣመሓዳሪ ኣጻፍፍ',
    adminRegisteringBtn: 'ይምዝገብ ኣሎ...',
    adminSuccessTitle: 'ሰራሕተኛ / ኣመሓዳሪ ተመዝጊቡ!',
    adminSuccessDesc: 'መረዳእታኹም ብደሓን ተቐሚጡ ኣሎ።',

    roleSelectAdminTitle: 'ምዝገባ ምምሕዳርን ሰራሕተኛታትን',
    roleSelectAdminBadge: 'ሰራሕተኛታት',
    roleSelectAdminDesc: 'ከም ኣተሓባባሪ ትምህርቲ ወይ ሓላፊ ፋይናንስ ተመዝገቡ።',
    roleSelectAdminBtn: 'ከም ኣመሓዳሪ ተመዝገብ →',
  },

  so: {
    regStaffCredentials: 'Diiwaangelinta Aqoonsiga Shaqaalaha Cusub / Maamulka',
    forgotPassword: 'Ma ilowday ereyga sirta ah?',
    newAdminOfficerOrCoordinator: 'Sarkaal Maamul Cusub mise Isuduwe?',

    accountRecoveryTitle: 'Soo Celinta Akoonka Habka Google',
    accountRecoverySubtitle: 'Xaqiijin ammaan oo toos ah si aad u soo ceshato akoonkaaga Xarunta Casharrada Ador',
    stepFindAccount: 'Raadi Akoon',
    stepVerifyCode: 'Xaqiiji Lambarka',
    stepResetPassword: 'Beddel Furaha Sirta',
    stepComplete: 'Dhameystiran',

    findAccountLabel: 'Emailka Akoonka ama Lambarka Taleefanka',
    findAccountPlaceholder: 'tusaale name@adortutorial.com ama +251 9...',
    findAccountBtn: 'Ku sii wad Xaqiijinta Tooska ah',
    searchingAccount: 'Waxaa la baarayaa akoonka...',
    accountIdentified: 'Akoonka waa la xaqiijiyay nidaamka',
    accountNotFoundNotice: 'Akoonka waxaa lagu xaqiijin doonaa lambar toos ah.',
    invalidEmailOrPhone: 'Fadlan geli email ama taleefan sax ah.',

    codeSentTitle: 'Lambarka Amniga Waa La Diray',
    codeSentSubtitle: 'Lambar xaqiijin 6-god ah ayaa loo diray akoonkaaga.',
    codeLabel: 'Geli Lambarka Xaqiijinta 6-God ah',
    codePlaceholder: 'G-749201 ama 6 god',
    resendCountdown: 'Dib u dirashada',
    resendBtn: 'Dib u Dir Lambarka',
    realtimeDispatchNotice: 'Farriin Toos ah',
    autoFillBtn: '1-Guji Ku Buuxi Lambarka',
    verifyCodeBtn: 'Xaqiiji Lambarka',
    codeVerifiedSuccess: 'Lambarka xaqiijinta waa la oggolaaday!',
    invalidCodeError: 'Lambar khaldan.',

    newPasswordLabel: 'Ereyga Sirta ah ee Cusub',
    newPasswordPlaceholder: 'Erey sir ah oo adag (9-14 xaraf)',
    confirmPasswordLabel: 'Xaqiiji Ereyga Sirta ah',
    confirmPasswordPlaceholder: 'Mar kale geli ereyga sirta ah',
    passwordMatchSuccess: 'Erayada sirta ahi way is leeyihiin ✓',
    passwordMismatchError: 'Erayada sirta ahi isma laha.',
    passwordRulesTitle: 'Shuruucda Amniga:',
    saveNewPasswordBtn: 'Kaydi Ereyga Sirta ah',

    resetCompleteTitle: 'Ereyga Sirta ah Si Guul Leh Ayuu u Beddelmay!',
    resetCompleteDesc: 'Xogtaada si ammaan ah ayaa loo cusboonaysiiyay.',
    signInWithNewPasswordBtn: 'Hadda ku gal Ereyga Sirta ah ee Cusub',
    backToSignInBtn: 'Ku noqo Galitaanka',

    incorrectPasswordAlert: 'Erey sir ah oo khaldan. Guji "Ma ilowday ereyga sirta ah?" hoose.',
    accountRegisteredSuccess: 'Akoonka iyo ereyga sirta ah si guul leh ayaa loo sameeyay!',
    passwordFieldLabel: 'Ereyga Sirta ah',
    confirmPasswordFieldLabel: 'Xaqiiji Ereyga Sirta ah',

    adminRegHeaderBadge: 'Diiwaangelinta Shaqaalaha La Oggolaaday',
    adminRegTitle: 'Diiwaangelinta Aqoonsiga Shaqaalaha Cusub / Maamulka',
    adminRegSubtitle: 'Sarkaal Maamul Cusub mise Isuduwe',
    adminCredentialsSection: '1. Aqoonsiga Shaqaalaha iyo Ereyga Sirta ah',
    adminLocationSection: '2. Goobta Deganaanshaha Itoobiya',
    adminCityLabel: 'Magaalada',
    adminSubcityLabel: 'Degmada',
    adminAreaLabel: 'Xaafadda Gaarka ah',
    adminLandmarkLabel: 'Calaamad La Yaqaano',
    adminCompleteBtn: 'Dhameystir Diiwaangelinta Maamulka',
    adminRegisteringBtn: 'Waa la diiwaangelinayaa...',
    adminSuccessTitle: 'Shaqaalaha / Maamulka Si Guul Leh Ayuu u Diiwaangashan Yahay!',
    adminSuccessDesc: 'Xogtaada si ammaan ah ayaa loo kaydiyay.',

    roleSelectAdminTitle: 'Diiwaangelinta Maamulka iyo Shaqaalaha',
    roleSelectAdminBadge: 'Shaqaale',
    roleSelectAdminDesc: 'Isku diiwaangeli sidii isuduwe tacliimeed ama sarkaal maaliyadeed.',
    roleSelectAdminBtn: 'Isku Diiwaangeli Sidii Maamule →',
  },

  ar: {
    regStaffCredentials: 'تسجيل بيانات اعتماد الموظفين الجدد / الإدارة',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    newAdminOfficerOrCoordinator: 'مسؤول إداري أو منسق جديد؟',

    accountRecoveryTitle: 'استرداد الحساب على طريقة Google',
    accountRecoverySubtitle: 'تحقق أمني فوري في الوقت الفعلي لاستعادة حساب مركز أدور للدروس الخصوصية',
    stepFindAccount: 'البحث عن الحساب',
    stepVerifyCode: 'التحقق من الرمز',
    stepResetPassword: 'إعادة تعيين كلمة المرور',
    stepComplete: 'اكتمل',

    findAccountLabel: 'البريد الإلكتروني للحساب أو رقم الهاتف',
    findAccountPlaceholder: 'مثال: name@adortutorial.com أو +251 9...',
    findAccountBtn: 'المتابعة مع التحقق الفوري',
    searchingAccount: 'جارٍ البحث عن الحساب في النظام...',
    accountIdentified: 'تم التحقق من الحساب بنجاح',
    accountNotFoundNotice: 'سيتم التحقق من الحساب برمز فوري مباشر.',
    invalidEmailOrPhone: 'يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.',

    codeSentTitle: 'تم إرسال رمز الأمان',
    codeSentSubtitle: 'تم إرسال رمز تحقق مباشر مكون من 6 أرقام إلى حسابك.',
    codeLabel: 'أدخل رمز التحقق المكون من 6 أرقام',
    codePlaceholder: 'G-749201 أو 6 أرقام',
    resendCountdown: 'إعادة إرسال الرمز خلال',
    resendBtn: 'إعادة إرسال الرمز',
    realtimeDispatchNotice: 'إشعار فوري مباشر',
    autoFillBtn: 'تعبئة الرمز بنقرة واحدة',
    verifyCodeBtn: 'تأكيد الرمز',
    codeVerifiedSuccess: 'تم تأكيد رمز التحقق بنجاح!',
    invalidCodeError: 'رمز التحقق غير صحيح.',

    newPasswordLabel: 'كلمة مرور قوية جديدة',
    newPasswordPlaceholder: 'كلمة مرور آمنة جديدة (9-14 حرفاً)',
    confirmPasswordLabel: 'تأكيد كلمة المرور الجديدة',
    confirmPasswordPlaceholder: 'أعد إدخال كلمة المرور للتأكيد',
    passwordMatchSuccess: 'كلمتا المرور متطابقتان ✓',
    passwordMismatchError: 'كلمتا المرور غير متطابقتين.',
    passwordRulesTitle: 'معايير الأمان (معيار Google):',
    saveNewPasswordBtn: 'تحديث وحفظ كلمة المرور',

    resetCompleteTitle: 'تم تغيير كلمة المرور بنجاح!',
    resetCompleteDesc: 'تم تحديث بيانات اعتماد حسابك بأمان. يمكنك الآن تسجيل الدخول فوراً.',
    signInWithNewPasswordBtn: 'تسجيل الدخول الآن بكلمة المرور الجديدة',
    backToSignInBtn: 'العودة لتسجيل الدخول',

    incorrectPasswordAlert: 'كلمة المرور المدخلة غير صحيحة. انقر على "هل نسيت كلمة المرور؟" أدناه لاستعادة حسابك.',
    accountRegisteredSuccess: 'تم إنشاء الحساب وكلمة المرور بنجاح! يرجى تسجيل الدخول.',
    passwordFieldLabel: 'كلمة مرور الحساب',
    confirmPasswordFieldLabel: 'تأكيد كلمة المرور',

    adminRegHeaderBadge: 'تسجيل الموظفين المعتمدين',
    adminRegTitle: 'تسجيل بيانات اعتماد الموظفين الجدد / الإدارة',
    adminRegSubtitle: 'مسؤول إداري أو منسق جديد',
    adminCredentialsSection: '1. بيانات اعتماد الموظف وكلمة المرور',
    adminLocationSection: '2. عنوان الإقامة في إثيوبيا',
    adminCityLabel: 'المدينة',
    adminSubcityLabel: 'البلدية / الحي الإداري',
    adminAreaLabel: 'المنطقة السكنية المحددة',
    adminLandmarkLabel: 'معلم بارز قريب',
    adminCompleteBtn: 'إتمام تسجيل الموظف / الإدارة',
    adminRegisteringBtn: 'جارٍ التسجيل...',
    adminSuccessTitle: 'تم تسجيل الموظف / المشرف بنجاح!',
    adminSuccessDesc: 'تم حفظ بيانات الاعتماد وكلمة المرور بأمان.',

    roleSelectAdminTitle: 'تسجيل الإدارة والموظفين',
    roleSelectAdminBadge: 'موظفون',
    roleSelectAdminDesc: 'سجل كمنسق أكاديمي، أو مسؤول مالي، أو طاقم إداري.',
    roleSelectAdminBtn: 'التسجيل كمسؤول / موظف →',
  },

  fr: {
    regStaffCredentials: 'Inscription Nouveaux Employés / Identifiants Administrateur',
    forgotPassword: 'Mot de passe oublié ?',
    newAdminOfficerOrCoordinator: "Nouvel agent d'administration ou coordinateur ?",

    accountRecoveryTitle: 'Récupération de compte façon Google',
    accountRecoverySubtitle: 'Vérification de sécurité en temps réel pour récupérer votre compte Ador Tutorial Center',
    stepFindAccount: 'Trouver le compte',
    stepVerifyCode: 'Code de vérification',
    stepResetPassword: 'Nouveau mot de passe',
    stepComplete: 'Terminé',

    findAccountLabel: 'Adresse email ou numéro de téléphone',
    findAccountPlaceholder: 'ex. name@adortutorial.com ou +251 9...',
    findAccountBtn: 'Continuer avec la vérification en direct',
    searchingAccount: 'Recherche du compte dans le registre Ador...',
    accountIdentified: 'Compte identifié et vérifié',
    accountNotFoundNotice: 'Le compte sera vérifié via un code en temps réel.',
    invalidEmailOrPhone: 'Veuillez saisir une adresse email ou un numéro valide.',

    codeSentTitle: 'Code de sécurité envoyé',
    codeSentSubtitle: 'Un code de vérification à 6 chiffres a été envoyé.',
    codeLabel: 'Entrez le code de vérification à 6 chiffres',
    codePlaceholder: 'G-749201 ou code à 6 chiffres',
    resendCountdown: 'Renvoyer le code dans',
    resendBtn: 'Renvoyer le code',
    realtimeDispatchNotice: 'Notification en direct',
    autoFillBtn: 'Remplir en 1 clic',
    verifyCodeBtn: 'Vérifier le code',
    codeVerifiedSuccess: 'Code de vérification confirmé !',
    invalidCodeError: 'Code de vérification incorrect.',

    newPasswordLabel: 'Nouveau mot de passe fort',
    newPasswordPlaceholder: 'Nouveau mot de passe sécurisé (9-14 car.)',
    confirmPasswordLabel: 'Confirmer le nouveau mot de passe',
    confirmPasswordPlaceholder: 'Ressaisissez le mot de passe',
    passwordMatchSuccess: 'Les mots de passe correspondent ✓',
    passwordMismatchError: 'Les mots de passe ne correspondent pas.',
    passwordRulesTitle: 'Règles de sécurité (Standard Google) :',
    saveNewPasswordBtn: 'Enregistrer le nouveau mot de passe',

    resetCompleteTitle: 'Mot de passe modifié avec succès !',
    resetCompleteDesc: 'Vos identifiants ont été mis à jour en toute sécurité en temps réel.',
    signInWithNewPasswordBtn: 'Se connecter avec le nouveau mot de passe',
    backToSignInBtn: 'Retour à la connexion',

    incorrectPasswordAlert: 'Mot de passe incorrect. Cliquez sur "Mot de passe oublié ?" ci-dessous.',
    accountRegisteredSuccess: 'Compte et mot de passe créés avec succès !',
    passwordFieldLabel: 'Mot de passe du compte',
    confirmPasswordFieldLabel: 'Confirmer le mot de passe',

    adminRegHeaderBadge: 'Inscription Personnel Autorisé',
    adminRegTitle: 'Inscription Nouveaux Employés / Identifiants Administrateur',
    adminRegSubtitle: "Nouvel agent d'administration ou coordinateur",
    adminCredentialsSection: '1. Identifiants du personnel et mot de passe sécurisé',
    adminLocationSection: '2. Résidence en Éthiopie (Sous-ville et repère)',
    adminCityLabel: 'Ville',
    adminSubcityLabel: 'Sous-ville',
    adminAreaLabel: 'Quartier résidentiel',
    adminLandmarkLabel: 'Point de repère',
    adminCompleteBtn: "Finaliser l'inscription du personnel",
    adminRegisteringBtn: 'Enregistrement en cours...',
    adminSuccessTitle: 'Personnel / Administrateur inscrit avec succès !',
    adminSuccessDesc: 'Vos identifiants et mot de passe ont été sécurisés.',

    roleSelectAdminTitle: 'Inscription Administration & Personnel',
    roleSelectAdminBadge: 'Personnel',
    roleSelectAdminDesc: 'Inscrivez-vous en tant que coordinateur pédagogique, responsable financier ou administration.',
    roleSelectAdminBtn: 'S’inscrire comme Admin / Personnel →',
  },

  es: {
    regStaffCredentials: 'Registro de Nuevos Empleados / Credenciales de Administrador',
    forgotPassword: '¿Olvidaste tu contraseña?',
    newAdminOfficerOrCoordinator: '¿Nuevo oficial de administración o coordinador?',

    accountRecoveryTitle: 'Recuperación de cuenta al estilo Google',
    accountRecoverySubtitle: 'Verificación de seguridad en tiempo real para recuperar tu cuenta de Ador Tutorial Center',
    stepFindAccount: 'Buscar cuenta',
    stepVerifyCode: 'Verificar código',
    stepResetPassword: 'Nueva contraseña',
    stepComplete: 'Listo',

    findAccountLabel: 'Correo electrónico o número de teléfono',
    findAccountPlaceholder: 'ej. name@adortutorial.com o +251 9...',
    findAccountBtn: 'Continuar con verificación en vivo',
    searchingAccount: 'Buscando cuenta en el registro...',
    accountIdentified: 'Cuenta verificada en el sistema',
    accountNotFoundNotice: 'La cuenta se verificará mediante código en tiempo real.',
    invalidEmailOrPhone: 'Ingrese un correo o teléfono válido.',

    codeSentTitle: 'Código de seguridad enviado',
    codeSentSubtitle: 'Se envió un código de verificación de 6 dígitos.',
    codeLabel: 'Ingrese el código de 6 dígitos',
    codePlaceholder: 'G-749201 o código de 6 dígitos',
    resendCountdown: 'Reenviar código en',
    resendBtn: 'Reenviar código',
    realtimeDispatchNotice: 'Notificación en vivo',
    autoFillBtn: 'Rellenar en 1 clic',
    verifyCodeBtn: 'Verificar código',
    codeVerifiedSuccess: '¡Código confirmado con éxito!',
    invalidCodeError: 'Código de verificación incorrecto.',

    newPasswordLabel: 'Nueva contraseña segura',
    newPasswordPlaceholder: 'Nueva contraseña fuerte (9-14 car.)',
    confirmPasswordLabel: 'Confirmar nueva contraseña',
    confirmPasswordPlaceholder: 'Vuelva a ingresar la contraseña',
    passwordMatchSuccess: 'Las contraseñas coinciden ✓',
    passwordMismatchError: 'Las contraseñas no coinciden.',
    passwordRulesTitle: 'Reglas de seguridad (Estándar Google):',
    saveNewPasswordBtn: 'Guardar nueva contraseña',

    resetCompleteTitle: '¡Contraseña cambiada exitosamente!',
    resetCompleteDesc: 'Sus credenciales se han actualizado en tiempo real. Ahora puede iniciar sesión.',
    signInWithNewPasswordBtn: 'Iniciar sesión con la nueva contraseña',
    backToSignInBtn: 'Volver a iniciar sesión',

    incorrectPasswordAlert: 'Contraseña incorrecta. Haga clic en "¿Olvidaste tu contraseña?" abajo.',
    accountRegisteredSuccess: '¡Cuenta y contraseña creadas con éxito!',
    passwordFieldLabel: 'Contraseña de la cuenta',
    confirmPasswordFieldLabel: 'Confirmar contraseña',

    adminRegHeaderBadge: 'Registro Personal Autorizado',
    adminRegTitle: 'Registro de Nuevos Empleados / Credenciales de Administrador',
    adminRegSubtitle: '¿Nuevo oficial de administración o coordinador?',
    adminCredentialsSection: '1. Credenciales del personal y contraseña',
    adminLocationSection: '2. Ubicación de residencia en Etiopía',
    adminCityLabel: 'Ciudad',
    adminSubcityLabel: 'Subciudad',
    adminAreaLabel: 'Área residencial específica',
    adminLandmarkLabel: 'Punto de referencia',
    adminCompleteBtn: 'Completar registro de administración',
    adminRegisteringBtn: 'Registrando...',
    adminSuccessTitle: '¡Personal / Administrador registrado!',
    adminSuccessDesc: 'Sus credenciales y contraseña se han guardado con seguridad.',

    roleSelectAdminTitle: 'Registro de Administración y Personal',
    roleSelectAdminBadge: 'Personal',
    roleSelectAdminDesc: 'Regístrese como coordinador académico, oficial de finanzas o administración.',
    roleSelectAdminBtn: 'Registrarse como Admin / Personal →',
  },

  de: {
    regStaffCredentials: 'Registrierung neuer Mitarbeiter / Administrator-Anmeldedaten',
    forgotPassword: 'Passwort vergessen?',
    newAdminOfficerOrCoordinator: 'Neuer Verwaltungsbeamter oder Koordinator?',

    accountRecoveryTitle: 'Konto-Wiederherstellung im Google-Stil',
    accountRecoverySubtitle: 'Echtzeit-Sicherheitsüberprüfung zur Wiederherstellung Ihres Ador Tutorial Center Kontos',
    stepFindAccount: 'Konto finden',
    stepVerifyCode: 'Code bestätigen',
    stepResetPassword: 'Passwort zurücksetzen',
    stepComplete: 'Fertig',

    findAccountLabel: 'Konto-E-Mail oder Telefonnummer',
    findAccountPlaceholder: 'z. B. name@adortutorial.com oder +251 9...',
    findAccountBtn: 'Mit Echtzeit-Verifizierung fortfahren',
    searchingAccount: 'Konto wird überprüft...',
    accountIdentified: 'Konto im System verifiziert',
    accountNotFoundNotice: 'Konto wird über Echtzeit-Code verifiziert.',
    invalidEmailOrPhone: 'Bitte geben Sie eine gültige E-Mail oder Telefonnummer ein.',

    codeSentTitle: 'Sicherheitscode gesendet',
    codeSentSubtitle: 'Ein 6-stelliger Verifizierungscode wurde gesendet.',
    codeLabel: '6-stelligen Verifizierungscode eingeben',
    codePlaceholder: 'G-749201 oder 6 Ziffern',
    resendCountdown: 'Code erneut senden in',
    resendBtn: 'Code erneut senden',
    realtimeDispatchNotice: 'Live-Benachrichtigung',
    autoFillBtn: 'Mit 1 Klick ausfüllen',
    verifyCodeBtn: 'Code prüfen',
    codeVerifiedSuccess: 'Code erfolgreich bestätigt!',
    invalidCodeError: 'Ungültiger Verifizierungscode.',

    newPasswordLabel: 'Neues sicheres Passwort',
    newPasswordPlaceholder: 'Neues Passwort (9-14 Zeichen)',
    confirmPasswordLabel: 'Neues Passwort bestätigen',
    confirmPasswordPlaceholder: 'Passwort erneut eingeben',
    passwordMatchSuccess: 'Passwörter stimmen überein ✓',
    passwordMismatchError: 'Passwörter stimmen nicht überein.',
    passwordRulesTitle: 'Sicherheitskriterien (Google Standard):',
    saveNewPasswordBtn: 'Neues Passwort speichern',

    resetCompleteTitle: 'Passwort erfolgreich geändert!',
    resetCompleteDesc: 'Ihre Zugangsdaten wurden in Echtzeit aktualisiert.',
    signInWithNewPasswordBtn: 'Jetzt mit neuem Passwort anmelden',
    backToSignInBtn: 'Zurück zur Anmeldung',

    incorrectPasswordAlert: 'Falsches Passwort eingegeben. Klicken Sie unten auf "Passwort vergessen?".',
    accountRegisteredSuccess: 'Konto und Passwort erfolgreich erstellt!',
    passwordFieldLabel: 'Konto-Passwort',
    confirmPasswordFieldLabel: 'Passwort bestätigen',

    adminRegHeaderBadge: 'Autorisierte Mitarbeiter Registrierung',
    adminRegTitle: 'Registrierung neuer Mitarbeiter / Administrator-Anmeldedaten',
    adminRegSubtitle: 'Neuer Verwaltungsbeamter oder Koordinator',
    adminCredentialsSection: '1. Mitarbeiter-Anmeldedaten & Passwort',
    adminLocationSection: '2. Wohnort in Äthiopien',
    adminCityLabel: 'Stadt',
    adminSubcityLabel: 'Stadtteil',
    adminAreaLabel: 'Wohnviertel',
    adminLandmarkLabel: 'Wahrzeichen / Orientierungspunkt',
    adminCompleteBtn: 'Mitarbeiter-Registrierung abschließen',
    adminRegisteringBtn: 'Wird registriert...',
    adminSuccessTitle: 'Mitarbeiter / Administrator registriert!',
    adminSuccessDesc: 'Ihre Zugangsdaten wurden sicher gespeichert.',

    roleSelectAdminTitle: 'Verwaltung & Mitarbeiter Registrierung',
    roleSelectAdminBadge: 'Mitarbeiter',
    roleSelectAdminDesc: 'Als akademischer Koordinator oder Finanzbeamter registrieren.',
    roleSelectAdminBtn: 'Als Admin / Mitarbeiter registrieren →',
  },

  zh: {
    regStaffCredentials: '注册新教务员工 / 管理员凭据',
    forgotPassword: '忘记密码？',
    newAdminOfficerOrCoordinator: '新教务管理员或教务协调员？',

    accountRecoveryTitle: 'Google 风格账号安全恢复',
    accountRecoverySubtitle: '实时安全验证以找回您的 Ador Tutorial Center 官方账户',
    stepFindAccount: '查找账号',
    stepVerifyCode: '验证码核验',
    stepResetPassword: '重设密码',
    stepComplete: '完成',

    findAccountLabel: '账号绑定的邮箱地址或手机号码',
    findAccountPlaceholder: '例如 name@adortutorial.com 或 +251 9...',
    findAccountBtn: '继续进行实时安全验证',
    searchingAccount: '正在检索 Ador 用户系统...',
    accountIdentified: '已成功匹配并验证该账户',
    accountNotFoundNotice: '该账户将通过实时动态安全码进行即时验证。',
    invalidEmailOrPhone: '请输入有效的邮箱地址或手机号码。',

    codeSentTitle: '安全验证码已发送',
    codeSentSubtitle: 'Google 风格的 6 位数实时安全验证码已推送到您的设备。',
    codeLabel: '输入 6 位数字验证码',
    codePlaceholder: 'G-749201 或 6 位验证码',
    resendCountdown: '重新发送倒计时',
    resendBtn: '重新发送安全码',
    realtimeDispatchNotice: '实时安全调度',
    autoFillBtn: '一键快捷填入验证码',
    verifyCodeBtn: '核验验证码',
    codeVerifiedSuccess: '安全验证码核验通过！',
    invalidCodeError: '验证码或邮件链接无效，请重新核对或点击重新发送。',

    newPasswordLabel: '输入新强密码',
    newPasswordPlaceholder: '新密码（9-14个字符，含大小写和符号）',
    confirmPasswordLabel: '确认新密码',
    confirmPasswordPlaceholder: '请再次输入新密码核对',
    passwordMatchSuccess: '两次输入的密码完全一致 ✓',
    passwordMismatchError: '两次输入的密码不一致。',
    passwordRulesTitle: '密码安全规则（Google 安全标准）：',
    saveNewPasswordBtn: '更新并保存新密码',

    resetCompleteTitle: '密码重置成功！',
    resetCompleteDesc: '您的账户安全凭证已实时更新，现在即可使用新密码直接登录。',
    signInWithNewPasswordBtn: '立即使用新密码登录',
    backToSignInBtn: '返回登录界面',

    incorrectPasswordAlert: '密码输入错误。请点击下方的“忘记密码？”通过实时验证找回账户。',
    accountRegisteredSuccess: '账户与安全密码已成功创建！请登录。',
    passwordFieldLabel: '账户安全密码',
    confirmPasswordFieldLabel: '确认安全密码',

    adminRegHeaderBadge: '授权教务管理人员入职注册',
    adminRegTitle: '注册新教务员工 / 管理员凭据',
    adminRegSubtitle: '新教务管理员或教务协调员',
    adminCredentialsSection: '1. 教务员工凭据与密码安全设定',
    adminLocationSection: '2. 埃塞俄比亚本地常住地址与参考地标',
    adminCityLabel: '城市',
    adminSubcityLabel: '所在区 / Kifle Ketema',
    adminAreaLabel: '具体居住社区 / 区域',
    adminLandmarkLabel: '附近显著地标',
    adminCompleteBtn: '完成教务管理员工注册',
    adminRegisteringBtn: '正在注册凭据...',
    adminSuccessTitle: '教务管理员工注册成功！',
    adminSuccessDesc: '您的管理员工凭据与密码已加密存储，现已授权进入管理中枢。',

    roleSelectAdminTitle: '教务管理与员工注册通道',
    roleSelectAdminBadge: '管理员工',
    roleSelectAdminDesc: '注册为教学协调员、财务专员或执行教务主管并完成地址核验。',
    roleSelectAdminBtn: '注册教务员工 / 管理员 →',
  },

  sw: {
    regStaffCredentials: 'Usajili wa Wafanyakazi Wapya / Vitambulisho vya Msimamizi',
    forgotPassword: 'Umesahau nenosiri?',
    newAdminOfficerOrCoordinator: 'Afisa Mpya wa Utawala au Mratibu?',

    accountRecoveryTitle: 'Urejeshaji wa Akaunti Mtindo wa Google',
    accountRecoverySubtitle: 'Uthibitishaji wa usalama wa wakati halisi ili kurejesha akaunti yako ya Ador',
    stepFindAccount: 'Tafuta Akaunti',
    stepVerifyCode: 'Thibitisha Nambari',
    stepResetPassword: 'Weka Upya Nenosiri',
    stepComplete: 'Imekamilika',

    findAccountLabel: 'Barua Pepe au Nambari ya Simu ya Akaunti',
    findAccountPlaceholder: 'mfano name@adortutorial.com au +251 9...',
    findAccountBtn: 'Endelea na Uthibitishaji wa Papo Hapo',
    searchingAccount: 'Inatafuta akaunti kwenye mfumo...',
    accountIdentified: 'Akaunti imethibitishwa kwenye mfumo',
    accountNotFoundNotice: 'Akaunti itathibitishwa kupitia nambari ya usalama.',
    invalidEmailOrPhone: 'Tafadhali weka barua pepe au nambari sahihi.',

    codeSentTitle: 'Nambari ya Usalama Imetumwa',
    codeSentSubtitle: 'Nambari ya uthibitishaji ya tarakimu 6 imetumwa kwenye akaunti yako.',
    codeLabel: 'Weka Nambari ya Uthibitishaji ya Tarakimu 6',
    codePlaceholder: 'G-749201 au tarakimu 6',
    resendCountdown: 'Tuma tena nambari baada ya',
    resendBtn: 'Tuma Tena Nambari',
    realtimeDispatchNotice: 'Ujumbe wa Wakati Halisi',
    autoFillBtn: 'Bofya 1 Kujaza Nambari',
    verifyCodeBtn: 'Thibitisha Nambari',
    codeVerifiedSuccess: 'Nambari ya uthibitishaji imethibitishwa!',
    invalidCodeError: 'Nambari si sahihi.',

    newPasswordLabel: 'Nenosiri Jipya Imara',
    newPasswordPlaceholder: 'Nenosiri jipya salama (herufi 9-14)',
    confirmPasswordLabel: 'Thibitisha Nenosiri Jipya',
    confirmPasswordPlaceholder: 'Weka tena nenosiri kuthibitisha',
    passwordMatchSuccess: 'Manenosiri yamefanana kikamilifu ✓',
    passwordMismatchError: 'Manenosiri hayafanani.',
    passwordRulesTitle: 'Vigezo vya Usalama (Kiwango cha Google):',
    saveNewPasswordBtn: 'Sasisha na Hifadhi Nenosiri Jipya',

    resetCompleteTitle: 'Nenosiri Limebadilishwa Kikamilifu!',
    resetCompleteDesc: 'Vitambulisho vyako vimesasishwa kwa usalama. Unaweza kuingia sasa.',
    signInWithNewPasswordBtn: 'Ingia Sasa kwa Nenosiri Jipya',
    backToSignInBtn: 'Rudi kwenye Kuingia',

    incorrectPasswordAlert: 'Nenosiri si sahihi. Bofya "Umesahau nenosiri?" hapa chini.',
    accountRegisteredSuccess: 'Akaunti na nenosiri vimeundwa kikamilifu! Tafadhali ingia.',
    passwordFieldLabel: 'Nenosiri la Akaunti',
    confirmPasswordFieldLabel: 'Thibitisha Nenosiri',

    adminRegHeaderBadge: 'Usajili wa Wafanyakazi Walioidhinishwa',
    adminRegTitle: 'Usajili wa Wafanyakazi Wapya / Vitambulisho vya Msimamizi',
    adminRegSubtitle: 'Afisa Mpya wa Utawala au Mratibu',
    adminCredentialsSection: '1. Vitambulisho vya Mfanyakazi na Nenosiri',
    adminLocationSection: '2. Makazi ya Ethiopia (Manispaa na Eneo)',
    adminCityLabel: 'Jiji',
    adminSubcityLabel: 'Manispaa / Kifle Ketema',
    adminAreaLabel: 'Eneo Maalum la Makazi',
    adminLandmarkLabel: 'Kituo Maarufu cha Karibu',
    adminCompleteBtn: 'Kamilisha Usajili wa Mfanyakazi / Msimamizi',
    adminRegisteringBtn: 'Inasajili...',
    adminSuccessTitle: 'Mfanyakazi / Msimamizi Amesajiliwa Kikamilifu!',
    adminSuccessDesc: 'Vitambulisho na nenosiri lako vimehifadhiwa salama.',

    roleSelectAdminTitle: 'Usajili wa Utawala na Wafanyakazi',
    roleSelectAdminBadge: 'Wafanyakazi',
    roleSelectAdminDesc: 'Jiandikishe kama mratibu wa masomo, afisa wa fedha au msimamizi.',
    roleSelectAdminBtn: 'Jiandikishe kama Msimamizi / Mfanyakazi →',
  },
};

export function getAuthTranslations(lang: SupportedLanguage | string = 'en'): AuthTranslations {
  const base = AUTH_TRANSLATIONS[lang as SupportedLanguage] || AUTH_TRANSLATIONS.en;
  const telegramByLang: Record<string, string> = {
    en: 'Telegram Username',
    am: 'የቴሌግራም መለያ (Telegram Username)',
    om: 'Maqaa Telegram (Telegram Username)',
    ti: 'ናይ ቴሌግራም ሽም (Telegram Username)',
  };
  return {
    ...base,
    telegramLabel: base.telegramLabel || telegramByLang[lang] || 'Telegram Username',
  };
}

