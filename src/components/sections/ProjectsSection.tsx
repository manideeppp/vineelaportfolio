import React from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Smartphone, ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    number: '01',
    title: 'Balance Sheet Study',
    subtitle: 'AP TRANSCO, Vijayawada',
    period: 'May 2023 – August 2023',
    description:
      'Performed a comprehensive analysis of balance sheets, bank reconciliation statements and financial data to support accurate reporting and strategic financial decisions.',
    icon: FileSpreadsheet,
    tags: ['Balance Sheet Review', 'Bank Reconciliation', 'Financial Reporting'],
  },
  {
    number: '02',
    title: 'Amazon Pay Later',
    subtitle: 'Consumer Behaviour & Digital Finance',
    period: 'November 2025',
    description:
      "Analyzed the impact of Amazon Pay Later on digital payment behaviour, highlighting its role in boosting convenience, trust and financial inclusion in India's BNPL ecosystem.",
    icon: Smartphone,
    tags: ['Digital Finance', 'BNPL Ecosystem', 'Consumer Behaviour'],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            Financial Case Studies
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] mt-3">
            Featured <span className="italic rose-gold-text">Projects.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className="glass-panel-rose rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group hover:rose-gold-glow transition-all"
              >
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4C8D5]/35 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-4xl font-bold rose-gold-text">
                      {project.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF9F6]/85 border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] shadow-sm">
                      <Icon size={22} />
                    </div>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A66E7C]">
                    {project.subtitle} · {project.period}
                  </p>
                  <h3 className="font-serif text-3xl font-bold text-[#4E353F] mt-2 mb-4 flex items-center gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      size={20}
                      className="text-[#C9919E] opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </h3>

                  <p className="text-base text-[#795563] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2 mt-8 pt-6 border-t border-[#C9919E]/20">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#FFF9F6]/80 text-[#795563] border border-[#C9919E]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
