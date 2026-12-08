import React, { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { AdmissionsEnquiry, SchoolNotice } from '../data/schoolData';

interface StaffPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: AdmissionsEnquiry[];
  notices: SchoolNotice[];
  onPublishNotice: (notice: SchoolNotice) => void;
  onDeleteNotice: (id: string) => void;
}

export const StaffPortalModal: React.FC<StaffPortalModalProps> = ({
  isOpen,
  onClose,
  enquiries,
  notices,
  onPublishNotice,
  onDeleteNotice,
}) => {
  const [tab, setTab] = useState<'enquiries' | 'notices'>('enquiries');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SchoolNotice['category']>('Admissions');
  const [summary, setSummary] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !bodyText.trim()) {
      setFormError('Please fill in the circular title, summary, and full notice text.');
      return;
    }
    setFormError('');
    const newNotice: SchoolNotice = {
      id: `notice-${Date.now()}`,
      title: title.trim(),
      category,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      readTime: '2 min read',
      summary: summary.trim(),
      body: bodyText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    };
    onPublishNotice(newNotice);
    setTitle('');
    setSummary('');
    setBodyText('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Staff Notice and Enquiry Desk"
      className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0750AD] text-white flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-blue-200">Administration Tools · Browser Local Storage</p>
            <h2 className="font-serif text-xl font-semibold">
              Staff Notice &amp; Admissions Enquiry Desk
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close staff desk"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 bg-[#F1F3F6] border-b border-slate-200 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('enquiries')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              tab === 'enquiries'
                ? 'bg-[#0750AD] text-white'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Admissions Enquiries ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('notices')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              tab === 'notices'
                ? 'bg-[#0750AD] text-white'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Manage News &amp; Notices ({notices.length})
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {tab === 'enquiries' ? (
            enquiries.length === 0 ? (
              <div className="bg-[#F1F3F6] rounded-lg border border-slate-200 p-8 text-center space-y-1">
                <p className="font-medium text-[#0F172A]">No enquiries submitted yet</p>
                <p className="text-sm text-slate-600">
                  Submissions made through the Online Admissions Enquiry form appear here for
                  immediate staff review.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 p-4 space-y-2 bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0750AD] tabular-nums">
                        {item.referenceCode}
                      </span>
                      <span>
                        {item.intendedForm} · {item.enrolmentType} · {item.submittedAt}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#0F172A]">
                      Student: {item.studentName} — Parent: {item.parentName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Phone: {item.phone} · Email: {item.email}
                      {item.previousSchool ? ` · Previous School: ${item.previousSchool}` : ''}
                    </p>
                    {item.message && (
                      <p className="text-sm text-slate-700 bg-[#F1F3F6] p-3 rounded-md">
                        {item.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="space-y-8">
              <form
                onSubmit={handlePublish}
                className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-5 space-y-4"
              >
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                  Publish New School Notice
                </h3>
                {formError && <p className="text-xs font-medium text-[#D92832]">{formError}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Circular Headline
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Term 1 Uniform & Textbook Checklist"
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as SchoolNotice['category'])}
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-white"
                    >
                      <option value="Admissions">Admissions</option>
                      <option value="Academics">Academics</option>
                      <option value="Events">Events</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Short Summary
                  </label>
                  <input
                    type="text"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="One-sentence summary shown in the notices feed"
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Full Circular Body
                  </label>
                  <textarea
                    rows={3}
                    value={bodyText}
                    onChange={(e) => setBodyText(e.target.value)}
                    placeholder="Write the complete announcement paragraphs..."
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors"
                >
                  Publish to News &amp; Notices
                </button>
              </form>

              <div className="space-y-3">
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                  Published Notices
                </h3>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {notices.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 flex items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <p className="text-xs text-slate-500">
                          {n.category} · {n.date}
                        </p>
                        <p className="font-medium text-sm text-[#0F172A]">{n.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteNotice(n.id)}
                        aria-label={`Remove ${n.title}`}
                        className="p-2 text-slate-500 hover:text-[#D92832] rounded-md transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
