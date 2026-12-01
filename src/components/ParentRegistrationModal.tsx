import React, { useState, useEffect, useRef } from 'react';
import { ParentRegistration19, SupportedLanguage } from '../types';
import { TranslationDictionary } from '../data/translations';
import { getRegistrationTranslations } from '../data/registrationTranslations';
import { AdorLogo } from './AdorLogo';
import { syncCredentialsToServer, syncManager, uploadDataUrlToServer } from '../utils/syncManager';
import { getLocalizedDeliveryModeOptions } from '../data/dashboardLocalization';
import { 
  X, 
  CheckCircle2, 
  ArrowLeft, 
  User, 
  MapPin, 
  Clock, 
  Calendar, 
  BookOpen, 
  Upload, 
  Phone,
  Mail,
  Send,
  AlertCircle,
  Lock,
  Eye,
  EyeOff,
  ExternalLink,
  Camera,
  Copy,
  Check
} from 'lucide-react';
import { 
  ETHIOPIAN_CITIES, 
  getSubcitiesForCity, 
  getAreasForCityAndSubcity, 
  getLandmarksForCityAndSubcity 
} from '../data/ethiopianLocations';
import { 
  validateEthiopianPhone, 
  checkRegistrationUniqueness, 
  UserUniquenessCheckItem 
} from '../utils/ethiopianValidation';
import { validatePassword } from '../utils/passwordUtils';
import { PasswordValidatorField } from './PasswordValidatorField';
import { getAuthTranslations } from '../data/authTranslations';
import { compressFileToDataUrl } from '../utils/imageCompressor';
import { redirectToAdorTutorsTelegram, buildTelegramCoordinatorUrl } from '../utils/telegramRedirect';
import { getNextParentId, buildEmailBoundParentId } from '../utils/idGenerator';
import { INTERNATIONAL_CURRICULUM_TAXONOMY, NATIONAL_ETHIOPIAN_CURRICULUM_OPTIONS } from '../data/curriculumTaxonomy';
import { MULTILINGUAL_SERVICES } from '../data/multilingualServices';
import * as ParentCurrOpts from '../data/parentCurriculumOptions';
import { 
  SPECIAL_NEEDS_OPTIONS, 
  getLocalizedSpecialNeedsOption, 
  getLocalizedSpecialNeedsPrompt, 
  getLocalizedCustomPlaceholder 
} from '../utils/specialNeedsLocalization';

interface ParentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ParentRegistration19) => void | Promise<void>;
  existingUsers?: UserUniquenessCheckItem[];
  t: TranslationDictionary;
  language?: SupportedLanguage;
}

