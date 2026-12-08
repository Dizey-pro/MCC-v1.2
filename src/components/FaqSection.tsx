import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FaqCategory, PageId, SCHOOL_FAQS } from '../data/schoolData';

interface FaqSectionProps {
  onNavigate: (page: PageId) => void;
  initialCategory?: 'All' | FaqCategory;
  maxVisibleWhenAll?: number;
  surface?: 'white' | 'tint';
  showViewAllButton?: boolean;
}

const CATEGORIES: ('All' | FaqCategory)[] = [
  'All',
  'Admissions & Fees',
  'Academics & ZIMSEC',
  'Uniform & Campus',
  'Faith & Safety',
];

export const FaqSection: React.FC<FaqSectionProps> = ({
  onNavigate,
  initialCategory = 'All',
  maxVisibleWhenAll,
  surface = 'white',
  showViewAllButton = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>(initialCategory);
  const [openId, setOpenId] = useState<string | null>(() => {
    const initialList =
      initialCategory === 'All'
        ? SCHOOL_FAQS
        : SCHOOL_FAQS.filter((item) => item.category === initialCategory);
    return initialList[0]?.id ?? null;
  });

  const filteredFaqs =
    selectedCategory === 'All'
      ? maxVisibleWhenAll
        ? SCHOOL_FAQS.slice(0, maxVisibleWhenAll)
        : SCHOOL_FAQS
      : SCHOOL_FAQS.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (cat: 'All' | FaqCategory) => {
    setSelectedCategory(cat);
    const nextList = cat === 'All' ? SCHOOL_FAQS : SCHOOL_FAQS.filter((item) => item.category === cat);
    setOpenId(nextList[0]?.id ?? null);
  };

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sectionBg = surface === 'tint' ? 'bg-[#F1F3F6]' : 'bg-white';

  return (
    <section className={`${sectionBg} py-16 lg:py-20 border-b border-slate-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro & Filter Controls */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0750AD]">
                Parent &amp; Student Guide
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight [text-wrap:balance]">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 text-[15px] leading-relaxed">
                Clear answers regarding 2027 Form 1 registration, ZIMSEC Forms 1–6 subject pathways,
                uniform standards, and campus safety at Number 1 Warwick Road.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="FAQ Categories"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-[#0750AD] text-white border-[#0750AD]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              {showViewAllButton && (
                <button
                  type="button"
                  onClick={() => handleNav('faqs')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0750AD] hover:text-[#053C85] transition-colors"
                >
                  View All {SCHOOL_FAQS.length} FAQs
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D92832] hover:text-[#B51D26] transition-colors"
              >
                Ask Admissions Desk
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl border-x px-6 sm:px-8">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-btn-${faq.id}`;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full flex items-start justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0750AD]"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#0750AD]">{faq.category}</p>
                      <h3 className="font-serif text-lg font-semibold text-[#0F172A] group-hover:text-[#0750AD] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 mt-1 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#D92832]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pt-3 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
