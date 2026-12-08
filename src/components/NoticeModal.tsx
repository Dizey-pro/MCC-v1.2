import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SchoolNotice } from '../data/schoolData';

interface NoticeModalProps {
  notice: SchoolNotice | null;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ notice, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (notice) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-2xl w-full bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-[#F1F3F6] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-[#D92832]">{notice.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{notice.date}</span>
            <span aria-hidden="true">·</span>
            <span>{notice.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
          <h2
            id="notice-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] leading-snug"
          >
            {notice.title}
          </h2>
          <div className="space-y-4 text-slate-700 text-[15px] leading-relaxed">
            {notice.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-[#F1F3F6] flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Missie Group of Christian Colleges — Chegutu Branch
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors"
          >
            Close Circular
          </button>
        </div>
      </div>
    </div>
  );
};
