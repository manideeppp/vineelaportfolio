import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { HeroWorkspace3D } from '../canvas/HeroWorkspace3D';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column — Professional Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#95727F]">
            MANAGEMENT TRAINEE · APPCC
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] text-[#513843]">
            Hello, I&apos;m{' '}
            <span className="block mt-1 italic font-semibold text-[#C88F9F]">
              Vineela.
            </span>
          </h1>

          <div className="space-y-1">
            <p className="text-base sm:text-lg font-semibold text-[#513843]">
              Finance &amp; Accounting Professional
            </p>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#95727F]">
              Financial Operations · SAP FICO · Accounts Payable · Financial Analysis
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#95727F] leading-relaxed max-w-xl">
            Transforming financial data into meaningful insights through analytical thinking and
            effective financial management.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => scrollTo('about')}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#513843] text-[#FFF9F7] font-medium text-sm hover:bg-[#C88F9F] transition-colors cursor-pointer"
            >
              <span>Explore My Journey</span>
              <ArrowDownRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#EFD9DE] bg-white/75 text-[#513843] font-medium text-sm hover:bg-[#F6E5E9] transition-colors cursor-pointer"
            >
              Let&apos;s Connect
            </button>
          </div>

          {/* Subtle Supporting Information */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#EFD9DE]">
            <div>
              <p className="text-xs font-semibold text-[#513843]">MBA Finance</p>
              <p className="text-[11px] text-[#95727F] mt-0.5">SRM IST Chennai</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#513843]">9.4/10 GPA</p>
              <p className="text-[11px] text-[#95727F] mt-0.5">Academic Distinction</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#513843]">SAP FICO / AP</p>
              <p className="text-[11px] text-[#95727F] mt-0.5">Accounts Payable</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#513843]">Finance &amp; Accounting</p>
              <p className="text-[11px] text-[#95727F] mt-0.5">End-to-End Operations</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Clean 3D Financial Monitor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <HeroWorkspace3D />
        </motion.div>
      </div>
    </section>
  );
};
