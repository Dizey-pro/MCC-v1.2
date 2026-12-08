import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ACADEMIC_STAGES, PageId, SCHOOL_IMAGES } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface AcademicsPageProps {
  onNavigate: (page: PageId) => void;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'junior' | 'olevel' | 'alevel'>('all');

  const visibleStages =
    selectedLevel === 'all'
      ? ACADEMIC_STAGES
      : ACADEMIC_STAGES.filter((s) => s.id === selectedLevel);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            Academic Curriculum · Forms 1–6
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Rigorous Secondary &amp; Sixth Form Education
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Our academic programme spans Junior Secondary (Forms 1–2), Ordinary Level (Forms 3–4),
            and Advanced Level (Forms 5–6) across Sciences, Commercials, and Humanities.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="border-b border-slate-200 bg-[#F1F3F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-700">
            Filter curriculum by secondary division:
          </p>
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
            {[
              { id: 'all' as const, label: 'All Forms (1–6)' },
              { id: 'junior' as const, label: 'Forms 1–2' },
              { id: 'olevel' as const, label: 'Forms 3–4 (O-Level)' },
              { id: 'alevel' as const, label: 'Forms 5–6 (A-Level)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedLevel(tab.id)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedLevel === tab.id
                    ? 'bg-[#0750AD] text-white'
                    : 'text-slate-700 hover:bg-[#F1F3F6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions Breakdown */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleStages.map((stage) => (
            <div
              key={stage.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="bg-[#F1F3F6] px-6 sm:px-8 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#D92832] uppercase tracking-wider">
                    {stage.forms} · {stage.label}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] mt-1">
                    {stage.subtitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNav('admissions')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
                >
                  Enquire for {stage.forms}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-slate-700 leading-relaxed text-[15px]">{stage.summary}</p>
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Academic Support &amp; Standards
                    </p>
                    <ul className="space-y-2">
                      {stage.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#0750AD] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {stage.streams.map((stream) => (
                    <div
                      key={stream.name}
                      className="bg-[#F1F3F6] rounded-lg p-5 border border-slate-200"
                    >
                      <h3 className="font-serif text-lg font-semibold text-[#0F172A] pb-2.5 border-b border-slate-200">
                        {stream.name}
                      </h3>
                      <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
                        {stream.subjects.map((subj) => (
                          <li key={subj}>{subj}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities & Study Environment */}
      <section className="bg-[#F1F3F6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
              <SafeImage
                src={SCHOOL_IMAGES.scienceLab}
                alt="Science laboratory practicals in Missie uniform"
                fallbackTitle="Science Laboratories"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
              <SafeImage
                src={SCHOOL_IMAGES.libraryStudy}
                alt="School library and research room"
                fallbackTitle="College Library"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0750AD]">
              Learning Facilities
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">
              Practical Laboratories, Computing &amp; Quiet Study
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              Academic excellence requires spaces built for concentration and discovery. At Number 1
              Warwick Road, learners engage in supervised laboratory experiments, structured afternoon
              prep, and guided library research.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNav('admissions')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors"
              >
                Apply for Admission
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
