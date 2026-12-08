import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Campus Visit & Tour');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a brief message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0750AD] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
            Contact Us · {SCHOOL_INFO.branch}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl [text-wrap:balance]">
            Visit or Write to Our Chegutu Campus
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Our administration office at Number 1 Warwick Road is open Monday through Saturday to
            assist parents, prospective families, and alumni.
          </p>
        </div>
      </section>

      {/* Contact Details + Map + Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Location & Directory */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F1F3F6] rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                Campus Contact Directory
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D92832] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Physical Address</p>
                    <p className="text-slate-600">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0750AD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Admissions &amp; Office Lines</p>
                    <div className="space-y-0.5 tabular-nums text-slate-600">
                      {SCHOOL_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="block hover:text-[#0750AD] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0750AD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Administration Hours</p>
                    <p className="text-slate-600">{SCHOOL_INFO.officeHours}</p>
                    <p className="text-slate-600">{SCHOOL_INFO.saturdayHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0750AD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Official Email &amp; Missie TV</p>
                    <p className="text-slate-600">{SCHOOL_INFO.email}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{SCHOOL_INFO.mediaChannel}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Visit Reception at Number 1 Warwick Road or call our admissions lines for Bursar
                  fee schedules, uniform stockists, and placement interview bookings.
                </p>
              </div>
            </div>

            {/* Clean Architectural Campus Locator Card */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <div className="bg-[#053C85] text-white p-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Directions · Chegutu, Mashonaland West
                </p>
                <h3 className="font-serif text-xl font-semibold">Number 1 Warwick Road</h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Centrally located in Chegutu with convenient access for day scholars and visiting
                  parents.
                </p>
              </div>
              <div className="p-5 bg-[#F1F3F6] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-600">
                  Chegutu Urban · Warwick Road Entrance
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1+Warwick+Road+Chegutu+Zimbabwe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors whitespace-nowrap"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right: General Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {sent ? (
                <div className="py-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                        Message Sent to Chegutu Administration
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, {name}. Our school office has logged your message regarding{' '}
                        <span className="font-medium text-[#0F172A]">{subject}</span> and will
                        reply to {email}.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setSent(false);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1 pb-4 border-b border-slate-200">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0750AD]">
                      Send a Message
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                      General Enquiries &amp; Campus Visits
                    </h2>
                  </div>

                  {error && (
                    <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs font-medium text-[#D92832]">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0750AD]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0750AD]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0750AD]"
                    >
                      <option value="Campus Visit & Tour">Campus Visit &amp; Tour</option>
                      <option value="Forms 1–6 Admissions">Forms 1–6 Admissions</option>
                      <option value="Academic Departments">Academic Departments</option>
                      <option value="Bursar & Fees Verification">
                        Bursar &amp; Fees Verification
                      </option>
                      <option value="General Administration">General Administration</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our Chegutu campus office help you?"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0750AD]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0750AD] hover:bg-[#053C85] rounded-md transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
