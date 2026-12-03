import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Sparkles } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            Education
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] mt-3">
            The <span className="italic rose-gold-text">Foundation.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Primary Prominent Card: SRM IST Chennai */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-12 glass-panel-rose rounded-[2rem] p-8 sm:p-10 relative overflow-hidden rose-gold-glow"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#F4C8D5]/35 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9F6]/80 border border-[#C9919E]/40 text-xs font-semibold uppercase tracking-wider text-[#A66E7C]">
                  <Sparkles size={13} className="text-[#C9919E]" />
                  <span>Postgraduate Distinction</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#4E353F]">
                  SRM IST Chennai
                </h3>
                <p className="text-lg font-medium text-[#A66E7C]">
                  Master of Business Administration – Finance
                </p>
                <p className="text-sm text-[#795563]/80">2024 – 2026</p>
              </div>

              <div className="glass-panel rounded-2xl px-7 py-5 text-center self-start md:self-center">
                <p className="text-xs uppercase tracking-widest text-[#C9919E] font-semibold">
                  GPA
                </p>
                <p className="font-serif text-4xl sm:text-5xl font-bold text-[#4E353F] mt-1">
                  9.4<span className="text-xl text-[#A66E7C]">/10</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Undergraduate: SUN International Institute */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] mb-5">
                <GraduationCap size={22} />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E353F]">
                SUN International Institute of Tourism and Management
              </h3>
              <p className="text-base font-medium text-[#A66E7C] mt-2">
                Bachelor of Business Administration
              </p>
              <p className="text-sm text-[#795563]/80 mt-1">2020 – 2023</p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#C9919E]/20 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C9919E]">
                Academic Score
              </span>
              <span className="font-serif text-2xl font-bold text-[#4E353F]">
                GPA: 7.84/10
              </span>
            </div>
          </motion.div>

          {/* Additional Learning: Oxford Home Study Centre */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] mb-5">
                <BookOpen size={22} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C9919E]">
                Additional Learning
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E353F] mt-1">
                Oxford Home Study Centre
              </h3>
              <p className="text-base font-medium text-[#A66E7C] mt-2">
                Short Course – Interior Design
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#C9919E]/20">
              <span className="text-sm text-[#795563]/80">
                September 2023 – December 2023
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
