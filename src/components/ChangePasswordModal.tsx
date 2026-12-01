import React, { useState } from 'react';
import { SupportedLanguage } from '../types';
import { PasswordValidatorField } from './PasswordValidatorField';
import { validatePassword } from '../utils/passwordUtils';
import { syncManager, syncCredentialsToServer, fetchServerCredential } from '../utils/syncManager';
import { Lock, X, CheckCircle2, ShieldCheck, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
  userRole: string;
  language?: SupportedLanguage;
  onSuccessToast?: (msg: string) => void;
}

const MODAL_TRANSLATIONS: Record<string, {
  title: string;
  currentPassLabel: string;
  currentPassPlaceholder: string;
  newPassLabel: string;
  newPassPlaceholder: string;
  confirmPassLabel: string;
  confirmPassPlaceholder: string;
  cancelBtn: string;
  updateBtn: string;
  doneBtn: string;
  successTitle: string;
  successDesc: string;
  errEnterCurrent: string;
  errCriteria: string;
  errMatch: string;
}> = {
  en: {
    title: 'Change Account Password',
    currentPassLabel: 'Current Password',
    currentPassPlaceholder: 'Enter your current password',
    newPassLabel: 'New Password',
    newPassPlaceholder: 'New strong password (9-14 chars)',
    confirmPassLabel: 'Confirm New Password',
    confirmPassPlaceholder: 'Re-enter new password',
    cancelBtn: 'Cancel',
    updateBtn: 'Update Password',
    doneBtn: 'Done',
    successTitle: 'Password Changed Successfully',
    successDesc: 'Your credentials have been securely updated. You can use this new password for subsequent logins.',
    errEnterCurrent: 'Please enter your current password.',
    errCriteria: 'Your new password must be between 9 and 14 characters, containing at least one uppercase letter, one lowercase letter, and one special character.',
    errMatch: 'New password and confirmation password do not match.',
  },
  am: {
    title: 'የመለያ ይለፍ ቃል ቀይር',
    currentPassLabel: 'የአሁኑ የይለፍ ቃል',
    currentPassPlaceholder: 'የአሁኑን የይለፍ ቃል ያስገቡ',
    newPassLabel: 'አዲስ የይለፍ ቃል',
    newPassPlaceholder: 'አዲስ ጠንካራ የይለፍ ቃል (ከ9-14 ፊደላት)',
    confirmPassLabel: 'አዲሱን የይለፍ ቃል ያረጋግጡ',
    confirmPassPlaceholder: 'አዲሱን የይለፍ ቃል በድጋሚ ያስገቡ',
    cancelBtn: 'ሰርዝ',
    updateBtn: 'የይለፍ ቃል አዘምን',
    doneBtn: 'ተጠናቋል',
    successTitle: 'የይለፍ ቃል በተሳካ ሁኔታ ተቀይሯል',
    successDesc: 'የመለያ መረጃዎ በደህንነት ተዘምኗል። ለቀጣይ መግቢያ ይህንን አዲስ የይለፍ ቃል መጠቀም ይችላሉ።',
    errEnterCurrent: 'እባክዎ የአሁኑን የይለፍ ቃል ያስገቡ።',
    errCriteria: 'አዲሱ የይለፍ ቃል ከ9 እስከ 14 ፊደላት፣ ቢያንስ አንድ ትልቅ ፊደል፣ አንድ ትንሽ ፊደል እና አንድ ልዩ ምልክት መያዝ አለበት።',
    errMatch: 'አዲሱ የይለፍ ቃል እና ማረጋገጫው አይመሳሰሉም።',
  },
  om: {
    title: 'Jecha Darbii Herregaa Jijjiiri',
    currentPassLabel: 'Jecha Darbii Ammaa',
    currentPassPlaceholder: 'Jecha darbii ammaa galchaa',
    newPassLabel: 'Jecha Darbii Haaraa',
    newPassPlaceholder: 'Jecha darbii haaraa (arfiilee 9-14)',
    confirmPassLabel: 'Jecha Darbii Mirkaneessi',
    confirmPassPlaceholder: 'Jecha darbii irra deebi\'aa galchaa',
    cancelBtn: 'Haqi',
    updateBtn: 'Jecha Darbii Haaressi',
    doneBtn: 'Xumurame',
    successTitle: 'Jechi Darbii Milkaa\'inaan Jijjiirameera',
    successDesc: 'Ragaan keessan amansiisummaan haareffameera.',
    errEnterCurrent: 'Mee jecha darbii ammaa galchaa.',
    errCriteria: 'Jechi darbii haaraan arfiilee 9-14 gidduu ta\'ee arfii guddaa, xiqqaa fi mallattoo addaa qabaachuu qaba.',
    errMatch: 'Jechi darbii haaraa fi inni mirkaneessaa wal hin fakkaatan.',
  },
  ti: {
    title: 'ናይ ሕሳብ መሕለፊ ቓል ቐይር',
    currentPassLabel: 'ናይ ሕጂ መሕለፊ ቓል',
    currentPassPlaceholder: 'ናይ ሕጂ መሕለፊ ቓል የእትዉ',
    newPassLabel: 'ሓዱሽ መሕለፊ ቓል',
    newPassPlaceholder: 'ሓዱሽ ጽኑዕ መሕለፊ ቓል (9-14 ፊደላት)',
    confirmPassLabel: 'ሓዱሽ መሕለፊ ቓል ኣረጋግጽ',
    confirmPassPlaceholder: 'ሓዱሽ መሕለፊ ቓል ደጊምካ የእቱ',
    cancelBtn: 'ሰርዝ',
    updateBtn: 'መሕለፊ ቓል ሓድስ',
    doneBtn: 'ተወዲኡ',
    successTitle: 'መሕለፊ ቓል ብዓወት ተቐዪሩ',
    successDesc: 'ናይ መለያ ሓበሬታኹም ብውሕስነት ተሓዲሱ ኣሎ።',
    errEnterCurrent: 'ብኽብረትኩም ናይ ሕጂ መሕለፊ ቓል የእትዉ።',
    errCriteria: 'ሓዱሽ መሕለፊ ቓል ካብ 9 ክሳብ 14 ፊደላት ዝሓዘ ኮይኑ ዓቢ ፊደልን ንኡስን ፍሉይ ምልክትን ክህልዎ ኣለዎ።',
    errMatch: 'ሓዱሽ መሕለፊ ቓልን መረጋገጺኡን ኣይተመሳሰለን።',
  },
  so: {
    title: 'Beddel Furaha Sirta ah',
    currentPassLabel: 'Furaha Hadda',
    currentPassPlaceholder: 'Geli furaha sirta ah ee hadda',
    newPassLabel: 'Furaha Sirta ah ee Cusub',
    newPassPlaceholder: 'Furaha sirta ah ee cusub (9-14 xaraf)',
    confirmPassLabel: 'Xaqiiji Furaha Cusub',
    confirmPassPlaceholder: 'Dib u geli furaha cusub',
    cancelBtn: 'Jooji',
    updateBtn: 'Cusbooneysii Furaha',
    doneBtn: 'Dhamaystiran',
    successTitle: 'Furaha Sirta ah Si Guul Leh Ayaa Loo Beddelay',
    successDesc: 'Macluumaadkaaga si ammaan ah ayaa loo cusbooneysiiyay.',
    errEnterCurrent: 'Fadlan geli furahaaga sirta ah ee hadda.',
    errCriteria: 'Furahaagu waa inuu u dhexeeyaa 9 iyo 14 xaraf.',
    errMatch: 'Labada fure isma laha.',
  },
  ar: {
    title: 'تغيير كلمة مرور الحساب',
    currentPassLabel: 'كلمة المرور الحالية',
    currentPassPlaceholder: 'أدخل كلمة المرور الحالية',
    newPassLabel: 'كلمة المرور الجديدة',
    newPassPlaceholder: 'كلمة مرور قوية (9-14 حرفاً)',
    confirmPassLabel: 'تأكيد كلمة المرور الجديدة',
    confirmPassPlaceholder: 'أعد إدخال كلمة المرور',
    cancelBtn: 'إلغاء',
    updateBtn: 'تحديث كلمة المرور',
    doneBtn: 'تم بنجاح',
    successTitle: 'تم تغيير كلمة المرور بنجاح',
    successDesc: 'تم تحديث بياناتك بأمان. يمكنك الآن استخدام كلمة المرور الجديدة.',
    errEnterCurrent: 'يرجى إدخال كلمة المرور الحالية.',
    errCriteria: 'يجب أن تتراوح كلمة المرور بين 9 و 14 حرفاً مع رمز وحرف كبير.',
    errMatch: 'كلمة المرور وتأكيدها غير متطابقين.',
  },
  fr: {
    title: 'Modifier le Mot de Passe du Compte',
    currentPassLabel: 'Mot de Passe Actuel',
    currentPassPlaceholder: 'Entrez votre mot de passe actuel',
    newPassLabel: 'Nouveau Mot de Passe',
    newPassPlaceholder: 'Nouveau mot de passe sécurisé (9-14 car.)',
    confirmPassLabel: 'Confirmer le Nouveau Mot de Passe',
    confirmPassPlaceholder: 'Ressaisissez le nouveau mot de passe',
    cancelBtn: 'Annuler',
    updateBtn: 'Mettre à Jour le Mot de Passe',
    doneBtn: 'Terminé',
    successTitle: 'Mot de Passe Modifié avec Succès',
    successDesc: 'Vos identifiants ont été mis à jour de manière sécurisée.',
    errEnterCurrent: 'Veuillez entrer votre mot de passe actuel.',
    errCriteria: 'Le mot de passe doit comporter entre 9 et 14 caractères avec majuscule et symbole.',
    errMatch: 'Les mots de passe ne correspondent pas.',
  },
  es: {
    title: 'Cambiar Contraseña de la Cuenta',
    currentPassLabel: 'Contraseña Actual',
    currentPassPlaceholder: 'Ingrese su contraseña actual',
    newPassLabel: 'Nueva Contraseña',
    newPassPlaceholder: 'Nueva contraseña segura (9-14 caracteres)',
    confirmPassLabel: 'Confirmar Nueva Contraseña',
    confirmPassPlaceholder: 'Vuelva a ingresar la contraseña',
    cancelBtn: 'Cancelar',
    updateBtn: 'Actualizar Contraseña',
    doneBtn: 'Listo',
    successTitle: 'Contraseña Cambiada Exitosamente',
    successDesc: 'Sus credenciales se han actualizado de forma segura.',
    errEnterCurrent: 'Por favor ingrese su contraseña actual.',
    errCriteria: 'La contraseña debe tener entre 9 y 14 caracteres con mayúscula y símbolo.',
    errMatch: 'Las contraseñas no coinciden.',
  },
  de: {
    title: 'Kontopasswort ändern',
    currentPassLabel: 'Aktuelles Passwort',
    currentPassPlaceholder: 'Geben Sie Ihr aktuelles Passwort ein',
    newPassLabel: 'Neues Passwort',
    newPassPlaceholder: 'Neues sicheres Passwort (9-14 Zeichen)',
    confirmPassLabel: 'Neues Passwort bestätigen',
    confirmPassPlaceholder: 'Passwort erneut eingeben',
    cancelBtn: 'Abbrechen',
    updateBtn: 'Passwort aktualisieren',
    doneBtn: 'Fertig',
    successTitle: 'Passwort erfolgreich geändert',
    successDesc: 'Ihre Zugangsdaten wurden sicher aktualisiert.',
    errEnterCurrent: 'Bitte geben Sie Ihr aktuelles Passwort ein.',
    errCriteria: 'Das Passwort muss zwischen 9 und 14 Zeichen lang sein.',
    errMatch: 'Die Passwörter stimmen nicht überein.',
  },
  zh: {
    title: '修改账户密码',
    currentPassLabel: '当前密码',
    currentPassPlaceholder: '请输入您当前的密码',
    newPassLabel: '新密码',
    newPassPlaceholder: '强密码（9-14个字符）',
    confirmPassLabel: '确认新密码',
    confirmPassPlaceholder: '请再次输入新密码',
    cancelBtn: '取消',
    updateBtn: '更新密码',
    doneBtn: '完成',
    successTitle: '密码修改成功',
    successDesc: '您的账户凭据已安全更新，下次登录请使用新密码。',
    errEnterCurrent: '请输入当前的密码。',
    errCriteria: '新密码必须为9至14位，包含大写字母、小写字母和特殊字符。',
    errMatch: '两次输入的新密码不一致。',
  },
  sw: {
    title: 'Badilisha Nenosiri la Akaunti',
    currentPassLabel: 'Nenosiri la Sasa',
    currentPassPlaceholder: 'Weka nenosiri lako la sasa',
    newPassLabel: 'Nenosiri Jipya',
    newPassPlaceholder: 'Nenosiri jipya imara (herufi 9-14)',
    confirmPassLabel: 'Thibitisha Nenosiri Jipya',
    confirmPassPlaceholder: 'Weka tena nenosiri jipya',
    cancelBtn: 'Ghairi',
    updateBtn: 'Sasisha Nenosiri',
    doneBtn: 'Imekamilika',
    successTitle: 'Nenosiri Limesasishwa Kikamilifu',
    successDesc: 'Taarifa zako zimesasishwa kwa usalama.',
    errEnterCurrent: 'Tafadhali weka nenosiri lako la sasa.',
    errCriteria: 'Nenosiri lazima liwe na urefu wa herufi 9 hadi 14.',
    errMatch: 'Manenosiri hayafanani.',
  }
};

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  userRole,
  language = 'en',
  onSuccessToast,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const tr = MODAL_TRANSLATIONS[language] || MODAL_TRANSLATIONS.en;

  React.useEffect(() => {
    if (isOpen) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedCurrent = currentPassword.trim();
    if (!trimmedCurrent) {
      setErrorMsg(tr.errEnterCurrent);
      return;
    }

    // Verify current password strictly against unified server authority & stored account credentials
    const normalized = userEmail.trim().toLowerCase();
    const serverCred = await fetchServerCredential(normalized);
    let storedPass =
      serverCred?.password ||
      localStorage.getItem(`ador_password_${normalized}`) ||
      localStorage.getItem(`ador_password_${userEmail}`);

    // Also check role collections in localStorage if not yet stored under ador_password_
    if (!storedPass) {
      try {
        const subAdminsRaw = localStorage.getItem('ador_subadmins');
        if (subAdminsRaw) {
          const match = JSON.parse(subAdminsRaw).find((s: any) => s.email?.trim().toLowerCase() === normalized);
          if (match?.password) storedPass = match.password;
        }
        const parentRegsRaw = localStorage.getItem('ador_parent_registrations');
        if (!storedPass && parentRegsRaw) {
          const match = JSON.parse(parentRegsRaw).find((p: any) => p.email?.trim().toLowerCase() === normalized);
          if (match?.password) storedPass = match.password;
        }
        const tutorRegsRaw = localStorage.getItem('ador_tutor_registrations');
        if (!storedPass && tutorRegsRaw) {
          const match = JSON.parse(tutorRegsRaw).find((t: any) => t.email?.trim().toLowerCase() === normalized);
          if (match?.password) storedPass = match.password;
        }
        const tutorsRaw = localStorage.getItem('ador_tutors');
        if (!storedPass && tutorsRaw) {
          const match = JSON.parse(tutorsRaw).find((t: any) => t.email?.trim().toLowerCase() === normalized);
          if (match?.password) storedPass = match.password;
        }
      } catch (err) {}
    }
    
    let expectedPassword = storedPass;
    if (!expectedPassword) {
      if (userRole === 'admin') expectedPassword = 'Admin@Ador2026!';
      else if (userRole === 'tutor') expectedPassword = 'Tutor@2025!';
      else if (userRole === 'parent') expectedPassword = 'Parent@2025!';
    }

    // Strict validation against actual current password
    const isAdminLegacyOrCurrent =
      userRole === 'admin' && !storedPass && (trimmedCurrent === 'Admin@Ador2026!' || trimmedCurrent === 'Admin@2025!');

    if (expectedPassword && trimmedCurrent !== expectedPassword && !isAdminLegacyOrCurrent) {
      setErrorMsg(
        language === 'am'
          ? 'ያስገቡት የአሁን የይለፍ ቃል ትክክል አይደለም። እባክዎ ትክክለኛውን የአሁን የይለፍ ቃል ያስገቡ።'
          : language === 'om'
          ? 'Jechi darbiitii ammaa galchan sirrii miti. Maaloo irra deebi\'aa mirkaneessaa.'
          : language === 'ti'
          ? 'ዘእተውክምዎ ናይ ሕጂ መሕለፊ ቓል ጌጋ እዩ። በጃኹም ኣረጋግጹ።'
          : language === 'ar'
          ? 'كلمة المرور الحالية المدخلة غير صحيحة. يرجى التحقق وإعادة المحاولة.'
          : language === 'so'
          ? 'Furaha sirta ah ee hadda la galiyay ma saxna. Fadlan mar kale hubi.'
          : 'Authentication Failed: The Current Password you entered does not match your active account password.'
      );
      return;
    }

    // 1. Explicitly check and deny if user enters their current or former password as new password
    if (newPassword === trimmedCurrent || (storedPass && newPassword === storedPass)) {
      setErrorMsg(
        language === 'am'
          ? 'የደህንነት ማስጠንቀቂያ፡ አዲሱ የይለፍ ቃል ከአሁኑ የይለፍ ቃልዎ ጋር አንድ አይነት መሆን አይችልም። እባክዎ አዲስ ልዩ የይለፍ ቃል ያስገቡ።'
          : language === 'om'
          ? 'Qajeelfama Nageenyaa: Jechi darbii haaraan jecha darbii ammaa wajjin tokko ta\'uu hin danda\'u. Maaloo jecha darbii haaraa fi adda ta\'e galchaa.'
          : language === 'ti'
          ? 'ናይ ደህንነት ፖሊሲ፡ ሓዱሽ መሕለፊ ቓል ምስ ናይ ሕጂ መሕለፊ ቓል ሓደ ክኸውን ኣይኽእልን። በጃኹም ፍሉይ ሓዱሽ መሕለፊ ቓል የእትዉ።'
          : language === 'ar'
          ? 'سياسة الأمان: لا يمكن أن تكون كلمة المرور الجديدة مطابقة لكلمة المرور الحالية. يرجى اختيار كلمة مرور فريدة.'
          : language === 'so'
          ? 'Siyaasadda Amniga: Furaha sirta ah ee cusub lama mid noqon karo furahaaga hadda. Fadlan dooro fure gaar ah.'
          : language === 'fr'
          ? 'Politique de sécurité : Votre nouveau mot de passe ne peut pas être identique à votre mot de passe actuel. Veuillez choisir un mot de passe unique.'
          : 'Security Policy Violation: Your new password cannot be the same as your current password. Please choose a unique new password.'
      );
      return;
    }

    // 2. Check former password history (prevent reusing former passwords)
    let passwordHistory: string[] = [];
    try {
      const historyRaw = localStorage.getItem(`ador_password_history_${normalized}`);
      if (historyRaw) {
        passwordHistory = JSON.parse(historyRaw);
      }
    } catch {}

    if (Array.isArray(passwordHistory) && passwordHistory.includes(newPassword)) {
      setErrorMsg(
        language === 'am'
          ? 'የደህንነት ማስጠንቀቂያ፡ ይህንን የይለፍ ቃል ቀደም ሲል ተጠቅመውበታል። እባክዎ ከዚህ ቀደም ያልተጠቀሙበት አዲስ ልዩ የይለፍ ቃል ይምረጡ።'
          : language === 'om'
          ? 'Qajeelfama Nageenyaa: Jecha darbii kana kanaan dura fayyadamtaniittu. Maaloo jecha darbii haaraa filadhaa.'
          : language === 'ti'
          ? 'ናይ ደህንነት ፖሊሲ፡ ነዚ መሕለፊ ቓል ቅድሚ ሕጂ ተጠቒምኩምሉ ኔርኩም። በጃኹም ቅድሚ ሕጂ ዘይተጠቐምኩምሉ ፍሉይ ሓዱሽ መሕለፊ ቓል ምረጹ።'
          : language === 'ar'
          ? 'سياسة الأمان: لقد تم استخدام كلمة المرور هذه سابقاً. يرجى اختيار كلمة مرور جديدة وفريدة.'
          : language === 'so'
          ? 'Siyaasadda Amniga: Furahan sirta ah hore ayaad u isticmaashay. Fadlan dooro fure cusub oo gaar ah.'
          : 'Security Policy Violation: You have previously used this password. Please choose a unique new password.'
      );
      return;
    }

    const check = validatePassword(newPassword);
    if (!check.isValid) {
      setErrorMsg(tr.errCriteria);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg(tr.errMatch);
      return;
    }

    // Save in localStorage & unified server credential authority for universal persistence across Admin, Tutor, and Parent
    localStorage.setItem(`ador_password_${userEmail}`, newPassword);
    localStorage.setItem(`ador_password_${normalized}`, newPassword);
    await syncCredentialsToServer({
      email: normalized,
      password: newPassword,
      role: userRole,
    });

    // Update password history (keep up to 5 previous passwords)
    try {
      const updatedHistory = [...passwordHistory.filter((p) => p !== trimmedCurrent), trimmedCurrent];
      if (updatedHistory.length > 5) updatedHistory.shift();
      localStorage.setItem(`ador_password_history_${normalized}`, JSON.stringify(updatedHistory));
    } catch {}

    // Sync with backend API (WordPress REST API or Express backend)
    const wpConfig = typeof window !== 'undefined' ? (window as any).ADOR_WP_CONFIG : null;
    const baseRest = (wpConfig?.restUrl || wpConfig?.nonce) && typeof window !== 'undefined' && window.location?.origin
      ? `${window.location.origin}/wp-json/adortutorial/v1/`
      : wpConfig?.restUrl
        ? String(wpConfig.restUrl).replace(/\/?$/, '/')
        : '';
    const changePwdEndpoint = baseRest ? `${baseRest}change-password` : '/api/auth/change-password';
    fetch(changePwdEndpoint, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(wpConfig?.nonce ? { 'X-WP-Nonce': wpConfig.nonce } : {}),
      },
      body: JSON.stringify({
        email: normalized,
        currentPassword: trimmedCurrent,
        newPassword: newPassword,
      }),
    }).catch(() => {});

    try {
      const subAdminsRaw = localStorage.getItem('ador_subadmins');
      if (subAdminsRaw) {
        const list = JSON.parse(subAdminsRaw).map((s: any) =>
          s.email?.trim().toLowerCase() === normalized ? { ...s, password: newPassword } : s
        );
        localStorage.setItem('ador_subadmins', JSON.stringify(list));
        syncManager.broadcast('ador_subadmins', list);
      }
      const parentRegsRaw = localStorage.getItem('ador_parent_registrations');
      if (parentRegsRaw) {
        const list = JSON.parse(parentRegsRaw).map((p: any) =>
          p.email?.trim().toLowerCase() === normalized ? { ...p, password: newPassword } : p
        );
        localStorage.setItem('ador_parent_registrations', JSON.stringify(list));
        syncManager.broadcast('ador_parent_registrations', list);
      }
      const tutorRegsRaw = localStorage.getItem('ador_tutor_registrations');
      if (tutorRegsRaw) {
        const list = JSON.parse(tutorRegsRaw).map((t: any) =>
          t.email?.trim().toLowerCase() === normalized ? { ...t, password: newPassword } : t
        );
        localStorage.setItem('ador_tutor_registrations', JSON.stringify(list));
        syncManager.broadcast('ador_tutor_registrations', list);
      }
    } catch (err) {}

    setIsSuccess(true);
    if (onSuccessToast) {
      onSuccessToast(tr.successTitle);
    }
  };

  const handleReset = () => {
    setCurrentPassword('');
    setShowCurrentPassword(false);
    setNewPassword('');
    setConfirmPassword('');
    setErrorMsg('');
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 bg-[#004AAD]/80 backdrop-blur-xs animate-fade-in overflow-hidden overscroll-contain">
      <div className="app-modal-container bg-white dark:bg-[#004AAD] w-full max-w-md max-h-[90vh] h-fit flex flex-col rounded-2xl shadow-2xl border border-[#004AAD] dark:border-white overflow-hidden text-[#004AAD] dark:text-white my-auto">
        
        {/* Header - Strictly #004AAD Brand Blue with Far Top-Right Snapped Close Button via ml-auto */}
        <div className="w-full px-4 sm:px-5 py-3 bg-[#004AAD] text-white flex items-center justify-between border-b border-white relative shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <div className="w-8 h-8 rounded-lg bg-[#004AAD] border border-white flex items-center justify-center text-white shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold truncate">{tr.title}</h3>
              <p className="text-[11px] text-white truncate">{userEmail} ({userRole})</p>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-auto shrink-0">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Close modal"
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 ml-1 cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="app-modal-body p-5 overflow-y-auto min-h-0">
          {isSuccess ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white text-[#004AAD] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#004AAD] dark:text-white">
                {tr.successTitle}
              </h4>
              <p className="text-xs text-[#004AAD] dark:text-white">
                {tr.successDesc}
              </p>
              <button
                onClick={handleReset}
                className="mt-3 px-5 py-2 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs shadow-xs cursor-pointer"
              >
                {tr.doneBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                  {tr.currentPassLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    required
                    value={currentPassword}
                    onChange={e => {
                      setCurrentPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={tr.currentPassPlaceholder}
                    className="w-full px-3.5 py-2 pr-10 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#004AAD] hover:text-[#004AAD] dark:hover:text-white dark:text-white"
                    tabIndex={-1}
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <PasswordValidatorField
                value={newPassword}
                onChange={setNewPassword}
                label={tr.newPassLabel}
                placeholder={tr.newPassPlaceholder}
                id="change-new-pass"
              />

              <div>
                <label className="block text-xs font-semibold text-[#004AAD] dark:text-white mb-1">
                  {tr.confirmPassLabel}
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder={tr.confirmPassPlaceholder}
                    className="w-full px-3.5 py-2 pr-10 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white font-medium placeholder:text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#004AAD] hover:text-[#004AAD] dark:hover:text-white dark:text-white"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold text-[#004AAD] dark:text-white hover:bg-white dark:hover:bg-[#004AAD] rounded-xl"
                >
                  {tr.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] rounded-xl shadow-xs"
                >
                  {tr.updateBtn}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
