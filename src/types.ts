export type UserRole = 'guest' | 'parent' | 'tutor' | 'admin';
export type ActiveView = 'website' | 'parent' | 'tutor' | 'admin';
export type SupportedLanguage = 
  | 'en' // English
  | 'am' // Amharic
  | 'om' // Afaan Oromoo
  | 'ti' // Tigrinya
  | 'so' // Somali
  | 'ar' // Arabic (العربية)
  | 'fr' // French (Français)
  | 'es' // Spanish (Español)
  | 'de' // German (Deutsch)
  | 'zh' // Chinese (中文)
  | 'sw'; // Swahili (Kiswahili)

export type AdminDesignation = 
  | 'super_admin' 
  | 'academic_coordinator' 
  | 'finance_officer' 
  | 'operations_manager' 
  | 'counselor'
  | 'other';

export interface AdminPermissions {
  canVerifyPayments: boolean;
  canVerifyTutors: boolean;
  canPostJobs: boolean;
  canApproveReports: boolean;
  canManageApplications: boolean;
  canAssignRoles: boolean; // restricted strictly to super_admin
}

export interface SubAdminUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  telegramUsername?: string;
  avatarUrl?: string;
  password?: string;
  city?: string;
  subcity?: string;
  specificArea?: string;
  landmark?: string;
  designation: AdminDesignation;
  role?: AdminDesignation | string;
  roleTitle: string;
  customRoleTitle?: string;
  status: 'active' | 'suspended';
  addedAt: string;
  lastActive?: string;
  permissions: AdminPermissions;
}

export type TutorProfileStatus = 'PENDING_VERIFICATION' | 'PROFILE_APPROVED' | 'DECLINED';
export type TutorMembership500Status = 'UNPAID' | 'RECEIPT_SUBMITTED' | 'VERIFIED' | 'DECLINED';

export interface CurrentUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  status?: string;
  profileStatus?: TutorProfileStatus;
  membership500Status?: TutorMembership500Status;
  adminDesignation?: AdminDesignation;
  permissions?: AdminPermissions;
}

// 19 Requests for Parent / Student Registration (from official Google Form)
export interface ParentRegistration19 {
  id: string;
  submittedAt: string;
  // Step 1: Student & Parent Profile (1-5)
  studentFullName: string;
  parentFullName: string;
  email: string;
  password?: string;
  phoneNumber1: string;
  phoneNumber2: string;
  // Step 2: Location & Communication (6-11)
  telegramUsername: string;
  availableCommunicationTime: string[];
  communicationMethod: string[];
  city: string;
  subcity: string;
  specificArea: string;
  landmark?: string;
  deliveryMode?: string;
  // Step 3: Academic Requirements & Schedule (12-18)
  studentGradeLevel: string[];
  studentCurrentSchool: string;
  requestedSubjects: string;
  tutorProgramSubscription: string[];
  selectedServices?: string[];
  nationalCurriculumGrade?: string;
  intlCurriculumName?: string;
  intlCurriculumGradeText?: string;
  nationalExamGrade?: string;
  checkpointIntlName?: string;
  checkpointGradeText?: string;
  internationalCurriculum?: string;
  internationalGrades?: string;
  internationalExamGrade?: string;
  specialNeedsTypes?: string[];
  specialNeedsCustomText?: string;
  customUnlistedServiceText?: string;
  customLanguageText?: string;
  tutorDaysPerWeek: string[];
  tutorPreferredTimeBlock: string[];
  hourlySubscriptionTier: string;
  // Step 4: Plan, Verification & Notes (19)
  yearlyPlanCommitment: string;
  additionalNotes?: string;
  transactionReference?: string;
  receiptScreenshotUrl?: string;
  profilePictureUrl?: string;
  avatarUrl?: string;
  paymentMethod?: string;
  status: 'pending' | 'verified' | 'contacted' | 'rejected' | 'declined' | 'locked';
  updatedAt?: number;
}

