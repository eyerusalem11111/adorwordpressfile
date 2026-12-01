import React, { useState, useRef } from 'react';
import { SubAdminUser, AdminDesignation, AdminPermissions, SupportedLanguage } from '../types';
import { AdorLogo } from './AdorLogo';
import { syncCredentialsToServer } from '../utils/syncManager';
import { 
  X, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  Briefcase,
  Camera,
  Upload,
  Trash2,
  Lock,
  Eye,
  EyeOff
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
import { compressFileToDataUrl } from '../utils/imageCompressor';
import { validatePassword } from '../utils/passwordUtils';
import { PasswordValidatorField } from './PasswordValidatorField';
import { getAuthTranslations } from '../data/authTranslations';
import { getGovernanceTranslations } from '../data/governanceAndDisbursementTranslations';
import { getLocalizedLocation } from '../data/dashboardLocalization';

interface AdminRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newAdmin: SubAdminUser) => void;
  existingUsers?: UserUniquenessCheckItem[];
  language?: SupportedLanguage;
}

export const AdminRegistrationModal: React.FC<AdminRegistrationModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  existingUsers = [],
  language = 'en',
}) => {
  const authTr = getAuthTranslations(language);
  const govTr = getGovernanceTranslations(language);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    telegramUsername: '',
    password: '',
    confirmPassword: '',
    city: 'Addis Ababa',
    subcity: 'Bole',
    specificArea: '',
    landmark: '',
    designation: 'academic_coordinator' as AdminDesignation,
    roleTitle: 'Academic Coordinator & Student Matcher',
    customRoleTitle: '',
    avatarUrl: '',
  });

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const formScrollRef = useRef<HTMLFormElement | null>(null);

  const handleRealtimePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      compressFileToDataUrl(file, 400, 400, 0.75).then((dataUrl) => {
        setFormData(prev => ({ ...prev, avatarUrl: dataUrl }));
      });
    }
  };

  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    phone?: string;
    email?: string;
    telegramUsername?: string;
    name?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const availableSubcities = getSubcitiesForCity(formData.city);
  const suggestedAreas = getAreasForCityAndSubcity(formData.city, formData.subcity);
  const suggestedLandmarks = getLandmarksForCityAndSubcity(formData.city, formData.subcity);

  const handleCityChange = (newCity: string) => {
    const subcities = getSubcitiesForCity(newCity);
    setFormData(prev => ({
      ...prev,
      city: newCity,
      subcity: subcities[0] || '',
      specificArea: '',
      landmark: '',
    }));
  };

  const handleSubcityChange = (newSubcity: string) => {
    setFormData(prev => ({
      ...prev,
      subcity: newSubcity,
      specificArea: '',
      landmark: '',
    }));
  };

  const handlePhoneBlur = () => {
    if (!formData.phone.trim()) return;
    const res = validateEthiopianPhone(formData.phone);
    if (!res.isValid) {
      setFieldErrors(prev => ({ ...prev, phone: res.error }));
    } else {
      setFieldErrors(prev => ({ ...prev, phone: undefined }));
      if (res.formatted) {
        setFormData(prev => ({ ...prev, phone: res.formatted! }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // 1. Mandatory Fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Please complete Full Name, Email, and Phone Number.');
      return;
    }
    if (!formData.telegramUsername.trim()) {
      setErrorMsg('Telegram username is required for administrative coordination.');
      return;
    }
    if (!formData.city.trim() || !formData.subcity.trim() || !formData.specificArea.trim()) {
      setErrorMsg('Please select your City, Sub-City, and Specific Living Area.');
      return;
    }

    // 2. Ethiopian Phone Number Validation
    const phoneCheck = validateEthiopianPhone(formData.phone);
    if (!phoneCheck.isValid) {
      setFieldErrors(prev => ({ ...prev, phone: phoneCheck.error }));
      setErrorMsg(phoneCheck.error || 'Invalid Ethiopian phone number sequence.');
      return;
    }

    // 3. Uniqueness Check (Email, Telegram Username, Full Name)
    const uniqueness = checkRegistrationUniqueness(
      {
        email: formData.email,
        telegramUsername: formData.telegramUsername,
        fullName: formData.name,
      },
      existingUsers
    );

    if (!uniqueness.isUnique) {
      setFieldErrors(prev => ({ ...prev, ...uniqueness.fieldErrors }));
      const firstError = 
        uniqueness.fieldErrors.email || 
        uniqueness.fieldErrors.telegramUsername || 
        uniqueness.fieldErrors.fullName;
      setErrorMsg(firstError || 'Duplicate credentials found. Please provide unique information.');
      return;
    }

    // 4. Password Validation (Must be 9-14 chars with mixed case and special character)
    if (!formData.password) {
      setErrorMsg(authTr.passwordFieldLabel + ' is required.');
      return;
    }
    const passCheck = validatePassword(formData.password);
    if (!passCheck.isValid) {
      setErrorMsg('Password must be between 9 and 14 characters, containing at least one uppercase letter, one lowercase letter, and one special character.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg(authTr.passwordMismatchError);
      return;
    }

    // 5. Permissions Map
    let perms: AdminPermissions = {
      canVerifyPayments: false,
      canVerifyTutors: false,
      canPostJobs: false,
      canApproveReports: false,
      canManageApplications: false,
      canAssignRoles: false,
    };

    if (formData.designation === 'academic_coordinator') {
      perms = {
        canVerifyPayments: false,
        canVerifyTutors: true,
        canPostJobs: true,
        canApproveReports: true,
        canManageApplications: true,
        canAssignRoles: false,
      };
    } else if (formData.designation === 'finance_officer') {
      perms = {
        canVerifyPayments: true,
        canVerifyTutors: false,
        canPostJobs: false,
        canApproveReports: false,
        canManageApplications: false,
        canAssignRoles: false,
      };
    } else if (formData.designation === 'counselor') {
      perms = {
        canVerifyPayments: false,
        canVerifyTutors: false,
        canPostJobs: false,
        canApproveReports: true,
        canManageApplications: false,
        canAssignRoles: false,
      };
    } else if (formData.designation === 'operations_manager') {
      perms = {
        canVerifyPayments: false,
        canVerifyTutors: true,
        canPostJobs: true,
        canApproveReports: false,
        canManageApplications: true,
        canAssignRoles: false,
      };
    } else if (formData.designation === 'super_admin') {
      perms = {
        canVerifyPayments: true,
        canVerifyTutors: true,
        canPostJobs: true,
        canApproveReports: true,
        canManageApplications: true,
        canAssignRoles: true,
      };
    } else if (formData.designation === 'other') {
      perms = {
        canVerifyPayments: true,
        canVerifyTutors: true,
        canPostJobs: true,
        canApproveReports: true,
        canManageApplications: true,
        canAssignRoles: false,
      };
    }

    setIsSubmitting(true);

    const resolvedCustomRole = formData.designation === 'other'
      ? (formData.customRoleTitle.trim() || 'Custom Administrator')
      : undefined;

    const newAdmin: SubAdminUser = {
      id: `admin-${Date.now()}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: phoneCheck.formatted || formData.phone,
      telegramUsername: formData.telegramUsername.trim(),
      avatarUrl: formData.avatarUrl || '',
      password: formData.password,
      city: formData.city,
      subcity: formData.subcity,
      specificArea: formData.specificArea.trim(),
      landmark: formData.landmark.trim(),
      designation: formData.designation,
      role: formData.designation,
      roleTitle: resolvedCustomRole || formData.roleTitle,
      customRoleTitle: resolvedCustomRole,
      status: 'active',
      addedAt: new Date().toISOString().split('T')[0],
      lastActive: 'Newly Registered',
      permissions: perms,
    };

    // Store password for later signin validation across all devices
    try {
      localStorage.setItem(`ador_password_${newAdmin.email.toLowerCase()}`, formData.password);
      localStorage.setItem(`ador_user_role_${newAdmin.email.toLowerCase()}`, 'admin');
      syncCredentialsToServer({
        email: newAdmin.email.toLowerCase(),
        password: formData.password,
        role: 'admin',
        name: newAdmin.name,
      });
    } catch (e) {
      console.warn('Could not store credentials in localStorage', e);
    }

    setIsSubmitting(false);
    setIsSuccess(true);
    onSubmit(newAdmin);
  };

  return (
    <div 
      className="fixed inset-0 z-50 min-h-[100dvh] max-h-[100dvh] overflow-y-auto overflow-x-hidden overscroll-contain bg-[#004AAD]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-2xl max-h-[92dvh] h-fit flex flex-col bg-white dark:bg-[#004AAD] rounded-2xl shadow-2xl border border-[#004AAD] dark:border-white overflow-hidden text-[#004AAD] dark:text-white my-auto">
        
        {/* Header - Strictly #004AAD Brand Blue and White with Far Top-Right Snapped 'X' */}
        <div className="w-full flex items-center justify-between bg-[#004AAD] text-white px-4 sm:px-5 py-3.5 relative shrink-0 border-b border-white">
          <div className="flex items-center gap-3 min-w-0 pr-2">
            <div className="p-2 rounded-xl bg-[#004AAD] backdrop-blur-xs border border-white shrink-0 text-white">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <span className="px-2.5 py-0.5 rounded-full bg-[#004AAD] text-white text-[10px] font-bold uppercase tracking-wider inline-block mb-0.5">
                {authTr.adminRegHeaderBadge}
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight truncate">{authTr.adminRegTitle}</h2>
              <p className="text-xs text-white truncate">
                {authTr.adminRegSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Registration modal"
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 ml-1 cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-white dark:bg-[#004AAD] rounded-full flex items-center justify-center mx-auto text-[#004AAD] dark:text-white">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#004AAD] dark:text-white">{authTr.adminSuccessTitle}</h3>
            <p className="text-xs text-[#004AAD] dark:text-white max-w-md mx-auto">
              {authTr.adminSuccessDesc}
            </p>
          </div>
        ) : (
          <form
            ref={formScrollRef}
            onSubmit={handleSubmit}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
                e.preventDefault();
              }
            }}
            className="app-modal-body p-4 sm:p-5 pb-10 sm:pb-6 space-y-4 custom-scrollbar"
          >
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#004AAD] shrink-0 mt-0.5 dark:text-white" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Staff Credentials */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-[#004AAD] dark:text-white uppercase tracking-wider">
                {authTr.adminCredentialsSection}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {govTr.staffFullNameLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => {
                      setFormData({ ...formData, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Dr. Alula Kebede"
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                      fieldErrors.name 
                        ? 'border-[#004AAD] ring-2 ring-[#004AAD] dark:ring-white' 
                        : 'border-[#004AAD] dark:border-white'
                    } bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                  />
                  {fieldErrors.name && (
                    <p className="text-[11px] text-[#004AAD] mt-1 dark:text-white">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Profile Photo Upload */}
                <div className="sm:col-span-2 p-3 rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] space-y-2 text-[#004AAD] dark:text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#004AAD] dark:text-white flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-[#004AAD] dark:text-white" />
                      <span>Admin Profile Picture (Optional - Upload from Device)</span>
                    </span>
                    {formData.avatarUrl && (
                      <span className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Photo Attached
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {formData.avatarUrl && formData.avatarUrl.trim() !== '' ? (
                      <div className="relative group">
                        <img
                          src={formData.avatarUrl}
                          alt="Admin Preview"
                          className="w-12 h-12 rounded-xl object-cover border-2 border-[#004AAD] shadow-xs dark:border-white"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, avatarUrl: '' }))}
                          className="absolute -top-1 -right-1 p-1 rounded-full bg-[#004AAD] text-white hover:bg-[#004AAD] shadow-xs"
                          title="Remove picture"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#004AAD] border-2 border-dashed border-[#004AAD] dark:border-white flex items-center justify-center text-[#004AAD] dark:text-white">
                        <Camera className="w-4 h-4" />
                      </div>
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#004AAD] hover:bg-[#004AAD] text-white text-xs font-bold transition-colors shadow-2xs">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{formData.avatarUrl ? 'Change Device Photo' : 'Upload from Device'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleRealtimePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {govTr.staffEmailLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => {
                      setFormData({ ...formData, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: undefined }));
                    }}
                    placeholder="e.g. alula.k@adortutorial.com"
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                      fieldErrors.email 
                        ? 'border-[#004AAD] ring-2 ring-[#004AAD] dark:ring-white' 
                        : 'border-[#004AAD] dark:border-white'
                    } bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                  />
                  {fieldErrors.email && (
                    <p className="text-[11px] text-[#004AAD] mt-1 dark:text-white">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {govTr.phoneLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onBlur={handlePhoneBlur}
                    onChange={e => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (fieldErrors.phone) setFieldErrors(prev => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="0911XXXXXX or +251 91 123 4567"
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                      fieldErrors.phone 
                        ? 'border-[#004AAD] ring-2 ring-[#004AAD] dark:ring-white' 
                        : 'border-[#004AAD] dark:border-white'
                    } bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                  />
                  {fieldErrors.phone && (
                    <p className="text-[11px] text-[#004AAD] mt-1 dark:text-white">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {authTr.telegramLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.telegramUsername}
                    onChange={e => {
                      setFormData({ ...formData, telegramUsername: e.target.value });
                      if (fieldErrors.telegramUsername) setFieldErrors(prev => ({ ...prev, telegramUsername: undefined }));
                    }}
                    placeholder="@admin_handle"
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border ${
                      fieldErrors.telegramUsername 
                        ? 'border-[#004AAD] ring-2 ring-[#004AAD] dark:ring-white' 
                        : 'border-[#004AAD] dark:border-white'
                    } bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]`}
                  />
                  {fieldErrors.telegramUsername && (
                    <p className="text-[11px] text-[#004AAD] mt-1 dark:text-white">{fieldErrors.telegramUsername}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                  {govTr.rolePresetLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                </label>
                <select
                  value={formData.designation}
                  onChange={e => {
                    const des = e.target.value as AdminDesignation;
                    let title = 'Sub-Admin';
                    if (des === 'academic_coordinator') title = 'Academic Director & Curriculum Matcher';
                    else if (des === 'finance_officer') title = 'Finance & Bank Verification Officer';
                    else if (des === 'counselor') title = 'Student & Parent Academic Counselor';
                    else if (des === 'operations_manager') title = 'Operations & Job Postings Manager';
                    else if (des === 'super_admin') title = 'Super Administrator';
                    else if (des === 'other') title = formData.customRoleTitle || 'Custom Administrator';

                    setFormData(prev => ({
                      ...prev,
                      designation: des,
                      roleTitle: title,
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                >
                  <option value="academic_coordinator">{govTr.presetAcademic}</option>
                  <option value="finance_officer">{govTr.presetFinance}</option>
                  <option value="counselor">{govTr.presetCounselor}</option>
                  <option value="operations_manager">{govTr.presetOperations}</option>
                  <option value="super_admin">{govTr.presetSuperAdmin}</option>
                  <option value="other">Other / Specify the Role</option>
                </select>
                {formData.designation === 'other' && (
                  <input
                    type="text"
                    required
                    value={formData.customRoleTitle}
                    onChange={e => setFormData(prev => ({ ...prev, customRoleTitle: e.target.value, roleTitle: e.target.value || 'Custom Administrator' }))}
                    placeholder="Specify custom role title (e.g., Regional Field Coordinator)"
                    className="mt-2 w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                )}
              </div>

              {/* Password & Security Credentials */}
              <div className="pt-2 border-t border-[#004AAD] dark:border-white space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#004AAD] dark:text-white">
                  <Lock className="w-4 h-4 text-[#004AAD] dark:text-white" />
                  <span>{authTr.passwordFieldLabel} &amp; Security Verification</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <PasswordValidatorField
                      value={formData.password}
                      onChange={val => {
                        setFormData({ ...formData, password: val });
                        if (fieldErrors.password) setFieldErrors(prev => ({ ...prev, password: undefined }));
                      }}
                      label={authTr.passwordFieldLabel + " *"}
                      placeholder={authTr.newPasswordPlaceholder}
                      id="admin-reg-password"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-semibold text-[#004AAD] dark:text-white">
                        {authTr.confirmPasswordFieldLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                      </label>
                      {formData.confirmPassword && (
                        <span className={`text-[10px] font-bold ${formData.password === formData.confirmPassword ? 'text-[#004AAD] dark:text-white' : 'text-[#004AAD]'}`}>
                          {formData.password === formData.confirmPassword ? authTr.passwordMatchSuccess : authTr.passwordMismatchError}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        value={formData.confirmPassword}
                        onChange={e => {
                          setFormData({ ...formData, confirmPassword: e.target.value });
                          if (fieldErrors.confirmPassword) setFieldErrors(prev => ({ ...prev, confirmPassword: undefined }));
                        }}
                        placeholder={authTr.confirmPasswordPlaceholder}
                        maxLength={24}
                        className={`w-full px-3.5 py-2 text-xs rounded-xl border bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white pr-10 focus:outline-none focus:ring-2 ${
                          !formData.confirmPassword 
                            ? 'border-[#004AAD] dark:border-white focus:ring-[#004AAD]'
                            : formData.password === formData.confirmPassword 
                            ? 'border-[#004AAD] focus:ring-[#004AAD]' 
                            : 'border-[#004AAD] focus:ring-[#004AAD]'
                        }`}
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

                    <p className="text-[10px] text-[#004AAD] dark:text-white">
                      Re-enter password to enable subsequent sign ins to the Admin Management Console.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ADAPTIVE ETHIOPIAN LOCATION */}
            <div className="pt-3 border-t border-[#004AAD] dark:border-white space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#004AAD] dark:text-white">
                <MapPin className="w-4 h-4 text-[#004AAD] dark:text-white" />
                <span>{authTr.adminLocationSection}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Adaptive City */}
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {authTr.adminCityLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <select
                    value={formData.city}
                    onChange={e => handleCityChange(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white focus:ring-2 focus:ring-[#004AAD] font-semibold"
                  >
                    {ETHIOPIAN_CITIES.map(c => (
                      <option key={c} value={c}>{getLocalizedLocation(c, language)}</option>
                    ))}
                  </select>
                </div>

                {/* Adaptive Sub-City */}
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {authTr.adminSubcityLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <select
                    value={formData.subcity}
                    onChange={e => handleSubcityChange(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
                  >
                    {availableSubcities.map(sc => (
                      <option key={sc} value={sc}>{getLocalizedLocation(sc, language)}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Adaptive Specific Area & Landmark */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {authTr.adminAreaLabel} <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.specificArea}
                    onChange={e => setFormData({ ...formData, specificArea: e.target.value })}
                    placeholder={`e.g. ${suggestedAreas.slice(0, 2).join(', ')}`}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] placeholder:text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
                  />
                  {suggestedAreas.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {suggestedAreas.slice(0, 3).map(area => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => setFormData({ ...formData, specificArea: area })}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border border-[#004AAD] dark:border-white text-[10px] hover:bg-white transition-colors"
                        >
                          + {area}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004AAD] dark:text-white mb-1">
                    {authTr.adminLandmarkLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={e => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder={`e.g. Near ${suggestedLandmarks[0] || 'Main Square'}`}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] placeholder:text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] font-semibold"
                  />
                  {suggestedLandmarks.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {suggestedLandmarks.slice(0, 2).map(lm => (
                        <button
                          key={lm}
                          type="button"
                          onClick={() => setFormData({ ...formData, landmark: lm })}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white text-[10px] hover:bg-white transition-colors"
                        >
                          + {lm}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#004AAD] dark:border-white">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border-2 border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-xs font-bold text-[#004AAD] dark:text-white hover:bg-[#004AAD] hover:text-white dark:hover:bg-white dark:hover:text-[#004AAD] transition-colors cursor-pointer active:opacity-75"
              >
                {govTr.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#004AAD] dark:bg-white hover:bg-[#003380] text-white dark:text-[#004AAD] font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:opacity-75"
              >
                {isSubmitting ? (
                  <span>{authTr.adminRegisteringBtn}</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{authTr.adminCompleteBtn}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
