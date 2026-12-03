import React from 'react';

const HIGHLIGHTS = [
  'MANAGEMENT TRAINEE',
  'FINANCE & SAP',
  'MBA FINANCE',
  'SRM IST CHENNAI',
  'SAP FICO / AP',
  'VENDOR PAYMENTS',
  'BALANCE SHEET REVIEW',
  'WORKING CAPITAL',
];

export const HighlightsMarquee: React.FC = () => {
  return (
    <div
      aria-label="Professional highlights"
      className="w-full border-y border-[#EFD9DE] bg-[#F6E5E9]/35 py-3 overflow-hidden select-none"
    >
      <div className="flex whitespace-nowrap animate-[marquee_34s_linear_infinite]">
        {[...HIGHLIGHTS, ...HIGHLIGHTS].map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-4 mx-5 text-[11px] font-semibold tracking-[0.22em] text-[#95727F] uppercase"
          >
            <span className="w-1 h-1 rounded-full bg-[#C88F9F]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
