import React, { useState, useMemo, useRef, useEffect } from 'react';
import { TutorRegistration21, SupportedLanguage } from '../types';
import { TranslationDictionary } from '../data/translations';
import { getRegistrationTranslations } from '../data/registrationTranslations';
import { AdorLogo } from './AdorLogo';
import { syncCredentialsToServer, syncManager, uploadDataUrlToServer } from '../utils/syncManager';
import { 
  X, 
  CheckCircle2, 
  ArrowLeft, 
  UserCheck, 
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
  Award, 
  FileCheck, 
  Camera, 
  ShieldCheck, 
  FileText, 
  Check, 
  ExternalLink,
  GraduationCap,
  Globe
} from 'lucide-react';
import { redirectToAdorTutorsTelegram, buildTelegramCoordinatorUrl, TELEGRAM_URL } from '../utils/telegramRedirect';
import {
  readFileAsDataUrlRecord,
  saveFileRecordToVault,
  validateStrictPdfFile,
  checkDocumentDuplicateSecurity,
  createSessionPreviewUrl,
  uploadBinaryFileToServer,
  stripCacheBusterFromUrl,
  normalizeAndUpsertTutorDocumentsArray,
  STRICT_PDF_ONLY_ERROR_MSG,
  SAME_ACCOUNT_DUPLICATE_ERROR_MSG,
  TutorFileRecord,
} from '../utils/documentVaultDb';
import { 
  ETHIOPIAN_CITIES, 
  getSubcitiesForCity, 
  getAreasForCityAndSubcity, 
  getLandmarksForCityAndSubcity 
} from '../data/ethiopianLocations';
import { 
  validateEthiopianPhone, 
  checkRegistrationUniqueness, 
  arePhonesIdentical,
  UserUniquenessCheckItem 
} from '../utils/ethiopianValidation';
import { validatePassword } from '../utils/passwordUtils';
import { PasswordValidatorField } from './PasswordValidatorField';
import { getAuthTranslations } from '../data/authTranslations';
import { compressFileToDataUrl } from '../utils/imageCompressor';
import { getNextTutorId, buildEmailBoundTutorId } from '../utils/idGenerator';
import { INTERNATIONAL_CURRICULUM_TAXONOMY } from '../data/curriculumTaxonomy';

interface TutorRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TutorRegistration21) => void | Promise<void>;
  existingUsers?: UserUniquenessCheckItem[];
  t: TranslationDictionary;
  language?: SupportedLanguage;
}

