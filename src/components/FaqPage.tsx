import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { PageId, SCHOOL_INFO } from '../data/schoolData';
import { FaqSection } from './FaqSection';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            Frequently Asked Questions · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Information for Prospective Families &amp; Scholars
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Everything you need to know about enrolling across Forms 1–6, ZIMSEC academic streams,
            uniform expectations, and campus life at Number 1 Warwick Road.
          </p>
        </div>
      </section>

      {/* Full Interactive FAQ Accordion */}
      <FaqSection onNavigate={onNavigate} surface="tint" />

      {/* Direct Support Callout */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D92832]">
                Still Have a Question?
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                Speak With Our Chegutu Admissions Office
              </h2>
              <p className="text-slate-600 text-[15px] leading-relaxed">
                Call our administration lines directly or submit an online admissions enquiry and
                our coordinator will guide you through placement assessments and fee schedules.
              </p>
              <p className="text-sm font-semibold text-[#0F172A] tabular-nums pt-1 inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0750AD]" aria-hidden="true" />
                <span>{SCHOOL_INFO.phones.join(' · ')}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleNav('admissions')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors whitespace-nowrap"
              >
                Apply for Admission
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0750AD] bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
              >
                Visit Directions &amp; Contact
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
