import React, { useState } from 'react';
import { TutoringJob, SupportedLanguage } from '../types';
import { X, Plus } from 'lucide-react';

interface NewJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddJob: (job: Omit<TutoringJob, 'id' | 'postedDate' | 'status'>) => void;
  language?: SupportedLanguage;
}

export const NewJobModal: React.FC<NewJobModalProps> = ({ isOpen, onClose, onAddJob, language = 'en' }) => {
  const isAm = language === 'am';
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('Grade 12 (Natural Science)');
  const [subject, setSubject] = useState('Mathematics & Physics');
  const [location, setLocation] = useState('');
  const [rateType, setRateType] = useState<'scale' | 'hourly'>('scale');
  const [hourlyMoney, setHourlyMoney] = useState('450');
  const [rate, setRate] = useState('Per Company Scale');
  const [monthlyEstimate, setMonthlyEstimate] = useState('8000');
  const [schedule, setSchedule] = useState('Mon, Wed, Fri afternoons');
  const [genderPreference, setGenderPreference] = useState<'Both / No Preference' | 'Male' | 'Female'>('Both / No Preference');
  const [capacity, setCapacity] = useState<number>(1);
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;

    const resolvedLocation = location.trim();

    const resolvedRate = rateType === 'scale' 
      ? 'Per Company Scale' 
      : (hourlyMoney.trim() ? `${hourlyMoney.trim()} ETB/hour` : (rate.trim() || 'Per Company Scale'));

    onAddJob({
      title,
      grade,
      subject,
      location: resolvedLocation,
      rate: resolvedRate,
      monthlyEstimate: parseFloat(monthlyEstimate) || 8000,
      schedule,
      genderPreference,
      capacity: Math.max(1, capacity || 1),
      tutorsNeeded: Math.max(1, capacity || 1),
      filledCount: 0,
      isClosed: false,
      description: description || `Tutorial placement for ${grade} in ${resolvedLocation}. Gender preference: ${genderPreference}. Tutors needed: ${capacity}.`,
    });

    setTitle('');
    setLocation('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#004AAD]/80 backdrop-blur-sm overflow-hidden overscroll-contain animate-fade-in">
      <div className="app-modal-container relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#004AAD] overflow-hidden flex flex-col max-h-[90vh] h-fit text-[#004AAD]">
        
        <div className="w-full flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white bg-[#004AAD] text-white shrink-0 relative">
          <div className="min-w-0 pr-2">
            <h3 className="text-sm sm:text-base font-bold text-white truncate">
              {isAm ? 'አዲስ የአስጠኚ የሥራ ማስታወቂያ ይለጥፉ' : 'Post New Tutoring Job Opening'}
            </h3>
            <p className="text-[11px] text-white truncate">
              {isAm ? 'አዲስ የተማሪ የአስጠኚ ጥያቄ ይፍጠሩ። መምህራን እንዲያመለክቱ ወዲያውኑ በቀጥታ ይታያል።' : 'Create a new student request. It will appear live for tutors to apply.'}
            </p>
          </div>
          <div className="flex items-center gap-2 ml-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              aria-label={isAm ? 'ዝጋ' : 'Close'}
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 ml-1 cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="app-modal-body p-5 overflow-y-auto space-y-3.5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
              {isAm ? 'የሥራ ርዕስ (Job Title)' : 'Job Title'} <span className="text-[#004AAD] font-bold ml-1">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isAm ? 'ለምሳሌ፦ የ12ኛ ክፍል ብሔራዊ ፈተና ፊዚክስ ዝግጅት' : 'e.g. Grade 12 National University Exam Physics Prep'}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የክፍል / የትምህርት ደረጃ' : 'Grade / Academic Level'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <input
                type="text"
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder={isAm ? 'ለምሳሌ፦ 12ኛ ክፍል (ተፈጥሮ ሳይንስ)' : 'e.g. Grade 12 (Natural Science)'}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የትምህርት ዓይነቶች (Subjects)' : 'Subject(s)'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={isAm ? 'ለምሳሌ፦ ሂሳብ እና ፊዚክስ' : 'e.g. Mathematics & Physics'}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              />
            </div>
          </div>

          {/* Mandatory Blank Location Input (No Pre-filled Default) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
              {isAm ? 'አድራሻ (ሰፈር፣ ክፍለ ከተማ ወይም የኦንላይን ምርጫ)' : 'Location (Custom Neighborhood, Sub-City, or Online Preference)'} <span className="text-[#004AAD] font-bold ml-1">*</span>
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={isAm ? 'ትክክለኛ ሰፈር፣ ክፍለ ከተማ ወይም የኦንላይን ምርጫ ያስገቡ...' : 'Enter exact neighborhood, sub-city, or online preference...'}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] bg-white font-semibold text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
            />
          </div>

          {/* Gender Preference & Number of Tutors Needed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የአስጠኚ ፆታ ምርጫ' : 'Tutor Gender Requirement'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <select
                value={genderPreference}
                onChange={(e) => setGenderPreference(e.target.value as 'Both / No Preference' | 'Male' | 'Female')}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] bg-white text-[#004AAD] font-semibold focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              >
                <option value="Both / No Preference">{isAm ? 'ሁለቱም / ምርጫ የለም' : 'Both / No Preference'}</option>
                <option value="Female">{isAm ? 'ሴት አስጠኚ ይፈለጋል' : 'Female Tutor Required'}</option>
                <option value="Male">{isAm ? 'ወንድ አስጠኚ ይፈለጋል' : 'Male Tutor Required'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የሚፈለጉ አስጠኚዎች ብዛት' : 'Number of Tutors Needed'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <input
                type="number"
                min="1"
                max="20"
                required
                value={capacity}
                onChange={(e) => setCapacity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] font-semibold text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD]">
                  {isAm ? 'የሰዓት ክፍያ ሞዴል' : 'Hourly Rate Model'} <span className="text-[#004AAD] font-bold ml-1">*</span>
                </label>
                <div className="flex items-center gap-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setRateType('scale')}
                    className={`px-2 py-0.5 rounded font-semibold transition-colors ${
                      rateType === 'scale' 
                        ? 'bg-[#004AAD] text-white font-bold' 
                        : 'bg-white text-[#004AAD] hover:bg-white'
                    }`}
                  >
                    {isAm ? 'በድርጅቱ ስኬል' : 'Company Scale'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRateType('hourly')}
                    className={`px-2 py-0.5 rounded font-semibold transition-colors ${
                      rateType === 'hourly' 
                        ? 'bg-[#004AAD] text-white font-bold' 
                        : 'bg-white text-[#004AAD] hover:bg-white'
                    }`}
                  >
                    {isAm ? 'በሰዓት ክፍያ' : 'Money/hour'}
                  </button>
                </div>
              </div>

              {rateType === 'scale' ? (
                <div className="p-2.5 rounded-xl border border-[#004AAD] bg-white text-[#004AAD] text-xs font-semibold flex items-center justify-between">
                  <span>{isAm ? 'በድርጅቱ የክፍያ ስኬል መሠረት' : 'Per Company Scale'}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-[#004AAD] font-bold">{isAm ? 'መደበኛ ስኬል' : 'Standard Scale'}</span>
                </div>
              ) : (
                <div className="relative">
                  <input
                    type="number"
                    required
                    min="1"
                    step="any"
                    value={hourlyMoney}
                    onChange={(e) => setHourlyMoney(e.target.value)}
                    placeholder="e.g. 350"
                    className="w-full px-3.5 py-2 pr-24 text-sm rounded-xl border border-[#004AAD] bg-white font-semibold text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#004AAD] pointer-events-none">
                    {isAm ? 'ብር / ሰዓት' : 'ETB / hour'}
                  </span>
                </div>
              )}
              <p className="text-[10px] text-[#004AAD] mt-1">
                {rateType === 'scale' 
                  ? (isAm ? 'ክፍያው በአዶር ኦፊሴላዊ የክፍያ ስኬል ደረጃዎች መሠረት ይፈጸማል።' : 'Compensated according to official Ador company scale levels.')
                  : (isAm ? `ሥራው "${hourlyMoney || '0'} ብር/ሰዓት" ተብሎ ይለጠፋል።` : `Job will be posted as "${hourlyMoney || '0'} ETB/hour" (Money/hour).`)}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የሚገመት ወርሃዊ ጠቅላላ ክፍያ (ብር)' : 'Estimated Monthly Total (ETB)'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <input
                type="number"
                required
                min="1"
                step="any"
                value={monthlyEstimate}
                onChange={(e) => setMonthlyEstimate(e.target.value)}
                placeholder="e.g. 4200"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] font-semibold text-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              />
              <p className="text-[10px] text-[#004AAD] mt-1 font-medium">
                {isAm ? '60% የመጀመሪያ ወር፦' : '60% First Month:'} <strong>{Math.round((parseFloat(monthlyEstimate) || 0) * 0.6).toLocaleString()} {isAm ? 'ብር' : 'ETB'}</strong> • {isAm ? '23% ወርሃዊ፦' : '23% Monthly:'} <strong>{Math.round((parseFloat(monthlyEstimate) || 0) * 0.23).toLocaleString()} {isAm ? 'ብር/ወር' : 'ETB/mo'}</strong>
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
                {isAm ? 'የፕሮግራም / የሰዓት ዝርዝር (Schedule)' : 'Schedule Details'} <span className="text-[#004AAD] font-bold ml-1">*</span>
              </label>
              <input
                type="text"
                required
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder={isAm ? 'ለምሳሌ፦ ሰኞ፣ ረቡዕ፣ ዓርብ • ከሰዓት 10:30' : 'e.g. Mon, Wed, Fri • 4:30 PM'}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#004AAD] mb-1">
              {isAm ? 'የሥራ ዝርዝር መግለጫ እና መስፈርቶች' : 'Job Description & Requirements'}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder={isAm ? 'የተማሪውን የትምህርት ግቦች፣ የሥርዓተ ትምህርት ትኩረት እና ከአስጠኚው የሚጠበቁ መስፈርቶችን ይግለጹ...' : 'Describe student goals, syllabus focus, and tutor expectations...'}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#004AAD] focus:ring-2 focus:ring-[#004AAD] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#004AAD] hover:bg-white rounded-xl"
            >
              {isAm ? 'ይቅር' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-bold text-white bg-[#004AAD] hover:bg-[#004AAD] rounded-xl shadow-md transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              {isAm ? 'የሥራ ማስታወቂያውን ይለጥፉ' : 'Publish Job Opening'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