// 21 Requests for Tutor Registration (from official Google Form)
export interface TutorRegistration21 {
  id: string;
  submittedAt: string;
  // Step 1: Personal & Contact (1-8)
  profilePictureUrl: string;
  fullName: string;
  gender: 'Male' | 'Female';
  phoneNumber: string;
  mobileNumber: string;
  city: string;
  specificArea: string;
  email: string;
  password?: string;
  telegramUsername: string;
  // Step 2: Religion & Qualifications (9-13)
  religion: 'Orthodox' | 'Muslim' | 'Protestant' | 'Other';
  qualificationTier: 'PhD' | 'MSc/MA' | 'BSc/BA/LLB' | 'Student(University)' | 'Certificate';
  fieldOfStudy: string;
  studentAcademicYear?: string;
  tutorTeachingPreferences: string[];
  // Step 3: Teaching Preferences & Experience (14-19)
  jobSitePreference: string[];
  expNationalCurriculum: 'Yes' | 'No';
  yearsOfExperience: string;
  expInternationalCurriculum: 'Yes' | 'No' | 'Maybe';
  internationalCurriculums: string[];
  internationalUniversity?: string;
  leadershipExperience: 'Yes' | 'No' | 'Maybe';
  // Step 4: Locations, Documents & Agreement (20-21)
  preferredLocations: string[]; // >= 2 places
  nationalIdUrl: string;
  universityStudentIdUrl?: string;
  cvResumeUrl: string;
  highestTierDocUrl?: string;
  tempoUrl?: string;
  transcriptUrl?: string;
  entranceExamUrl?: string;
  coverLetterText?: string;
  documentMeta?: Record<string, { name: string; size?: number; type?: string; uploadedAt?: string; sha256Hash?: string }>;
  agreedTerms: boolean;
  serviceFeeModel?: '70_percent_single' | '25_percent_monthly' | '60_percent_first_month' | '23_percent_monthly';
  landmark?: string;
  customInternationalCurriculum?: string;
  registrationDate?: string;
  status: 'pending_review' | 'approved' | 'rejected' | 'declined' | 'locked';
  profileStatus?: TutorProfileStatus;
  membership500Status?: TutorMembership500Status;
  accreditationStatus?: 'pending' | 'approved' | 'declined';
  membershipStatus?: 'unpaid' | 'pending_verification' | 'verified' | 'declined';
  membershipMethod?: string;
  membershipReference?: string;
  membershipReceiptUrl?: string;
  payoutPhone?: string;
  abyssiniaAccount?: string;
  updatedAt?: number;
}

export interface EducationalLevelItem {
  id: string;
  title: string;
  grades: string;
  description: string;
  image: string;
  rating: number;
  highlight: string;
  subjects: string[];
  badge: string;
  imageAlt?: string;
  dataPrompt?: string;
}

export interface PaymentRecord {
  id: string;
  parentId: string;
  parentName: string;
  parentEmail: string;
  studentName: string;
  month: string;
  method: 'Commercial Bank of Ethiopia (CBE)' | 'Telebirr' | 'Bank of Abyssinia (BOA)' | string;
  reference: string;
  amount: number;
  screenshotUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  adminNotes?: string;
  updatedAt?: number;
}

export interface TutorProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  specialties: string[];
  education: string;
  profileStatus?: TutorProfileStatus;
  membership500Status?: TutorMembership500Status;
  accreditationStatus?: 'pending' | 'approved' | 'declined';
  membershipStatus: 'unpaid' | 'pending_verification' | 'verified' | 'declined';
  membershipMethod?: string;
  membershipReference?: string;
  membershipReceiptUrl?: string;
  membershipDate?: string;
  rating?: number;
  studentsCount?: number;
  totalHours?: number;
  hourlyRate?: number;
  bio?: string;
  verifiedBadges?: string[];
  subjects?: string[];
  highestTierDocUrl?: string;
  tempoUrl?: string;
  transcriptUrl?: string;
  entranceExamUrl?: string;
  cvResumeUrl?: string;
  nationalIdUrl?: string;
  universityStudentIdUrl?: string;
  coverLetterText?: string;
  documentMeta?: Record<string, { name: string; size?: number; type?: string; uploadedAt?: string; sha256Hash?: string }>;
  status?: string;
  updatedAt?: number;
}

