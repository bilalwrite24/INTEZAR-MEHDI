import React, { useState } from 'react';
import { Code2, BarChart3, BrainCircuit, Sigma, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SKILL_CATEGORIES,
  JOURNEY_STEPS,
  HIGHLIGHTS,
} from '../data/portfolioData';

function getCategoryIcon(id: string) {
  switch (id) {
    case 'programming':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className="w-5 h-5" aria-hidden="true" />;
    case 'ai':
      return <BrainCircuit className="w-5 h-5" aria-hidden="true" />;
    case 'mathematics':
    default:
      return <Sigma className="w-5 h-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 bg-[#F8F7FC] border-t border-[#EDE8FF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="max-w-lg">
            <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
              Technical Toolkit
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
              Skills &amp; Competencies
            </h2>
            <p className="mt-3 text-base text-[#4E4E6A]">
              Core disciplines spanning programming, data analytics, machine learning, and mathematical modeling.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E6E2F8] shrink-0"
            role="group"
            aria-label="Filter skills by domain"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#7557F5] text-white'
                  : 'text-[#4E4E6A] hover:text-[#202033]'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#7557F5] text-white'
                    : 'text-[#4E4E6A] hover:text-[#202033]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-2xl bg-white border border-[#E6E2F8] p-6 shadow-sm hover:shadow-md hover:border-[#7557F5]/40 transition-shadow"
              >
                <div className="flex items-start gap-4 pb-5 border-b border-[#EDE8FF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EDE8FF] text-[#7557F5] flex items-center justify-center shrink-0">
                    {getCategoryIcon(category.id)}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#202033]">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#4E4E6A]">{category.summary}</p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-[#F2EFFB]">
                  {category.items.map((skill, sIdx) => (
                    <div
                      key={skill.name}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#202033]">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[#5B5B76]">{skill.context}</p>
                      </div>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: sIdx * 0.05 }}
                        className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[#7557F5] to-[#A78BFA] origin-left shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function JourneyAndHighlightsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const goToSlide = (nextIndex: number) => {
    const normalized = (nextIndex + HIGHLIGHTS.length) % HIGHLIGHTS.length;
    setDirection(nextIndex >= activeSlide ? 1 : -1);
    setActiveSlide(normalized);
  };

  const currentHighlight = HIGHLIGHTS[activeSlide];

  return (
    <>
      {/* My Journey Section */}
      <section id="journey" className="py-20 bg-white border-t border-[#EDE8FF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
              Progression
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
              My Journey
            </h2>
            <p className="mt-3 text-base text-[#4E4E6A]">
              From pure mathematical study at CASPAM to industrial textile systems and predictive machine learning.
            </p>
          </div>

          <div className="mt-12 relative pl-8 sm:pl-10 space-y-6">
            <div
              className="absolute left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#7557F5] via-[#A78BFA] to-[#EDE8FF]"
              aria-hidden="true"
            />
            {JOURNEY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div
                  className="absolute -left-8 sm:-left-10 top-5 w-6 h-6 rounded-full bg-white border-2 border-[#7557F5] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full bg-[#7557F5]" />
                </div>

                <div className="rounded-2xl bg-[#F8F7FC] border border-[#E6E2F8] p-5 sm:p-6 hover:border-[#7557F5]/45 hover:-translate-y-0.5 transition-all">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B5B76]">
                    <span className="font-mono text-[#7557F5] font-semibold">
                      {item.step}.
                    </span>
                    <span>{item.context}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[#202033]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E4E6A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Professional Highlights with Interactive 01/05 Spotlight Carousel */}
      <section id="highlights" className="py-20 bg-[#F8F7FC] border-t border-[#EDE8FF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
                Milestones
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
                Achievements &amp; Professional Highlights
              </h2>
            </div>

            {/* Editorial Pagination Counter (01 / 05) */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-sm font-semibold text-[#202033] tabular-nums">
                0{activeSlide + 1} <span className="text-[#8F8FA8]">/ 0{HIGHLIGHTS.length}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Previous highlight"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8D2F2] bg-white text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Next highlight"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8D2F2] bg-white text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Spotlight Slide Stage */}
          <div className="mt-8 rounded-2xl bg-white border border-[#E6E2F8] p-6 sm:p-8 shadow-sm overflow-hidden">
            <div className="flex items-center gap-1.5 mb-6" role="tablist" aria-label="Highlight slides">
              {HIGHLIGHTS.map((h, idx) => (
                <button
                  key={h.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show highlight ${idx + 1}: ${h.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'flex-[2] bg-gradient-to-r from-[#7557F5] to-[#A78BFA]'
                      : 'flex-1 bg-[#EDE8FF] hover:bg-[#D8D2F2]'
                  }`}
                />
              ))}
            </div>

            <div className="min-h-[120px] flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentHighlight.title}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full flex flex-col sm:flex-row sm:items-center gap-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7557F5] to-[#A78BFA] text-white font-mono font-bold text-lg flex items-center justify-center shrink-0 shadow-sm tabular-nums">
                    0{activeSlide + 1}
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#7557F5]">
                      {currentHighlight.category}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202033]">
                      {currentHighlight.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4E4E6A] leading-relaxed max-w-3xl">
                      {currentHighlight.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* All Highlights Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((highlight, idx) => {
              const isFocused = idx === activeSlide;
              return (
                <motion.button
                  key={highlight.title}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`text-left rounded-2xl bg-white border p-6 transition-all cursor-pointer ${
                    isFocused
                      ? 'border-[#7557F5] shadow-md shadow-[#7557F5]/10'
                      : 'border-[#E6E2F8] shadow-xs hover:border-[#7557F5]/45'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EDE8FF] text-[#7557F5] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium text-[#7557F5]">
                      {highlight.category}
                    </p>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#202033]">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E4E6A] leading-relaxed">
                    {highlight.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
