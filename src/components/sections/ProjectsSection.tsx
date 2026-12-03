import React from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Smartphone } from 'lucide-react';

const PROJECTS = [
  {
    number: '01',
    title: 'Balance Sheet Study',
    organization: 'AP TRANSCO, Vijayawada',
    period: 'May 2023 – August 2023',
    description:
      'Performed a comprehensive analysis of balance sheets, bank reconciliation statements and financial data to support accurate reporting and strategic financial decisions.',
    tools: ['Microsoft Excel', 'Balance Sheet Review', 'Bank Reconciliation'],
    icon: FileSpreadsheet,
  },
  {
    number: '02',
    title: 'Amazon Pay Later',
    organization: 'Consumer Behaviour & Digital Finance',
    period: 'November 2025',
    description:
      "Analyzed the impact of Amazon Pay Later on digital payment behaviour, highlighting its role in boosting convenience, trust and financial inclusion in India's BNPL ecosystem.",
    tools: ['Financial Analysis', 'Digital Finance', 'Consumer Behaviour'],
    icon: Smartphone,
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="relative py-16 md:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
            Projects
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#513843] mt-2">
            Selected <span className="italic text-[#C88F9F]">Work.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#95727F] mt-3">
            Financial insights, analytical thinking and practical applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="border-t-2 border-[#C88F9F] pt-6 pb-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-4xl font-semibold text-[#C88F9F]">
                      {project.number}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-[#FFF9F7] border border-[#EFD9DE] flex items-center justify-center text-[#513843]">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#95727F]">
                    {project.organization} · {project.period}
                  </p>
                  <h3 className="font-serif text-3xl font-semibold text-[#513843] mt-1.5 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#513843]/85 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-7 pt-5 border-t border-[#EFD9DE]">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#FFF9F7] text-[#513843] border border-[#EFD9DE]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
