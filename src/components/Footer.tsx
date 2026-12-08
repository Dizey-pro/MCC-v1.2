import React from 'react';
import { PageId, SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenStaffDesk: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenStaffDesk }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#053C85] text-white border-t border-[#0750AD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <SchoolCrest withFrame className="w-14 h-14 shrink-0" />
              <div>
                <h2 className="font-serif text-lg font-semibold text-white tracking-tight">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="text-sm text-blue-100">
                  {SCHOOL_INFO.branch} · {SCHOOL_INFO.formsOffered}
                </p>
              </div>
            </div>
            <p className="text-sm text-blue-100/90 leading-relaxed max-w-md">
              A Christ-centred secondary college committed to academic rigour, moral character, and
              holistic formation for learners across Forms 1 to 6 in Chegutu.
            </p>
            <p className="text-xs text-blue-200 tracking-wide">
              {SCHOOL_INFO.motto}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Explore School
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us & Values' },
                { id: 'academics' as PageId, label: 'Academics (Forms 1–6)' },
                { id: 'admissions' as PageId, label: 'Admissions & Enrolment' },
                { id: 'school-life' as PageId, label: 'School Life & Gallery' },
                { id: 'news' as PageId, label: 'News & Notices' },
                { id: 'faqs' as PageId, label: 'Frequently Asked Questions' },
                { id: 'contact' as PageId, label: 'Contact & Directions' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="text-blue-100 hover:text-white hover:underline underline-offset-4 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Visiting Hours */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Chegutu Campus
            </h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p className="font-medium text-white">{SCHOOL_INFO.address}</p>
              <p className="tabular-nums text-xs sm:text-sm">
                Tel: {SCHOOL_INFO.phones.join(' · ')}
              </p>
              <p>Administration Hours: {SCHOOL_INFO.officeHours}</p>
              <p>{SCHOOL_INFO.saturdayHours}</p>
              <p>{SCHOOL_INFO.mediaChannel}</p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNav('admissions')}
                className="inline-flex items-center px-4 py-2 text-xs font-semibold bg-[#D92832] hover:bg-[#B51D26] text-white rounded-md transition-colors whitespace-nowrap"
              >
                Submit Admissions Enquiry
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-blue-200">
          <p>
            © {new Date().getFullYear()} Missie Group of Christian Colleges — Chegutu Branch. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNav('faqs')}
              className="hover:text-white transition-colors"
            >
              FAQs
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleNav('admissions')}
              className="hover:text-white transition-colors"
            >
              Admissions Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenStaffDesk}
              className="hover:text-white transition-colors"
            >
              Staff Notice & Enquiry Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
