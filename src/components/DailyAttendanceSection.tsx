import React, { useState, useEffect } from 'react';
import { CheckCircle2, Clock, Upload, Image, FileCheck2, AlertCircle, Eye, X, Calendar, User, BookOpen } from 'lucide-react';
import { SupportedLanguage } from '../types';
import {
  getLocalizedPersonName,
  getLocalizedMonth,
  getLocalizedGrade,
  getLocalizedSubject,
  getLocalizedStatusPill,
  getLocalizedDate,
  getRtlLayoutAttrs,
} from '../data/dashboardLocalization';
import { getDashboardCardTranslations } from '../data/dashboardCardTranslations';
import { getAdminMultilingualTranslations } from '../data/adminMultilingualSections';
import { getDeskLocalization } from '../data/deskLocalization';
import { getPortalTranslations } from '../data/portalTranslations';
import { compressFileToDataUrl } from '../utils/imageCompressor';

import { syncManager } from '../utils/syncManager';

export interface DailyAttendanceLog {
  id: string;
  tutorId?: string;
  tutorName?: string;
  tutorEmail?: string;
  studentName: string;
  parentEmail: string;
  date: string;
  hours: string;
  subject: string;
  topicsCovered?: string;
  parentConfirmationStatus?: 'confirmed' | 'pending' | 'unconfirmed';
  strengths: string;
  improvements: string;
  screenshotUrl: string;
  fileSizeMb: string;
  status: 'verified' | 'pending' | 'rejected';
  rejectionReason?: string;
  submittedAt?: string;
}

export interface AssignedStudentOption {
  studentName: string;
  gradeLevel: string;
  parentEmail: string;
  subject?: string;
  jobId?: string;
}

interface DailyAttendanceSectionProps {
  tutorId?: string;
  tutorName: string;
  tutorEmail?: string;
  assignedStudents?: AssignedStudentOption[];
  language?: SupportedLanguage;
  showToast: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
  onViewScreenshot?: (url: string, title: string) => void;
}

