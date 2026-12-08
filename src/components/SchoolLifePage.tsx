import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';

export const SchoolLifePage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            School Life · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Faith, Co-Curriculars, and Daily Campus Life
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Beyond the classroom, students build character through morning chapel devotion,
            laboratory inquiry, organised sports, and student leadership clubs.
          </p>
        </div>
      </section>

      {/* Gallery Filter Bar */}
      <section className="border-b border-slate-200 bg-[#F1F3F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-700">
            Browse campus photography ({filteredItems.length})
          </p>
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
            {(['All', 'Academics', 'Chapel & Faith', 'Campus'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? 'bg-[#0750AD] text-white'
                      : 'text-slate-700 hover:bg-[#F1F3F6]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <article key={item.id} className="group space-y-3">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full text-left rounded-xl overflow-hidden border border-slate-200 bg-[#F1F3F6] aspect-[4/3] block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0750AD]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-200"
                />
              </button>
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {item.category} · Click photograph to inspect
                </p>
                <h2 className="font-serif text-lg font-semibold text-[#0F172A]">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Co-Curricular Clubs & Societies */}
      <section className="bg-[#F1F3F6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D92832]">
              Student Societies &amp; Athletics
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">
              Clubs &amp; Activities Across Forms 1–6
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Scripture Union & Praise Choir',
                schedule: 'Tuesdays & Fridays',
                detail:
                  'Student-led Bible study, prayer fellowships, and vocal ministry supporting chapel services.',
              },
              {
                name: 'Debate & Public Speaking Society',
                schedule: 'Wednesdays',
                detail:
                  'Developing clear reasoning, persuasive rhetoric, and confident articulation for regional competitions.',
              },
              {
                name: 'Science & Young Inventors Club',
                schedule: 'Thursdays',
                detail:
                  'Hands-on laboratory projects, environmental stewardship, and annual inter-form science exhibitions.',
              },
              {
                name: 'Football & Netball Teams',
                schedule: 'Afternoon Sports',
                detail:
                  'Structured coaching and inter-house or inter-school fixtures building stamina and teamwork.',
              },
              {
                name: 'Track & Field Athletics',
                schedule: 'Term 1 Season',
                detail:
                  'Sprint, middle-distance, and field discipline training across junior and senior age groups.',
              },
              {
                name: 'Chess & Strategic Reasoning',
                schedule: 'Fridays',
                detail:
                  'Quiet analytical competition sharpening concentration and foresight across all forms.',
              },
            ].map((club) => (
              <div
                key={club.name}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
              >
                <p className="text-xs font-medium text-[#0750AD]">{club.schedule}</p>
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">{club.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{club.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">{activeLightboxItem.category}</p>
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 aspect-[16/10] flex items-center justify-center">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                fallbackTitle={activeLightboxItem.title}
                className="w-full h-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredItems.length
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-700">{activeLightboxItem.caption}</p>
              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
