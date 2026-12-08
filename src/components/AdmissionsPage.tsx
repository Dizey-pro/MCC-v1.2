import React, { useState } from 'react';
import { Check, CheckCircle2, FileText } from 'lucide-react';
import { AdmissionsEnquiry, PageId, SCHOOL_INFO } from '../data/schoolData';
import { FaqSection } from './FaqSection';

interface AdmissionsPageProps {
  onNavigate: (page: PageId) => void;
  onSubmitEnquiry: (enquiry: Omit<AdmissionsEnquiry, 'id' | 'referenceCode' | 'submittedAt'>) => AdmissionsEnquiry;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  email?: string;
  studentName?: string;
  intendedForm?: string;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  onNavigate,
  onSubmitEnquiry,
}) => {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [studentName, setStudentName] = useState('');
  const [intendedForm, setIntendedForm] = useState('Form 1');
  const [enrolmentType, setEnrolmentType] = useState<'Day Scholar' | 'Boarding Enquiry'>('Day Scholar');
  const [previousSchool, setPreviousSchool] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionsEnquiry | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!parentName.trim()) {
      nextErrors.parentName = 'Please enter the parent or guardian full name.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!studentName.trim()) {
      nextErrors.studentName = 'Please enter the prospective student name.';
    }
    if (!intendedForm) {
      nextErrors.intendedForm = 'Please select the intended form.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const saved = onSubmitEnquiry({
        parentName: parentName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        studentName: studentName.trim(),
        intendedForm,
        enrolmentType,
        previousSchool: previousSchool.trim(),
        message: message.trim(),
      });
      setSubmittedRecord(saved);
      setIsSubmitting(false);
    }, 300);
  };

  const handleReset = () => {
    setParentName('');
    setPhone('');
    setEmail('');
    setStudentName('');
    setIntendedForm('Form 1');
    setEnrolmentType('Day Scholar');
    setPreviousSchool('');
    setMessage('');
    setErrors({});
    setSubmittedRecord(null);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            Admissions &amp; Enrolment · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Enrolling at Missie Group of Christian Colleges
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Applications are welcome across Forms 1–6. Review our entry guidelines below and submit
            an online enquiry to receive an assessment appointment at Number 1 Warwick Road.
          </p>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Requirements & Process */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D92832]">
                Entry Pathways
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                Admission Requirements (Forms 1–6)
              </h2>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                <div className="py-4 space-y-1">
                  <h3 className="font-semibold text-sm text-[#0750AD]">
                    Form 1 Intake (Junior Secondary)
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Grade 7 ZIMSEC results slip, Grade 6/7 school progress report, copy of birth
                    certificate, and readiness interview.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="font-semibold text-sm text-[#0750AD]">
                    Forms 2–4 Transfers (O-Level)
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Official transfer letter from previous secondary school, recent terminal reports,
                    and subject compatibility check.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="font-semibold text-sm text-[#0750AD]">
                    Forms 5–6 Intake (Advanced Level)
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Certified ZIMSEC or Cambridge O-Level results slip meeting subject prerequisites
                    for chosen Science, Commercial, or Arts combinations.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#0750AD]" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                  Required Supporting Documents
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Certified copy of student Birth Certificate',
                  'Most recent academic report or ZIMSEC/Cambridge results slip',
                  'Two recent passport-size photographs',
                  'Transfer letter (for Forms 2–4 & 6 transfer applicants)',
                  'Copy of Parent or Guardian National ID',
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0750AD] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                2027 Form 1 Registration &amp; Forms 1–6 Enrolment Open · Call{' '}
                <span className="font-medium text-[#0F172A] tabular-nums">
                  +263 780 706 904 / +263 777 276 910 / +263 779 170 174
                </span>{' '}
                or visit {SCHOOL_INFO.address} to confirm fee schedules.
              </p>
            </div>
          </div>

          {/* Right Column: Online Admissions Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {submittedRecord ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        Enquiry Received
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                        Thank You, {submittedRecord.parentName}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Your admissions enquiry for{' '}
                        <span className="font-semibold text-[#0F172A]">
                          {submittedRecord.studentName}
                        </span>{' '}
                        ({submittedRecord.intendedForm}) has been recorded for our Chegutu Branch
                        Admissions Desk.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F1F3F6] rounded-lg border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Enquiry Reference</p>
                      <p className="font-mono font-semibold text-[#0750AD] tabular-nums">
                        {submittedRecord.referenceCode}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Intended Form &amp; Type</p>
                      <p className="font-medium text-[#0F172A]">
                        {submittedRecord.intendedForm} · {submittedRecord.enrolmentType}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Contact Email</p>
                      <p className="font-medium text-[#0F172A]">{submittedRecord.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Campus Location</p>
                      <p className="font-medium text-[#0F172A]">Number 1 Warwick Road, Chegutu</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Please quote reference{' '}
                    <span className="font-mono font-semibold text-[#0F172A]">
                      {submittedRecord.referenceCode}
                    </span>{' '}
                    when visiting the Administration Block with supporting documents.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/263780706904?text=${encodeURIComponent(
                        `Hello Missie Chegutu Admissions, I am ${submittedRecord.parentName} (Ref: ${submittedRecord.referenceCode}). I would like to enquire about ${submittedRecord.intendedForm} (${submittedRecord.enrolmentType}) for ${submittedRecord.studentName}.${submittedRecord.message ? ` ${submittedRecord.message}` : ''}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors"
                    >
                      Send via WhatsApp (+263 780 706 904)
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-[#0750AD] bg-[#EBF2FC] hover:bg-blue-100 rounded-md transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1 pb-4 border-b border-slate-200">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0750AD]">
                      Online Admissions Enquiry
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                      Register Prospective Student Interest
                    </h2>
                    <p className="text-sm text-slate-600">
                      Complete the form below and our Chegutu admissions coordinator will follow up
                      with interview and document submission details.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Parent / Guardian Full Name <span className="text-[#D92832]">*</span>
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g. Mrs Tendai Moyo"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs text-[#D92832]">{errors.parentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Phone / WhatsApp Number <span className="text-[#D92832]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +263 77 123 4567"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#D92832]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Email Address <span className="text-[#D92832]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. parent@example.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#D92832]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Prospective Student Name <span className="text-[#D92832]">*</span>
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Tatenda Moyo"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      />
                      {errors.studentName && (
                        <p className="mt-1 text-xs text-[#D92832]">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intendedForm"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Intended Form (Forms 1–6) <span className="text-[#D92832]">*</span>
                      </label>
                      <select
                        id="intendedForm"
                        value={intendedForm}
                        onChange={(e) => setIntendedForm(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      >
                        <option value="Form 1">Form 1 (Junior Secondary)</option>
                        <option value="Form 2">Form 2 (Junior Secondary)</option>
                        <option value="Form 3">Form 3 (O-Level)</option>
                        <option value="Form 4">Form 4 (O-Level)</option>
                        <option value="Form 5">Form 5 (Lower Six / A-Level)</option>
                        <option value="Form 6">Form 6 (Upper Six / A-Level)</option>
                      </select>
                      {errors.intendedForm && (
                        <p className="mt-1 text-xs text-[#D92832]">{errors.intendedForm}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enrolmentType"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Attendance Preference
                      </label>
                      <select
                        id="enrolmentType"
                        value={enrolmentType}
                        onChange={(e) =>
                          setEnrolmentType(e.target.value as 'Day Scholar' | 'Boarding Enquiry')
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                      >
                        <option value="Day Scholar">Day Scholar (Chegutu Campus)</option>
                        <option value="Boarding Enquiry">Boarding Availability Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="previousSchool"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Current / Previous School
                    </label>
                    <input
                      id="previousSchool"
                      type="text"
                      value={previousSchool}
                      onChange={(e) => setPreviousSchool(e.target.value)}
                      placeholder="Name of current primary or secondary school"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Questions or Preferred Subject Combination
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred A-Level subjects, interview availability, or questions for the admissions office..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0750AD] focus:border-[#0750AD]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Fields marked <span className="text-[#D92832]">*</span> are required.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
                    >
                      {isSubmitting ? 'Submitting Enquiry...' : 'Submit Admissions Enquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions FAQs */}
      <FaqSection
        onNavigate={onNavigate}
        initialCategory="Admissions & Fees"
        surface="tint"
        showViewAllButton
      />
    </div>
  );
};