export interface TutoringJob {
  id: string;
  title: string;
  grade: string;
  subject: string;
  curriculum?: string;
  location: string;
  rate: string;
  monthlyEstimate: number; // in ETB
  schedule: string;
  description: string;
  status: 'open' | 'assigned' | 'closed';
  postedDate: string;
  requirements?: string;
  genderPreference?: 'Male' | 'Female' | 'Both / No Preference';
  capacity?: number;
  tutorsNeeded?: number;
  filledCount?: number;
  isClosed?: boolean;
  updatedAt?: number;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  tutorId: string;
  tutorName: string;
  tutorEmail: string;
  tutorPhone: string;
  coverNote: string;
  status: 'pending' | 'approved' | 'declined';
  serviceFeeChoice?: '60_percent_first_month' | '23_percent_monthly';
  serviceFeeStatus: 'unpaid' | 'pending_verification' | 'approved' | 'rejected';
  serviceFeeMethod?: string;
  serviceFeeReference?: string;
  serviceFeeReceiptUrl?: string;
  payoutPhone?: string;
  abyssiniaAccount?: string;
  appliedDate: string;
}

export interface MonthlyReport {
  id: string;
  tutorId: string;
  tutorName: string;
  studentName: string;
  parentEmail: string;
  month: string;
  totalHours: number;
  overallScore: 'Excellent (Straight A / 90%+)' | 'Very Good (B+ to A / 80-89%)' | 'Good - Steady Improvement (70-79%)' | 'Needs More Attention / Practice (<70%)' | 'Exceeds Expectations (A)';
  strengths: string;
  improvements: string;
  reportPdfUrl?: string;
  reportPdfFileName?: string;
  reportPdfFileSizeMb?: string;
  status: 'pending_admin' | 'approved_for_parent' | 'dispatched_to_parent' | 'rejected';
  adminNotes?: string;
  parentDecision: 'pending' | 'accepted' | 'declined';
  parentFeedback?: string;
  submittedDate: string;
  adminApprovedDate?: string;
  parentRespondedDate?: string;
  grade?: string;
}

export interface TutorMonthlyPayout {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorEmail: string;
  tutorPhone?: string;
  studentName: string;
  month: string;
  teachingHours: number;
  amount: number;
  method: 'Commercial Bank of Ethiopia (CBE)' | 'Telebirr' | 'Bank of Abyssinia (BOA)' | string;
  reference: string;
  receiptScreenshotUrl: string;
  disbursedDate: string;
  notes?: string;
  status: 'sent' | 'received';
}

export interface DailyAttendanceRecord {
  id: string;
  tutorId?: string;
  tutorName: string;
  studentName: string;
  parentEmail?: string;
  date: string;
  hours: string;
  subject: string;
  topicsCovered?: string;
  parentConfirmationStatus?: 'confirmed' | 'pending' | 'unconfirmed';
  rejectionReason?: string;
  strengths: string;
  improvements: string;
  screenshotUrl: string;
  fileSizeMb: string;
  status: 'verified' | 'pending' | 'rejected';
  submittedAt?: string;
}

export interface ParentMessageQuery {
  id: string;
  parentName: string;
  studentName?: string;
  phone: string;
  email?: string;
  telegram?: string;
  subjectOrGrade: string;
  location?: string;
  message: string;
  submittedAt: string;
  status: 'new' | 'contacted' | 'resolved';
  adminNotes?: string;
}
