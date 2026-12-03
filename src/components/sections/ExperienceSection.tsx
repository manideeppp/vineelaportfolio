import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    company: 'APPCC',
    role: 'Management Trainee – Finance & Accounts, SAP',
    period: 'December 2023 – Present',
    badge: 'Current Role',
    responsibilities: [
      'Manage end-to-end finance operations.',
      'Handle bill and invoice generation.',
      'Process vendor payments.',
      'Manage Accounts Payable operations using SAP.',
      'Prepare financial reports.',
      'Support cash flow planning and liquidity management.',
      'Contribute to statutory compliance and financial decision-making.',
    ],
  },
  {
    company: 'AP TRANSCO',
    role: 'Intern – Financial Analysis & Balance Sheet Review',
    period: 'May 2023 – August 2023',
    badge: 'Internship',
    responsibilities: [
      'Conducted financial analysis and balance sheet validation.',
      'Performed bank reconciliation.',
      'Improved the accuracy and reliability of financial reporting.',
      'Completed an academic project focused on financial analysis and balance sheet review.',
    ],
  },
  {
    company: 'AP GENCO',
    role: 'Intern – Financial Analysis & Working Capital Management',
    period: 'August 2022 – November 2022',
    badge: 'Internship',
    responsibilities: [
      'Gained hands-on experience in working capital management.',
      'Studied short-term investment analysis.',
      'Explored liquidity optimization and operational efficiency.',
    ],
  },
];

export const ExperienceSection: React.FC = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current && containerRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.8,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            Professional Experience
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] mt-3">
            My Career <span className="italic rose-gold-text">Journey.</span>
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative pl-6 md:pl-12">
          {/* Animated Connecting Rose-Gold Timeline Line */}
          <div className="absolute left-2 md:left-4 top-2 bottom-2 w-[2px] bg-[#F4C8D5]/50 rounded-full" />
          <div
            ref={lineRef}
            className="absolute left-2 md:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#C9919E] via-[#A66E7C] to-[#DFB5BE] rounded-full origin-top"
          />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.75, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute -left-[22px] md:-left-[38px] top-7 w-5 h-5 rounded-full bg-[#FFF9F6] border-[3px] border-[#C9919E] shadow-[0_0_16px_rgba(201,145,158,0.6)]" />

                <div className="glass-panel rounded-3xl p-7 sm:p-9 hover:rose-gold-glow transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#C9919E]/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] shrink-0">
                        <Building2 size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E353F]">
                            {exp.company}
                          </h3>
                          <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#FCEBF0] text-[#A66E7C] border border-[#C9919E]/35">
                            {exp.badge}
                          </span>
                        </div>
                        <p className="text-base font-semibold text-[#A66E7C] mt-1">{exp.role}</p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#795563] bg-[#FFF9F6]/75 px-3.5 py-2 rounded-full border border-[#C9919E]/25 self-start sm:self-center">
                      <Calendar size={14} className="text-[#C9919E]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#795563]">
                        <CheckCircle2
                          size={16}
                          className="text-[#C9919E] shrink-0 mt-1"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