export const TutorRegistrationModal: React.FC<TutorRegistrationModalProps> = ({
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
  const [selectedIntlCategoryId, setSelectedIntlCategoryId] = useState<string>('cambridge');
  const [pendingTargetJobId, setPendingTargetJobId] = useState<string>('');
  const [pendingTargetJobTitle, setPendingTargetJobTitle] = useState<string>('');
  const formScrollRef = useRef<HTMLDivElement>(null);
  const modalWrapperRef = useRef<HTMLDivElement>(null);

  // Scroll form container and modal wrapper to top on every step change
  useEffect(() => {
    if (formScrollRef.current) {
      formScrollRef.current.scrollTop = 0;
    }
    if (modalWrapperRef.current) {
      modalWrapperRef.current.scrollTop = 0;
    }
  }, [currentStep]);

  // Form State for 21 Requests + Detailed Document Records
  const [formData, setFormData] = useState<Partial<TutorRegistration21> & {
    subcity?: string;
    landmark?: string;
    customCity?: string;
    customSubcity?: string;
    customLandmark?: string;
    customPreferredArea?: string;
    customInternationalCurriculum?: string;
    confirmPassword?: string;
    // Upload document tracking
    qualificationDocFile?: string;
    qualificationDocName?: string;
    qualificationDocSize?: string;
    tempoDocFile?: string;
    tempoDocName?: string;
    tempoDocSize?: string;
    transcriptDocFile?: string;
    transcriptDocName?: string;
    transcriptDocSize?: string;
    entranceExamDocFile?: string;
    entranceExamDocName?: string;
    entranceExamDocSize?: string;
    cvDocFile?: string;
    cvDocName?: string;
    cvDocSize?: string;
    studentIdFile?: string;
    studentIdName?: string;
    studentIdSize?: string;
    nationalIdFile?: string;
    nationalIdName?: string;
    nationalIdSize?: string;
  }>({
    profilePictureUrl: '',
    fullName: '',
    gender: 'Male',
    phoneNumber: '',
    mobileNumber: '',
    city: 'Addis Ababa',
    subcity: 'Bole',
    specificArea: '',
    landmark: '',
    customCity: '',
    customSubcity: '',
    customLandmark: '',
    customPreferredArea: '',
    email: '',
    telegramUsername: '',
    password: '',
    confirmPassword: '',
    religion: 'Orthodox',
    qualificationTier: 'BSc/BA/LLB',
    qualificationDocFile: '',
    tempoDocFile: '',
    transcriptDocFile: '',
    entranceExamDocFile: '',
    cvDocFile: '',
    studentIdFile: '',
    nationalIdFile: '',
    fieldOfStudy: '',
    studentAcademicYear: '',
    tutorTeachingPreferences: ['Grade 5-Grade 8', 'Grade 9-Grade 10', 'Exam Preparation'],
    jobSitePreference: ['In Person/On site'],
    expNationalCurriculum: 'Yes',
    yearsOfExperience: '1-3 Years',
    expInternationalCurriculum: 'No',
    internationalCurriculums: ['Cambridge Curriculum'],
    customInternationalCurriculum: '',
    leadershipExperience: 'Yes',
    preferredLocations: ['Bole', 'CMC / Ayat'],
    nationalIdUrl: '',
    universityStudentIdUrl: '',
    cvResumeUrl: '',
    coverLetterText: '',
    agreedTerms: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    phoneNumber?: string;
    mobileNumber?: string;
    email?: string;
    telegramUsername?: string;
    fullName?: string;
  }>({});

  // Helper: Count words in cover letter (Requirement 4)
  const getWordCount = (text: string) => {
    const words = (text || '').trim().split(/\s+/).filter(Boolean);
    return words.length;
  };

  const isUndergraduate = formData.qualificationTier === 'Student(University)';

  // Adaptive subcities and areas (Requirement 13 & 14)
  const effectiveCity = formData.city === 'Other' ? (formData.customCity || 'Custom City') : (formData.city || 'Addis Ababa');
  const availableSubcities = useMemo(() => {
    if (formData.city === 'Other') return ['Other'];
    return [...getSubcitiesForCity(formData.city || 'Addis Ababa'), 'Other'];
  }, [formData.city]);

  const effectiveSubcity = formData.subcity === 'Other' ? (formData.customSubcity || '') : (formData.subcity || '');
  const suggestedAreas = useMemo(() => {
    return getAreasForCityAndSubcity(effectiveCity, effectiveSubcity);
  }, [effectiveCity, effectiveSubcity]);

  const suggestedLandmarks = useMemo(() => {
    return getLandmarksForCityAndSubcity(effectiveCity, effectiveSubcity);
  }, [effectiveCity, effectiveSubcity]);

  // Adaptive Preferred Tutoring Areas based on selected city & subcity (Requirement 13 & 14)
  const availableTutoringAreas = useMemo(() => {
    const list = getAreasForCityAndSubcity(effectiveCity, effectiveSubcity);
    if (list.length === 0) {
      return ['Central Area', 'Residential Zones', 'North District', 'South District', 'East Hub', 'West District', 'Other'];
    }
    return [...list, 'Other'];
  }, [effectiveCity, effectiveSubcity]);

  const resetTutorWizardState = () => {
    setCurrentStep(1);
    setShowConfirmPassword(false);
    setIsSubmitting(false);
    setIsSuccess(false);
    setErrorMsg('');
    setFieldErrors({});
    setFormData({
      profilePictureUrl: '',
      fullName: '',
      gender: 'Male',
      phoneNumber: '',
      mobileNumber: '',
      city: 'Addis Ababa',
      subcity: 'Bole',
      specificArea: '',
      landmark: '',
      customCity: '',
      customSubcity: '',
      customLandmark: '',
      customPreferredArea: '',
      email: '',
      telegramUsername: '',
      password: '',
      confirmPassword: '',
      religion: 'Orthodox',
      qualificationTier: 'BSc/BA/LLB',
      qualificationDocFile: '',
      qualificationDocName: '',
      qualificationDocSize: '',
      tempoDocFile: '',
      tempoDocName: '',
      tempoDocSize: '',
      transcriptDocFile: '',
      transcriptDocName: '',
      transcriptDocSize: '',
      entranceExamDocFile: '',
      entranceExamDocName: '',
      entranceExamDocSize: '',
      cvDocFile: '',
      cvDocName: '',
      cvDocSize: '',
      studentIdFile: '',
      studentIdName: '',
      studentIdSize: '',
      nationalIdFile: '',
      nationalIdName: '',
      nationalIdSize: '',
      fieldOfStudy: '',
      studentAcademicYear: '',
      tutorTeachingPreferences: ['Grade 5-Grade 8', 'Grade 9-Grade 10', 'Exam Preparation'],
      jobSitePreference: ['In Person/On site'],
      expNationalCurriculum: 'Yes',
      yearsOfExperience: '1-3 Years',
      expInternationalCurriculum: 'No',
      internationalCurriculums: ['Cambridge Curriculum'],
      customInternationalCurriculum: '',
      leadershipExperience: 'Yes',
      preferredLocations: ['Bole', 'CMC / Ayat'],
      nationalIdUrl: '',
      universityStudentIdUrl: '',
      cvResumeUrl: '',
      coverLetterText: '',
      agreedTerms: true,
    });
    try {
      sessionStorage.removeItem('ador_tutor_reg_draft_v1');
      localStorage.removeItem('ador_tutor_reg_draft_v1');
    } catch {}
  };

  useEffect(() => {
    if (isOpen) {
      let restoredDraft = false;
      try {
        const rawDraft =
          sessionStorage.getItem('ador_tutor_reg_draft_v1') ||
          localStorage.getItem('ador_tutor_reg_draft_v1');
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
        resetTutorWizardState();
      }
      try {
        const storedJobId = localStorage.getItem('ador_pending_apply_job_id') || '';
        const storedJobTitle = localStorage.getItem('ador_pending_apply_job_title') || '';
        setPendingTargetJobId(storedJobId);
        setPendingTargetJobTitle(storedJobTitle);
      } catch {}
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isSuccess) return;
    try {
      const compactDraftData: Record<string, any> = {};
      for (const [k, v] of Object.entries(formData)) {
        const isPhotoField = k === 'profilePictureUrl' || k === 'profilePhotoUrl' || k === 'avatarUrl';
        if (
          typeof v === 'string' &&
          (v.startsWith('data:application/pdf') || v.startsWith('blob:') || (!isPhotoField && v.length > 4096))
        ) {
          continue;
        }
        compactDraftData[k] = v;
      }
      const payload = JSON.stringify({ currentStep, formData: compactDraftData, updatedAt: Date.now() });
      sessionStorage.setItem('ador_tutor_reg_draft_v1', payload);
      localStorage.setItem('ador_tutor_reg_draft_v1', payload);
    } catch {}
  }, [isOpen, isSuccess, currentStep, formData]);

  useEffect(() => {
    const handleWipe = () => resetTutorWizardState();
    window.addEventListener('ador_wipe_wizard_cache', handleWipe);
    return () => window.removeEventListener('ador_wipe_wizard_cache', handleWipe);
  }, []);

  if (!isOpen) return null;

  const handleCityChange = (newCity: string) => {
    const subcities = newCity === 'Other' ? ['Other'] : getSubcitiesForCity(newCity);
    setFormData(prev => ({
      ...prev,
      city: newCity,
      subcity: subcities[0] || 'Other',
      specificArea: '',
      landmark: '',
      customCity: '',
      customSubcity: '',
    }));
  };

  const handleSubcityChange = (newSubcity: string) => {
    setFormData(prev => ({
      ...prev,
      subcity: newSubcity,
      specificArea: '',
      landmark: '',
      customSubcity: '',
    }));
  };

  const handlePhoneBlur = (field: 'phoneNumber' | 'mobileNumber') => {
    const val = formData[field] || '';
    if (!val.trim()) return;
    const isOptional = field === 'mobileNumber';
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

  const [uploadedFileRecords, setUploadedFileRecords] = useState<Record<string, TutorFileRecord>>({});
  const rawPdfFilesRef = useRef<Record<string, File>>({});
  const rawProfilePhotoRef = useRef<File | null>(null);
  const uploadedProfilePhotoUrlRef = useRef<string>('');
  const inFlightUploadsRef = useRef<Record<string, Promise<any>>>({});

  const handleDetachUploadedFile = (
    field: 'qualificationDoc' | 'tempoDoc' | 'transcriptDoc' | 'entranceExamDoc' | 'cvDoc' | 'studentId' | 'nationalId'
  ) => {
    const fieldToTutorPropMap: Record<string, string> = {
      qualificationDoc: 'highestTierDocUrl',
      tempoDoc: 'tempoUrl',
      transcriptDoc: 'transcriptUrl',
      entranceExamDoc: 'entranceExamUrl',
      cvDoc: 'cvResumeUrl',
      nationalId: 'nationalIdUrl',
      studentId: 'universityStudentIdUrl',
    };
    const mappedDocField = fieldToTutorPropMap[field] || field;
    delete rawPdfFilesRef.current[mappedDocField];
    delete inFlightUploadsRef.current[mappedDocField];
    setFormData(prev => ({
      ...prev,
      [`${field}File`]: '',
      [`${field}Name`]: '',
      [`${field}Size`]: '',
    }));
    setUploadedFileRecords(prev => {
      const next = { ...prev };
      delete next[mappedDocField];
      return next;
    });
  };

  // Upload handler with strictly enforced PDF-only validation, 2MB max, immediate FormData binary upload, and SHA-256 duplicate prevention
  const handleRealtimeFileUpload = (
    field: 'qualificationDoc' | 'tempoDoc' | 'transcriptDoc' | 'entranceExamDoc' | 'cvDoc' | 'studentId' | 'nationalId',
    file: File | null,
    inputElement?: HTMLInputElement | null
  ) => {
    if (!file) return;
    setErrorMsg('');

    const resetInput = () => {
      if (inputElement) {
        inputElement.value = '';
      }
    };

    // Requirement 1: Strict PDF-Only Upload Restriction & Client-Side MIME-Type Validation
    const pdfCheck = validateStrictPdfFile(file);
    if (!pdfCheck.isValid) {
      resetInput();
      setErrorMsg(pdfCheck.error || STRICT_PDF_ONLY_ERROR_MSG);
      return;
    }

    // Requirement 15: File size must be less than 2MB
    const MAX_FILE_SIZE = 2 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      resetInput();
      setErrorMsg(`File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds 2MB limit. Please upload a PDF smaller than 2MB.`);
      return;
    }

    const sizeFormatted = file.size > 1024 * 1024 
      ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
      : (file.size / 1024).toFixed(0) + ' KB';

    // Quick filename + size pre-check within current form
    const docFields: ('qualificationDoc' | 'tempoDoc' | 'transcriptDoc' | 'entranceExamDoc' | 'cvDoc' | 'studentId' | 'nationalId')[] = [
      'qualificationDoc', 'tempoDoc', 'transcriptDoc', 'entranceExamDoc', 'cvDoc', 'studentId', 'nationalId'
    ];
    for (const other of docFields) {
      if (other !== field) {
        const otherName = (formData as any)[`${other}Name`];
        const otherSize = (formData as any)[`${other}Size`];
        if (otherName && otherName.toLowerCase() === file.name.toLowerCase() && otherSize === sizeFormatted) {
          resetInput();
          setErrorMsg(SAME_ACCOUNT_DUPLICATE_ERROR_MSG);
          return;
        }
      }
    }

    const fieldToTutorPropMap: Record<string, string> = {
      qualificationDoc: 'highestTierDocUrl',
      tempoDoc: 'tempoUrl',
      transcriptDoc: 'transcriptUrl',
      entranceExamDoc: 'entranceExamUrl',
      cvDoc: 'cvResumeUrl',
      nationalId: 'nationalIdUrl',
      studentId: 'universityStudentIdUrl',
    };
    const mappedDocField = fieldToTutorPropMap[field] || field;
    rawPdfFilesRef.current[mappedDocField] = file;

    // Show immediate UI confirmation while FormData upload runs in background
    const instantPreviewUrl = createSessionPreviewUrl(file);
    setFormData((prev) => ({
      ...prev,
      [`${field}File`]: instantPreviewUrl,
      [`${field}Name`]: file.name,
      [`${field}Size`]: sizeFormatted,
    }));

    const uploadPromise = (async () => {
      const [fileRecord, directUpload] = await Promise.all([
        readFileAsDataUrlRecord(file, {
          tutorEmail: formData.email,
          docField: mappedDocField,
          enforcePdfOnly: true,
        }),
        uploadBinaryFileToServer(file, file.name, { category: mappedDocField }),
      ]);

      const permanentUrl =
        directUpload?.url && !directUpload.url.startsWith('blob:')
          ? directUpload.url
          : fileRecord.dataUrl && !fileRecord.dataUrl.startsWith('blob:')
          ? fileRecord.dataUrl
          : '';

      const mergedRecord: TutorFileRecord = {
        ...fileRecord,
        name: directUpload?.originalName || directUpload?.name || file.name || fileRecord.name,
        type: directUpload?.mimeType || directUpload?.type || file.type || 'application/pdf',
        size: directUpload?.sizeBytes || directUpload?.size || file.size || fileRecord.size,
        dataUrl: permanentUrl || fileRecord.dataUrl,
      };

      // Requirement 2: Cryptographic SHA-256 Duplicate File Prevention (Single-Account & Cross-Account)
      const dupCheck = checkDocumentDuplicateSecurity({
        sha256Hash: mergedRecord.sha256Hash || '',
        dataUrl: mergedRecord.dataUrl,
        currentTutorEmail: formData.email,
        currentDocField: mappedDocField,
        sessionUploadedRecords: uploadedFileRecords,
      });

      if (dupCheck.isDuplicate) {
        resetInput();
        handleDetachUploadedFile(field);
        setErrorMsg(dupCheck.errorMessage || SAME_ACCOUNT_DUPLICATE_ERROR_MSG);
        return null;
      }

      const cleanTargetUrl = mergedRecord.dataUrl ? stripCacheBusterFromUrl(mergedRecord.dataUrl) : '';
      for (const other of docFields) {
        if (other !== field) {
          const otherFileContent = (formData as any)[`${other}File`];
          const cleanOtherUrl = typeof otherFileContent === 'string' ? stripCacheBusterFromUrl(otherFileContent) : '';
          if (cleanTargetUrl && cleanOtherUrl && cleanOtherUrl === cleanTargetUrl) {
            resetInput();
            handleDetachUploadedFile(field);
            setErrorMsg(SAME_ACCOUNT_DUPLICATE_ERROR_MSG);
            return null;
          }
        }
      }

      setUploadedFileRecords((prev) => ({
        ...prev,
        [mappedDocField]: mergedRecord,
      }));

      if (formData.email && mergedRecord.dataUrl && !mergedRecord.dataUrl.startsWith('blob:')) {
        saveFileRecordToVault(formData.email, mappedDocField, mergedRecord, formData.email);
      }

      setFormData((prev) => ({
        ...prev,
        [`${field}File`]: mergedRecord.dataUrl && !mergedRecord.dataUrl.startsWith('blob:') ? mergedRecord.dataUrl : prev[`${field}File` as keyof typeof prev],
        [`${field}Name`]: mergedRecord.name,
        [`${field}Size`]: sizeFormatted,
      }));

      return mergedRecord;
    })().catch((err) => {
      resetInput();
      handleDetachUploadedFile(field);
      setErrorMsg(err?.message || STRICT_PDF_ONLY_ERROR_MSG);
      return null;
    });

    inFlightUploadsRef.current[mappedDocField] = uploadPromise;
  };

  // Real-time profile photo upload from device using FileReader
  const handleRealtimePhotoUpload = (file: File | null) => {
    if (!file) return;
    setErrorMsg('');
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Profile photo must be smaller than 5MB.');
      return;
    }
    rawProfilePhotoRef.current = file;
    uploadedProfilePhotoUrlRef.current = '';
    const photoFileName = file.name || `tutor_photo_${Date.now()}.jpg`;

    const photoPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        setFormData((prev) => ({
          ...prev,
          profilePictureUrl: dataUrl,
          profilePhotoUrl: dataUrl,
          avatarUrl: dataUrl,
        }));
        try {
          const res = await uploadBinaryFileToServer(file, photoFileName, { category: 'profilePhotoUrl' });
          if (res?.url && !res.url.startsWith('blob:')) {
            if (!res.url.startsWith('data:')) {
              uploadedProfilePhotoUrlRef.current = res.url;
            }
            setFormData((prev) => ({
              ...prev,
              profilePictureUrl: res.url,
              profilePhotoUrl: res.url,
              avatarUrl: res.url,
            }));
            resolve(res.url);
            return;
          }
          if (dataUrl && dataUrl.startsWith('data:')) {
            const remoteUrl = await uploadDataUrlToServer(dataUrl, photoFileName);
            if (remoteUrl && !remoteUrl.startsWith('blob:')) {
              if (!remoteUrl.startsWith('data:')) {
                uploadedProfilePhotoUrlRef.current = remoteUrl;
              }
              setFormData((prev) => ({
                ...prev,
                profilePictureUrl: remoteUrl,
                profilePhotoUrl: remoteUrl,
                avatarUrl: remoteUrl,
              }));
              resolve(remoteUrl);
              return;
            }
          }
        } catch {}
        resolve(dataUrl);
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });

    inFlightUploadsRef.current['profilePhotoUrl'] = photoPromise;
  };

  const handleNext = () => {
    setErrorMsg('');

    // STEP 1 VALIDATION
    if (currentStep === 1) {
      if (!formData.fullName?.trim() || !formData.phoneNumber?.trim() || !formData.email?.trim()) {
        setErrorMsg('Please enter your Full Name, Phone Number, and Email Address.');
        return;
      }

      if (!formData.profilePictureUrl?.trim() || formData.profilePictureUrl.startsWith('data:image/svg+xml')) {
        setErrorMsg('Please upload your Profile Photo before proceeding to the next step.');
        return;
      }

      if (!formData.telegramUsername?.trim()) {
        const fallbackTg = '@' + (formData.fullName || 'tutor').trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
        setFormData(prev => ({ ...prev, telegramUsername: fallbackTg || '@adortutor_applicant' }));
      }

      // Location checks
      if (formData.city === 'Other' && !formData.customCity?.trim()) {
        setErrorMsg('Please enter your specific City name.');
        return;
      }
      if (formData.subcity === 'Other' && !formData.customSubcity?.trim()) {
        setErrorMsg('Please enter your specific Sub-City or District name.');
        return;
      }
      if (!formData.specificArea?.trim()) {
        setFormData(prev => ({ ...prev, specificArea: prev.subcity || 'Bole' }));
      }

      // Full Name Validation
      if (!formData.fullName?.trim()) {
        setFieldErrors(prev => ({ ...prev, fullName: 'Full Name is required.' }));
        setErrorMsg('Please enter your full legal name.');
        return;
      }

      // Mandatory Ethiopian Phone Validation
      const phoneCheck = validateEthiopianPhone(formData.phoneNumber || '');
      if (!phoneCheck.isValid) {
        setFieldErrors(prev => ({ ...prev, phoneNumber: phoneCheck.error }));
        setErrorMsg(phoneCheck.error || 'Please enter a valid Ethiopian standard phone number.');
        return;
      }
      if (formData.mobileNumber?.trim()) {
        const secPhoneCheck = validateEthiopianPhone(formData.mobileNumber, true);
        if (!secPhoneCheck.isValid) {
          setFieldErrors(prev => ({ ...prev, mobileNumber: secPhoneCheck.error }));
          setErrorMsg(secPhoneCheck.error || 'Secondary phone number must follow Ethiopian format.');
          return;
        }
        if (arePhonesIdentical(formData.phoneNumber, formData.mobileNumber)) {
          setFieldErrors(prev => ({ ...prev, mobileNumber: 'Primary and secondary phone numbers cannot be identical.' }));
          setErrorMsg('Primary and secondary phone numbers cannot be identical. Please provide a different secondary phone number or leave it blank.');
          return;
        }
      }

      // Requirement 10: Don't allow parents to register as tutors
      const isParentMatch = existingUsers.some(u => 
        u.role === 'parent' && (
          (u.email && u.email.toLowerCase() === formData.email.toLowerCase().trim()) ||
          (u.phone && arePhonesIdentical(u.phone, formData.phoneNumber)) ||
          (formData.mobileNumber && u.phone && arePhonesIdentical(u.phone, formData.mobileNumber))
        )
      );
      if (isParentMatch) {
        setErrorMsg('This account or phone number is registered as a Parent. Parents are not permitted to register as tutors.');
        return;
      }

      // Mandatory Uniqueness Check
      const uniqueness = checkRegistrationUniqueness(
        {
          email: formData.email,
          telegramUsername: formData.telegramUsername,
          fullName: formData.fullName,
          targetRole: 'tutor',
        },
        existingUsers
      );

      if (!uniqueness.isUnique) {
        setFieldErrors(prev => ({ ...prev, ...uniqueness.fieldErrors }));
        const firstErr = 
          uniqueness.fieldErrors.email || 
          uniqueness.fieldErrors.telegramUsername || 
          uniqueness.fieldErrors.fullName;
        setErrorMsg(firstErr || 'Duplicate account details found.');
        return;
      }

      // Password validation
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
    } 
    // STEP 2 VALIDATION (Requirement 2 & 15)
    else if (currentStep === 2) {
      if (!formData.fieldOfStudy?.trim()) {
        setErrorMsg('Please enter your Field of Study / Academic Department.');
        return;
      }

      // 1. Highest Tier Document: CGPA for undergraduates, Degree/Diploma for graduates (Strictly PDF)
      if (!formData.qualificationDocFile) {
        setErrorMsg(isUndergraduate 
          ? 'Please upload your Cumulative GPA (CGPA) official PDF document (< 2MB).' 
          : `Please upload your highest tier (${formData.qualificationTier}) degree/diploma official PDF document (< 2MB).`);
        return;
      }

      // 2. Tempo Document: Strictly required for graduates; NO tempo for undergraduates (Requirement 2)
      if (!isUndergraduate && !formData.tempoDocFile) {
        setErrorMsg('Please upload your Temporary Degree Certificate ("Tempo") official PDF document (< 2MB).');
        return;
      }

      // 3. Student Academic Transcript: Mandatory for ALL including university students (Requirement 2)
      if (!formData.transcriptDocFile) {
        setErrorMsg('Please upload your Student Academic Transcript official PDF document (< 2MB). Mandatory for all applicants.');
        return;
      }

      // 4. University Entrance / Pass Certificate: Mandatory for ALL including university students (Requirement 2)
      if (!formData.entranceExamDocFile) {
        setErrorMsg('Please upload your University Entrance / National Exam Pass Certificate official PDF document (< 2MB). Mandatory for all applicants.');
        return;
      }

      // 5. CV / Resume: Optional for tutors (Requirement 7)
      // Optional, not blocking registration

      // 6. University Student ID: Mandatory for undergraduates
      if (isUndergraduate && !formData.studentIdFile) {
        setErrorMsg('University Student ID card official PDF upload is mandatory for undergraduate university students (< 2MB).');
        return;
      }

      // 7. National ID / Kebele ID: Mandatory for all
      if (!formData.nationalIdFile) {
        setErrorMsg('National ID, Kebele ID, or Passport official PDF upload is mandatory (< 2MB).');
        return;
      }
    } 
    // STEP 3 VALIDATION (Curriculum Experience & Locations)
    else if (currentStep === 3) {
      if (formData.expNationalCurriculum === 'Yes' && !formData.yearsOfExperience) {
        setErrorMsg('Please select your years of experience in the National Ethiopian Curriculum.');
        return;
      }
      if (formData.expInternationalCurriculum === 'Yes') {
        if (!formData.internationalCurriculums || formData.internationalCurriculums.length === 0) {
          setErrorMsg('Please select your international curriculum experience (Cambridge Curriculum, American Curriculum, Indian Curriculum, or Other).');
          return;
        }
        if (formData.internationalCurriculums.includes('Other') && !formData.customInternationalCurriculum?.trim()) {
          setErrorMsg('Please specify your other international curriculum experience in the text field.');
          return;
        }
      }
      if (!formData.preferredLocations || formData.preferredLocations.length < 2) {
        setErrorMsg('Please select at least 2 preferred tutoring areas.');
        return;
      }
      if (formData.preferredLocations.includes('Other') && !formData.customPreferredArea?.trim()) {
        setErrorMsg('Please type your custom preferred tutoring area in the text field.');
        return;
      }
    } 
    // STEP 4 VALIDATION (Requirement 4)
    else if (currentStep === 4) {
      const words = getWordCount(formData.coverLetterText || '');
      if (words === 0) {
        setErrorMsg('Please enter your cover letter.');
        return;
      }
      if (words > 700) {
        setErrorMsg(`Cover letter exceeds the maximum limit of 700 words (currently ${words} words).`);
        return;
      }
      if (!formData.agreedTerms) {
        setErrorMsg('Please accept the accreditation terms and conditions to proceed.');
        return;
      }
    }

    const nextStep = Math.min(currentStep + 1, totalSteps);
    setCurrentStep(nextStep);
    requestAnimationFrame(() => {
      if (formScrollRef.current) {
        formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (modalWrapperRef.current) {
        modalWrapperRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (formScrollRef.current) {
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
      if (modalWrapperRef.current) {
        modalWrapperRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const handleSubmit = async (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    if (currentStep < totalSteps) {
      handleNext();
      return;
    }

    // Final Email & Description / Cover letter check
    if (!formData.email || !formData.email.trim()) {
      setErrorMsg('Email address is strictly mandatory.');
      return;
    }
    const words = getWordCount(formData.coverLetterText || '');
    if (words === 0 || !formData.coverLetterText?.trim()) {
      setErrorMsg('Description / Cover letter is strictly mandatory.');
      return;
    }
    if (words > 700) {
      setErrorMsg(`Description / Cover letter exceeds the maximum limit of 700 words (currently ${words} words).`);
      return;
    }

    // Profile photo check
    if (!formData.profilePictureUrl) {
      setErrorMsg('Profile photo is mandatory.');
      return;
    }

    // Phone & uniqueness
    const phoneCheck = validateEthiopianPhone(formData.phoneNumber || '');
    if (!phoneCheck.isValid) {
      setErrorMsg(phoneCheck.error || 'Invalid Ethiopian phone number.');
      return;
    }

    const uniqueness = checkRegistrationUniqueness(
      {
        email: formData.email,
        telegramUsername: formData.telegramUsername,
        fullName: formData.fullName,
        targetRole: 'tutor',
      },
      existingUsers
    );

    if (!uniqueness.isUnique) {
      const firstErr = 
        uniqueness.fieldErrors.email || 
        uniqueness.fieldErrors.telegramUsername || 
        uniqueness.fieldErrors.fullName;
      setErrorMsg(firstErr || 'Duplicate registration details found.');
      return;
    }

    // Capture tutor's registered full name before any state changes or form resets
    const registeredTutorName = (formData.fullName || '').trim() || 'Tutor Applicant';

    setIsSubmitting(true);

    try {
      // Wait for any in-flight FormData file uploads started during file selection
      const pendingUploads = Object.values(inFlightUploadsRef.current);
      if (pendingUploads.length > 0) {
        await Promise.allSettled(pendingUploads);
      }

      const cityResolved = formData.city === 'Other' ? (formData.customCity || 'Custom City') : formData.city;
      const subcityResolved = formData.subcity === 'Other' ? (formData.customSubcity || 'Custom Subcity') : formData.subcity;

      // Upload each PDF document individually via FormData (receiving permanent hosted file URLs back)
      const rawDocEntryPairs: Array<[string, string | undefined, string | undefined]> = [
        ['highestTierDocUrl', formData.qualificationDocFile || undefined, formData.qualificationDocName],
        ['tempoUrl', isUndergraduate ? undefined : (formData.tempoDocFile || undefined), formData.tempoDocName],
        ['transcriptUrl', formData.transcriptDocFile || undefined, formData.transcriptDocName],
        ['entranceExamUrl', formData.entranceExamDocFile || undefined, formData.entranceExamDocName],
        ['cvResumeUrl', formData.cvDocFile || undefined, formData.cvDocName],
        ['nationalIdUrl', formData.nationalIdFile || undefined, formData.nationalIdName],
        ['universityStudentIdUrl', formData.studentIdFile || undefined, formData.studentIdName],
      ];

      const resolvedDocUrls: Record<string, string> = {};
      const documentMeta: Record<string, { name: string; url?: string; size?: number; type?: string; category?: string; uploadedAt?: string; sha256Hash?: string }> = {};
      const resolvedEntryPairs: Array<[string, string | undefined, string | undefined]> = [];

      for (const [docFieldKey, currentUrlVal, fileNameVal] of rawDocEntryPairs) {
        let finalDocUrl = (currentUrlVal || '').trim();
        const existingRecord = uploadedFileRecords[docFieldKey];
        if (
          existingRecord?.dataUrl &&
          !existingRecord.dataUrl.startsWith('blob:') &&
          !existingRecord.dataUrl.startsWith('data:')
        ) {
          finalDocUrl = existingRecord.dataUrl;
        }

        const rawFile = rawPdfFilesRef.current[docFieldKey];
        const exactFileName =
          rawFile?.name ||
          fileNameVal ||
          existingRecord?.name ||
          `${registeredTutorName.replace(/\s+/g, '_')}_${docFieldKey}.pdf`;

        if (rawFile && (!finalDocUrl || finalDocUrl.startsWith('blob:') || finalDocUrl.startsWith('data:'))) {
          const uploaded = await uploadBinaryFileToServer(
            rawFile,
            exactFileName,
            { category: docFieldKey }
          );
          if (uploaded.url && !uploaded.url.startsWith('blob:')) {
            finalDocUrl = uploaded.url;
          } else {
            const pdfDataUrl = await new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
              reader.onerror = () => resolve('');
              reader.readAsDataURL(rawFile);
            });
            if (pdfDataUrl.startsWith('data:')) {
              const remotePdfUrl = await uploadDataUrlToServer(
                pdfDataUrl,
                exactFileName
              );
              finalDocUrl = remotePdfUrl && !remotePdfUrl.startsWith('blob:') ? remotePdfUrl : pdfDataUrl;
            }
          }
        } else if (finalDocUrl.startsWith('data:application/pdf') || (finalDocUrl.startsWith('data:') && finalDocUrl.length > 512)) {
          finalDocUrl = await uploadDataUrlToServer(
            finalDocUrl,
            exactFileName
          );
        }

        if (finalDocUrl.startsWith('blob:')) {
          finalDocUrl = '';
        }

        resolvedDocUrls[docFieldKey] = finalDocUrl;
        resolvedEntryPairs.push([docFieldKey, finalDocUrl || undefined, exactFileName]);

        if (finalDocUrl) {
          documentMeta[docFieldKey] = {
            name: exactFileName,
            url: finalDocUrl,
            size: rawFile?.size || existingRecord?.size || undefined,
            type: rawFile?.type || existingRecord?.type || 'application/pdf',
            category: docFieldKey,
            uploadedAt: existingRecord?.uploadedAt || new Date().toISOString(),
            sha256Hash: existingRecord?.sha256Hash,
          };
        }
      }

      let compactProfilePicUrl = (
        uploadedProfilePhotoUrlRef.current ||
        (formData as any).profilePhotoUrl ||
        formData.profilePictureUrl ||
        (formData as any).avatarUrl ||
        ''
      ).trim();
      if (
        rawProfilePhotoRef.current &&
        (!compactProfilePicUrl ||
          compactProfilePicUrl.startsWith('blob:') ||
          compactProfilePicUrl.startsWith('data:'))
      ) {
        const uploadedPhoto = await uploadBinaryFileToServer(
          rawProfilePhotoRef.current,
          rawProfilePhotoRef.current.name || `${registeredTutorName.replace(/\s+/g, '_')}_avatar.jpg`,
          { category: 'profilePhotoUrl' }
        );
        if (uploadedPhoto.url && !uploadedPhoto.url.startsWith('blob:')) {
          compactProfilePicUrl = uploadedPhoto.url;
        }
      }
      if (
        compactProfilePicUrl.startsWith('data:image/') &&
        !compactProfilePicUrl.startsWith('data:image/svg+xml')
      ) {
        const uploadedFromDataUrl = await uploadDataUrlToServer(
          compactProfilePicUrl,
          rawProfilePhotoRef.current?.name || `${registeredTutorName.replace(/\s+/g, '_')}_avatar.jpg`
        );
        if (uploadedFromDataUrl && !uploadedFromDataUrl.startsWith('blob:')) {
          compactProfilePicUrl = uploadedFromDataUrl;
        }
      }

      if (compactProfilePicUrl.startsWith('blob:')) {
        compactProfilePicUrl = '';
      }

      if (compactProfilePicUrl) {
        documentMeta.profilePhotoUrl = {
          name: rawProfilePhotoRef.current?.name || `${registeredTutorName.replace(/\s+/g, '_')}_avatar.jpg`,
          url: compactProfilePicUrl,
          size: rawProfilePhotoRef.current?.size || 45000,
          type: rawProfilePhotoRef.current?.type || 'image/jpeg',
          category: 'profilePhotoUrl',
          uploadedAt: new Date().toISOString(),
        };
      }

      const nowTs = Date.now();
      const nowIso = new Date(nowTs).toISOString();

      const normalizedDocumentsArray = normalizeAndUpsertTutorDocumentsArray({
        highestTierDocUrl: resolvedDocUrls.highestTierDocUrl || '',
        tempoUrl: isUndergraduate ? '' : (resolvedDocUrls.tempoUrl || ''),
        transcriptUrl: resolvedDocUrls.transcriptUrl || '',
        entranceExamUrl: resolvedDocUrls.entranceExamUrl || '',
        cvResumeUrl: resolvedDocUrls.cvResumeUrl || '',
        nationalIdUrl: resolvedDocUrls.nationalIdUrl || '',
        universityStudentIdUrl: resolvedDocUrls.universityStudentIdUrl || '',
        profilePhotoUrl: compactProfilePicUrl,
        documentMeta,
      });

      const submissionPayload: TutorRegistration21 = {
        id: formData.email?.trim() ? buildEmailBoundTutorId(formData.email) : getNextTutorId(),
        submittedAt: nowIso,
        createdAt: nowTs,
        updatedAt: nowTs,
        profilePictureUrl: compactProfilePicUrl,
        profilePhotoUrl: compactProfilePicUrl,
        avatarUrl: compactProfilePicUrl,
        fullName: registeredTutorName,
        gender: formData.gender || 'Male',
        phoneNumber: formData.phoneNumber || '',
        mobileNumber: formData.mobileNumber || '',
        city: `${cityResolved} - ${subcityResolved} (${formData.specificArea}${formData.landmark ? ', Landmark: ' + formData.landmark : ''})`,
        specificArea: formData.specificArea || '',
        email: formData.email || '',
        password: formData.password,
        telegramUsername: formData.telegramUsername || '',
        religion: formData.religion || 'Orthodox',
        qualificationTier: formData.qualificationTier || 'BSc/BA/LLB',
        fieldOfStudy: formData.fieldOfStudy || '',
        studentAcademicYear: formData.studentAcademicYear || '',
        tutorTeachingPreferences: formData.tutorTeachingPreferences || ['Grade 5-Grade 8'],
        jobSitePreference: formData.jobSitePreference || ['In Person/On site'],
        expNationalCurriculum: formData.expNationalCurriculum || 'Yes',
        yearsOfExperience: formData.expNationalCurriculum === 'Yes' ? (formData.yearsOfExperience || '1-3 Years') : 'N/A',
        expInternationalCurriculum: formData.expInternationalCurriculum || 'No',
        internationalCurriculums: formData.expInternationalCurriculum === 'Yes'
          ? (formData.internationalCurriculums || []).map(curr => 
              curr === 'Other' && formData.customInternationalCurriculum?.trim()
                ? `Other (${formData.customInternationalCurriculum.trim()})`
                : curr
            )
          : [],
        leadershipExperience: formData.leadershipExperience || 'Yes',
        preferredLocations: (formData.preferredLocations || []).map(loc => 
          loc === 'Other' && formData.customPreferredArea ? `Other (${formData.customPreferredArea})` : loc
        ),
        nationalIdUrl: resolvedDocUrls.nationalIdUrl || '',
        universityStudentIdUrl: resolvedDocUrls.universityStudentIdUrl || '',
        cvResumeUrl: resolvedDocUrls.cvResumeUrl || '',
        highestTierDocUrl: resolvedDocUrls.highestTierDocUrl || '',
        tempoUrl: isUndergraduate ? undefined : (resolvedDocUrls.tempoUrl || ''),
        transcriptUrl: resolvedDocUrls.transcriptUrl || '',
        entranceExamUrl: resolvedDocUrls.entranceExamUrl || '',
        documents: normalizedDocumentsArray as any,
        coverLetterText: formData.coverLetterText || '',
        documentMeta,
        agreedTerms: true,
        serviceFeeModel: '60_percent_first_month',
        status: 'pending_review',
        profileStatus: 'PENDING_VERIFICATION',
        membership500Status: 'UNPAID',
        accreditationStatus: 'pending',
        membershipStatus: 'unpaid',
        ...(pendingTargetJobId ? { targetJobId: pendingTargetJobId, targetJobTitle: pendingTargetJobTitle } : {}),
      } as TutorRegistration21;

      // Persist all uploaded document records and profile photo into IndexedDB Vault keyed by tutor ID and email before submitting
      const vaultSavePromises: Promise<void>[] = [];
      if (compactProfilePicUrl) {
        const photoRecord: TutorFileRecord = {
          name: rawProfilePhotoRef.current?.name || `${submissionPayload.fullName || 'Tutor'}_Profile_Photo.jpg`,
          type: rawProfilePhotoRef.current?.type || 'image/jpeg',
          size: rawProfilePhotoRef.current?.size || 45000,
          dataUrl: compactProfilePicUrl,
          uploadedAt: submissionPayload.submittedAt,
          tutorId: submissionPayload.id,
          tutorEmail: submissionPayload.email,
          docField: 'profilePhotoUrl',
        };
        vaultSavePromises.push(
          saveFileRecordToVault(submissionPayload.id, 'profilePhotoUrl', photoRecord, submissionPayload.email),
          saveFileRecordToVault(submissionPayload.id, 'profilePictureUrl', { ...photoRecord, docField: 'profilePictureUrl' }, submissionPayload.email),
          saveFileRecordToVault(submissionPayload.id, 'avatarUrl', { ...photoRecord, docField: 'avatarUrl' }, submissionPayload.email)
        );
      }
      for (const [docFieldKey, dataUrlVal, fileNameVal] of resolvedEntryPairs) {
        if (dataUrlVal) {
          const existingRecord = uploadedFileRecords[docFieldKey];
          const recordToSave: TutorFileRecord = existingRecord
            ? {
                ...existingRecord,
                name: existingRecord.name || fileNameVal || `${submissionPayload.fullName || 'Tutor'}_${docFieldKey}.pdf`,
                dataUrl: dataUrlVal,
                tutorId: submissionPayload.id,
                tutorEmail: submissionPayload.email,
                docField: docFieldKey,
              }
            : {
                name: fileNameVal || `${submissionPayload.fullName || 'Tutor'}_${docFieldKey}.pdf`,
                type: 'application/pdf',
                size: 120000,
                dataUrl: dataUrlVal,
                uploadedAt: submissionPayload.submittedAt,
                tutorId: submissionPayload.id,
                tutorEmail: submissionPayload.email,
                docField: docFieldKey,
              };
          vaultSavePromises.push(saveFileRecordToVault(submissionPayload.id, docFieldKey, recordToSave, submissionPayload.email));
        }
      }
      await Promise.all(vaultSavePromises).catch(() => {});

      // Strictly await backend database confirmation (HTTP 200 OK + success: true) before mutating UI state or redirecting
      await Promise.resolve(onSubmit(submissionPayload));

      if (formData.password && submissionPayload.email) {
        try {
          localStorage.setItem(`ador_password_${submissionPayload.email.toLowerCase()}`, formData.password);
          localStorage.setItem(`ador_user_role_${submissionPayload.email.toLowerCase()}`, 'tutor');
          await syncCredentialsToServer({
            email: submissionPayload.email.toLowerCase(),
            password: formData.password,
            role: 'tutor',
            name: submissionPayload.fullName,
          }).catch(() => {});
        } catch (e) {
          console.warn('Could not save tutor password to localStorage', e);
        }
      }

      // Clear draft only after server confirms persistence
      try {
        sessionStorage.removeItem('ador_tutor_reg_draft_v1');
        localStorage.removeItem('ador_tutor_reg_draft_v1');
      } catch {}

      redirectToAdorTutorsTelegram({
        role: 'tutor',
        fullName: registeredTutorName,
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      onClose();
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg(
        err?.message ||
          'Database save failed due to a network error, CORS rejection, or expired WordPress session. Please refresh and try again.'
      );
      if (formScrollRef.current) {
        formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const toggleArrayItem = (key: keyof TutorRegistration21, item: string) => {
    const list = ((formData[key] as string[]) || []) as string[];
    if (list.includes(item)) {
      setFormData({ ...formData, [key]: list.filter(i => i !== item) });
    } else {
      setFormData({ ...formData, [key]: [...list, item] });
    }
  };

  const i18nTutor = {
    portalBadge: language === 'am'
      ? 'የአዳር ኦፊሴላዊ የአስተማሪዎች ምዝገባ ፖርታል'
      : language === 'om'
      ? 'Poortaala Galmee Barsiisotaa Ador'
      : 'Official Tutor Accreditation Portal',
    step1Header: language === 'am'
      ? '1. የግል መረጃ፣ የግዴታ ፎቶ እና አድራሻ'
      : language === 'om'
      ? '1. Eenyummaa, Suuraa Dirqamaa & Teessoo'
      : '1. Personal Identity, Mandatory Photo & Location',
    step2Header: language === 'am'
      ? '2. የትምህርት ደረጃ እና የግዴታ ሰነዶች'
      : language === 'om'
      ? '2. Sadarkaa Barnootaa & Sanadoota Dirqamaa'
      : '2. Academic Status & Mandatory Credentials',
    step3Header: language === 'am'
      ? '3. የማስተማር ምርጫዎች፣ ሥርዓተ ትምህርት እና አካባቢዎች'
      : language === 'om'
      ? '3. Filannoo Barsiisuu, Sirna Barnootaa & Naannoo'
      : '3. Teaching Preferences & Preferred Locations',
    step4Header: language === 'am'
      ? '4. የማመልከቻ ደብዳቤ (700 ቃላት) እና የምዝገባ ማረጋገጫ'
      : language === 'om'
      ? '4. Xalayaa Iyyannoo (Jechoota 700) & Waliigaltee'
      : '4. Cover Letter & Professional Commitment',
    fullNameLabel: language === 'am'
      ? 'ሙሉ ስም (Full Name)'
      : language === 'om'
      ? 'Maqaa Guutuu (Full Name)'
      : 'Full Name (የሙሉ ስም)',
    profilePhotoLabel: language === 'am'
      ? 'የፕሮፋይል ፎቶ'
      : language === 'om'
      ? 'Suuraa Piroofaayilii'
      : 'Profile Photo',
    locationBoxTitle: language === 'am'
      ? 'የመኖሪያ አድራሻ እና ልዩ ምልክት'
      : language === 'om'
      ? 'Teessoo Jireenyaa & Mallattoo Addaa'
      : 'Residential Location & Notable Reference',
    specificAreaLabel: language === 'am'
      ? 'ልዩ አካባቢ / ሰፈር'
      : language === 'om'
      ? 'Naannoo Addaa / Gandaa'
      : 'Specific Area / Neighborhood',
    landmarkLabel: language === 'am'
      ? 'ታዋቂ ምልክት (Landmark)'
      : language === 'om'
      ? 'Mallattoo Beekamaa (Landmark)'
      : 'Notable Landmark (or Other)',
    nationalCurrTitle: language === 'am'
      ? 'በኢትዮጵያ ብሔራዊ ሥርዓተ ትምህርት ልምድ አለዎት?'
      : language === 'om'
      ? 'Sirna Barnootaa Biyyoolessaa Itoophiyaa Irratti Muuxannoo Qabduu?'
      : 'Experience with Ethiopian National Curriculum?',
    intlCurrTitle: language === 'am'
      ? 'በዓለም አቀፍ ሥርዓተ ትምህርት (International Curricula) ልምድ አለዎት?'
      : language === 'om'
      ? 'Sirna Barnootaa Idil-Addunyaa Irratti Muuxannoo Qabduu?'
      : 'Experience with International Curricula?',
    postSubmissionTitle: language === 'am'
      ? 'ከምዝገባ በኋላ የሚከተል ሂደት (Post-Submission Protocol)'
      : language === 'om'
      ? 'Adeemsa Galmee Boodaa (Post-Submission Protocol)'
      : 'Post-Submission Protocol',
    adminApprovalRequired: language === 'am'
      ? 'ለዳሽቦርድ መግቢያ የአስተዳደር ማረጋገጫ ያስፈልጋል'
      : language === 'om'
      ? 'Seensa Daashboordiif Mirkaneessa Bulchiinsaaetu Barbaachisa'
      : 'Administrative Approval Required for Dashboard Access',
    postSubmissionBody: language === 'am'
      ? 'ይህን ቅጽ በማስገባትዎ ከአዳር አስተዳደር ድጋፍ (@adortutors) ጋር በቴሌግራም በመገናኘት ማረጋገጫዎን ለማጠናቀቅ ይስማማሉ። ማረጋገጫው እንደተጠናቀቀ ወደ ዳሽቦርድዎ መግባት ይችላሉ።'
      : language === 'om'
      ? 'Unka kana galchuun deeggarsa bulchiinsa Ador (@adortutors) Telegram irratti qunnamuun mirkaneessa keessan xumuruuf waliigaltu.'
      : "By submitting, you agree to connect with Ador Tutorial Center's support on Telegram (@adortutors) to review terms and complete your verification. You will access your dashboard once approved.",
  };

  return (
    /* Modal Wrapper: z-[9999] top-anchored on mobile with single inner scroll container */
    <div 
      ref={modalWrapperRef}
      className="fixed inset-0 z-[9999] min-h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-contain bg-[#004AAD]/80 backdrop-blur-xs flex items-start sm:items-center justify-center p-2 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-2xl max-h-[94dvh] sm:max-h-[92dvh] h-fit flex flex-col bg-white rounded-2xl shadow-2xl border-2 border-[#004AAD] text-[#004AAD] overflow-hidden mt-1 sm:my-auto transition-colors z-10">
        
        {/* Header - Fixed & Pinned with Vertically Stacked Logo & Far Top-Right Snapped 'X' */}
        <div className="bg-[#004AAD] text-white px-4 sm:px-5 py-3 relative z-50 shrink-0 shadow-md border-b-2 border-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Tutor Registration modal"
            className="monthly-report-exit-btn absolute top-3 right-3 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="flex flex-col items-center justify-center text-center gap-1.5 mb-1.5">
            <AdorLogo variant="badge" textColor="text-[#004AAD]" />
            <div>
              <span className="ador-white-pill inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-white text-[#004AAD] mb-1">
                {i18nTutor.portalBadge}
              </span>
              <h2 className="text-base sm:text-lg font-black leading-tight text-white">
                {reg.tutorModalTitle}
              </h2>
              {pendingTargetJobId && (
                <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white text-[#004AAD] text-[10px] font-black">
                  <span>Target Placement Attached: #{pendingTargetJobId} {pendingTargetJobTitle ? `— ${pendingTargetJobTitle}` : ''}</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#004AAD] h-1.5 rounded-full mt-2 overflow-hidden text-white">
            <div 
              className="bg-white h-full transition-all duration-300 rounded-full text-[#004AAD]"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-white mt-1.5 font-bold">
            <span>{reg.stepLabel} {currentStep} {reg.ofLabel} {totalSteps}</span>
            <span>
              {currentStep === 1 ? i18nTutor.step1Header : currentStep === 2 ? i18nTutor.step2Header : currentStep === 3 ? i18nTutor.step3Header : i18nTutor.step4Header}
            </span>
          </div>
        </div>

        {/* Scrollable Form Body with ref for automatic scroll-to-top on step change */}
        <div ref={formScrollRef} className="app-modal-body p-4 sm:p-5 pb-10 sm:pb-6 custom-scrollbar relative z-10 min-h-0 bg-white text-[#004AAD]">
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
              <h3 className="text-lg font-black text-[#004AAD]">
                {reg.tutorSuccessTitle || "Accreditation Submission Received!"}
              </h3>
              <p className="text-xs text-[#004AAD] max-w-md mx-auto leading-relaxed font-medium">
                Your application and verified documents have been submitted to Ador Tutorial Center. Connect with our Admin Support on Telegram (<strong>@adortutors</strong>) to complete your approval.
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <a
                  href={buildTelegramCoordinatorUrl({ role: 'tutor', fullName: formData.fullName || '' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer no-underline"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Connect with Admin Support: @adortutors</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] font-bold text-xs hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                >
                  {reg.closeBtn}
                </button>
              </div>
            </div>
          ) : (
            <form 
              onSubmit={(e) => e.preventDefault()} 
              toolname="apply_educator"
              tooldescription="Submit educator application to join Ador Tutorial Center certified tutor network."
              data-webmcp="apply_educator"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
                  e.preventDefault();
                }
              }}
              className="space-y-3.5"
            >
              
              {/* STEP 1: Personal & Contact + Mandatory Photo + Location (with 'Other' options) */}
              {currentStep === 1 && (
                <div className="space-y-3">
                  <div className="border-b-2 border-[#004AAD] pb-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-[#004AAD]" />
                      <span>{i18nTutor.step1Header}</span>
                    </h4>
                  </div>

                  {/* Two-Column Top Row: Full Name + Mandatory Profile Photo */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        {i18nTutor.fullNameLabel} <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName || ''}
                        onChange={e => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (fieldErrors.fullName) setFieldErrors(prev => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g. Abebe Kebede Wolde"
                        className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                      />
                      {fieldErrors.fullName && (
                        <p className="text-[11px] text-[#004AAD] mt-1 font-bold">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    {/* REQUIREMENT 5: PROFILE PICTURE IS MANDATORY — Pure White Card with #004AAD Border */}
                    <div className="p-2.5 rounded-xl border-2 border-[#004AAD] bg-white flex items-center justify-between gap-2.5 text-[#004AAD]">
                      <div className="flex items-center gap-2.5">
                        {formData.profilePictureUrl && formData.profilePictureUrl.trim() !== '' ? (
                          <div className="relative group shrink-0">
                            <img
                              src={formData.profilePictureUrl}
                              alt="Profile Preview"
                              className="w-10 h-10 rounded-xl object-cover border-2 border-[#004AAD] shadow-xs"
                            />
                            <button
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, profilePictureUrl: '' }))}
                              className="absolute -top-1.5 -right-1.5 bg-[#004AAD] text-white rounded-full p-0.5 text-[9px] cursor-pointer"
                              title="Remove photo"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-white border-2 border-dashed border-[#004AAD] flex items-center justify-center text-[#004AAD] shrink-0">
                            <Camera className="w-4 h-4 text-[#004AAD]" />
                          </div>
                        )}
                        <div>
                          <span className="text-[11px] font-bold text-[#004AAD] block">
                            {i18nTutor.profilePhotoLabel} <span className="text-[#004AAD]">*</span>
                          </span>
                          <label className="cursor-pointer mt-0.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white text-[11px] font-bold transition-colors shadow-2xs">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.profilePictureUrl ? 'Change Photo' : 'Upload Photo *'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={e => handleRealtimePhotoUpload(e.target.files ? e.target.files[0] : null)}
                              className="sr-only"
                            />
                          </label>
                        </div>
                      </div>
                      {formData.profilePictureUrl && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[9px] font-bold flex items-center gap-0.5">
                            <Check className="w-2.5 h-2.5 text-white" /> Attached
                          </span>
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, profilePictureUrl: '' }))}
                            title="Detach profile photo"
                            className="ador-detach-btn px-2 py-0.5 rounded-lg bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold transition-colors cursor-pointer"
                          >
                            Detach
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        Primary Phone Number <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phoneNumber || ''}
                        onBlur={() => handlePhoneBlur('phoneNumber')}
                        onChange={e => {
                          setFormData({ ...formData, phoneNumber: e.target.value });
                          if (fieldErrors.phoneNumber) setFieldErrors(prev => ({ ...prev, phoneNumber: undefined }));
                        }}
                        placeholder="0911XXXXXX or +251 91 123 4567"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                      />
                      {fieldErrors.phoneNumber && (
                        <p className="text-[11px] text-[#004AAD] font-bold mt-1">{fieldErrors.phoneNumber}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        Secondary Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.mobileNumber || ''}
                        onBlur={() => handlePhoneBlur('mobileNumber')}
                        onChange={e => {
                          setFormData({ ...formData, mobileNumber: e.target.value });
                          if (fieldErrors.mobileNumber) setFieldErrors(prev => ({ ...prev, mobileNumber: undefined }));
                        }}
                        placeholder="0922XXXXXX"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        Email Address <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email || ''}
                        onChange={e => {
                          setFormData({ ...formData, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: undefined }));
                        }}
                        placeholder="tutor@gmail.com"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        Telegram Username <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.telegramUsername || ''}
                        onChange={e => {
                          setFormData({ ...formData, telegramUsername: e.target.value });
                          if (fieldErrors.telegramUsername) setFieldErrors(prev => ({ ...prev, telegramUsername: undefined }));
                        }}
                        placeholder="@username"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                      />
                    </div>
                  </div>

                  {/* Password & Security Credentials — Pure White Card */}
                  <div className="p-3 rounded-xl bg-white border-2 border-[#004AAD] space-y-2 text-[#004AAD]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#004AAD]">
                      <Lock className="w-3.5 h-3.5 text-[#004AAD]" />
                      <span>Security Password (For Tutor Portal Sign In) <span className="text-[#004AAD]">*</span></span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <PasswordValidatorField
                          value={formData.password || ''}
                          onChange={val => setFormData(prev => ({ ...prev, password: val }))}
                          onSuggestPassword={strong => {
                            setFormData(prev => ({ ...prev, password: strong, confirmPassword: strong }));
                            setShowConfirmPassword(true);
                          }}
                          label={authTr.passwordFieldLabel + " *"}
                          placeholder={authTr.newPasswordPlaceholder}
                          id="tutor-reg-password"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-[#004AAD]">
                          {authTr.confirmPasswordFieldLabel} <span className="text-[#004AAD]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            value={formData.confirmPassword || ''}
                            onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                            placeholder={authTr.confirmPasswordPlaceholder}
                            maxLength={24}
                            className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] font-medium pr-9 focus:ring-2 focus:ring-[#004AAD]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#004AAD]"
                          >
                            {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* REQUIREMENT 14: City, Sub-city, Specific Area & Landmark — Pure White Card & #004AAD Pill Tags */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-3 text-[#004AAD]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#004AAD]">
                      <MapPin className="w-3.5 h-3.5 text-[#004AAD]" />
                      <span>{i18nTutor.locationBoxTitle}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                          City <span className="text-[#004AAD]">*</span>
                        </label>
                        <select
                          value={formData.city || 'Addis Ababa'}
                          onChange={e => handleCityChange(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:ring-2 focus:ring-[#004AAD]"
                        >
                          {ETHIOPIAN_CITIES.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                          <option value="Other">Other (Specify below)</option>
                        </select>
                        {formData.city === 'Other' && (
                          <input
                            type="text"
                            required
                            value={formData.customCity || ''}
                            onChange={e => setFormData({ ...formData, customCity: e.target.value })}
                            placeholder="Type unmentioned city name *"
                            className="w-full mt-1.5 px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD]"
                          />
                        )}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                          Sub-City / Zone / District <span className="text-[#004AAD]">*</span>
                        </label>
                        <select
                          value={formData.subcity || ''}
                          onChange={e => handleSubcityChange(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:ring-2 focus:ring-[#004AAD]"
                        >
                          {availableSubcities.map(sc => (
                            <option key={sc} value={sc}>{sc}</option>
                          ))}
                        </select>
                        {formData.subcity === 'Other' && (
                          <input
                            type="text"
                            required
                            value={formData.customSubcity || ''}
                            onChange={e => setFormData({ ...formData, customSubcity: e.target.value })}
                            placeholder="Type unmentioned sub-city / district *"
                            className="w-full mt-1.5 px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] font-semibold"
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                          {i18nTutor.specificAreaLabel} <span className="text-[#004AAD]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.specificArea || ''}
                          onChange={e => setFormData({ ...formData, specificArea: e.target.value })}
                          placeholder="e.g. CMC, Bole Atlas, Sarbet, Ayat"
                          className="w-full px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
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
                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                          {i18nTutor.landmarkLabel}
                        </label>
                        <input
                          type="text"
                          value={formData.landmark || ''}
                          onChange={e => setFormData({ ...formData, landmark: e.target.value })}
                          placeholder="e.g. Near St. Michael Church / Total Station"
                          className="w-full px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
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

              {/* STEP 2: Qualification Tier & Mandatory PDF Documents — Pure White Cards with #004AAD Outlines */}
              {currentStep === 2 && (
                <div className="space-y-3.5">
                  <div className="border-b-2 border-[#004AAD] pb-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#004AAD]" />
                      <span>{i18nTutor.step2Header}</span>
                    </h4>
                    <p className="text-[11px] text-[#004AAD]">
                      All academic credential files must be strictly in official PDF format (&lt; 2MB). Image files are not accepted.
                    </p>
                  </div>

                  {/* Qualification Tier Selector */}
                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      Academic Qualification Tier <span className="text-[#004AAD]">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
                      {['Student(University)', 'BSc/BA/LLB', 'MSc/MA', 'PhD', 'Certificate'].map(tier => (
                        <label 
                          key={tier} 
                          onClick={() => setFormData({ ...formData, qualificationTier: tier as any })}
                          className={`p-2 rounded-xl border-2 text-center cursor-pointer transition-colors ${
                            formData.qualificationTier === tier
                              ? 'border-white bg-[#004AAD] text-white font-black shadow-2xs'
                              : 'border-[#004AAD] bg-white text-[#004AAD] font-bold hover:bg-[#004AAD] hover:text-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name="tutorQualTier"
                            className="sr-only"
                            checked={formData.qualificationTier === tier}
                            onChange={() => {}}
                          />
                          <span className="text-[11px] block truncate">
                            {tier === 'Student(University)' ? 'Undergrad Student' : tier}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004AAD] mb-1">
                        Field of Study / Department <span className="text-[#004AAD]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fieldOfStudy || ''}
                        onChange={e => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                        placeholder="e.g. Electrical Engineering, Medicine, Physics"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                      />
                    </div>

                    {isUndergraduate && (
                      <div>
                        <label className="block text-xs font-bold text-[#004AAD] mb-1">
                          Academic Standing / Year <span className="text-[#004AAD]">*</span>
                        </label>
                        <select
                          value={formData.studentAcademicYear || '3rd Year'}
                          onChange={e => setFormData({ ...formData, studentAcademicYear: e.target.value })}
                          className="w-full px-3 py-1.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD]"
                        >
                          {['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year / Intern'].map(y => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* DOCUMENT UPLOAD GRID — Pure White Cards with #004AAD Outlines & Labels */}
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-black uppercase tracking-wider text-[#004AAD]">
                      Mandatory PDF Document Uploads (&lt; 2MB each):
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      
                      {/* CARD 1: Highest Tier Document */}
                      <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-[#004AAD] truncate">
                              {isUndergraduate ? '1. CGPA Grade Report' : `1. Highest Tier (${formData.qualificationTier}) Degree`}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                              PDF only &lt; 2MB
                            </span>
                          </div>
                          <p className="text-[10px] text-[#004AAD] mb-2">
                            {isUndergraduate 
                              ? 'Upload official cumulative GPA PDF slip from university portal.' 
                              : 'Upload official PDF degree/diploma of highest academic level.'}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.qualificationDocFile ? 'Change PDF' : 'Choose PDF *'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              required={!formData.qualificationDocFile}
                              onChange={e => handleRealtimeFileUpload('qualificationDoc', e.target.files ? e.target.files[0] : null, e.target)}
                              className="sr-only"
                            />
                          </label>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                              {formData.qualificationDocName ? `✓ ${formData.qualificationDocName} (${formData.qualificationDocSize})` : 'Not uploaded'}
                            </span>
                            {formData.qualificationDocFile && (
                              <button
                                type="button"
                                onClick={() => handleDetachUploadedFile('qualificationDoc')}
                                title="Detach uploaded PDF"
                                className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                              >
                                Detach
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* CARD 2: Temporary Degree Certificate (TEMPO) */}
                      {!isUndergraduate ? (
                        <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="font-bold text-[#004AAD] truncate">
                                2. Tempo (Temporary Certificate)
                              </span>
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                                PDF only &lt; 2MB
                              </span>
                            </div>
                            <p className="text-[10px] text-[#004AAD] mb-2">
                              Institutional tempo PDF certificate issued upon graduation.
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                            <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                              <Upload className="w-3 h-3 text-white" />
                              <span>{formData.tempoDocFile ? 'Change PDF' : 'Choose Tempo PDF *'}</span>
                              <input
                                type="file"
                                accept=".pdf,application/pdf"
                                required={!formData.tempoDocFile}
                                onChange={e => handleRealtimeFileUpload('tempoDoc', e.target.files ? e.target.files[0] : null, e.target)}
                                className="sr-only"
                              />
                            </label>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                                {formData.tempoDocName ? `✓ ${formData.tempoDocName} (${formData.tempoDocSize})` : 'Not uploaded'}
                              </span>
                              {formData.tempoDocFile && (
                                <button
                                  type="button"
                                  onClick={() => handleDetachUploadedFile('tempoDoc')}
                                  title="Detach uploaded PDF"
                                  className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                                >
                                  Detach
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl border-2 border-dashed border-[#004AAD] bg-white flex flex-col justify-center text-[#004AAD]">
                          <p className="text-xs font-bold text-[#004AAD]">
                            No Tempo Required for Undergraduates
                          </p>
                          <p className="text-[10px] text-[#004AAD] mt-1">
                            As an active undergraduate student, your CGPA PDF report is used in place of a Tempo certificate.
                          </p>
                        </div>
                      )}

                      {/* CARD 3: Official Academic Transcript */}
                      <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-[#004AAD] truncate">
                              {isUndergraduate ? '2. Student Academic Transcript' : '3. Student Academic Transcript'}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                              PDF only &lt; 2MB
                            </span>
                          </div>
                          <p className="text-[10px] text-[#004AAD] mb-2">
                            Official academic transcript PDF / grade record. Mandatory for all.
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.transcriptDocFile ? 'Change PDF' : 'Choose Transcript PDF *'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              required={!formData.transcriptDocFile}
                              onChange={e => handleRealtimeFileUpload('transcriptDoc', e.target.files ? e.target.files[0] : null, e.target)}
                              className="sr-only"
                            />
                          </label>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                              {formData.transcriptDocName ? `✓ ${formData.transcriptDocName} (${formData.transcriptDocSize})` : 'Not uploaded'}
                            </span>
                            {formData.transcriptDocFile && (
                              <button
                                type="button"
                                onClick={() => handleDetachUploadedFile('transcriptDoc')}
                                title="Detach uploaded PDF"
                                className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                              >
                                Detach
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* CARD 4: University Entrance / Pass Certificate */}
                      <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-[#004AAD] truncate">
                              {isUndergraduate ? '3. University Entrance Exam Certificate' : '4. University Entrance Certificate'}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                              PDF only &lt; 2MB
                            </span>
                          </div>
                          <p className="text-[10px] text-[#004AAD] mb-2">
                            National university entrance exam score pass certificate PDF.
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.entranceExamDocFile ? 'Change PDF' : 'Choose Pass Cert PDF *'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              required={!formData.entranceExamDocFile}
                              onChange={e => handleRealtimeFileUpload('entranceExamDoc', e.target.files ? e.target.files[0] : null, e.target)}
                              className="sr-only"
                            />
                          </label>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                              {formData.entranceExamDocName ? `✓ ${formData.entranceExamDocName} (${formData.entranceExamDocSize})` : 'Not uploaded'}
                            </span>
                            {formData.entranceExamDocFile && (
                              <button
                                type="button"
                                onClick={() => handleDetachUploadedFile('entranceExamDoc')}
                                title="Detach uploaded PDF"
                                className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                              >
                                Detach
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* CARD 5: CV / Resume */}
                      <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-[#004AAD] truncate">
                              {isUndergraduate ? '4. Curriculum Vitae (CV)' : '5. Curriculum Vitae (CV)'}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-white border border-[#004AAD] text-[#004AAD] font-bold shrink-0">
                              PDF Optional &lt; 2MB
                            </span>
                          </div>
                          <p className="text-[10px] text-[#004AAD] mb-2">
                            Pedagogical background, tutoring experience, and references PDF (optional).
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.cvDocFile ? 'Change PDF' : 'Choose CV PDF (Optional)'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              onChange={e => handleRealtimeFileUpload('cvDoc', e.target.files ? e.target.files[0] : null, e.target)}
                              className="sr-only"
                            />
                          </label>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                              {formData.cvDocName ? `✓ ${formData.cvDocName} (${formData.cvDocSize})` : 'Optional'}
                            </span>
                            {formData.cvDocFile && (
                              <button
                                type="button"
                                onClick={() => handleDetachUploadedFile('cvDoc')}
                                title="Detach uploaded PDF"
                                className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                              >
                                Detach
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* CARD 6: National ID / Kebele ID */}
                      <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between text-[#004AAD]">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-[#004AAD] truncate">
                              {isUndergraduate ? '5. National ID / Kebele / Passport' : '6. National ID / Kebele / Passport'}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                              PDF only &lt; 2MB
                            </span>
                          </div>
                          <p className="text-[10px] text-[#004AAD] mb-2">
                            Official government legal identity verification PDF document.
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                            <Upload className="w-3 h-3 text-white" />
                            <span>{formData.nationalIdFile ? 'Change PDF' : 'Choose ID PDF *'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              required={!formData.nationalIdFile}
                              onChange={e => handleRealtimeFileUpload('nationalId', e.target.files ? e.target.files[0] : null, e.target)}
                              className="sr-only"
                            />
                          </label>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                              {formData.nationalIdName ? `✓ ${formData.nationalIdName} (${formData.nationalIdSize})` : 'Not uploaded'}
                            </span>
                            {formData.nationalIdFile && (
                              <button
                                type="button"
                                onClick={() => handleDetachUploadedFile('nationalId')}
                                title="Detach uploaded PDF"
                                className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                              >
                                Detach
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* CARD 7: University Student ID */}
                      {isUndergraduate && (
                        <div className="p-3 rounded-xl border-2 border-[#004AAD] bg-white flex flex-col justify-between sm:col-span-2 text-[#004AAD]">
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="font-bold text-[#004AAD] truncate">
                                6. University Student ID Card
                              </span>
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#004AAD] text-white font-bold shrink-0">
                                PDF only &lt; 2MB
                              </span>
                            </div>
                            <p className="text-[10px] text-[#004AAD] mb-2">
                              Active student identity card PDF from Ethiopian university.
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#004AAD]">
                            <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-[11px] flex items-center gap-1 shadow-2xs shrink-0">
                              <Upload className="w-3 h-3 text-white" />
                              <span>{formData.studentIdFile ? 'Change PDF' : 'Choose Student ID PDF *'}</span>
                              <input
                                type="file"
                                accept=".pdf,application/pdf"
                                required={!formData.studentIdFile}
                                onChange={e => handleRealtimeFileUpload('studentId', e.target.files ? e.target.files[0] : null, e.target)}
                                className="sr-only"
                              />
                            </label>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-[10px] font-mono font-bold text-[#004AAD] truncate">
                                {formData.studentIdName ? `✓ ${formData.studentIdName} (${formData.studentIdSize})` : 'Not uploaded'}
                              </span>
                              {formData.studentIdFile && (
                                <button
                                  type="button"
                                  onClick={() => handleDetachUploadedFile('studentId')}
                                  title="Detach uploaded PDF"
                                  className="ador-detach-btn px-2 py-0.5 rounded-md bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-[10px] font-bold shrink-0 cursor-pointer"
                                >
                                  Detach
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Teaching Preferences & Adaptive Preferred Tutoring Areas — Pure White Panels & #004AAD Checkmarks */}
              {currentStep === 3 && (
                <div className="space-y-3.5">
                  <div className="border-b-2 border-[#004AAD] pb-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#004AAD]" />
                      <span>{i18nTutor.step3Header}</span>
                    </h4>
                    <p className="text-[11px] text-[#004AAD]">
                      Locations adapt automatically to your selected city and sub-city.
                    </p>
                  </div>

                  {/* Teaching Preferences */}
                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                      Target Grade Levels to Tutor <span className="text-[#004AAD]">*</span>
                    </label>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      {[
                        'Kindergarten (Early Years)',
                        'Grade 1-Grade 4',
                        'Grade 5-Grade 8',
                        'Grade 9-Grade 10',
                        'Grade 11-Grade 12',
                        'Exam Preparation',
                        'University / College'
                      ].map(pref => (
                        <button
                          type="button"
                          key={pref}
                          onClick={() => toggleArrayItem('tutorTeachingPreferences', pref)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            formData.tutorTeachingPreferences?.includes(pref)
                              ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                              : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 1. National Curriculum Experience — Pure White Panel */}
                  <div className="p-4 rounded-xl bg-white border-2 border-[#004AAD] space-y-3 text-[#004AAD]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <label className="block text-xs font-bold text-[#004AAD]">
                          {i18nTutor.nationalCurrTitle} <span className="text-[#004AAD]">*</span>
                        </label>
                        <p className="text-[11px] text-[#004AAD]">
                          Ministry exams, regional curricula, and national high school textbooks.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {['Yes', 'No'].map(choice => (
                          <button
                            type="button"
                            key={choice}
                            onClick={() => setFormData(prev => ({ ...prev, expNationalCurriculum: choice as 'Yes' | 'No' }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 transition-all cursor-pointer ${
                              formData.expNationalCurriculum === choice
                                ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                                : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formData.expNationalCurriculum === 'Yes' && (
                      <div className="pt-2.5 border-t border-[#004AAD]">
                        <label className="block text-xs font-bold text-[#004AAD] mb-1.5">
                          Years of Experience in National Curriculum <span className="text-[#004AAD]">*</span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {['Less than 1 Year', '1-3 Years', '3-5 Years', '5+ Years'].map(exp => (
                            <button
                              type="button"
                              key={exp}
                              onClick={() => setFormData(prev => ({ ...prev, yearsOfExperience: exp }))}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold text-center border-2 transition-all cursor-pointer ${
                                formData.yearsOfExperience === exp
                                  ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                                  : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                              }`}
                            >
                              {exp}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 2. International Curriculum Experience — Pure White Panel with #004AAD Active State */}
                  <div className="p-4 rounded-xl bg-white border-2 border-[#004AAD] space-y-3 text-[#004AAD]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Globe className="w-4 h-4 text-[#004AAD] shrink-0" />
                          <label className="block text-xs font-bold text-[#004AAD]">
                            {i18nTutor.intlCurrTitle} <span className="text-[#004AAD]">*</span>
                          </label>
                        </div>
                        <p className="text-[11px] text-[#004AAD] mt-0.5">
                          Cambridge IGCSE / A-Levels, IB Diploma, or American High School Diploma.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {['Yes', 'No'].map(choice => (
                          <button
                            type="button"
                            key={choice}
                            onClick={() => setFormData(prev => ({ ...prev, expInternationalCurriculum: choice as 'Yes' | 'No' }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 transition-all cursor-pointer ${
                              formData.expInternationalCurriculum === choice
                                ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                                : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formData.expInternationalCurriculum === 'Yes' && (
                      <div className="pt-3 border-t border-[#004AAD] space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-[#004AAD] mb-1">
                            International Curriculum Experience (19 Accredited Global Systems) <span className="text-[#004AAD]">*</span>
                          </label>
                          <p className="text-[11px] text-[#004AAD] mb-2">
                            Select an international curriculum framework below and click its sub-programs to add to your profile:
                          </p>
                          <select
                            value={selectedIntlCategoryId}
                            onChange={e => setSelectedIntlCategoryId(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] font-bold focus:outline-none focus:ring-2 focus:ring-[#004AAD] mb-2"
                          >
                            {INTERNATIONAL_CURRICULUM_TAXONOMY.map((cat, idx) => (
                              <option key={cat.id} value={cat.id}>
                                {idx + 1}. {cat.category}
                              </option>
                            ))}
                          </select>

                          {(() => {
                            const currentCat = INTERNATIONAL_CURRICULUM_TAXONOMY.find(c => c.id === selectedIntlCategoryId) || INTERNATIONAL_CURRICULUM_TAXONOMY[0];
                            return (
                              <div className="space-y-1.5 mb-2.5">
                                <span className="block text-[10px] font-black text-[#004AAD] uppercase tracking-wider">
                                  Sub-Programs for {currentCat.category}:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {currentCat.programs.map(subProg => {
                                    const fullLabel = `${currentCat.category}: ${subProg}`;
                                    const isSelected = formData.internationalCurriculums?.includes(fullLabel) || formData.internationalCurriculums?.includes(subProg);
                                    return (
                                      <button
                                        key={subProg}
                                        type="button"
                                        onClick={() => toggleArrayItem('internationalCurriculums', fullLabel)}
                                        className={`px-2.5 py-1.5 rounded-lg border-2 text-[11px] font-bold transition-all cursor-pointer text-left active:opacity-75 ${
                                          isSelected
                                            ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                                            : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                                        }`}
                                      >
                                        + {subProg}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })()}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-[#004AAD]">
                            {[
                              'Cambridge Curriculum',
                              'International Baccalaureate (IB)',
                              'American Curriculum',
                              'Indian Curriculum',
                              'Other'
                            ].map(curr => {
                              const isSelected = formData.internationalCurriculums?.includes(curr);
                              return (
                                <button
                                  type="button"
                                  key={curr}
                                  onClick={() => toggleArrayItem('internationalCurriculums', curr)}
                                  className={`p-2 rounded-xl border-2 text-left font-bold flex items-center justify-between transition-all cursor-pointer active:opacity-75 ${
                                    isSelected
                                      ? 'bg-[#004AAD] text-white border-white shadow-2xs'
                                      : 'bg-white border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                                  }`}
                                >
                                  <span>{curr}</span>
                                  {isSelected && <span className="font-black">✓</span>}
                                </button>
                              );
                            })}
                          </div>

                          {formData.internationalCurriculums && formData.internationalCurriculums.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {formData.internationalCurriculums.map(sel => (
                                <span
                                  key={sel}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#004AAD] text-white text-[10px] font-bold"
                                >
                                  <span>{sel}</span>
                                  <button
                                    type="button"
                                    onClick={() => toggleArrayItem('internationalCurriculums', sel)}
                                    className="hover:opacity-75 cursor-pointer font-black"
                                  >
                                    ×
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}

                          {formData.internationalCurriculums?.includes('Other') && (
                            <div className="mt-3 p-3 rounded-xl bg-white border-2 border-[#004AAD] space-y-1.5 text-[#004AAD]">
                              <label className="block text-xs font-bold text-[#004AAD]">
                                Specify Other Curriculum <span className="text-[#004AAD]">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.customInternationalCurriculum || ''}
                                onChange={e => setFormData(prev => ({ ...prev, customInternationalCurriculum: e.target.value }))}
                                placeholder="e.g. International Baccalaureate (IB), French Baccalauréat, Canadian Ontario..."
                                className="w-full px-3 py-2 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] font-medium"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Delivery Mode */}
                  <div>
                    <label className="block text-xs font-bold text-[#004AAD] mb-1">
                      Delivery Mode <span className="text-[#004AAD]">*</span>
                    </label>
                    <div className="flex items-center gap-2 pt-1">
                      {['In Person/On site', 'Online Only', 'Both'].map(site => (
                        <button
                          type="button"
                          key={site}
                          onClick={() => toggleArrayItem('jobSitePreference', site)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 cursor-pointer transition-colors ${
                            formData.jobSitePreference?.includes(site)
                              ? 'bg-[#004AAD] text-white border-white'
                              : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                          }`}
                        >
                          {site}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ADAPTIVE PREFERRED TUTORING AREAS — Pure White Card */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] space-y-2 text-[#004AAD]">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-[#004AAD]">
                        Preferred Tutoring Neighborhoods (Adapted to {effectiveCity} - {effectiveSubcity || 'All Subcities'}) <span className="text-[#004AAD]">*</span>
                      </label>
                      <span className="text-[10px] text-[#004AAD] font-black">
                        Selected: {formData.preferredLocations?.length || 0} (min 2)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                      {availableTutoringAreas.map(loc => {
                        const isSelected = formData.preferredLocations?.includes(loc);
                        return (
                          <label
                            key={loc}
                            className={`flex items-center gap-1.5 p-2 rounded-lg border-2 cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-white bg-[#004AAD] text-white font-bold'
                                : 'border-[#004AAD] bg-white text-[#004AAD] hover:bg-[#004AAD] hover:text-white'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected || false}
                              onChange={() => toggleArrayItem('preferredLocations', loc)}
                              className="rounded accent-[#004AAD]"
                            />
                            <span className="truncate">{loc}</span>
                          </label>
                        );
                      })}
                    </div>

                    {formData.preferredLocations?.includes('Other') && (
                      <div className="pt-2 border-t border-[#004AAD]">
                        <label className="block text-[11px] font-bold text-[#004AAD] mb-1">
                          Specify Other Tutoring Area(s) <span className="text-[#004AAD]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.customPreferredArea || ''}
                          onChange={e => setFormData({ ...formData, customPreferredArea: e.target.value })}
                          placeholder="e.g. Gerji, Meganagna, Jackros, Lebu"
                          className="w-full px-3 py-1.5 text-xs rounded-lg border-2 border-[#004AAD] bg-white text-[#004AAD]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 4: Cover Letter with 700 Words limit & Telegram Protocol — Pure White Cards */}
              {currentStep === 4 && (
                <div className="space-y-3.5">
                  <div className="border-b-2 border-[#004AAD] pb-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#004AAD] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#004AAD]" />
                      <span>{i18nTutor.step4Header}</span>
                    </h4>
                    <p className="text-[11px] text-[#004AAD]">
                      Submit your professional statement with strict 700 words limit.
                    </p>
                  </div>

                  {/* COVER LETTER FIELD WITH STRICT 700 WORDS LIMIT */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-[#004AAD]">
                        Description / Cover Letter &amp; Statement of Motivation (Max 700 Words) <span className="text-[#004AAD]">*</span>
                      </label>
                      <span className="text-[11px] font-mono font-bold text-[#004AAD]">
                        {getWordCount(formData.coverLetterText || '')} / 700 words
                      </span>
                    </div>
                    <textarea
                      rows={6}
                      name="description"
                      required
                      value={formData.coverLetterText || ''}
                      onChange={e => setFormData({ ...formData, coverLetterText: e.target.value })}
                      placeholder="Describe your pedagogical philosophy, passion for education, communication style with parents, and motivation to join the accredited educator roster at Ador Tutorial Center (up to 700 words)..."
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD] leading-relaxed"
                    />
                    <div className="flex justify-between items-center text-[10px] text-[#004AAD] font-bold mt-1">
                      <span>Remaining words allowed: {Math.max(0, 700 - getWordCount(formData.coverLetterText || ''))}</span>
                      {getWordCount(formData.coverLetterText || '') > 700 && (
                        <span className="text-[#004AAD] font-black underline">Word limit exceeded!</span>
                      )}
                    </div>
                  </div>

                  {/* Summary of verified uploads — Pure White Box */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] text-xs space-y-1.5 text-[#004AAD] min-w-0 max-w-full overflow-hidden">
                    <p className="font-black text-[#004AAD]">Verified Upload Documents:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#004AAD] font-medium min-w-0 max-w-full overflow-hidden">
                      <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                        <span className="shrink-0">✓ Tier Doc:</span>
                        <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.qualificationDocName || 'Attached'}>{formData.qualificationDocName || 'Attached'}</span>
                      </p>
                      {!isUndergraduate && (
                        <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                          <span className="shrink-0">✓ Tempo:</span>
                          <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.tempoDocName || 'Attached'}>{formData.tempoDocName || 'Attached'}</span>
                        </p>
                      )}
                      <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                        <span className="shrink-0">✓ Transcript:</span>
                        <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.transcriptDocName || 'Attached'}>{formData.transcriptDocName || 'Attached'}</span>
                      </p>
                      <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                        <span className="shrink-0">✓ Pass Cert:</span>
                        <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.entranceExamDocName || 'Attached'}>{formData.entranceExamDocName || 'Attached'}</span>
                      </p>
                      <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                        <span className="shrink-0">✓ CV:</span>
                        <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.cvDocName || 'Attached'}>{formData.cvDocName || 'Attached'}</span>
                      </p>
                      <p className="flex items-center gap-1 min-w-0 max-w-full overflow-hidden">
                        <span className="shrink-0">✓ Govt ID:</span>
                        <span className="text-[#004AAD] font-mono font-bold truncate min-w-0 flex-1" title={formData.nationalIdName || 'Attached'}>{formData.nationalIdName || 'Attached'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Post-Submission Protocol & Administrative Approval Required — Pure White Card with #004AAD Border & Blue Checkmark */}
                  <div className="p-3.5 rounded-xl bg-white border-2 border-[#004AAD] text-xs text-[#004AAD] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#004AAD] pb-1.5">
                      <p className="font-black flex items-center gap-1.5 text-[#004AAD]">
                        <ShieldCheck className="w-4 h-4 text-[#004AAD] shrink-0" />
                        <span>{i18nTutor.postSubmissionTitle}</span>
                      </p>
                      <span className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[10px] font-bold">
                        {i18nTutor.adminApprovalRequired}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#004AAD] font-medium">
                      {i18nTutor.postSubmissionBody} (<strong>@adortutors</strong>: <a href={buildTelegramCoordinatorUrl({ role: 'tutor', fullName: formData.fullName || '' })} target="_blank" rel="noopener noreferrer" className="underline font-mono text-[#004AAD]">https://t.me/adortutors</a>)
                    </p>
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center gap-2 cursor-pointer font-bold text-[#004AAD]">
                        <input
                          type="checkbox"
                          required
                          checked={formData.agreedTerms || false}
                          onChange={e => setFormData({ ...formData, agreedTerms: e.target.checked })}
                          className="rounded accent-[#004AAD] w-4 h-4"
                        />
                        <span>I confirm all credentials are genuine and agree to terms &amp; conditions.</span>
                      </label>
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
              <div className="mt-4 pt-4 border-t-2 border-[#004AAD] flex items-center justify-between gap-3 text-[#004AAD]">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="min-h-[44px] px-4 py-2.5 text-xs font-bold text-[#004AAD] bg-white border-2 border-[#004AAD] hover:bg-[#004AAD] hover:text-white rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:opacity-75"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>{reg.backBtn}</span>
                  </button>
                )}

                {currentStep < totalSteps ? (
                  <button
                    key={`tutor-btn-next-step-${currentStep}`}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNext();
                    }}
                    className={`${currentStep === 1 ? 'w-full sm:w-auto sm:ml-auto' : 'ml-auto'} min-h-[44px] px-6 py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer active:opacity-75`}
                  >
                    <span>
                      {language === 'en'
                        ? `Continue to Step ${currentStep + 1}`
                        : `${reg.nextStepBtn} (${currentStep + 1}/${totalSteps})`}
                    </span>
                  </button>
                ) : (
                  <button
                    key="tutor-btn-submit-step4"
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSubmit(e);
                    }}
                    disabled={isSubmitting}
                    className="ml-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#003380] text-white font-bold text-xs transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer active:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{reg.submittingText}</span>
                      </>
                    ) : (
                      <>
                        <span>{reg.submitRegistrationBtn}</span>
                        <Send className="w-3.5 h-3.5 text-white shrink-0" />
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

