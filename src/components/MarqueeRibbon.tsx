import React from 'react';
import { motion } from 'motion/react';

const MARQUEE_ITEMS = [
  'BS Mathematics · CASPAM',
  'Data Analytics & Visualization',
  'Machine Learning & Random Forest',
  'Python & JavaScript Development',
  'Digital Sliver Monitoring System',
  'Industrial Operations · Mahmood Group',
  'Quantitative & Financial Modeling',
];

export function MarqueeRibbon() {
  return (
    <div
      className="relative overflow-hidden border-y border-[#EDE8FF] bg-[#F8F7FC]/80 py-3.5 select-none"
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max items-center gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 28,
        }}
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-sm font-medium tracking-wide text-[#4E4E6A] whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#7557F5]/60 text-xs font-mono">·</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
