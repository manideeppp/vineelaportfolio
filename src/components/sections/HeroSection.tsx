import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { HeroWorkspace3D } from '../canvas/HeroWorkspace3D';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Ambient Rose Gradient Glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#F4C8D5]/35 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-16 right-12 w-96 h-96 bg-[#E8D5C5]/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Side: Personal Introduction & Typography */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 z-10 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-semibold tracking-widest uppercase text-[#A66E7C]"
          >
            <Sparkles size={14} className="text-[#C9919E]" />
            <span>Management Trainee · APPCC</span>
          </motion.div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] text-[#4E353F]">
            Hello, I&apos;m{' '}
            <span className="block mt-1 italic font-bold rose-gold-text tracking-tight">
              VINEELA.
            </span>
          </h1>

          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#A66E7C] uppercase">
            Finance Professional &nbsp;|&nbsp; Financial Analysis &nbsp;|&nbsp; SAP AP &nbsp;|&nbsp; MBA Finance
          </p>

          <p className="text-base sm:text-lg text-[#795563]/90 leading-relaxed max-w-xl">
            Turning financial data into meaningful insights through analytical thinking,
            financial management and strategic decision-making.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => scrollTo('about')}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C9919E] to-[#A66E7C] text-[#FFF9F6] font-medium text-sm shadow-[0_12px_30px_rgba(201,145,158,0.4)] hover:shadow-[0_16px_36px_rgba(166,110,124,0.5)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Explore My Journey</span>
              <ArrowDownRight
                size={18}
                className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-panel text-[#795563] font-medium text-sm hover:bg-[#F8DDE5]/60 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Let&apos;s Connect
            </button>
          </div>
        </motion.div>

        {/* Right Side: Immersive 3D Financial Workspace */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 z-10"
        >
          <HeroWorkspace3D />
        </motion.div>
      </div>
    </section>
  );
};