export const ParentRegistrationModal: React.FC<ParentRegistrationModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  existingUsers = [],
  t,
  language = 'en',
}) => {
  const reg = getRegistrationTranslations(language);
  const authTr = getAuthTranslations(language);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [curriculumType, setCurriculumType] = useState<'national' | 'international'>('national');
  const [selectedIntlId, setSelectedIntlId] = useState<string>('british_cambridge');
  const formScrollRef = useRef<HTMLDivElement | null>(null);

  // Form State for 19 Requests
  const [formData, setFormData] = useState<Partial<ParentRegistration19> & { 
    confirmPassword?: string;
    customCity?: string;
    customSubcity?: string;
  }>({
    studentFullName: '',
    parentFullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber1: '',
    phoneNumber2: '',
    telegramUsername: '',
    availableCommunicationTime: ['Morning 2:00-6:00Local Time'],
    communicationMethod: ['Voice Mail(Direct Calling)'],
    city: 'Addis Ababa',
    customCity: '',
    subcity: 'Bole',
    customSubcity: '',
    specificArea: '',
    landmark: '',
    deliveryMode: 'In-Person / Physical: Tutors go to the student\'s home',
    studentGradeLevel: ['Grade 8'],
    studentCurrentSchool: '',
    requestedSubjects: 'Mathematics, General Science, English',
    tutorProgramSubscription: ['National School', 'Exam Preparation'],
    tutorDaysPerWeek: ['Monday', 'Wednesday', 'Friday'],
    tutorPreferredTimeBlock: ['Afternoon'],
    hourlySubscriptionTier: '2 hour per day',
    yearlyPlanCommitment: '1-6 Months',
    specialNeedsTypes: [],
    specialNeedsCustomText: '',
    customLanguageText: '',
    additionalNotes: '',
    transactionReference: '',
    receiptScreenshotUrl: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    phoneNumber1?: string;
    phoneNumber2?: string;
    email?: string;
    telegramUsername?: string;
    parentFullName?: string;
  }>({});
  const [receiptFileName, setReceiptFileName] = useState('');

  const resetWizardState = () => {
    setCurrentStep(1);
    setShowConfirmPassword(false);
    setIsSubmitting(false);
    setIsSuccess(false);
    setErrorMsg('');
    setFieldErrors({});
    setReceiptFileName('');
    setFormData({
      studentFullName: '',
      parentFullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber1: '',
      phoneNumber2: '',
      telegramUsername: '',
      availableCommunicationTime: ['Morning 2:00-6:00Local Time'],
      communicationMethod: ['Voice Mail(Direct Calling)'],
      city: 'Addis Ababa',
      customCity: '',
      subcity: 'Bole',
      customSubcity: '',
      specificArea: '',
      landmark: '',
      deliveryMode: 'In-Person / Physical: Tutors go to the student\'s home',
      studentGradeLevel: ['Grade 8'],
      studentCurrentSchool: '',
      requestedSubjects: '',
      tutorProgramSubscription: ['National School', 'Exam Preparation'],
      tutorDaysPerWeek: ['Monday', 'Wednesday', 'Friday'],
      tutorPreferredTimeBlock: ['Afternoon'],
      hourlySubscriptionTier: '2 hour per day',
      yearlyPlanCommitment: '1-6 Months',
      specialNeedsTypes: [],
      specialNeedsCustomText: '',
      customLanguageText: '',
      additionalNotes: '',
      transactionReference: '',
      receiptScreenshotUrl: '',
    });
    try {
      sessionStorage.removeItem('ador_parent_reg_draft_v1');
      localStorage.removeItem('ador_parent_reg_draft_v1');
    } catch {}
  };

  useEffect(() => {
    if (isOpen) {
      let restoredDraft = false;
      try {
        const rawDraft =
          sessionStorage.getItem('ador_parent_reg_draft_v1') ||
          localStorage.getItem('ador_parent_reg_draft_v1');
        if (rawDraft) {
          const parsedDraft = JSON.parse(rawDraft);
          if (parsedDraft && parsedDraft.formData && typeof parsedDraft.formData === 'object') {
            setFormData((prev) => ({ ...prev, ...parsedDraft.formData }));
            if (typeof parsedDraft.currentStep === 'number' && parsedDraft.currentStep >= 1 && parsedDraft.currentStep <= 4) {
              setCurrentStep(parsedDraft.currentStep);
            }
            restoredDraft = true;
          }
        }
      } catch {}
      if (!restoredDraft) {
        resetWizardState();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isSuccess) return;
    try {
      const compactDraftData: Record<string, any> = {};
      for (const [k, v] of Object.entries(formData)) {
        if (typeof v === 'string' && (v.startsWith('data:') || v.startsWith('blob:') || v.length > 4096)) {
          continue;
        }
        compactDraftData[k] = v;
      }
      const payload = JSON.stringify({ currentStep, formData: compactDraftData, updatedAt: Date.now() });
      sessionStorage.setItem('ador_parent_reg_draft_v1', payload);
      localStorage.setItem('ador_parent_reg_draft_v1', payload);
    } catch {}
  }, [isOpen, isSuccess, currentStep, formData]);

  useEffect(() => {
    const handleWipe = () => resetWizardState();
    window.addEventListener('ador_wipe_wizard_cache', handleWipe);
    return () => window.removeEventListener('ador_wipe_wizard_cache', handleWipe);
  }, []);

  if (!isOpen) return null;

  const availableSubcities = formData.city === 'Other' 
    ? ['Other'] 
    : [...getSubcitiesForCity(formData.city || 'Addis Ababa'), 'Other'];
  const suggestedAreas = getAreasForCityAndSubcity(formData.city || 'Addis Ababa', formData.subcity || '');
  const suggestedLandmarks = getLandmarksForCityAndSubcity(formData.city || 'Addis Ababa', formData.subcity || '');

  const handleCityChange = (newCity: string) => {
    if (newCity === 'Other') {
      setFormData(prev => ({
        ...prev,
        city: 'Other',
        customCity: '',
        subcity: 'Other',
        customSubcity: '',
        specificArea: '',
        landmark: '',
      }));
    } else {
      const subcities = getSubcitiesForCity(newCity);
      setFormData(prev => ({
        ...prev,
        city: newCity,
        customCity: '',
        subcity: subcities[0] || 'Other',
        customSubcity: '',
        specificArea: '',
        landmark: '',
      }));
    }
  };

  const handleSubcityChange = (newSubcity: string) => {
    setFormData(prev => ({
      ...prev,
      subcity: newSubcity,
      specificArea: '',
      landmark: '',
    }));
  };

  const handlePhoneBlur = (field: 'phoneNumber1' | 'phoneNumber2') => {
    const val = formData[field] || '';
    if (!val.trim()) return;
    const isOptional = field === 'phoneNumber2';
    const res = validateEthiopianPhone(val, isOptional);
    if (!res.isValid) {
      setFieldErrors(prev => ({ ...prev, [field]: res.error }));
    } else {
      setFieldErrors(prev => ({ ...prev, [field]: undefined }));
      if (res.formatted) {
        setFormData(prev => ({ ...prev, [field]: res.formatted }));
      }
    }
  };

  const handleNext = () => {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!formData.studentFullName?.trim() || !formData.parentFullName?.trim() || !formData.phoneNumber1?.trim()) {
        setErrorMsg('Please fill in student name, parent name, and primary phone number.');
        return;
      }

      // Mandatory Ethiopian Phone Validation
      const phoneCheck = validateEthiopianPhone(formData.phoneNumber1 || '');
      if (!phoneCheck.isValid) {
        setFieldErrors(prev => ({ ...prev, phoneNumber1: phoneCheck.error }));
        setErrorMsg(phoneCheck.error || 'Please enter a valid Ethiopian standard phone number.');
        return;
      }
      if (formData.phoneNumber2?.trim()) {
        const secPhoneCheck = validateEthiopianPhone(formData.phoneNumber2, true);
        if (!secPhoneCheck.isValid) {
          setFieldErrors(prev => ({ ...prev, phoneNumber2: secPhoneCheck.error }));
          setErrorMsg(secPhoneCheck.error || 'Secondary phone number must follow Ethiopian format.');
          return;
        }
      }

      // Mandatory Uniqueness Check
      const uniqueness = checkRegistrationUniqueness(
        {
          email: formData.email,
          fullName: formData.parentFullName,
          targetRole: 'parent',
        },
        existingUsers
      );

      if (!uniqueness.isUnique) {
        setFieldErrors(prev => ({ ...prev, ...uniqueness.fieldErrors, parentFullName: uniqueness.fieldErrors.fullName }));
        const firstErr = uniqueness.fieldErrors.email || uniqueness.fieldErrors.fullName;
        setErrorMsg(firstErr || 'Duplicate account details found.');
        return;
      }

      // Password Validation for Parent Account
      if (!formData.password) {
        setErrorMsg(authTr.passwordFieldLabel + ' is required (or tap "Suggest Strong Password").');
        return;
      }
      const passCheck = validatePassword(formData.password);
      if (!passCheck.isValid) {
        setErrorMsg('Password must be 8–24 characters and contain at least one uppercase letter, one lowercase letter, and one special symbol (or tap "Suggest Strong Password").');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setErrorMsg(authTr.passwordMismatchError);
        return;
      }
    } else if (currentStep === 2) {
      if (formData.city === 'Other' && !formData.customCity?.trim()) {
        setErrorMsg('Please specify your city.');
        return;
      }
      if (formData.subcity === 'Other' && !formData.customSubcity?.trim()) {
        setErrorMsg('Please specify your sub-city.');
        return;
      }
      if (!formData.specificArea?.trim()) {
        setFormData(prev => ({ ...prev, specificArea: prev.subcity || 'Bole' }));
      }
    } else if (currentStep === 3) {
      if (!formData.requestedSubjects?.trim()) {
        setErrorMsg('Please select or enter at least one requested subject.');
        return;
      }
      if (!formData.studentCurrentSchool?.trim()) {
        setFormData(prev => ({ ...prev, studentCurrentSchool: 'Local School' }));
      }
    }
    const nextStep = Math.min(currentStep + 1, totalSteps);
    setCurrentStep(nextStep);
    requestAnimationFrame(() => {
      if (formScrollRef.current) {
        formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        const firstInput = formScrollRef.current.querySelector<HTMLElement>(
          'input:not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]):not([disabled]), select:not([disabled]), textarea:not([disabled])'
        );
        if (firstInput) {
          firstInput.focus({ preventScroll: true });
        }
      }
    });
  };

  const handleBack = () => {
    setErrorMsg('');
    setCurrentStep(prev => Math.max(prev - 1, 1));
    requestAnimationFrame(() => {
      if (formScrollRef.current) {
        formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const handleSubmit = async (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();

    if (currentStep < totalSteps) {
      handleNext();
      return;
    }

    // Final Ethiopian Phone & Uniqueness checks
    const phoneCheck = validateEthiopianPhone(formData.phoneNumber1 || '');
    if (!phoneCheck.isValid) {
      setErrorMsg(phoneCheck.error || 'Invalid Ethiopian phone number sequence.');
      return;
    }

    const uniqueness = checkRegistrationUniqueness(
      {
        email: formData.email,
        telegramUsername: formData.telegramUsername,
        fullName: formData.parentFullName,
        targetRole: 'parent',
      },
      existingUsers
    );

    if (!uniqueness.isUnique) {
      const firstErr = uniqueness.fieldErrors.email || uniqueness.fieldErrors.telegramUsername || uniqueness.fieldErrors.fullName;
      setErrorMsg(firstErr || 'Duplicate registration credentials found.');
      return;
    }

    // Capture parent's registered full name before any state changes or form resets
    const registeredParentName = (formData.parentFullName || '').trim() || 'Parent';
    const registeredStudentName = (formData.studentFullName || '').trim() || 'Student';
    const registeredCurriculum = (formData.tutorProgramSubscription || []).join(', ');

    const resolvedCity = formData.city === 'Other' 
      ? (formData.customCity?.trim() || 'Custom City') 
      : (formData.city || 'Addis Ababa');
    const resolvedSubcity = formData.subcity === 'Other' 
      ? (formData.customSubcity?.trim() || 'Custom Subcity') 
      : (formData.subcity || 'Bole');

    setIsSubmitting(true);
    const nowTs = Date.now();
    const generatedId = formData.email?.trim() ? buildEmailBoundParentId(formData.email) : getNextParentId();

    try {
      let compactReceiptUrl = formData.receiptScreenshotUrl || '';
      if (compactReceiptUrl.startsWith('data:')) {
        try {
          compactReceiptUrl = await uploadDataUrlToServer(compactReceiptUrl);
        } catch {}
      }
      let compactAvatarUrl = formData.profilePictureUrl || '';
      if (compactAvatarUrl.startsWith('data:')) {
        try {
          compactAvatarUrl = await uploadDataUrlToServer(compactAvatarUrl);
        } catch {}
      }

      const submission: ParentRegistration19 = {
        id: generatedId,
        submittedAt: new Date(nowTs).toISOString(),
        registrationDate: new Date(nowTs).toISOString(),
        createdAt: nowTs,
        updatedAt: nowTs,
        studentFullName: registeredStudentName,
        parentFullName: registeredParentName,
        email: formData.email || '',
        password: formData.password,
        phoneNumber1: formData.phoneNumber1 || '',
        phoneNumber2: formData.phoneNumber2 || '',
        telegramUsername: formData.telegramUsername || '',
        availableCommunicationTime: formData.availableCommunicationTime || ['Morning'],
        communicationMethod: formData.communicationMethod || ['Direct Calling'],
        city: resolvedCity,
        subcity: resolvedSubcity,
        specificArea: formData.specificArea || 'CMC',
        landmark: formData.landmark || '',
        deliveryMode: formData.deliveryMode || 'In-Person / Physical: Tutors go to their home (በአካል፡ መምህራን ቤትዎ ድረስ በመምጣት)',
        studentGradeLevel: formData.studentGradeLevel || ['Grade 8'],
        studentCurrentSchool: formData.studentCurrentSchool || 'Local School',
        requestedSubjects: formData.requestedSubjects || 'General Subjects',
        tutorProgramSubscription: formData.tutorProgramSubscription || ['National School'],
        selectedServices: formData.tutorProgramSubscription || [],
        nationalCurriculumGrade: formData.nationalCurriculumGrade || '',
        intlCurriculumName: formData.intlCurriculumName || '',
        intlCurriculumGradeText: formData.intlCurriculumGradeText || '',
        nationalExamGrade: formData.nationalExamGrade || '',
        checkpointIntlName: formData.checkpointIntlName || '',
        checkpointGradeText: formData.checkpointGradeText || '',
        specialNeedsTypes: formData.specialNeedsTypes || [],
        specialNeedsCustomText: (formData.specialNeedsCustomText || '').trim(),
        customLanguageText: (formData.customLanguageText || '').trim(),
        tutorDaysPerWeek: formData.tutorDaysPerWeek || ['Monday', 'Wednesday', 'Friday'],
        tutorPreferredTimeBlock: formData.tutorPreferredTimeBlock || ['Afternoon'],
        hourlySubscriptionTier: formData.hourlySubscriptionTier || '2 hour per day',
        yearlyPlanCommitment: formData.yearlyPlanCommitment || '1-6 Months',
        additionalNotes: formData.additionalNotes || '',
        transactionReference: formData.transactionReference || '',
        receiptScreenshotUrl: compactReceiptUrl,
        profilePictureUrl: compactAvatarUrl,
        avatarUrl: compactAvatarUrl,
        paymentMethod: formData.paymentMethod || 'Commercial Bank of Ethiopia (CBE)',
        status: 'PENDING_VERIFICATION' as any,
      } as ParentRegistration19;

      // Strictly await backend database confirmation (HTTP 200 OK + success: true) before mutating UI state or redirecting
      await Promise.resolve(onSubmit(submission));

      if (compactAvatarUrl) {
        try {
          localStorage.setItem('ador_parent_avatar', compactAvatarUrl);
          localStorage.setItem(`ador_parent_avatar_${generatedId}`, compactAvatarUrl);
        } catch {}
      }

      if (formData.password && submission.email) {
        try {
          localStorage.setItem(`ador_password_${submission.email.toLowerCase()}`, formData.password);
          localStorage.setItem(`ador_user_role_${submission.email.toLowerCase()}`, 'parent');
          await syncCredentialsToServer({
            email: submission.email.toLowerCase(),
            password: formData.password,
            role: 'parent',
            name: submission.parentFullName,
          });
        } catch (e) {
          console.warn('Could not store parent password', e);
        }
      }

      try {
        sessionStorage.removeItem('ador_parent_reg_draft_v1');
        localStorage.removeItem('ador_parent_reg_draft_v1');
      } catch {}

      redirectToAdorTutorsTelegram({
        role: 'parent',
        fullName: registeredParentName,
        studentName: registeredStudentName,
        curriculum: registeredCurriculum,
      });

      setIsSubmitting(false);
      onClose();
    } catch (err: any) {
      setIsSubmitting(false);
      const exactErrorMsg =
        err?.message ||
        'Database save failed due to a network error, CORS rejection, or expired WordPress session. Please refresh and try again.';
      setErrorMsg(exactErrorMsg);
      if (formScrollRef.current) {
        formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleRealtimeReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setReceiptFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        setFormData(prev => ({
          ...prev,
          receiptScreenshotUrl: dataUrl,
          transactionReference: prev.transactionReference || `TXN-${Date.now().toString().slice(-6)}`,
        }));
        uploadDataUrlToServer(dataUrl)
          .then((remoteUrl) => {
            if (remoteUrl && remoteUrl !== dataUrl) {
              setFormData((prev) => ({
                ...prev,
                receiptScreenshotUrl: remoteUrl,
              }));
            }
          })
          .catch(() => {});
      };
      reader.onerror = () => {
        setFormData(prev => ({ ...prev, receiptScreenshotUrl: '' }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleArrayItem = (field: keyof ParentRegistration19, item: string) => {
    setFormData(prev => {
      const current = (prev[field] as string[]) || [];
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return { ...prev, [field]: updated };
    });
  };

  const subcities = [
    'Bole', 'Yeka', 'Kirkos', 'Arada', 'Gulele', 
    'Lideta', 'Kolfe Keranio', 'Nifas Silk Lafto', 'Akaki Kality', 'Lemi Kura'
  ];

  const gradeLevels = [
    'KG', 'KG2', 'KG3', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 
    'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 
    'Grade 11', 'Grade 12', 'University/College Student'
  ];

  const programs = [
    'National School', 'International School', 'Special Need', 
    'Training', 'Language Skill', 'Computer Skill', 'Art&Craft', 'Exam Preparation'
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const hourlyTiers = [
    '1 hour per day', '1:30 hour per day', '2 hour per day', '3 hour per day', '3+ hour per day'
  ];

  const planCommitments = ['1-3 Months', '1-6 Months', '1 year'];

  const i18nParent = {
    adminApprovalAlert: language === 'am'
      ? 'ለዳሽቦርድ መግቢያ የአስተዳደር ማረጋገጫ ያስፈልጋል'
      : language === 'om'
      ? 'Seensa Daashboordiif Mirkaneessa Bulchiinsaaetu Barbaachisa'
      : 'Administrative Approval Required for Dashboard Access',
    postSubmissionTitle: language === 'am'
      ? 'ከምዝገባ በኋላ የሚከተል ሂደት'
      : language === 'om'
      ? 'Adeemsa Galmee Boodaa'
      : 'Post-Submission Protocol',
    postSubmissionBody: language === 'am'
      ? 'ምዝገባዎን ሲያጠናቅቁ ከአዳር አስተዳደር ድጋፍ (@adortutors) ጋር በቴሌግራም በመገናኘት ማረጋገጫዎን ያጠናቅቃሉ።'
      : language === 'om'
      ? 'Galmee keessan erga xumurtanii booda deeggarsa bulchiinsa Ador (@adortutors) Telegram irratti qunnamuun mirkaneessa xumurtu.'
      : 'Upon submitting, connect with Ador Tutorial Center support on Telegram (@adortutors) to finalize verification and unlock your dashboard.',
    landmarkLabel: language === 'am'
      ? 'ልዩ ምልክት / ታዋቂ ቦታ'
      : language === 'om'
      ? 'Mallattoo Addaa /Iddoo Beekamaa'
      : 'Specific Landmark / Reference Point',
    passwordSecTitle: language === 'am'
      ? 'የይለፍ ቃል እና የመለያ ደህንነት'
      : language === 'om'
      ? 'Jecha Darbii & Nageenya Herregaa'
      : `${authTr.passwordFieldLabel} & Account Security`,
  };

  return (
    <div 
      className="fixed inset-0 z-50 min-h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-contain bg-[#004AAD]/80 backdrop-blur-xs flex items-start sm:items-center justify-center p-2 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-2xl max-h-[94dvh] sm:max-h-[92dvh] h-fit flex flex-col bg-white rounded-2xl shadow-2xl border-2 border-[#004AAD] overflow-hidden mt-1 sm:my-auto text-[#004AAD] transition-colors">
        
        {/* Header - Strictly #004AAD Brand Blue and White with Vertically Stacked Logo & Far Top-Right Snapped 'X' */}
        <div className="bg-[#004AAD] text-white px-4 sm:px-5 py-3 relative shrink-0 border-b-2 border-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Parent Registration modal"
            className="monthly-report-exit-btn absolute top-3 right-3 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="flex flex-col items-center justify-center text-center gap-1.5 mb-2">
            <AdorLogo variant="badge" textColor="text-[#004AAD]" />
            <div>
              <span className="ador-white-pill inline-block px-2.5 py-0.5 rounded-full bg-white text-[#004AAD] text-[10px] font-black uppercase tracking-wider mb-1">
                {reg.parentModalBadge} • {reg.stepLabel} {currentStep} {reg.ofLabel} {totalSteps}
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight leading-tight text-white">
                {reg.parentModalTitle}
              </h2>
              <p className="text-[11px] text-white leading-snug">
                {reg.parentModalSubtitle}
              </p>
            </div>
          </div>

          {/* Progress Bar & Step Selector */}
          <div className="w-full bg-[#004AAD] h-1.5 rounded-full mt-2 overflow-hidden text-white">
            <div 
              className="bg-white h-full transition-all duration-300 rounded-full text-[#004AAD]"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-4 gap-1.5 mt-2">
            {[1, 2, 3, 4].map((stepNum) => (
              <button
                key={stepNum}
                type="button"
                onClick={() => {
                  if (stepNum < currentStep) {
                    setErrorMsg('');
                    setCurrentStep(stepNum);
                  } else if (stepNum === currentStep + 1) {
                    handleNext();
                  }
                }}
                className={`py-1 px-2 rounded-lg text-[11px] font-bold transition-all text-center cursor-pointer border ${
                  currentStep === stepNum
                    ? 'bg-white text-[#004AAD] border-[#004AAD] shadow-xs font-black'
                    : 'bg-[#004AAD] text-white border-white hover:bg-white hover:text-[#004AAD]'
                }`}
              >
                {reg.stepLabel} {stepNum}
              </button>
            ))}
          </div>
        </div>

        {/* Form Body */}
        <div ref={formScrollRef} className="app-modal-body p-4 sm:p-5 pb-10 sm:pb-6 custom-scrollbar bg-white text-[#004AAD]">
          {errorMsg && (
            <div className="mb-3 p-3 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] font-bold text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-[#004AAD]" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isSuccess ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#004AAD] text-white flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#004AAD]">
                {reg.parentSuccessTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#004AAD] max-w-md mx-auto leading-relaxed">
                {reg.parentSuccessDesc}
              </p>
              <div className="p-4 rounded-xl bg-white border-2 border-[#004AAD] text-xs text-[#004AAD] max-w-md mx-auto text-left space-y-1.5">
                <p><strong>Primary Phone:</strong> {formData.phoneNumber1}</p>
                <p><strong>Grade Level:</strong> {formData.studentGradeLevel?.join(', ')}</p>
                <p><strong>Subjects:</strong> {formData.requestedSubjects}</p>
                <p><strong>Telegram:</strong> {formData.telegramUsername || 'Provided via Phone'}</p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildTelegramCoordinatorUrl({ role: 'parent', fullName: formData.parentFullName || '' })}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Connect with Admin Support: @adortutors</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] font-bold text-xs hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                >
                  {reg.closeBtn}
                </button>
              </div>
            </div>
          ) : (
            <form 
              onSubmit={(e) => e.preventDefault()}
              toolname="request_tutor"
              tooldescription="Submit parent and student intake application for 1-on-1 private tutoring across Ethiopia."
              data-webmcp="request_tutor"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
                  e.preventDefault();
                }
              }}
            >
              
              {/* STEP 1: Student & Parent Profile (Requests 1-5) */}
              {currentStep === 1 && (
                <div className="space-y-3 text-[#004AAD]">
                  <div className="border-b-2 border-[#004AAD] pb-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <User className="w-4 h-4 text-[#004AAD]" />
                      <span>{reg.parentStep1Title}</span>
                    </h4>
                    <p className="text-[11px] text-[#004AAD] font-semibold">{reg.parentStep1Desc}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        {reg.parentStudentNameLabel} <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.studentFullName || ''}
                        onChange={e => setFormData({ ...formData, studentFullName: e.target.value })}
                        placeholder={reg.parentStudentNamePlaceholder}
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        {reg.parentGuardianNameLabel} <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.parentFullName || ''}
                        onChange={e => {
                          setFormData({ ...formData, parentFullName: e.target.value });
                          if (fieldErrors.parentFullName) setFieldErrors(prev => ({ ...prev, parentFullName: undefined }));
                        }}
                        placeholder={reg.parentGuardianNamePlaceholder}
                        className={`w-full px-3 py-1.5 text-xs rounded-xl border text-[#004AAD] ${
                          fieldErrors.parentFullName 
                            ? 'border-[#004AAD] ring-2 ring-[#004AAD]' 
                            : 'border-[#004AAD]'
                        } focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                      />
                      {fieldErrors.parentFullName && (
                        <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.parentFullName}</p>
                      )}
                    </div>
                  </div>

                  {/* Optional Parent Profile Picture */}
                  <div className="p-2.5 rounded-xl border border-[#004AAD] bg-white flex items-center justify-between gap-3 text-[#004AAD]">
                    <div className="flex items-center gap-3">
                      {formData.profilePictureUrl ? (
                        <img
                          src={formData.profilePictureUrl}
                          alt="Parent Profile Preview"
                          className="w-10 h-10 rounded-xl object-cover border-2 border-[#004AAD] shadow-xs"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl border border-dashed border-[#004AAD] flex items-center justify-center text-[#004AAD] shrink-0">
                          <Camera className="w-5 h-5 text-[#004AAD]" />
                        </div>
                      )}
                      <div>
                        <span className="text-xs font-bold text-[#004AAD] block">Parent Profile Photo (Optional)</span>
                        <span className="text-[10px] text-[#004AAD]">Used on Parent Dashboard and Administrative record</span>
                      </div>
                    </div>
                    <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-xs shrink-0 transition">
                      <span>{formData.profilePictureUrl ? 'Change' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            compressFileToDataUrl(e.target.files[0], 500, 500, 0.8).then((url) => {
                              setFormData(prev => ({ ...prev, profilePictureUrl: url, avatarUrl: url }));
                            });
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="flex items-center min-h-[20px] text-xs font-bold text-[#004AAD] mb-1 leading-tight">
                        <span>{reg.parentEmailLabel}</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={e => {
                          setFormData({ ...formData, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: undefined }));
                        }}
                        placeholder={reg.parentEmailPlaceholder || 'e.g. parent@gmail.com'}
                        className={`w-full h-10 px-3 py-2 text-xs rounded-xl border text-[#004AAD] ${
                          fieldErrors.email 
                            ? 'border-[#004AAD] ring-2 ring-[#004AAD]' 
                            : 'border-[#004AAD]'
                        } focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                      />
                      {fieldErrors.email && (
                        <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                      <div className="flex flex-col">
                        <label className="flex items-center justify-between min-h-[20px] text-xs font-bold text-[#004AAD] mb-1 leading-tight">
                          <span className="truncate">{reg.parentPhone1Label} <span className="text-[#004AAD]">*</span></span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phoneNumber1 || ''}
                          onBlur={() => handlePhoneBlur('phoneNumber1')}
                          onChange={e => {
                            setFormData({ ...formData, phoneNumber1: e.target.value });
                            if (fieldErrors.phoneNumber1) setFieldErrors(prev => ({ ...prev, phoneNumber1: undefined }));
                          }}
                          placeholder={reg.parentPhone1Placeholder || '0911XXXXXX'}
                          className={`w-full h-10 px-3 py-2 text-xs rounded-xl border text-[#004AAD] ${
                            fieldErrors.phoneNumber1 
                              ? 'border-[#004AAD] ring-2 ring-[#004AAD]' 
                              : 'border-[#004AAD]'
                          } focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                        />
                        {fieldErrors.phoneNumber1 && (
                          <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.phoneNumber1}</p>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <label className="flex items-center justify-between min-h-[20px] text-xs font-bold text-[#004AAD] mb-1 leading-tight">
                          <span className="truncate">{reg.parentPhone2Label} (Optional)</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phoneNumber2 || ''}
                          onBlur={() => handlePhoneBlur('phoneNumber2')}
                          onChange={e => {
                            setFormData({ ...formData, phoneNumber2: e.target.value });
                            if (fieldErrors.phoneNumber2) setFieldErrors(prev => ({ ...prev, phoneNumber2: undefined }));
                          }}
                          placeholder={reg.parentPhone2Placeholder || '0922XXXXXX'}
                          className={`w-full h-10 px-3 py-2 text-xs rounded-xl border text-[#004AAD] ${
                            fieldErrors.phoneNumber2 
                              ? 'border-[#004AAD] ring-2 ring-[#004AAD]' 
                              : 'border-[#004AAD]'
                          } focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                        />
                        {fieldErrors.phoneNumber2 && (
                          <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.phoneNumber2}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Password & Security Credentials for later Sign In */}
                  <div className="p-3 rounded-xl bg-white border-2 border-[#004AAD] space-y-2.5 text-[#004AAD]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#004AAD]">
                      <Lock className="w-3.5 h-3.5 text-[#004AAD]" />
                      <span>{i18nParent.passwordSecTitle} <span className="text-[#004AAD]">*</span></span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <PasswordValidatorField
                          value={formData.password || ''}
                          onChange={val => {
                            setFormData(prev => ({ ...prev, password: val }));
                          }}
                          onSuggestPassword={strong => {
                            setFormData(prev => ({ ...prev, password: strong, confirmPassword: strong }));
                            setShowConfirmPassword(true);
                          }}
                          label={authTr.passwordFieldLabel + " *"}
                          placeholder={authTr.newPasswordPlaceholder}
                          id="parent-reg-password"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-bold text-[#004AAD]">
                            {authTr.confirmPasswordFieldLabel} <span className="text-[#004AAD]">*</span>
                          </label>
                          {formData.confirmPassword && (
                            <span className="text-[10px] font-bold text-[#004AAD]">
                              {formData.password === formData.confirmPassword ? authTr.passwordMatchSuccess : authTr.passwordMismatchError}
                            </span>
                          )}
                        </div>

                        <div className="relative">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            value={formData.confirmPassword || ''}
                            onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                            placeholder={authTr.confirmPasswordPlaceholder}
                            maxLength={24}
                            className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] pr-10 focus:outline-none focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD] font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#004AAD]"
                            tabIndex={-1}
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>

                        <p className="text-[10px] text-[#004AAD]">
                          Remember this password to track your child's tutoring sessions and payments.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Location & Communication Timing (Requests 6-11) */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="border-b-2 border-[#004AAD] pb-3 mb-2">
                    <h4 className="text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#004AAD]" />
                      <span>{reg.parentStep2Title}</span>
                    </h4>
                    <p className="text-xs text-[#004AAD]">{reg.parentStep2Desc}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {reg.parentTelegramLabel}
                    </label>
                    <input
                      type="text"
                      value={formData.telegramUsername || ''}
                      onChange={e => {
                        setFormData({ ...formData, telegramUsername: e.target.value });
                        if (fieldErrors.telegramUsername) setFieldErrors(prev => ({ ...prev, telegramUsername: undefined }));
                      }}
                      placeholder={reg.parentTelegramPlaceholder || '@yourusername'}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                    />
                    {fieldErrors.telegramUsername && (
                      <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.telegramUsername}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      {reg.parentCommTimeLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {[
                        'Morning 2:00-6:00Local Time',
                        'Noon 6:00-8:00Local Time',
                        'Afternoon 8:00-11:00Local Time',
                        'Evening 11:30-1:00Local Time',
                        'Night 1:00-2:30Local Time',
                        'Only Working hours',
                      ].map(opt => {
                        const active = formData.availableCommunicationTime?.includes(opt) || false;
                        return (
                          <label key={opt} className={`flex items-center gap-2 p-2 rounded-lg border-2 cursor-pointer transition-colors ${active ? 'bg-[#004AAD] text-white border-white font-bold' : 'bg-white text-[#004AAD] border-[#004AAD]'}`}>
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggleArrayItem('availableCommunicationTime', opt)}
                              className="rounded accent-[#004AAD]"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      {reg.parentCommMethodLabel}
                    </label>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {[
                        'Voice Mail(Direct Calling)',
                        'Online(Text Or Voice)Telegram, WhatsApp, Email',
                        'SMS(Text)',
                      ].map(m => {
                        const active = formData.communicationMethod?.includes(m) || false;
                        return (
                          <label key={m} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 cursor-pointer transition-colors ${active ? 'bg-[#004AAD] text-white border-white font-bold' : 'bg-white text-[#004AAD] border-[#004AAD]'}`}>
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggleArrayItem('communicationMethod', m)}
                              className="rounded accent-[#004AAD]"
                            />
                            <span>{m}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Explicit Delivery Mode Selection */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-2.5 text-[#004AAD]">
                    <label className="block text-xs font-bold text-[#004AAD]">
                      {language === 'am' ? 'የትምህርት አሰጣጥ ዘዴ (Delivery Mode)' : 'Delivery Mode'} <span className="text-[#004AAD]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {getLocalizedDeliveryModeOptions(language).map(mode => {
                        const fullModeStr = `${mode.label}: ${mode.desc}`;
                        const active = (formData.deliveryMode || '').includes(mode.id) || (formData.deliveryMode || '') === fullModeStr;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, deliveryMode: fullModeStr })}
                            className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                              active
                                ? 'bg-[#004AAD] text-white border-[#004AAD] shadow-xs'
                                : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD]/10'
                            }`}
                          >
                            <div>
                              <div className="font-black">{mode.label}</div>
                              <div className="text-[10px] opacity-90">{mode.desc}</div>
                            </div>
                            <span>{active ? '✓' : '+'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ADAPTIVE ETHIOPIAN LOCATION: Pure White Card with #004AAD Borders & Pills */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-3 text-[#004AAD]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#004AAD] mb-1">
                          {reg.parentCityLabel} <span className="text-[#004AAD]">*</span>
                        </label>
                        <select
                          value={formData.city || 'Addis Ababa'}
                          onChange={e => handleCityChange(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold bg-white text-[#004AAD]"
                        >
                          {ETHIOPIAN_CITIES.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                          <option value="Other">Other (Specify City)</option>
                        </select>
                        {formData.city === 'Other' && (
                          <input
                            type="text"
                            required
                            value={formData.customCity || ''}
                            onChange={e => setFormData({ ...formData, customCity: e.target.value })}
                            placeholder="Type specific city name *"
                            className="w-full mt-2 px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
                          />
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#004AAD] mb-1">
                          {reg.parentSubcityLabel} <span className="text-[#004AAD]">*</span>
                        </label>
                        <select
                          value={formData.subcity || availableSubcities[0] || 'Bole'}
                          onChange={e => handleSubcityChange(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold bg-white text-[#004AAD]"
                        >
                          {availableSubcities.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {formData.subcity === 'Other' && (
                          <input
                            type="text"
                            required
                            value={formData.customSubcity || ''}
                            onChange={e => setFormData({ ...formData, customSubcity: e.target.value })}
                            placeholder="Type specific sub-city / district *"
                            className="w-full mt-2 px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#004AAD] mb-1">
                          {reg.parentAreaLabel} <span className="text-[#004AAD]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.specificArea || ''}
                          onChange={e => setFormData({ ...formData, specificArea: e.target.value })}
                          placeholder={`e.g. ${suggestedAreas.slice(0, 2).join(', ')}`}
                          className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD] font-semibold"
                        />
                        {suggestedAreas.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {suggestedAreas.slice(0, 3).map(area => (
                              <button
                                key={area}
                                type="button"
                                onClick={() => setFormData({ ...formData, specificArea: area })}
                                className="px-2 py-0.5 rounded-lg bg-white border border-[#004AAD] text-[#004AAD] text-[10px] font-bold hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                              >
                                + {area}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#004AAD] mb-1">
                          {i18nParent.landmarkLabel}
                        </label>
                        <input
                          type="text"
                          value={formData.landmark || ''}
                          onChange={e => setFormData({ ...formData, landmark: e.target.value })}
                          placeholder={`e.g. Near ${suggestedLandmarks[0] || 'Main Junction'}`}
                          className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] bg-white text-[#004AAD] font-semibold"
                        />
                        {suggestedLandmarks.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {suggestedLandmarks.slice(0, 2).map(lm => (
                              <button
                                key={lm}
                                type="button"
                                onClick={() => setFormData({ ...formData, landmark: lm })}
                                className="px-2 py-0.5 rounded-lg bg-white border border-[#004AAD] text-[#004AAD] text-[10px] font-bold hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                              >
                                + {lm}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Academic Requirements & Schedule (Requests 12-18) */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="border-b-2 border-[#004AAD] pb-3 mb-2">
                    <h4 className="text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#004AAD]" />
                      <span>{reg.parentStep3Title}</span>
                    </h4>
                    <p className="text-xs text-[#004AAD]">{reg.parentStep3Desc}</p>
                  </div>

                  {/* 8 Exact Amharic Categories and Sub-items */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-4">
                    <div>
                      <label className="block text-xs font-black text-[#004AAD] uppercase tracking-wider mb-1">
                        የአገልግሎት ዘርፎችና ንዑስ ክፍሎች (Services & Categories) <span className="text-[#004AAD]">*</span>
                      </label>
                      <p className="text-[11px] text-[#004AAD] font-semibold mb-3">
                        እባክዎ የሚፈልጉትን ምድብና ንዑስ ክፍሎች ይምረጡ (Select required categories and sub-items):
                      </p>
                    </div>

                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                      {MULTILINGUAL_SERVICES.map((cat, catIdx) => {
                        const catTitle = cat.title[language] || cat.title.en;
                        return (
                          <div key={cat.id} className="p-3 rounded-xl border-2 border-[#004AAD] bg-white space-y-2">
                            <h5 className="text-xs font-black text-[#004AAD] border-b border-[#004AAD]/20 pb-1.5">
                              {catTitle}
                            </h5>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {cat.subItems.map((sub, subIdx) => {
                                const subLabel = sub.label[language] || sub.label.en;
                                const active = formData.tutorProgramSubscription?.includes(sub.canonicalAmharic) || formData.tutorProgramSubscription?.includes(subLabel) || false;
                                const isNatCurr = sub.id === 'nat_curr';
                                const isIntlCurr = sub.id === 'intl_curr';
                                const isNatExam = sub.id === 'nat_exam';
                                const isCheckPoint = sub.id === 'intl_checkpoint';
                                const isSpecialNeeds = sub.id === 'special_needs' || catIdx === 4;

                                return (
                                  <div key={sub.id} className="space-y-2 w-full">
                                    <button
                                      type="button"
                                      onClick={() => toggleArrayItem('tutorProgramSubscription', sub.canonicalAmharic)}
                                      className={`px-2.5 py-1.5 rounded-lg border-2 text-[11px] font-bold transition-colors cursor-pointer text-left active:opacity-75 ${
                                        active
                                          ? 'bg-[#004AAD] text-white border-[#004AAD]'
                                          : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                                      }`}
                                    >
                                      {active ? '✓ ' : '+ '}{subLabel}
                                    </button>

                                  {active && isNatCurr && (
                                    <div className="p-2.5 rounded-lg bg-white border-2 border-[#004AAD] space-y-1 mt-1.5">
                                      <label className="block text-[11px] font-bold text-[#004AAD]">
                                        Specify exact Ethiopian Grade/Level (መደበኛ የክፍል ደረጃ):
                                      </label>
                                      <select
                                        value={formData.nationalCurriculumGrade || 'Grade 8'}
                                        onChange={(e) => setFormData(prev => ({ ...prev, nationalCurriculumGrade: e.target.value }))}
                                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                      >
                                        {['KG 1', 'KG 2', 'KG 3', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'University'].map(g => (
                                          <option key={g} value={g}>{g}</option>
                                        ))}
                                      </select>
                                    </div>
                                  )}

                                  {active && isIntlCurr && (
                                    <div className="p-2.5 rounded-lg bg-white border-2 border-[#004AAD] space-y-2 mt-1.5">
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                                          Select International Curriculum (ዓለም አቀፍ ካሪኩለም):
                                        </label>
                                        <select
                                          value={formData.intlCurriculumName || 'British / Cambridge International'}
                                          onChange={(e) => setFormData(prev => ({ ...prev, intlCurriculumName: e.target.value }))}
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                        >
                                          {ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.map(c => (
                                            <option key={c.id} value={c.name}>{c.name}</option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                                          Write exact grade / year level (ትክክለኛ ክፍል ወይም የዓመት ደረጃ ይፃፉ):
                                        </label>
                                        <input
                                          type="text"
                                          value={formData.intlCurriculumGradeText || ''}
                                          onChange={(e) => setFormData(prev => ({ ...prev, intlCurriculumGradeText: e.target.value }))}
                                          placeholder="Write exact grade / year level..."
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  )}

                                  {active && isNatExam && (
                                    <div className="p-2.5 rounded-lg bg-white border-2 border-[#004AAD] space-y-1 mt-1.5">
                                      <label className="block text-[11px] font-bold text-[#004AAD]">
                                        Select Exam Grade (የፈተና ክፍል):
                                      </label>
                                      <div className="flex gap-2">
                                        {['Grade 6', 'Grade 8', 'Grade 12'].map(eg => (
                                          <button
                                            key={eg}
                                            type="button"
                                            onClick={() => setFormData(prev => ({ ...prev, nationalExamGrade: eg }))}
                                            className={`px-3 py-1 rounded-md text-xs font-bold border ${(formData.nationalExamGrade || 'Grade 8') === eg ? 'bg-[#004AAD] text-white border-[#004AAD]' : 'bg-white text-[#004AAD] border-[#004AAD]'}`}
                                          >
                                            {eg}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {active && isCheckPoint && (
                                    <div className="p-2.5 rounded-lg bg-white border-2 border-[#004AAD] space-y-2 mt-1.5">
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                                          Select International Curriculum (ለቼክፖይንት ካሪኩለም):
                                        </label>
                                        <select
                                          value={formData.checkpointIntlName || 'British / Cambridge International'}
                                          onChange={(e) => setFormData(prev => ({ ...prev, checkpointIntlName: e.target.value }))}
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                        >
                                          {ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.map(c => (
                                            <option key={c.id} value={c.name}>{c.name}</option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                                          Write exact grade / check-point level (የፈተና ደረጃ ይፃፉ):
                                        </label>
                                        <input
                                          type="text"
                                          value={formData.checkpointGradeText || ''}
                                          onChange={(e) => setFormData(prev => ({ ...prev, checkpointGradeText: e.target.value }))}
                                          placeholder="Write exact grade / year level..."
                                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  )}
                                   {active && isSpecialNeeds && (
                                     <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-3 mt-2">
                                       <label className="block text-xs font-black text-[#004AAD]">
                                         {getLocalizedSpecialNeedsPrompt(language)}
                                       </label>
                                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                         {SPECIAL_NEEDS_OPTIONS.map((opt) => {
                                           const isOptSelected = formData.specialNeedsTypes?.includes(opt.id) || false;
                                           const optLabel = getLocalizedSpecialNeedsOption(opt.id, language);
                                           return (
                                             <button
                                               key={opt.id}
                                               type="button"
                                               onClick={() => {
                                                 const current = formData.specialNeedsTypes || [];
                                                 const next = current.includes(opt.id)
                                                   ? current.filter(x => x !== opt.id)
                                                   : [...current, opt.id];
                                                 setFormData(prev => ({ ...prev, specialNeedsTypes: next }));
                                               }}
                                               className={`p-2.5 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                                                 isOptSelected
                                                   ? 'bg-[#004AAD] text-white border-[#004AAD] shadow-xs'
                                                   : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD]/10'
                                               }`}
                                             >
                                               <span>{optLabel}</span>
                                               <span className="font-black text-sm">{isOptSelected ? '✓' : '+'}</span>
                                             </button>
                                           );
                                         })}
                                       </div>

                                       {formData.specialNeedsTypes?.some(t => t.includes('Other')) && (
                                         <div className="pt-2">
                                           <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                                             {getLocalizedCustomPlaceholder(language)}
                                           </label>
                                           <input
                                             type="text"
                                             value={formData.specialNeedsCustomText || ''}
                                             onChange={(e) => setFormData(prev => ({ ...prev, specialNeedsCustomText: e.target.value }))}
                                             placeholder={getLocalizedCustomPlaceholder(language)}
                                             className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                           />
                                         </div>
                                       )}
                                     </div>
                                   )}

                                   {active && (sub.id === 'lang_other' || sub.canonicalAmharic === 'በተጨማሪም ሌሎች') && (
                                     <div className="p-3 rounded-xl bg-white border-2 border-[#004AAD] space-y-2 mt-2">
                                       <label className="block text-xs font-black text-[#004AAD]">
                                         {language === 'am' ? 'ሌላ ቋንቋ (እባክዎ ይግለጹ - Other / Please specify):' : 'Other Language (Please specify):'}
                                       </label>
                                       <input
                                         type="text"
                                         value={formData.customLanguageText || ''}
                                         onChange={(e) => setFormData(prev => ({ ...prev, customLanguageText: e.target.value }))}
                                         placeholder={language === 'am' ? 'ለምሳሌ፡ ስፓንኛ፣ ፖርቱጋልኛ፣ ጃፓንኛ...' : 'e.g. Spanish, Portuguese, Japanese...'}
                                         className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                                       />
                                     </div>
                                   )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })}
                    </div>

                    {/* Other Service Not Listed (Please specify) */}
                    <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-2 mt-3">
                      <label className="block text-xs font-black text-[#004AAD]">
                        Other Service Not Listed (Please specify - ሌላ ያልተዘረዘረ አገልግሎት ካለ እባክዎ ይግለጹ):
                      </label>
                      <input
                        type="text"
                        value={formData.customUnlistedServiceText || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, customUnlistedServiceText: e.target.value }))}
                        placeholder="Describe any unlisted service, coaching, or specialized academic requirement..."
                        className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {reg.parentSchoolLabel} <span className="text-[#004AAD]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentCurrentSchool || ''}
                      onChange={e => setFormData({ ...formData, studentCurrentSchool: e.target.value })}
                      placeholder={reg.parentSchoolPlaceholder}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                    />
                  </div>

                  {/* Dynamic National and International Curriculum + Grade/Year Level Selector */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-3">
                    <div>
                      <label className="block text-xs font-black text-[#004AAD] uppercase tracking-wider mb-1.5">
                        የትምህርት ካሪኩለም ዓይነት (Curriculum Track)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCurriculumType('national');
                            setFormData(prev => ({
                              ...prev,
                              studentGradeLevel: ['Grade 8 (Regional / Ministry Exam Prep)']
                            }));
                          }}
                          className={`p-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                            curriculumType === 'national'
                              ? 'bg-[#004AAD] text-white border-[#004AAD] font-black shadow-xs'
                              : 'bg-white text-[#004AAD] border-[#004AAD] font-bold hover:bg-[#004AAD] hover:text-white'
                          }`}
                        >
                          <span className="block text-xs font-black">1. መደበኛ ካሪኩለም (National Curriculum)</span>
                          <span className="block text-[10px] mt-0.5 opacity-90">ኢትዮጵያዊ የትምህርት ስርዓት እና የሀገር አቀፍ ፈተናዎች</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setCurriculumType('international');
                            const firstCur = ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST[0];
                            setSelectedIntlId(firstCur.id);
                            setFormData(prev => ({
                              ...prev,
                              studentGradeLevel: [firstCur.grades[0]]
                            }));
                          }}
                          className={`p-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                            curriculumType === 'international'
                              ? 'bg-[#004AAD] text-white border-[#004AAD] font-black shadow-xs'
                              : 'bg-white text-[#004AAD] border-[#004AAD] font-bold hover:bg-[#004AAD] hover:text-white'
                          }`}
                        >
                          <span className="block text-xs font-black">2. ኢንተርናሽናል ካሪኩለም (International Curriculum / Check-point)</span>
                          <span className="block text-[10px] mt-0.5 opacity-90">ብሪቲሽ፣ አሜሪካን፣ አይቢ እና ዓለም አቀፍ መርሃ ግብሮች</span>
                        </button>
                      </div>
                    </div>

                    {curriculumType === 'national' ? (
                      <div className="space-y-2.5 pt-2 border-t border-[#004AAD]">
                        <label className="block text-xs font-black text-[#004AAD]">
                          የኢትዮጵያ መደበኛ የክፍል ደረጃዎች (Ethiopian National Grades &amp; Exam Prep):
                        </label>
                        <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2 border-2 border-[#004AAD] rounded-xl bg-white">
                          {ParentCurrOpts.NATIONAL_CURRICULUM_GRADES.map(grade => {
                            const active = formData.studentGradeLevel?.includes(grade) || false;
                            return (
                              <button
                                key={grade}
                                type="button"
                                onClick={() => toggleArrayItem('studentGradeLevel', grade)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                                  active
                                    ? 'bg-[#004AAD] text-white border-white shadow-xs'
                                    : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                                }`}
                              >
                                {active ? '✓ ' : '+ '}{grade}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 pt-2 border-t border-[#004AAD]">
                        <div>
                          <label className="block text-xs font-black text-[#004AAD] mb-1.5">
                            ዓለም አቀፍ የካሪኩለም ማዕቀፍ ይምረጡ (Select International Curriculum):
                          </label>
                          <select
                            value={selectedIntlId}
                            onChange={(e) => {
                              const nextId = e.target.value;
                              setSelectedIntlId(nextId);
                              const found = ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.find(c => c.id === nextId);
                              if (found && found.grades.length > 0) {
                                setFormData(prev => ({
                                  ...prev,
                                  studentGradeLevel: [found.grades[0]]
                                }));
                              }
                            }}
                            className="w-full px-3 py-2 text-xs font-black rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:outline-none"
                          >
                            {ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.map(curr => (
                              <option key={curr.id} value={curr.id}>
                                {curr.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {(() => {
                          const activeCurr = ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST.find(c => c.id === selectedIntlId) || ParentCurrOpts.INTERNATIONAL_CURRICULA_LIST[0];
                          return (
                            <div className="space-y-1.5">
                              <label className="block text-[11px] font-black text-[#004AAD]">
                                የ{activeCurr.name} የክፍል/ዓመት ደረጃዎች (Grades &amp; Year Levels):
                              </label>
                              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2 border-2 border-[#004AAD] rounded-xl bg-white">
                                {activeCurr.grades.map(gLevel => {
                                  const active = formData.studentGradeLevel?.includes(gLevel) || false;
                                  return (
                                    <button
                                      key={gLevel}
                                      type="button"
                                      onClick={() => toggleArrayItem('studentGradeLevel', gLevel)}
                                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                                        active
                                          ? 'bg-[#004AAD] text-white border-white shadow-xs'
                                          : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                                      }`}
                                    >
                                      {active ? '✓ ' : '+ '}{gLevel}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>




                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                        {reg.parentDaysLabel}
                      </label>
                      <div className="flex flex-wrap gap-1 text-xs">
                        {daysOfWeek.map(d => (
                          <button
                            type="button"
                            key={d}
                            onClick={() => toggleArrayItem('tutorDaysPerWeek', d)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                              formData.tutorDaysPerWeek?.includes(d)
                                ? 'bg-[#004AAD] text-white border-white'
                                : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                            }`}
                          >
                            {(d || '').slice(0, 3)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                        {reg.parentTimeBlockLabel}
                      </label>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {['Morning', 'Afternoon', 'Evening', 'Other'].map(blk => (
                          <button
                            type="button"
                            key={blk}
                            onClick={() => toggleArrayItem('tutorPreferredTimeBlock', blk)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                              formData.tutorPreferredTimeBlock?.includes(blk)
                                ? 'bg-[#004AAD] text-white border-white'
                                : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                            }`}
                          >
                            {blk}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      {reg.parentDailyDurationLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {hourlyTiers.map(tier => {
                        const active = formData.hourlySubscriptionTier === tier;
                        return (
                          <label key={tier} className={`flex items-center gap-2 p-2 rounded-lg border-2 cursor-pointer transition-colors ${active ? 'bg-[#004AAD] text-white border-white font-bold' : 'bg-white text-[#004AAD] border-[#004AAD]'}`}>
                            <input
                              type="radio"
                              name="hourlyTier"
                              checked={active}
                              onChange={() => setFormData({ ...formData, hourlySubscriptionTier: tier })}
                              className="accent-[#004AAD]"
                            />
                            <span>{tier}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Subscription Term, Verification & Notes (Request 19) */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="border-b-2 border-[#004AAD] pb-3 mb-2">
                    <h4 className="text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#004AAD]" />
                      <span>{reg.parentStep4Title}</span>
                    </h4>
                    <p className="text-xs text-[#004AAD]">{reg.parentStep4Desc}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      {reg.parentPlanCommitmentLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {planCommitments.map(plan => (
                        <label key={plan} className={`p-3 rounded-xl border-2 text-center cursor-pointer transition-all ${
                          formData.yearlyPlanCommitment === plan
                            ? 'border-white bg-[#004AAD] text-white font-black shadow-xs'
                            : 'border-[#004AAD] bg-white text-[#004AAD] font-bold hover:bg-[#004AAD] hover:text-white'
                        }`}>
                          <input
                            type="radio"
                            name="yearlyPlan"
                            className="sr-only"
                            checked={formData.yearlyPlanCommitment === plan}
                            onChange={() => setFormData({ ...formData, yearlyPlanCommitment: plan })}
                          />
                          <span>{plan}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      {reg.parentNotesLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={formData.additionalNotes || ''}
                      onChange={e => setFormData({ ...formData, additionalNotes: e.target.value })}
                      placeholder={reg.parentNotesPlaceholder}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                    />
                  </div>

                  {/* Post-Submission Protocol & Administrative Approval Notice — Pure White with #004AAD */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] text-xs text-[#004AAD] space-y-1.5">
                    <p className="font-black flex items-center gap-1.5 text-[#004AAD]">
                      <CheckCircle2 className="w-4 h-4 text-[#004AAD] shrink-0" />
                      <span>{i18nParent.postSubmissionTitle} — {i18nParent.adminApprovalAlert}</span>
                    </p>
                    <p className="text-[11px] leading-relaxed text-[#004AAD] font-medium">
                      {i18nParent.postSubmissionBody}
                    </p>
                  </div>

                  {/* Ador Tutorial Center Contact Information */}
                  <div className="p-4 rounded-2xl bg-white border-2 border-[#004AAD] text-xs text-[#004AAD] space-y-2">
                    <p className="font-black text-[#004AAD] text-sm">Ador Tutorial Center Contact Information</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <a href="tel:+251912629431" className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#004AAD] hover:bg-[#004AAD] hover:text-white transition-colors font-bold text-xs">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>Call Hotline: +251 912 629 431</span>
                      </a>
                      <a href="tel:+251961173718" className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#004AAD] hover:bg-[#004AAD] hover:text-white transition-colors font-bold text-xs">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>Call Direct: +251 961 173 718</span>
                      </a>
                    </div>
                    <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                      <span className="font-medium text-[#004AAD]">Email: info@adortutorial.com</span>
                      <a href="https://t.me/adortutors" target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#004AAD]">
                        Telegram: @adortutors
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Single Source of Truth Step Navigation Controls at Natural Bottom of Active Step */}
              {errorMsg && (
                <div className="mt-4 p-3 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] font-bold text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#004AAD]" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <div className="mt-4 pt-4 border-t-2 border-[#004AAD] flex items-center justify-between gap-3">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border-2 border-[#004AAD] bg-white hover:bg-[#004AAD] hover:text-white text-[#004AAD] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors active:opacity-75"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>{reg.backBtn}</span>
                  </button>
                )}

                {currentStep < totalSteps ? (
                  <button
                    key={`parent-btn-next-step-${currentStep}`}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNext();
                    }}
                    className={`${currentStep === 1 ? 'w-full sm:w-auto sm:ml-auto' : 'ml-auto'} min-h-[44px] px-6 py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors active:opacity-75`}
                  >
                    <span>
                      {language === 'en'
                        ? `Continue to Step ${currentStep + 1}`
                        : `${reg.nextStepBtn} (${currentStep + 1}/${totalSteps})`}
                    </span>
                  </button>
                ) : (
                  <button
                    key="parent-btn-submit-step4"
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSubmit(e);
                    }}
                    disabled={isSubmitting}
                    className="ml-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md disabled:opacity-50 cursor-pointer transition-colors active:opacity-75"
                  >
                    {isSubmitting ? (
                      <span>{reg.submittingText}</span>
                    ) : (
                      <>
                        <span>{reg.submitRegistrationBtn}</span>
                        <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
