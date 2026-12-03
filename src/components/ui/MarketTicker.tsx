import React from 'react';

const TICKER_ITEMS = [
  'APPCC · MANAGEMENT TRAINEE (FINANCE & SAP)',
  'MBA FINANCE · SRM IST CHENNAI · 9.4/10 GPA',
  'SAP FICO / AP · VENDOR & INVOICE PROCESSING',
  'BALANCE SHEET REVIEW · AP TRANSCO',
  'WORKING CAPITAL · AP GENCO',
  'SAMPLE METRICS · ILLUSTRATIVE PORTFOLIO DATA',
];

export const MarketTicker: React.FC = () => {
  return (
    <div
      aria-label="Portfolio highlights ticker"
      className="fixed bottom-0 left-0 right-0 z-30 bg-[#FFF9F6]/75 backdrop-blur-md border-t border-[#C9919E]/25 py-1.5 overflow-hidden pointer-events-none"
    >
      <div className="flex whitespace-nowrap animate-[ticker_32s_linear_infinite]">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-3 mx-6 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#795563]/80 uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9919E]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
