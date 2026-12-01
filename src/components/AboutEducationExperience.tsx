import React from 'react';
import { GraduationCap, Building2, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, ABOUT_INFO_CARDS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#F8F7FC] border-t border-[#EDE8FF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
            About Me
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033] [text-wrap:balance]">
            Bridging Mathematical Rigor with Data &amp; Industrial Engineering
          </h2>

          <div className="mt-6 space-y-4 text-base text-[#4E4E6A] leading-relaxed">
            {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </motion.div>

        {/* Three Information Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_INFO_CARDS.map((card, idx) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-white border border-[#E6E2F8] p-6 shadow-sm hover:shadow-md hover:border-[#7557F5]/40 transition-all"
            >
              <p className="text-xs font-medium text-[#7557F5]">{card.label}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#202033]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-[#4E4E6A] leading-relaxed">
                {card.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationAndExperienceSection() {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="py-20 bg-white border-t border-[#EDE8FF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
              Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
              Education
            </h2>
          </div>

          <div className="mt-10 relative pl-8 sm:pl-10">
            {/* Timeline vertical rail */}
            <div
              className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#7557F5] to-[#EDE8FF]"
              aria-hidden="true"
            />
            {/* Timeline node */}
            <div
              className="absolute left-0 top-6 w-6 h-6 rounded-full bg-[#EDE8FF] border-2 border-[#7557F5] flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full bg-[#7557F5]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-[#F8F7FC] border border-[#E6E2F8] p-6 sm:p-8 hover:border-[#7557F5]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7557F5] to-[#A78BFA] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#7557F5]">
                    Undergraduate Degree Program
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202033]">
                    {PERSONAL_INFO.education.degree}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4E4E6A]">
                    <span className="font-medium text-[#202033]">
                      Department: {PERSONAL_INFO.education.department}
                    </span>
                    <span aria-hidden="true" className="text-[#A78BFA]">
                      ·
                    </span>
                    <span>{PERSONAL_INFO.education.university}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-[#F8F7FC] border-t border-[#EDE8FF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
              Industry Exposure
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
              Professional Experience
            </h2>
          </div>

          <div className="mt-10 relative pl-8 sm:pl-10">
            <div
              className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#7557F5] to-[#EDE8FF]"
              aria-hidden="true"
            />
            <div
              className="absolute left-0 top-6 w-6 h-6 rounded-full bg-[#EDE8FF] border-2 border-[#7557F5] flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full bg-[#7557F5]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-white border border-[#E6E2F8] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#EDE8FF]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EDE8FF] text-[#7557F5] flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202033]">
                      {PERSONAL_INFO.experience.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4E4E6A]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#202033]">
                        <Building2 className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                        {PERSONAL_INFO.experience.organization} — {PERSONAL_INFO.experience.company}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm text-[#4E4E6A] shrink-0">
                  <MapPin className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                  <span>{PERSONAL_INFO.experience.location}</span>
                </div>
              </div>

              <p className="mt-6 text-base text-[#4E4E6A] leading-relaxed">
                {PERSONAL_INFO.experience.description}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[#202033] mb-3">
                  Operational &amp; Technical Exposure
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PERSONAL_INFO.experience.exposures.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F8F7FC] border border-[#EDE8FF] px-3.5 py-2.5 text-sm text-[#202033]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#7557F5] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
