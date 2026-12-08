import React, { useState } from 'react';
import { ArrowRight, Calendar, Phone } from 'lucide-react';
import {
  ACADEMIC_STAGES,
  CAMPUS_NETWORK,
  OFFICIAL_VIDEO_URL,
  PageId,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
  SchoolNotice,
  WHY_CHOOSE_PILLARS,
} from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { SchoolCrest } from './SchoolCrest';
import { FaqSection } from './FaqSection';

interface HomePageProps {
  notices: SchoolNotice[];
  onNavigate: (page: PageId) => void;
  onSelectNotice: (notice: SchoolNotice) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  notices,
  onNavigate,
  onSelectNotice,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<'junior' | 'olevel' | 'alevel'>('junior');

  const activeStage =
    ACADEMIC_STAGES.find((stage) => stage.id === selectedStageId) || ACADEMIC_STAGES[0];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredNotice = notices[0];
  const secondaryNotices = notices.slice(1, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-[#0750AD] text-white border-b-4 border-[#D92832]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 pb-10 lg:pb-14 space-y-6">
              <div className="flex items-center gap-3.5">
                <SchoolCrest withFrame className="w-14 h-14 shrink-0" />
                <p className="text-xs sm:text-sm font-medium text-blue-100 tracking-wide">
                  {SCHOOL_INFO.name} · {SCHOOL_INFO.branch}
                </p>
              </div>

              <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                Chegutu Branch — Forms 1–6
              </h1>

              <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl">
                We are now in your neighbourhood at Number 1 Warwick Road, Chegutu. Complete ZIMSEC
                secondary education rooted in Christian values, discipline, and academic excellence.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleNav('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0750AD] bg-white hover:bg-blue-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Our School
                </button>
              </div>
            </div>

            {/* Right Dominant Campus Reception Visual */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[440px] rounded-t-2xl overflow-hidden border-t border-l border-r border-white/25 bg-white aspect-square shadow-xl">
                <SafeImage
                  src={SCHOOL_IMAGES.studentsReception}
                  alt="Two Missie Group of Christian Colleges students in royal blue and red blazers at the Chegutu Branch reception"
                  fallbackTitle="Missie Group of Christian Colleges — Chegutu Branch"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Summary Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0750AD]">Chegutu Campus (5th Branch)</p>
            <p className="text-sm font-medium text-[#0F172A]">Number 1 Warwick Road, Chegutu</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0750AD]">Academic Offering</p>
            <p className="text-sm font-medium text-[#0F172A]">ZIMSEC Forms 1–6 · O &amp; A-Level</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0750AD]">School Motto</p>
            <p className="text-sm font-medium text-[#0F172A]">Best of the Rest · Christian Ethos</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#D92832]">2027 Registration Open</p>
            <p className="text-sm font-medium text-[#0F172A] tabular-nums">
              +263 780 706 904 · 777 276 910
            </p>
          </div>
        </div>
      </section>

      {/* 2. DIRECTOR'S ADDRESS & CAMPUS FILM */}
      <section className="bg-[#F1F3F6] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-950 aspect-video shadow-sm">
                <video
                  src={OFFICIAL_VIDEO_URL}
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full h-full object-cover"
                >
                  Your browser does not support embedded video playback.
                </video>
              </div>
              <p className="text-xs text-slate-500">
                Official Address · {SCHOOL_INFO.directorName} ({SCHOOL_INFO.directorTitle}) ·{' '}
                {SCHOOL_INFO.mediaChannel}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D92832]">
                Message from the Director
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight [text-wrap:balance]">
                Going Regional: Five Campuses Serving Families Across Zimbabwe
              </h2>
              <div className="space-y-4 text-slate-700 leading-relaxed text-[15px]">
                <p>
                  “Choosing the right school for your child is one of the most important decisions
                  that you can ever make. At Missie Group of Christian Colleges, we are committed
                  to giving every learner the discipline and Christian values they need to succeed
                  in life.”
                </p>
                <p className="text-xs font-semibold text-[#0750AD]">
                  — {SCHOOL_INFO.directorName}, {SCHOOL_INFO.directorTitle}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-300 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Our 5-Campus Family
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {CAMPUS_NETWORK.map((item) => (
                    <div
                      key={item.region}
                      className="bg-white rounded-lg p-3 border border-slate-200 space-y-0.5"
                    >
                      <p className="font-semibold text-[#0750AD]">{item.count}</p>
                      <p className="font-medium text-[#0F172A]">{item.region}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors"
                >
                  Read Our Story &amp; Values
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0F172A] transition-colors"
                >
                  Visit Chegutu Campus
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMMES (FORMS 1–6) */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0750AD]">
                Academic Programmes · Forms 1–6
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] [text-wrap:balance]">
                Structured Secondary Pathways from Form 1 to Sixth Form
              </h2>
            </div>

