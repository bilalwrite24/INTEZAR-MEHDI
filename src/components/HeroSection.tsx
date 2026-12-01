import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Mail, Linkedin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenCv: () => void;
}

const HEADLINE_GREETING = "Hello, I'm";

export function HeroSection({ onExploreProjects, onOpenCv }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(PERSONAL_INFO.rotatingTitles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedText(PERSONAL_INFO.rotatingTitles[0]);
      return;
    }

    const currentFull = PERSONAL_INFO.rotatingTitles[titleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentFull) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingTitles.length);
    } else {
      const nextLength = isDeleting
        ? displayedText.length - 1
        : displayedText.length + 1;
      timeoutId = setTimeout(
        () => {
          setDisplayedText(currentFull.slice(0, nextLength));
        },
        isDeleting ? 42 : 75
      );
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, titleIndex]);

  const greetingChars = HEADLINE_GREETING.split('');
  const nameChars = PERSONAL_INFO.fullName.split('');

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F7FC] via-white to-white pt-14 pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle parallax geometric mathematical background accents */}
      <motion.div
        style={{ y: orbY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#EDE8FF]/65 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#EDE8FF]/55 blur-3xl" />
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.circle
            cx="12%"
            cy="22%"
            r="3"
            fill="#7557F5"
            fillOpacity="0.32"
            animate={{ opacity: [0.25, 0.7, 0.25] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="24%"
            cy="76%"
            r="2.5"
            fill="#A78BFA"
            fillOpacity="0.4"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', delay: 1 }}
          />
          <motion.circle
            cx="48%"
            cy="16%"
            r="2.5"
            fill="#7557F5"
            fillOpacity="0.28"
            animate={{ opacity: [0.2, 0.65, 0.2] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 0.5 }}
          />
          <motion.circle
            cx="84%"
            cy="20%"
            r="3"
            fill="#7557F5"
            fillOpacity="0.32"
            animate={{ opacity: [0.25, 0.7, 0.25] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut', delay: 1.5 }}
          />
          <motion.circle
            cx="91%"
            cy="72%"
            r="2.5"
            fill="#A78BFA"
            fillOpacity="0.4"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut', delay: 0.8 }}
          />
          <line x1="12%" y1="22%" x2="24%" y2="76%" stroke="#EDE8FF" strokeWidth="1.25" />
          <line x1="84%" y1="20%" x2="91%" y2="72%" stroke="#EDE8FF" strokeWidth="1.25" />
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Character-Masked Headline & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-[#7557F5] tracking-wide mb-3"
            >
              Bahauddin Zakariya University · CASPAM · Multan
            </motion.p>

            {/* Staggered character-by-character editorial reveal inspired by cip.gov.st */}
            <h1
              aria-label={`Hello, I'm ${PERSONAL_INFO.fullName}`}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#202033] leading-[1.12] [text-wrap:balance]"
            >
              <span className="inline-block overflow-hidden align-bottom">
                {greetingChars.map((char, idx) => (
                  <motion.span
                    key={`g-${idx}`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.022,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block whitespace-pre"
                    aria-hidden="true"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>{' '}
              <span className="inline-block overflow-hidden align-bottom">
                {nameChars.map((char, idx) => (
                  <motion.span
                    key={`n-${idx}`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.32 + idx * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block whitespace-pre bg-gradient-to-r from-[#7557F5] to-[#A78BFA] bg-clip-text text-transparent"
                    aria-hidden="true"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Animated Professional Titles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="mt-4 min-h-[2.25rem] flex items-center justify-center lg:justify-start"
            >
              <span className="font-display text-xl sm:text-2xl font-semibold text-[#3C3C56]">
                {displayedText}
              </span>
              <span
                className="ml-1 inline-block w-0.5 h-6 bg-[#7557F5] align-middle"
                aria-hidden="true"
              />
              <span className="sr-only">
                {PERSONAL_INFO.rotatingTitles.join(', ')}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56 }}
              className="mt-5 text-base sm:text-lg text-[#4E4E6A] leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.64 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7557F5] to-[#8E74FA] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#7557F5]/20 hover:shadow-lg hover:shadow-[#7557F5]/30 transition-shadow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5] focus-visible:ring-offset-2"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCv}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white border border-[#D8D2F2] px-6 py-3.5 text-sm font-semibold text-[#202033] hover:bg-[#F8F7FC] hover:border-[#7557F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                <span>Download My CV</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.72 }}
              className="mt-8 flex items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile of Intezar Mehdi"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E2F8] bg-white px-3.5 py-2 text-sm font-medium text-[#3C3C56] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5]"
              >
                <Linkedin className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                aria-label="Send email to Intezar Mehdi"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E2F8] bg-white px-3.5 py-2 text-sm font-medium text-[#3C3C56] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5]"
              >
                <Mail className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Parallax Circular Profile Portrait with Rotating Gradient Halo */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative animate-float-slow">
              {/* Soft outer lavender glow */}
              <div
                className="absolute -inset-5 rounded-full bg-gradient-to-tr from-[#7557F5]/25 via-[#A78BFA]/20 to-[#EDE8FF]/65 blur-2xl"
                aria-hidden="true"
              />
              {/* Orbital hairline ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                className="absolute -inset-3 rounded-full border border-dashed border-[#7557F5]/30 pointer-events-none"
                aria-hidden="true"
              />
              {/* Gradient ring */}
              <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-[#7557F5] via-[#9B82FA] to-[#EDE8FF] shadow-xl shadow-[#7557F5]/15">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden bg-[#12121F] border-4 border-white">
                  {!imageError ? (
                    <img
                      src={PERSONAL_INFO.photoPath}
                      alt="Portrait of Intezar Mehdi, BS Mathematics Student and Data Analyst"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#7557F5] to-[#202033] text-white">
                      <span className="font-display text-5xl font-bold tracking-tight">
                        {PERSONAL_INFO.initials}
                      </span>
                      <span className="mt-2 text-xs text-[#EDE8FF]">
                        {PERSONAL_INFO.fullName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
