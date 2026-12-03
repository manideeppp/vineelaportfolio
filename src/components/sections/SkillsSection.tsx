import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Scale,
  PieChart,
  FileSpreadsheet,
  Receipt,
  CreditCard,
  Landmark,
  Calculator,
  Wallet,
  Droplets,
  FileText,
  Database,
  BarChart3,
} from 'lucide-react';

interface SkillItem {
  name: string;
  desc: string;
  icon: React.ElementType;
  badge?: string;
}

interface SkillCategory {
  title: string;
  items: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Financial Analysis',
    items: [
      {
        name: 'Financial Analysis',
        desc: 'Evaluating financial statements, ratios, and performance metrics for strategic decisions.',
        icon: TrendingUp,
      },
      {
        name: 'Working Capital Management',
        desc: 'Optimizing short-term assets and liabilities to maintain operational liquidity.',
        icon: BarChart3,
      },
      {
        name: 'Investment Analysis',
        desc: 'Assessing short-term investment opportunities and risk-adjusted returns.',
        icon: PieChart,
      },
      {
        name: 'Balance Sheet Review',
        desc: 'Validating assets, liabilities, and equity entries for reporting accuracy.',
        icon: Scale,
      },
    ],
  },
  {
    title: 'Accounting & Operations',
    items: [
      {
        name: 'Accounts Payable',
        desc: 'End-to-end AP cycle management, invoice verification, and ledger accuracy.',
        icon: Receipt,
      },
      {
        name: 'SAP Processing',
        desc: 'Executing vendor postings, invoice clearing, and AP workflows in SAP.',
        icon: Database,
      },
      {
        name: 'Vendor Payments',
        desc: 'Timely processing and reconciliation of vendor disbursements.',
        icon: CreditCard,
      },
      {
        name: 'Bank Reconciliation',
        desc: 'Matching bank statements with internal ledgers to ensure zero discrepancies.',
        icon: Landmark,
      },
      {
        name: 'Budgeting & Forecasting',
        desc: 'Structured financial planning and variance tracking.',
        icon: Calculator,
      },
    ],
  },
  {
    title: 'Cash Flow Management',
    items: [
      {
        name: 'Cash Flow Planning',
        desc: 'Projecting inflows and outflows to support uninterrupted business operations.',
        icon: Wallet,
      },
      {
        name: 'Liquidity Management',
        desc: 'Monitoring cash reserves and short-term funding requirements.',
        icon: Droplets,
      },
      {
        name: 'Financial Reporting',
        desc: 'Preparing accurate, compliant financial statements and management reports.',
        icon: FileText,
      },
    ],
  },
  {
    title: 'Tools',
    items: [
      {
        name: 'SAP (FICO/AP)',
        desc: 'Enterprise financial accounting and accounts payable processing.',
        icon: Database,
        badge: 'SAP',
      },
      {
        name: 'Microsoft Excel',
        desc: 'Financial modeling, balance sheet analysis, and dynamic reporting.',
        icon: FileSpreadsheet,
        badge: 'XLS',
      },
    ],
  },
];

export const SkillsSection: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            Financial Expertise
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] mt-3">
            My <span className="italic rose-gold-text">Skills.</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: catIdx * 0.08 }}
            >
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4E353F] mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#C9919E] inline-block" />
                {category.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((skill) => {
                  const Icon = skill.icon;
                  const isHovered = hoveredSkill === skill.name;

                  return (
                    <motion.div
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className={`glass-panel rounded-2xl p-6 cursor-default transition-all duration-300 ${
                        isHovered ? 'rose-gold-glow border-[#C9919E]/70' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 ${
                            isHovered ? 'scale-110 -translate-y-0.5' : ''
                          } bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 text-[#A66E7C]`}
                        >
                          <Icon size={20} />
                        </div>

                        {skill.badge && (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-[#FFF9F6] text-[#A66E7C] border border-[#C9919E]/40">
                            {skill.badge}
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif text-xl font-bold text-[#4E353F]">
                        {skill.name}
                      </h4>

                      <p
                        className={`text-sm text-[#795563]/85 mt-2 leading-relaxed transition-opacity duration-300 ${
                          isHovered ? 'opacity-100' : 'opacity-80'
                        }`}
                      >
                        {skill.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
