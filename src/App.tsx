import { useEffect, useState } from 'react';
import {
  AdmissionsEnquiry,
  INITIAL_NOTICES,
  PageId,
  SchoolNotice,
} from './data/schoolData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { AcademicsPage } from './components/AcademicsPage';
import { AdmissionsPage } from './components/AdmissionsPage';
import { SchoolLifePage } from './components/SchoolLifePage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { FaqPage } from './components/FaqPage';
import { NoticeModal } from './components/NoticeModal';
import { StaffPortalModal } from './components/StaffPortalModal';

const STORAGE_NOTICES_KEY = 'missie_chegutu_notices_v1';
const STORAGE_ENQUIRIES_KEY = 'missie_chegutu_enquiries_v1';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Missie Group of Christian Colleges — Chegutu Branch | Forms 1–6',
  about: 'About Us & Christian Values | Missie Group of Christian Colleges',
  academics: 'Academics (Forms 1–6) | Missie Group of Christian Colleges',
  admissions: 'Admissions & Online Enquiry | Missie Group of Christian Colleges',
  'school-life': 'School Life & Gallery | Missie Group of Christian Colleges',
  news: 'News & Official Notices | Missie Group of Christian Colleges',
  contact: 'Contact & Directions | Missie Group of Christian Colleges',
  faqs: 'Frequently Asked Questions | Missie Group of Christian Colleges',
};

export function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedNotice, setSelectedNotice] = useState<SchoolNotice | null>(null);
  const [staffDeskOpen, setStaffDeskOpen] = useState(false);

  const [notices, setNotices] = useState<SchoolNotice[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTICES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default notices if storage is unavailable
    }
    return INITIAL_NOTICES;
  });

  const [enquiries, setEnquiries] = useState<AdmissionsEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ENQUIRIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to empty array
    }
    return [];
  });

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTICES_KEY, JSON.stringify(notices));
    } catch {
      // Ignore storage quota errors
    }
  }, [notices]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ENQUIRIES_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiries]);

  const handleSubmitEnquiry = (
    payload: Omit<AdmissionsEnquiry, 'id' | 'referenceCode' | 'submittedAt'>
  ): AdmissionsEnquiry => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const record: AdmissionsEnquiry = {
      ...payload,
      id: `enq-${Date.now()}`,
      referenceCode: `MGC-2026-${randomCode}`,
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setEnquiries((prev) => [record, ...prev]);
    return record;
  };

  const handlePublishNotice = (notice: SchoolNotice) => {
    setNotices((prev) => [notice, ...prev]);
  };

  const handleDeleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Header activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            notices={notices}
            onNavigate={setActivePage}
            onSelectNotice={setSelectedNotice}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}
        {activePage === 'academics' && <AcademicsPage onNavigate={setActivePage} />}
        {activePage === 'admissions' && (
          <AdmissionsPage onNavigate={setActivePage} onSubmitEnquiry={handleSubmitEnquiry} />
        )}
        {activePage === 'school-life' && <SchoolLifePage />}
        {activePage === 'news' && (
          <NewsPage notices={notices} onSelectNotice={setSelectedNotice} />
        )}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'faqs' && <FaqPage onNavigate={setActivePage} />}
      </main>

      <Footer
        onNavigate={setActivePage}
        onOpenStaffDesk={() => setStaffDeskOpen(true)}
      />

      <NoticeModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />

      <StaffPortalModal
        isOpen={staffDeskOpen}
        onClose={() => setStaffDeskOpen(false)}
        enquiries={enquiries}
        notices={notices}
        onPublishNotice={handlePublishNotice}
        onDeleteNotice={handleDeleteNotice}
      />
    </div>
  );
}

export default App;
