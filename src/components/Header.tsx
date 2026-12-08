import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../data/schoolData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'school-life', label: 'School Life' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-[#D92832]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#0750AD] hover:text-[#053C85] transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0750AD]"
        >
          Missie Chegutu
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0750AD] ${
                  isActive
                    ? 'text-[#0750AD] font-semibold'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D92832] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('admissions')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92832]"
          >
            Admissions
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0750AD]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
              activePage === 'home'
                ? 'bg-[#EBF2FC] text-[#0750AD] font-semibold'
                : 'text-slate-700 hover:bg-[#F1F3F6]'
            }`}
          >
            Home
          </button>
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                activePage === item.id
                  ? 'bg-[#EBF2FC] text-[#0750AD] font-semibold'
                  : 'text-slate-700 hover:bg-[#F1F3F6]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => handleSelect('admissions')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#D92832] hover:bg-[#B51D26] rounded-md transition-colors"
            >
              Apply for Admission
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
