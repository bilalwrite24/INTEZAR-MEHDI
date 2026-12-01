import React from 'react';

export function SliverIllustration() {
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F8F7FC] via-[#EDE8FF]/70 to-white border border-[#E6E2F8] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76]">
        <span className="whitespace-nowrap">Mill Quality · CV%</span>
        <span className="text-[#7557F5] font-medium whitespace-nowrap">Card → Simplex</span>
      </div>
      <svg
        viewBox="0 0 360 120"
        className="w-full h-32"
        role="img"
        aria-label="Sliver weight control chart illustration"
      >
        <defs>
          <linearGradient id="sliverArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7557F5" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#7557F5" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        <line x1="16" y1="22" x2="344" y2="22" stroke="#D8D2F2" strokeDasharray="4 4" strokeWidth="1" />
        <line x1="16" y1="60" x2="344" y2="60" stroke="#7557F5" strokeOpacity="0.35" strokeDasharray="3 3" strokeWidth="1" />
        <line x1="16" y1="98" x2="344" y2="98" stroke="#D8D2F2" strokeDasharray="4 4" strokeWidth="1" />

        {/* Area */}
        <path
          d="M 24 68 L 76 52 L 128 62 L 180 46 L 232 58 L 284 44 L 336 55 L 336 105 L 24 105 Z"
          fill="url(#sliverArea)"
        />
        {/* Line */}
        <path
          d="M 24 68 L 76 52 L 128 62 L 180 46 L 232 58 L 284 44 L 336 55"
          fill="none"
          stroke="#7557F5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Data nodes */}
        {[
          [24, 68],
          [76, 52],
          [128, 62],
          [180, 46],
          [232, 58],
          [284, 44],
          [336, 55],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="4"
            fill="#FFFFFF"
            stroke="#7557F5"
            strokeWidth="2"
          />
        ))}
      </svg>
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76] tabular-nums">
        <span className="whitespace-nowrap">Mean &amp; CV%</span>
        <span className="whitespace-nowrap">Grain% Band</span>
      </div>
    </div>
  );
}

export function StockoutIllustration() {
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F8F7FC] via-[#EDE8FF]/70 to-white border border-[#E6E2F8] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76]">
        <span className="whitespace-nowrap">Random Forest</span>
        <span className="text-[#7557F5] font-medium whitespace-nowrap">Risk Scoring</span>
      </div>
      <svg
        viewBox="0 0 360 120"
        className="w-full h-32"
        role="img"
        aria-label="Random Forest classification decision tree illustration"
      >
        {/* Tree links */}
        <path d="M180 20 L100 56" stroke="#A78BFA" strokeWidth="1.75" fill="none" />
        <path d="M180 20 L260 56" stroke="#7557F5" strokeWidth="2" fill="none" />
        <path d="M100 56 L58 96" stroke="#C4B5FD" strokeWidth="1.5" fill="none" />
        <path d="M100 56 L142 96" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
        <path d="M260 56 L218 96" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
        <path d="M260 56 L302 96" stroke="#7557F5" strokeWidth="2" fill="none" />

        {/* Root node */}
        <rect x="134" y="8" width="92" height="22" rx="6" fill="#7557F5" />
        <text x="180" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Days of Cover
        </text>

        {/* Mid nodes */}
        <rect x="58" y="45" width="84" height="22" rx="6" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.5" />
        <text x="100" y="59" textAnchor="middle" fill="#202033" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Lead Time
        </text>
        <rect x="218" y="45" width="84" height="22" rx="6" fill="#EDE8FF" stroke="#7557F5" strokeWidth="1.5" />
        <text x="260" y="59" textAnchor="middle" fill="#202033" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Demand Spike
        </text>

        {/* Leaf outcomes */}
        <rect x="28" y="88" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#D8D2F2" strokeWidth="1.5" />
        <text x="58" y="102" textAnchor="middle" fill="#4B4B63" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Low Risk
        </text>
        <rect x="112" y="88" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#D8D2F2" strokeWidth="1.5" />
        <text x="142" y="102" textAnchor="middle" fill="#4B4B63" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Moderate
        </text>
        <rect x="188" y="88" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#D8D2F2" strokeWidth="1.5" />
        <text x="218" y="102" textAnchor="middle" fill="#4B4B63" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Monitor
        </text>
        <rect x="272" y="88" width="62" height="22" rx="6" fill="#7557F5" />
        <text x="303" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
          High Risk
        </text>
      </svg>
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76]">
        <span className="whitespace-nowrap">Feature Analysis</span>
        <span className="whitespace-nowrap">Stockout Class</span>
      </div>
    </div>
  );
}

export function FinancialIllustration() {
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F8F7FC] via-[#EDE8FF]/70 to-white border border-[#E6E2F8] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76]">
        <span className="whitespace-nowrap">Risk Envelope</span>
        <span className="text-[#7557F5] font-medium whitespace-nowrap">μ · σ Bands</span>
      </div>
      <svg
        viewBox="0 0 360 120"
        className="w-full h-32"
        role="img"
        aria-label="Financial mathematics scenario simulation cone illustration"
      >
        <defs>
          <linearGradient id="coneGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7557F5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        {/* Axis */}
        <line x1="20" y1="104" x2="340" y2="104" stroke="#D8D2F2" strokeWidth="1" />
        <line x1="20" y1="16" x2="20" y2="104" stroke="#D8D2F2" strokeWidth="1" />

        {/* Volatility cone */}
        <path
          d="M 24 76 Q 180 56 336 20 L 336 88 Q 180 82 24 76 Z"
          fill="url(#coneGrad)"
        />
        {/* Upper bound */}
        <path
          d="M 24 76 Q 180 56 336 20"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        {/* Expected trajectory */}
        <path
          d="M 24 76 Q 180 68 336 46"
          fill="none"
          stroke="#7557F5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Lower bound */}
        <path
          d="M 24 76 Q 180 82 336 88"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle cx="24" cy="76" r="4" fill="#7557F5" />
        <circle cx="336" cy="46" r="4.5" fill="#7557F5" />
      </svg>
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5B5B76] tabular-nums">
        <span className="whitespace-nowrap">dS = μSdt + σSdW</span>
        <span className="whitespace-nowrap">Downside Risk</span>
      </div>
    </div>
  );
}
