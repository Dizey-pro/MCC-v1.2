import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SCHOOL_INFO, SchoolNotice } from '../data/schoolData';

interface NewsPageProps {
  notices: SchoolNotice[];
  onSelectNotice: (notice: SchoolNotice) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ notices, onSelectNotice }) => {
  const [category, setCategory] = useState<'All' | SchoolNotice['category']>('All');

  const filteredNotices =
    category === 'All' ? notices : notices.filter((n) => n.category === category);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            News &amp; Notices · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Official School Circulars &amp; Calendar
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Stay informed on enrolment windows, term dates, parent consultation schedules, and
            student achievements at our Chegutu campus.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-slate-200 bg-[#F1F3F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-700">
            Showing {filteredNotices.length} official notices
          </p>
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
            {(['All', 'Admissions', 'Academics', 'Events'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  category === tab
                    ? 'bg-[#0750AD] text-white'
                    : 'text-slate-700 hover:bg-[#F1F3F6]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Notices Feed */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            {filteredNotices.length === 0 ? (
              <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-8 text-center text-slate-600">
                No notices found in this category.
              </div>
            ) : (
              filteredNotices.map((notice) => (
                <article
                  key={notice.id}
                  className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-3 hover:border-[#0750AD]/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={`font-semibold ${
                        notice.category === 'Admissions' ? 'text-[#D92832]' : 'text-[#0750AD]'
                      }`}
                    >
                      {notice.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{notice.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.readTime}</span>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                    <button
                      type="button"
                      onClick={() => onSelectNotice(notice)}
                      className="text-left hover:text-[#0750AD] transition-colors"
                    >
                      {notice.title}
                    </button>
                  </h2>

                  <p className="text-slate-600 text-[15px] leading-relaxed">{notice.summary}</p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectNotice(notice)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors"
                    >
                      Read Full Notice
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Academic Term Key Dates Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#0F172A] pb-3 border-b border-slate-200">
                Upcoming Academic Key Dates
              </h2>
              <dl className="divide-y divide-slate-200 text-sm">
                {[
                  {
                    event: 'Admissions & Placement Interviews',
                    date: 'Mon – Sat · Ongoing',
                  },
                  {
                    event: 'Form 1 & Form 5 Orientation',
                    date: 'Pre-Term Week · Jan',
                  },
                  {
                    event: 'Term 1 Opening Assembly',
                    date: 'Term Opening · Jan',
                  },
                  {
                    event: 'Parent Consultation Day',
                    date: 'Mid-Term · Mar',
                  },
                  {
                    event: 'ZIMSEC / Cambridge Exam Registration',
                    date: 'Term 1–2 Window',
                  },
                ].map((row) => (
                  <div key={row.event} className="py-3 flex flex-col gap-0.5">
                    <dt className="font-medium text-[#0F172A]">{row.event}</dt>
                    <dd className="text-xs font-mono text-slate-600 tabular-nums">{row.date}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-200">
                Exact opening dates and examination deadlines are confirmed via official school
                circulars issued by the Principal’s Office.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