            {/* Interactive Stage Filter Tabs */}
            <div
              role="tablist"
              aria-label="Academic Stages"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F6] rounded-lg border border-slate-200 self-start lg:self-auto"
            >
              {ACADEMIC_STAGES.map((stage) => {
                const isActive = stage.id === selectedStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0750AD] text-white shadow-sm'
                        : 'text-slate-700 hover:text-[#0F172A] hover:bg-white/60'
                    }`}
                  >
                    {stage.forms} · {stage.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Details */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#D92832]">
                  {activeStage.forms} · {activeStage.label}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                  {activeStage.subtitle}
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                {activeStage.summary}
              </p>
              <div className="pt-2 border-t border-slate-200 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key Academic Outcomes
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeStage.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0750AD] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleNav('academics')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors"
                >
                  View Full Forms 1–6 Curriculum
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeStage.streams.map((stream) => (
                <div
                  key={stream.name}
                  className="bg-[#F1F3F6] rounded-xl p-6 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#0F172A] pb-3 border-b border-slate-200">
                      {stream.name}
                    </h4>
                    <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                      {stream.subjects.map((subject) => (
                        <li key={subject} className="flex items-center justify-between">
                          <span>{subject}</span>
                          <span className="text-xs text-slate-400">Core / Elective</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-6 pt-3 border-t border-slate-200 text-xs text-slate-500">
                    {activeStage.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OUR SCHOOL (Asymmetric Editorial Numbered Pillars) */}
      <section className="bg-[#F1F3F6] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0750AD]">
                  Why Families Choose Missie
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight [text-wrap:balance]">
                  Built on Academic Rigour and Steady Moral Guidance
                </h2>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  Parents entrust us with their children’s formative teenage years because our
                  campus maintains high expectations in uniform standards, homework completion, and
                  respectful conduct.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
                <SafeImage
                  src={SCHOOL_IMAGES.scienceLab}
                  alt="Secondary school students in Missie uniform conducting microscope practicals in the science laboratory"
                  fallbackTitle="Science Laboratory Practicals"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-300 border-t border-b border-slate-300">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-semibold text-[#D92832] tabular-nums">
                      {pillar.number}.
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-700 text-[15px] leading-relaxed">
                      {pillar.summary}
                    </p>
                    <p className="text-xs text-slate-500">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ADMISSIONS CALL TO ACTION BAND */}
      <section className="bg-[#0750AD] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
                Admissions · Forms 1–6
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight [text-wrap:balance]">
                Begin Your Child’s Application at Chegutu Branch
              </h2>
              <p className="text-blue-100 leading-relaxed text-[15px] sm:text-base max-w-xl">
                We welcome applications for incoming Form 1 students, mid-year transfers, and
                Form 5 Sixth Form candidates. Submit an online admissions enquiry in two minutes or
                visit Number 1 Warwick Road.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNav('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D92832] hover:bg-[#B51D26] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Start Admissions Enquiry
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Speak With Admissions Office
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  step: '01',
                  title: 'Submit Online Enquiry',
                  text: 'Share student details, intended form (1–6), and parent contact information.',
                },
                {
                  step: '02',
                  title: 'Document Verification',
                  text: 'Present birth certificate, recent school reports or Grade 7 / O-Level results.',
                },
                {
                  step: '03',
                  title: 'Placement Interview',
                  text: 'Meet with the Admissions Coordinator and complete a brief placement assessment.',
                },
                {
                  step: '04',
                  title: 'Confirm Registration',
                  text: 'Receive placement confirmation, fee schedule verification, and uniform guide.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[#053C85] border border-white/15 rounded-xl p-5 space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-blue-200 tabular-nums">
                    Step {item.step}
                  </p>
                  <h3 className="font-serif text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SCHOOL LIFE GALLERY PREVIEW */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0750AD]">
                Campus &amp; Co-Curriculars
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                Life at Missie Christian College
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleNav('school-life')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors self-start sm:self-auto"
            >
              Open Full Gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                image: SCHOOL_IMAGES.campusWalk,
                kicker: 'Uniform & Identity · Missie Group',
                title: 'Morning Courtyard & Uniform Pride',
                caption: 'Learners in official navy and red-piped blazers walking across campus in unity.',
              },
              {
                image: SCHOOL_IMAGES.chegutuExterior,
                kicker: 'Chegutu Branch · Warwick Road',
                title: 'Chegutu Reception Courtyard',
                caption: 'Students arriving at the Chegutu administration block in full college attire.',
              },
              {
                image: SCHOOL_IMAGES.libraryStudy,
                kicker: 'Academics · Sixth Form Study',
                title: 'Focused Library & Research',
                caption: 'Quiet reading rooms and guided ZIMSEC tutorial groups for Forms 1–6.',
              },
            ].map((card) => (
              <article key={card.title} className="group space-y-3">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F1F3F6] aspect-[4/3]">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    fallbackTitle={card.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">{card.kicker}</p>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A]">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWS & ANNOUNCEMENTS (3-Tier Editorial Salience) */}
      <section className="bg-[#F1F3F6] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-300">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D92832]">
                School Circulars &amp; Updates
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                News &amp; Official Notices
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleNav('news')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors self-start sm:self-auto"
            >
              All Notices &amp; Calendar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead Featured Notice */}
            {featuredNotice && (
              <article className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#D92832]">{featuredNotice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredNotice.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredNotice.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F172A] leading-snug">
                    {featuredNotice.title}
                  </h3>
                  <p className="text-slate-600 text-[15px] leading-relaxed">
                    {featuredNotice.summary}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectNotice(featuredNotice)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors"
                  >
                    Read Official Circular
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )}

            {/* Secondary Notice List */}
            <div className="lg:col-span-6 divide-y divide-slate-300 bg-white rounded-xl border border-slate-200 px-6">
              {secondaryNotices.map((notice) => (
                <article key={notice.id} className="py-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0750AD]">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.date}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                    <button
                      type="button"
                      onClick={() => onSelectNotice(notice)}
                      className="text-left hover:text-[#0750AD] transition-colors"
                    >
                      {notice.title}
                    </button>
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{notice.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection
        onNavigate={onNavigate}
        maxVisibleWhenAll={5}
        surface="white"
        showViewAllButton
      />

      {/* 9. LOCATION & VISIT CAMPUS SECTION */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0750AD]">
                Visit Our Chegutu Campus
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                {SCHOOL_INFO.address}
              </h2>
              <p className="text-slate-600 text-[15px] leading-relaxed max-w-2xl">
                Parents and guardians are welcome to visit the administration block during office
                hours to tour classrooms, verify fee schedules, and submit supporting documents.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-1">
                <div className="flex items-center gap-2 text-[#0750AD] font-semibold text-xs">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Office Hours</span>
                </div>
                <p className="text-slate-700 font-medium">Mon – Fri, 07:30 – 16:30</p>
                <p className="text-xs text-slate-500">Sat 08:00 – 12:00</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-[#D92832] font-semibold text-xs">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Direct Enquiries</span>
                </div>
                <div className="space-y-0.5 text-xs font-medium text-[#0F172A] tabular-nums">
                  {SCHOOL_INFO.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="block hover:text-[#0750AD] transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="text-xs font-semibold text-[#0750AD] hover:underline pt-0.5"
                >
                  Directions &amp; Contact Form
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
