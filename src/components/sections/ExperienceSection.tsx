import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';

const EXPERIENCES = [
  {
    company: 'APPCC',
    role: 'Management Trainee – Finance & Accounts, SAP',
    period: 'December 2023 – Present',
    current: true,
    responsibilities: [
      'Manage end-to-end finance operations.',
      'Handle bill and invoice generation and process vendor payments.',
      'Manage Accounts Payable operations using SAP.',
      'Prepare financial reports and support cash flow planning and liquidity management.',
      'Contribute to statutory compliance and financial decision-making.',
    ],
  },
  {
    company: 'AP TRANSCO',
    role: 'Intern – Financial Analysis & Balance Sheet Review',
    period: 'May 2023 – August 2023',
    current: false,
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
    current: false,
    responsibilities: [
      'Gained hands-on experience in working capital management.',
      'Studied short-term investment analysis.',
      'Explored liquidity optimization and operational efficiency.',
    ],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-16 md:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
            Professional Experience
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#513843] mt-2">
            My Career <span className="italic text-[#C88F9F]">Journey.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#95727F] mt-3">
            Every experience adds another dimension to financial expertise.
          </p>
        </motion.div>

        <div className="relative pl-6 md:pl-10">
          {/* Vertical Connecting Line */}
          <div className="absolute left-2 md:left-3.5 top-3 bottom-3 w-[1.5px] bg-[#EFD9DE]" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute -left-[21px] md:-left-[33px] top-8 w-3.5 h-3.5 rounded-full border-2 ${
                    exp.current
                      ? 'bg-[#C88F9F] border-[#FFF9F7] ring-4 ring-[#F6E5E9]'
                      : 'bg-[#FFF9F7] border-[#C88F9F]'
                  }`}
                />

                <div
                  className={`rounded-2xl p-6 sm:p-8 transition-shadow ${
                    exp.current ? 'luxury-card-blush' : 'luxury-card'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#EFD9DE]">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F6E5E9] dark:bg-[#3B2931] border border-[#EFD9DE] flex items-center justify-center text-[#513843] shrink-0">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843]">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#513843] text-[#FFF9F7]">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm sm:text-base font-medium text-[#95727F] mt-0.5">
                          {exp.role}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#95727F] bg-[#FFF9F7] px-3.5 py-1.5 rounded-full border border-[#EFD9DE] self-start sm:self-center">
                      <Calendar size={13} className="text-[#C88F9F]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-sm text-[#513843]/90 leading-relaxed"
                      >
                        <CheckCircle2 size={15} className="text-[#C88F9F] shrink-0 mt-0.5" />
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
