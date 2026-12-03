import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Cpu } from 'lucide-react';

const HIGHLIGHTS = [
  {
    value: '9.4/10',
    label: 'MBA Finance GPA',
    sub: 'SRM IST Chennai',
    icon: Award,
  },
  {
    value: 'Finance & Accounts',
    label: 'Professional Focus',
    sub: 'APPCC · End-to-End Operations',
    icon: Briefcase,
  },
  {
    value: 'SAP & Financial Analysis',
    label: 'Core Expertise',
    sub: 'AP Processing · Reporting',
    icon: Cpu,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            About Me
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] mt-3">
            Beyond the <span className="italic rose-gold-text">Numbers.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="glass-panel-rose rounded-[2rem] p-8 sm:p-12 md:p-14 relative overflow-hidden mb-14"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#F4C8D5]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#E8D5C5]/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 text-base sm:text-lg md:text-xl leading-relaxed text-[#795563] text-center max-w-4xl mx-auto">
            <p>
              I am <span className="font-semibold text-[#4E353F]">K. Vineela Patnaik</span>, a
              finance professional currently working as a{' '}
              <span className="font-semibold text-[#A66E7C]">Management Trainee at APPCC</span>. I
              have practical experience in financial analysis, accounts payable, SAP processing,
              balance sheet review, working capital management and financial reporting.
            </p>
            <p>
              Alongside my professional journey, I have pursued an{' '}
              <span className="font-semibold text-[#4E353F]">
                MBA in Finance at SRM IST Chennai
              </span>
              , strengthening my analytical, managerial and financial capabilities.
            </p>
          </div>
        </motion.div>

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-panel rounded-3xl p-7 text-center flex flex-col items-center justify-between transition-shadow hover:rose-gold-glow"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] mb-5 shadow-sm">
                  <Icon size={22} />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E353F] mb-2">
                  {item.value}
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#C9919E] mb-1">
                  {item.label}
                </p>
                <p className="text-xs text-[#795563]/75">{item.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