export const DailyAttendanceSection: React.FC<DailyAttendanceSectionProps> = ({
  tutorId = '',
  tutorName,
  tutorEmail = '',
  assignedStudents = [],
  language = 'en',
  showToast,
  onViewScreenshot,
}) => {
  const effectiveStudents: AssignedStudentOption[] = assignedStudents;

  const [studentName, setStudentName] = useState(effectiveStudents[0]?.studentName || '');
  const [parentEmail, setParentEmail] = useState(effectiveStudents[0]?.parentEmail || '');
  const [tutoringDate, setTutoringDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [sessionHours, setSessionHours] = useState('2');
  const [subjectTopic, setSubjectTopic] = useState(effectiveStudents[0]?.subject || '');
  const [topicsCovered, setTopicsCovered] = useState('');
  const [parentConfirmationStatus, setParentConfirmationStatus] = useState<'confirmed' | 'pending' | 'unconfirmed'>('confirmed');
  const [todayStrengths, setTodayStrengths] = useState('');
  const [todayFollowUp, setTodayFollowUp] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotSizeStr, setScreenshotSizeStr] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activePreviewUrl, setActivePreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (effectiveStudents.length > 0) {
      const match = effectiveStudents.find(s => s.studentName === studentName) || effectiveStudents[0];
      if (match) {
        setStudentName(match.studentName);
        setParentEmail(match.parentEmail);
        if (match.subject) setSubjectTopic(match.subject);
      }
    }
  }, [assignedStudents]);

  const handleStudentChange = (selectedName: string) => {
    setStudentName(selectedName);
    const match = effectiveStudents.find(s => s.studentName === selectedName);
    if (match) {
      setParentEmail(match.parentEmail);
      if (match.subject) setSubjectTopic(match.subject);
    }
  };

  const cardTr = getDashboardCardTranslations(language);
  const admTr = getAdminMultilingualTranslations(language);
  const deskT = getDeskLocalization(language);
  const pt = getPortalTranslations(language).tutor;

  // Stored daily logs (strictly real submissions, zero mock records)
  const [logs, setLogs] = useState<DailyAttendanceLog[]>(() => {
    const saved = localStorage.getItem('ador_daily_attendance_logs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((l: any) => l && l.id !== 'att-1' && l.id !== 'att-2');
        }
      } catch (e) {}
    }
    return [];
  });

  useEffect(() => {
    const syncLogsFromStorage = () => {
      try {
        const raw = localStorage.getItem('ador_daily_attendance_logs');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setLogs(parsed);
        }
      } catch {
        // ignore parse errors
      }
    };

    const unsubscribe = syncManager.subscribe((event) => {
      if ((event.key === 'ador_daily_attendance_logs' || event.key === '*') && Array.isArray(event.value)) {
        setLogs(event.value);
      } else if (event.key === '*') {
        syncLogsFromStorage();
      }
    });

    const handleStorageEvent = (e: StorageEvent) => {
      if (!e.key || e.key === 'ador_daily_attendance_logs') {
        syncLogsFromStorage();
      }
    };

    window.addEventListener('storage', handleStorageEvent);
    window.addEventListener('ador_storage_updated', syncLogsFromStorage);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', handleStorageEvent);
      window.removeEventListener('ador_storage_updated', syncLogsFromStorage);
    };
  }, []);

  const myLogs = React.useMemo(() => {
    const normTutorEmail = (tutorEmail || '').trim().toLowerCase();
    const normTutorId = String(tutorId || '').trim();
    const normTutorName = (tutorName || '').trim().toLowerCase();
    return logs.filter((l) => {
      const logEmail = (l.tutorEmail || '').trim().toLowerCase();
      if (normTutorEmail && logEmail) {
        return normTutorEmail === logEmail;
      }
      const logId = String(l.tutorId || '').trim();
      if (normTutorId && logId) {
        return normTutorId === logId;
      }
      if (!logId && !logEmail && normTutorName && l.tutorName) {
        return l.tutorName.trim().toLowerCase() === normTutorName;
      }
      return false;
    });
  }, [logs, tutorId, tutorName, tutorEmail]);

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Strict validation: <= 2MB (2 * 1024 * 1024 = 2,097,152 bytes)
    const MAX_SIZE_BYTES = 2 * 1024 * 1024;
    const sizeInMb = file.size / (1024 * 1024);

    if (file.size > MAX_SIZE_BYTES) {
      showToast(
        'error',
        `Selected file is ${sizeInMb.toFixed(2)} MB. Attendance screenshot must be less than or equal to 2 MB (2MG).`,
        'File Size Exceeded'
      );
      e.target.value = '';
      return;
    }

    setScreenshotFile(file);
    setScreenshotSizeStr(`${sizeInMb.toFixed(2)} MB`);

    compressFileToDataUrl(file, 800, 800, 0.75).then((dataUrl) => {
      setScreenshotUrl(dataUrl);
      showToast('success', `${cardTr.receiptAttached} (${sizeInMb.toFixed(2)} MB <= 2MB)`, cardTr.receiptAttached);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!screenshotUrl) {
      showToast('error', cardTr.dailyAttendanceDesc, cardTr.paymentScreenshotLabel);
      return;
    }

    if (!todayStrengths.trim() || !todayFollowUp.trim()) {
      showToast('error', pt.reportSubtitle, pt.reportTitle);
      return;
    }

    const matchedStu = effectiveStudents.find((s) => s.studentName === studentName);
    const resolvedParentEmail = (matchedStu?.parentEmail || parentEmail || '').trim();

    setIsSubmitting(true);
    const newEntry: DailyAttendanceLog = {
      id: 'att-' + Date.now(),
      tutorId,
      tutorName,
      tutorEmail: tutorEmail.trim().toLowerCase(),
      studentName,
      parentEmail: resolvedParentEmail,
      date: tutoringDate,
      hours: sessionHours,
      subject: subjectTopic.trim(),
      topicsCovered: topicsCovered.trim(),
      parentConfirmationStatus: 'pending',
      strengths: todayStrengths.trim(),
      improvements: todayFollowUp.trim(),
      screenshotUrl: screenshotUrl,
      fileSizeMb: screenshotSizeStr || '< 2.0 MB',
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    const updated = [newEntry, ...logs];
      setLogs(updated);
      try {
        localStorage.setItem('ador_daily_attendance_logs', JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      syncManager.broadcast('ador_daily_attendance_logs', updated);
      window.dispatchEvent(new CustomEvent('ador_attendance_updated', { detail: newEntry }));

      setIsSubmitting(false);
      setScreenshotUrl(null);
      setScreenshotFile(null);
      setScreenshotSizeStr('');
      setTodayStrengths('');
      setTodayFollowUp('');
      showToast('success', cardTr.dailyAttendanceTitle, getLocalizedStatusPill('Submitted', language));
  };

  return (
    <div className="space-y-8 animate-fade-in" {...getRtlLayoutAttrs(language)}>
      
      {/* Top Protocol Header */}
      <div className="bg-[#004AAD] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#004AAD] text-white text-xs font-bold border border-white uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>{admTr.dailyReportsHeaderBadge || cardTr.tabDailyAttendance}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {cardTr.dailyAttendanceTitle || 'Daily Session Attendance & Screenshot Submission'}
            </h3>
            <p className="text-xs sm:text-sm text-white max-w-2xl leading-relaxed">
              {cardTr.dailyAttendanceDesc || 'Tutors must upload an attendance screenshot on the day they tutor the student. Each submission must be ≤ 2MB and includes the daily session log.'}
            </p>
          </div>

          <div className="shrink-0 p-4 rounded-2xl bg-[#004AAD] border border-white text-center text-white">
            <span className="text-xs font-semibold text-white block uppercase tracking-wider">{cardTr.paymentScreenshotLabel}</span>
            <span className="text-2xl sm:text-3xl font-black text-white block mt-0.5">&le; 2.0 MB</span>
            <span className="text-[10px] text-white block">{admTr.badgeVerified}</span>
          </div>
        </div>
      </div>

      {/* Two Column Workspace: Submission Form on Left, History on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Daily Submission Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#004AAD] shadow-sm space-y-5 text-[#004AAD]">
          <div className="border-b border-[#004AAD] pb-3">
            <h4 className="text-base font-extrabold text-[#004AAD] flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#004AAD]" />
              <span>{cardTr.tabDailyAttendance}</span>
            </h4>
            <p className="text-xs text-[#004AAD] mt-0.5">
              {cardTr.dailyAttendanceDesc}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Assigned Student Placement (Parent link resolved automatically) */}
            <div>
              <label className="block text-xs font-bold text-[#004AAD] mb-1">
                {pt.studentNameLabel} <span className="text-[#004AAD]">*</span>
              </label>
              {effectiveStudents.length > 0 ? (
                <select
                  value={studentName}
                  onChange={(e) => handleStudentChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] font-bold focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                >
                  {effectiveStudents.map((stu) => (
                    <option key={`${stu.studentName}-${stu.parentEmail}`} value={stu.studentName}>
                      {getLocalizedPersonName(stu.studentName, language)} ({getLocalizedGrade(stu.gradeLevel, language)})
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder={pt.studentNameLabel}
                  className="w-full px-3 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] font-bold focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                />
              )}
              <span className="block text-[10px] font-semibold text-[#004AAD] mt-1">
                {cardTr.assignedStudentsLabel}
              </span>
            </div>

            {/* Date & Hours Tutored */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {admTr.colDateHours} <span className="text-[#004AAD]">*</span>
                </label>
                <input
                  type="date"
                  value={tutoringDate}
                  onChange={(e) => setTutoringDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {pt.hoursLabel} <span className="text-[#004AAD]">*</span>
                </label>
                <select
                  value={sessionHours}
                  onChange={(e) => setSessionHours(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] bg-white text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                >
                  <option value="1">1 {cardTr.hrsUnit || 'hr'}</option>
                  <option value="1.5">1.5 {cardTr.hrsUnit || 'hrs'}</option>
                  <option value="2">2 {cardTr.hrsUnit || 'hrs'}</option>
                  <option value="2.5">2.5 {cardTr.hrsUnit || 'hrs'}</option>
                  <option value="3">3 {cardTr.hrsUnit || 'hrs'}</option>
                </select>
              </div>
            </div>

            {/* Subject and Specific Lesson Topics Covered Today */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {pt.subjectLabel} <span className="text-[#004AAD]">*</span>
                </label>
                <input
                  type="text"
                  value={subjectTopic}
                  onChange={(e) => setSubjectTopic(e.target.value)}
                  placeholder={`${getLocalizedSubject('Mathematics', language)}, ${getLocalizedSubject('Physics', language)}`}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#004AAD] mb-1">
                  {admTr.colSubjectTopic} <span className="text-[#004AAD]">*</span>
                </label>
                <input
                  type="text"
                  value={topicsCovered}
                  onChange={(e) => setTopicsCovered(e.target.value)}
                  placeholder={admTr.colSubjectTopic}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Today's Student Comprehension & Strengths */}
            <div>
              <label className="block text-xs font-bold text-[#004AAD] mb-1">
                {pt.strengthsLabel} <span className="text-[#004AAD]">*</span>
              </label>
              <textarea
                value={todayStrengths}
                onChange={(e) => setTodayStrengths(e.target.value)}
                rows={2}
                placeholder={pt.strengthsLabel}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                required
              />
            </div>

            {/* Areas for Follow-up / Homework */}
            <div>
              <label className="block text-xs font-bold text-[#004AAD] mb-1">
                {pt.improvementsLabel} <span className="text-[#004AAD]">*</span>
              </label>
              <textarea
                value={todayFollowUp}
                onChange={(e) => setTodayFollowUp(e.target.value)}
                rows={2}
                placeholder={pt.improvementsLabel}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#004AAD] text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                required
              />
            </div>

            {/* Attendance Screenshot Upload (Strictly <= 2MB) */}
            <div className="p-4 rounded-2xl bg-white border border-[#004AAD] space-y-2 text-[#004AAD]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#004AAD] flex items-center gap-1.5">
                  <Image className="w-4 h-4 text-[#004AAD]" />
                  <span>{admTr.colSessionProof} (&le; 2MB)</span>
                </label>
                {screenshotSizeStr && (
                  <span className="text-[11px] font-bold text-[#004AAD] bg-white px-2 py-0.5 rounded-md">
                    {screenshotSizeStr}
                  </span>
                )}
              </div>

              {screenshotUrl && screenshotUrl.trim() !== '' ? (
                <div className="relative rounded-xl overflow-hidden border border-[#004AAD] bg-white p-2 flex items-center justify-between text-[#004AAD]">
                  <div className="flex items-center gap-3">
                    <img
                      src={screenshotUrl}
                      alt="Candid attendance proof and session notes of Ethiopian student study session"
                      data-prompt="Candid attendance proof showing academic calculations and handwritten study exercises of Ethiopian student"
                      className="w-14 h-14 object-cover rounded-lg border border-[#004AAD] cursor-pointer"
                      onClick={() => setActivePreviewUrl(screenshotUrl)}
                    />
                    <div>
                      <p className="text-xs font-bold text-[#004AAD] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD]" />
                        <span>{cardTr.receiptAttached}</span>
                      </p>
                      <p className="text-[11px] text-[#004AAD]">
                        {screenshotFile?.name || 'attendance-proof.png'} ({screenshotSizeStr})
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setScreenshotUrl(null);
                      setScreenshotFile(null);
                      setScreenshotSizeStr('');
                    }}
                    title={deskT.deleteBtn}
                    className="ador-detach-btn px-2.5 py-1.5 rounded-lg bg-white text-[#004AAD] border-[1.5px] border-[#004AAD] hover:bg-[#004AAD] hover:text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{deskT.deleteBtn}</span>
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer border-2 border-dashed border-[#004AAD] hover:border-[#004AAD] rounded-xl p-4 bg-white hover:bg-white transition-all flex flex-col items-center justify-center text-center text-[#004AAD]">
                  <Upload className="w-6 h-6 text-[#004AAD] mb-1" />
                  <span className="text-xs font-bold text-[#004AAD]">
                    {cardTr.dropzoneUploadText}
                  </span>
                  <span className="text-[11px] text-[#004AAD] mt-0.5">
                    {cardTr.dropzoneHintText} • &le; 2 MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>{getLocalizedStatusPill('Pending', language)}...</span>
                </>
              ) : (
                <>
                  <FileCheck2 className="w-4 h-4" />
                  <span>{cardTr.tabDailyAttendance}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Real-Time Daily Report Status Tracker Table & Detailed Logs */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#004AAD] shadow-sm space-y-4 text-[#004AAD]">
          <div className="flex items-center justify-between border-b-2 border-[#004AAD] pb-3">
            <div>
              <h4 className="text-base font-extrabold text-[#004AAD]">
                {admTr.dailyReportsHeaderTitle}
              </h4>
              <p className="text-xs text-[#004AAD]">
                {admTr.dailyReportsHeaderDesc}
              </p>
            </div>
            <span className="text-xs font-bold text-[#004AAD] bg-white px-2.5 py-1 rounded-full border-2 border-[#004AAD] shrink-0 ml-auto">
              {myLogs.length} {admTr.tabDailyReports}
            </span>
          </div>

          {/* Summary Status Table */}
          <div className="overflow-x-auto rounded-2xl border-2 border-[#004AAD]">
            <table className="w-full text-left text-xs text-[#004AAD]">
              <thead className="bg-[#004AAD] text-white font-black uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">{admTr.colStudentParent}</th>
                  <th className="py-2.5 px-2">{cardTr.thHours}</th>
                  <th className="py-2.5 px-2">{admTr.colStatus}</th>
                  <th className="py-2.5 px-3">{admTr.colVerificationAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#004AAD]">
                {myLogs.length === 0 ? (
                  <tr className="bg-white">
                    <td colSpan={4} className="py-6 px-3 text-center font-semibold text-xs">
                      {cardTr.noReportsSubmittedYet}
                    </td>
                  </tr>
                ) : (
                  myLogs.map((log) => (
                    <tr key={`row-${log.id}`} className="bg-white">
                      <td className="py-2.5 px-3 font-bold">
                        <span className="block">{getLocalizedPersonName(log.studentName, language)}</span>
                        <span className="text-[10px] font-mono">{getLocalizedDate(log.date, language)} • {getLocalizedSubject(log.subject, language)}</span>
                      </td>
                      <td className="py-2.5 px-2 font-black">{log.hours}h</td>
                      <td className="py-2.5 px-2">
                        {log.status === 'verified' && (
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-[#004AAD] text-white">
                            {getLocalizedStatusPill('Approved', language)}
                          </span>
                        )}
                        {log.status === 'pending' && (
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-white text-[#004AAD] border border-[#004AAD]">
                            {getLocalizedStatusPill('Pending Verification', language)}
                          </span>
                        )}
                        {log.status === 'rejected' && (
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-[#004AAD] text-white">
                            {getLocalizedStatusPill('Declined', language)}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] font-semibold">
                        {log.status === 'rejected' ? (
                          <span className="font-black underline">
                            {log.rejectionReason || getLocalizedStatusPill('Declined', language)}
                          </span>
                        ) : log.status === 'verified' ? (
                          <span>{admTr.badgeVerified}</span>
                        ) : (
                          <span>{admTr.badgePendingReview}</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {myLogs.map((log) => (
              <div
                key={log.id}
                className={`p-4 rounded-2xl bg-white border-2 border-[#004AAD] ${
                  log.status === 'rejected' ? 'ring-2 ring-[#004AAD]' : ''
                } transition-all space-y-2.5 text-[#004AAD]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-[#004AAD] block">
                      {getLocalizedPersonName(log.studentName, language)}
                    </span>
                    <span className="text-[11px] text-[#004AAD] font-medium">
                      {getLocalizedSubject(log.subject, language)} {log.topicsCovered ? `• ${log.topicsCovered}` : ''}
                    </span>
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#004AAD] bg-white px-2 py-0.5 rounded-md border border-[#004AAD]">
                      <CheckCircle2 className="w-3 h-3 text-[#004AAD]" />
                      <span>{log.hours}h ({getLocalizedDate(log.date, language)})</span>
                    </span>
                    {log.status === 'verified' && (
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-[#004AAD] text-white">
                        {getLocalizedStatusPill('Approved', language)}
                      </span>
                    )}
                    {log.status === 'pending' && (
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-white text-[#004AAD] border border-[#004AAD]">
                        {getLocalizedStatusPill('Pending Verification', language)}
                      </span>
                    )}
                    {log.status === 'rejected' && (
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-[#004AAD] text-white">
                        {getLocalizedStatusPill('Declined', language)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Parent Confirmation Status */}
                {log.parentConfirmationStatus && (
                  <div className="text-[11px] text-[#004AAD] flex items-center gap-1.5 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#004AAD]" />
                    <span>{cardTr.thParentApproval}:</span>
                    <span className="font-bold capitalize">{getLocalizedStatusPill(log.parentConfirmationStatus, language)}</span>
                  </div>
                )}

                {/* Rejection Alert Box with Resubmit Action */}
                {log.status === 'rejected' && (
                  <div className="p-3 rounded-xl bg-white border-2 border-[#004AAD] text-[#004AAD] space-y-2">
                    <div className="flex items-center gap-1.5 font-black text-xs">
                      <AlertCircle className="w-4 h-4 text-[#004AAD] shrink-0" />
                      <span>{pt.adminNotesLabel}:</span>
                    </div>
                    <p className="text-xs font-bold pl-5.5 leading-relaxed">
                      {log.rejectionReason || getLocalizedStatusPill('Declined', language)}
                    </p>
                    <div className="pl-5.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setStudentName(log.studentName);
                          setParentEmail(log.parentEmail);
                          setTutoringDate(log.date);
                          setSessionHours(log.hours);
                          setSubjectTopic(log.subject);
                          if (log.topicsCovered) setTopicsCovered(log.topicsCovered);
                          setTodayStrengths(log.strengths);
                          setTodayFollowUp(log.improvements);
                          showToast('info', cardTr.tabDailyAttendance, deskT.updateBtn);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#004AAD] text-white text-[11px] font-black cursor-pointer active:opacity-75"
                      >
                        {deskT.updateBtn} &bull; {cardTr.tabDailyAttendance}
                      </button>
                    </div>
                  </div>
                )}

                <div className="text-xs text-[#004AAD] space-y-1 bg-white p-2.5 rounded-xl border border-[#004AAD]">
                  <p><strong>{admTr.labelStrengths}</strong> {log.strengths}</p>
                  <p><strong>{admTr.labelGrowth}</strong> {log.improvements}</p>
                </div>

                {/* Screenshot Attachment Link */}
                <div className="pt-1 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#004AAD]">
                    <strong>{log.fileSizeMb}</strong> (&le; 2MB)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (onViewScreenshot) {
                        onViewScreenshot(log.screenshotUrl, `${admTr.modalProofTitle}: ${getLocalizedPersonName(log.studentName, language)} (${log.date})`);
                      } else {
                        setActivePreviewUrl(log.screenshotUrl);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#004AAD] hover:underline cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#004AAD]" />
                    <span>{admTr.btnViewProof}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Screenshot Preview Lightbox Modal */}
      {activePreviewUrl && activePreviewUrl.trim() !== '' && (
        <div
          className="fixed inset-0 z-50 bg-[#004AAD]/80 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs animate-fade-in"
          onClick={() => setActivePreviewUrl(null)}
        >
          <div
            className="app-modal-container bg-[#004AAD] rounded-2xl max-w-2xl w-full overflow-hidden border border-white shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#004AAD] border-b border-white shrink-0 gap-2 text-white">
              <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2 truncate">
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                <span className="truncate">{admTr.modalProofTitle} (&le; 2MB)</span>
              </h4>
              <button
                type="button"
                onClick={() => setActivePreviewUrl(null)}
                aria-label="Close Modal"
                className="monthly-report-exit-btn w-7 h-7 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
            <div className="p-3 sm:p-4 space-y-3">
              <div className="w-full min-h-[280px] max-h-[50vh] bg-white rounded-xl border border-[#004AAD] p-2 flex items-center justify-center overflow-auto text-[#004AAD]">
                <img
                  src={activePreviewUrl}
                  alt="Full verification screenshot and attendance evidence of tutoring session"
                  data-prompt="Full verification screenshot and attendance evidence of tutoring session with Black student"
                  className="max-h-[45vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePreviewUrl(null)}
                  className="ador-report-download-btn px-4 py-2 rounded-xl bg-white hover:bg-white text-[#004AAD] font-black text-xs shadow-sm cursor-pointer"
                >
                  {admTr.modalCloseBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
