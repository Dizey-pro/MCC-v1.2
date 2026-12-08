import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { SchoolCrest } from './SchoolCrest';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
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
            About Us · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Faith, Discipline, and Academic Purpose in Chegutu
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Missie Group of Christian Colleges equips secondary learners across Forms 1–6 with
            rigorous scholarship rooted in Christian values.
          </p>
        </div>
      </section>

      {/* Identity & Crest Overview */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3.5">
              <SchoolCrest className="w-14 h-14 shrink-0" />
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                  Our Heritage &amp; Educational Calling
                </h2>
              </div>
            </div>
            <div className="space-y-4 text-slate-700 leading-relaxed max-w-2xl text-[15px] sm:text-base">
              <p>
                Known across Zimbabwe for its motto <strong>“Best of the Rest”</strong>, Missie
                Group of Christian Colleges has grown from Harare to five thriving campuses: three
                in Highfield (including Machipisa Campus No. 1 and No. 2), one in Southlea Park, and
                our fifth regional branch at Number 1 Warwick Road, Chegutu.
              </p>
              <p>
                Led by Director {SCHOOL_INFO.directorName}, we offer a complete ZIMSEC secondary
                education from Form 1 up to Form 6. We reject the false divide between spiritual
                formation and serious scholarship—cultivating academic excellence, character
                development, and disciplined conduct every day.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F1F3F6] aspect-[4/3]">
              <SafeImage
                src={SCHOOL_IMAGES.chapelAssembly}
                alt="Students gathered in morning Christian chapel assembly"
                fallbackTitle="Morning Chapel Devotion"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              Weekly assembly and Christian chapel formation at Missie Colleges.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Core Values */}
      <section className="bg-[#F1F3F6] py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0750AD]">
                Our Mission
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                Nurturing Whole-Person Excellence
              </h3>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                To provide accessible, high-standard Christian secondary education for Forms 1–6
                that cultivates intellectual curiosity, disciplined study habits, and upright
                character prepared for university and lifelong service.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D92832]">
                Our Vision
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                Credible Leadership for Zimbabwe and Beyond
              </h3>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                To be recognised across Chegutu and Mashonaland West as a benchmark Christian
                college whose graduates distinguish themselves by academic integrity, compassion,
                and civic leadership.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <h3 className="font-serif text-2xl font-semibold text-[#0F172A] pb-6 border-b border-slate-200">
              Pillars of Our Christian Ethos
            </h3>
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: '01',
                  name: 'Reverence & Prayer',
                  desc: 'Daily devotions, Scripture Union fellowships, and Christian counselling shape school culture.',
                },
                {
                  num: '02',
                  name: 'Academic Diligence',
                  desc: 'Consistent homework, regular testing, and accountable classroom engagement.',
                },
                {
                  num: '03',
                  name: 'Order & Uniform Pride',
                  desc: 'Smart royal blue, white, and red uniform standards cultivate self-respect and unity.',
                },
                {
                  num: '04',
                  name: 'Parent Partnership',
                  desc: 'Transparent reporting, consultation days, and open communication with families.',
                },
              ].map((val) => (
                <div key={val.num} className="space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#0750AD] tabular-nums">
                    {val.num}
                  </p>
                  <h4 className="font-serif text-lg font-semibold text-[#0F172A]">{val.name}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School Leadership & Uniform Identity */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F1F3F6] aspect-square">
              <SafeImage
                src={SCHOOL_IMAGES.principalPortrait}
                alt="School Principal standing in front of Missie Group of Christian Colleges Administration Block"
                fallbackTitle="Principal & Faculty Leadership"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0750AD]">
              Leadership &amp; School Identity
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">
              Experienced Educators Committed to Pastoral Care
            </h2>
            <p className="text-slate-600 leading-relaxed text-[15px] max-w-2xl">
              Our teaching faculty and form masters oversee both academic achievement and student
              wellbeing. Small class mentorship ensures struggling learners receive timely
              remedial help while high-achieving students are stretched toward top examination
              grades.
            </p>

            {/* School Colours Reference */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-lg">
              <div className="space-y-1.5">
                <div className="h-3 rounded-sm bg-[#0750AD]" />
                <p className="text-xs font-semibold text-[#0F172A]">Royal Blue</p>
                <p className="text-xs text-slate-500">Steadfast Truth</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-3 rounded-sm bg-[#D92832]" />
                <p className="text-xs font-semibold text-[#0F172A]">School Red</p>
                <p className="text-xs text-slate-500">Courage &amp; Service</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-3 rounded-sm bg-white border border-slate-300" />
                <p className="text-xs font-semibold text-[#0F172A]">Crisp White</p>
                <p className="text-xs text-slate-500">Integrity &amp; Purity</p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => handleNav('academics')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors"
              >
                Explore Academics (Forms 1–6)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleNav('admissions')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#D92832] bg-red-50 hover:bg-red-100 rounded-md transition-colors"
              >
                Enrol for 2027
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
