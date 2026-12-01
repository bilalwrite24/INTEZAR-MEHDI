import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Send,
  Copy,
  Check,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { NAV_ITEMS } from './Navbar';
import {
  ContactFormData,
  validateContactForm,
  buildMailtoHref,
} from '../utils/portfolioCalculations';

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-[#EDE8FF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033] [text-wrap:balance]">
            Let&apos;s Connect &amp; Build Something Great
          </h2>
          <p className="mt-3 text-base text-[#4E4E6A]">
            Open to data analytics opportunities, AI/ML collaborations, Python development, and academic or industrial discussions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-2xl bg-[#F8F7FC] border border-[#E6E2F8] p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#202033]">
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="mt-1 text-sm text-[#4E4E6A]">
                Mathematics Student · Data Analyst · AI/ML Developer
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#EDE8FF]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E2F8] text-[#7557F5] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#5B5B76]">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.contact.email}`}
                    className="text-sm font-medium text-[#202033] hover:text-[#7557F5] break-all"
                  >
                    {PERSONAL_INFO.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E6E2F8] bg-white px-2.5 py-1.5 text-xs font-medium text-[#4E4E6A] hover:text-[#7557F5] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E2F8] text-[#7557F5] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#5B5B76]">Mobile</p>
                  <a
                    href={`tel:${PERSONAL_INFO.contact.mobile}`}
                    className="text-sm font-mono font-medium text-[#202033] hover:text-[#7557F5] tabular-nums"
                  >
                    {PERSONAL_INFO.contact.mobile}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E2F8] text-[#7557F5] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B5B76]">LinkedIn</p>
                  <a
                    href={PERSONAL_INFO.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#7557F5] hover:underline break-all"
                  >
                    intezar-mehdi-1829b5430
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EDE8FF] flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#7557F5] px-4 py-3 text-sm font-semibold text-white hover:bg-[#6444EE] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-[#D8D2F2] px-4 py-3 text-sm font-semibold text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-white border border-[#E6E2F8] p-6 sm:p-8 shadow-sm"
          >
            {submittedData ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#EDE8FF] text-[#7557F5] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#202033]">
                  Message Draft Ready
                </h3>
                <p className="text-sm text-[#4E4E6A] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-[#202033]">{submittedData.name}</span>. Since this portfolio runs as a static web application, click below to launch your prepared message directly in your email client to{' '}
                  <span className="font-medium text-[#7557F5]">{PERSONAL_INFO.contact.email}</span>.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildMailtoHref(submittedData, PERSONAL_INFO.contact.email)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#7557F5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6444EE] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-[#E6E2F8] px-5 py-3 text-sm font-medium text-[#202033] hover:bg-[#F8F7FC] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#202033] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5] ${
                        errors.name ? 'border-rose-400 bg-rose-50/40' : 'border-[#D8D2F2] bg-white'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#202033] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5] ${
                        errors.email ? 'border-rose-400 bg-rose-50/40' : 'border-[#D8D2F2] bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#202033] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Project collaboration, internship, or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5] ${
                      errors.subject ? 'border-rose-400 bg-rose-50/40' : 'border-[#D8D2F2] bg-white'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#202033] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5] ${
                      errors.message ? 'border-rose-400 bg-rose-50/40' : 'border-[#D8D2F2] bg-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#5B5B76]">
                    Prepares a verified email message to {PERSONAL_INFO.contact.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7557F5] to-[#8E74FA] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5] focus-visible:ring-offset-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#F8F7FC] border-t border-[#EDE8FF] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E6E2F8]">
          <div>
            <p className="font-display text-lg font-bold text-[#202033]">
              Intezar Mehdi | Mathematics · Data Analytics · AI/ML
            </p>
            <p className="mt-1 text-sm text-[#5B5B76]">
              CASPAM, Bahauddin Zakariya University (BZU), Multan, Pakistan
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#E6E2F8] px-3.5 py-2 text-sm font-medium text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              aria-label="Email Intezar Mehdi"
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#E6E2F8] px-3.5 py-2 text-sm font-medium text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#5B5B76]">
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[#7557F5] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#5B5B76]">
            &copy; {new Date().getFullYear()} Intezar Mehdi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
