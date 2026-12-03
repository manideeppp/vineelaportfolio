import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Receipt,
  CreditCard,
  Landmark,
  TrendingUp,
  Scale,
  FileText,
  BarChart3,
  Calculator,
} from 'lucide-react';
import { FinanceOperations3D } from '../canvas/FinanceOperations3D';
import { SkillsAnalytics3D } from '../canvas/SkillsAnalytics3D';

const SapLogo: React.FC = () => (
  <svg viewBox="0 0 64 32" className="w-12 h-6" aria-label="SAP official logo">
    <path d="M0 0h44l20 16-20 16H0V0z" fill="#0FAAFF" />
    <text
      x="22"
      y="22"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="16"
      fontWeight="800"
      fontFamily="Arial, sans-serif"
    >
      SAP
    </text>
  </svg>
);

const ExcelLogo: React.FC = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7" aria-label="Microsoft Excel official logo">
    <rect x="10" y="3" width="19" height="26" rx="2" fill="#185C37" />
    <rect x="10" y="3" width="19" height="6.5" fill="#21A366" />
    <rect x="10" y="9.5" width="19" height="6.5" fill="#107C41" />
    <rect x="3" y="8" width="14" height="16" rx="2" fill="#107C41" />
    <path
      d="M7.2 12l2.8 4-2.8 4h2.1l1.7-2.6L12.7 20h2.1l-2.8-4 2.8-4h-2.1L11 14.6 9.3 12H7.2z"
      fill="#FFF"
    />
  </svg>
);

const COMPACT_FINANCE_SKILLS = [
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
    name: 'Financial Reporting',
    desc: 'Preparing accurate, compliant financial statements and management reports.',
    icon: FileText,
  },
  {
    name: 'Working Capital',
    desc: 'Optimizing short-term assets and liabilities to maintain liquidity.',
    icon: BarChart3,
  },
  {
    name: 'Budgeting & Forecasting',
    desc: 'Structured financial planning and variance tracking.',
    icon: Calculator,
  },
];

type FilterTab =
  | 'All'
  | 'Finance & Accounting'
  | 'Enterprise Applications'
  | 'Productivity & Analytical Tools';

const FILTER_TABS: FilterTab[] = [
  'All',
  'Finance & Accounting',
  'Enterprise Applications',
  'Productivity & Analytical Tools',
];

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [activeSkill, setActiveSkill] = useState<string>('Accounts Payable');

  const showFinance = activeFilter === 'All' || activeFilter === 'Finance & Accounting';
  const showEnterprise = activeFilter === 'All' || activeFilter === 'Enterprise Applications';
  const showTools = activeFilter === 'All' || activeFilter === 'Productivity & Analytical Tools';

  return (
    <section id="skills" className="relative py-12 md:py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 pb-6 border-b border-[#EFD9DE]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#95727F]">
              Financial Expertise
            </p>
            <h2 className="font-serif text-5xl sm:text-6xl font-semibold text-[#513843] mt-1 leading-none">
              My <span className="italic text-[#C88F9F]">Skills.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#95727F] leading-relaxed">
              A combination of financial expertise, analytical capabilities and enterprise tools.
            </p>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Skill categories">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#513843] text-[#FFF9F7]'
                    : 'text-[#95727F] border border-[#EFD9DE] hover:bg-[#F6E5E9] hover:text-[#513843]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Finance & Accounting — Asymmetrical Editorial Composition */}
        {showFinance && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* LEFT SIDE (35–40%): 3D Financial Operations Showcase */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C88F9F] mb-2">
                  Core Expertise · Financial Operations
                </p>
                <FinanceOperations3D />
              </div>

              {/* RIGHT SIDE (60–65%): Skill Hierarchy */}
              <div className="lg:col-span-7 space-y-8">
                {/* Main Featured Competency: Accounts Payable */}
                <div className="border-l-4 border-[#C88F9F] pl-6 py-1">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Receipt size={20} className="text-[#C88F9F]" strokeWidth={1.75} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
                      Finance &amp; Accounting
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#513843]">
                    Accounts Payable
                  </h3>
                  <p className="text-sm sm:text-base text-[#513843]/85 mt-2 leading-relaxed max-w-xl">
                    End-to-end AP cycle management, invoice verification, and ledger accuracy.
                  </p>
                </div>

                {/* Two Secondary Featured Skill Blocks Side by Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    {
                      name: 'Financial Analysis',
                      tag: 'Analytical',
                      desc: 'Evaluating financial statements, ratios, and performance metrics.',
                      icon: TrendingUp,
                    },
                    {
                      name: 'Balance Sheet Review',
                      tag: 'Validation',
                      desc: 'Validating assets, liabilities, and equity entries for reporting accuracy.',
                      icon: Scale,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = activeSkill === item.name;
                    return (
                      <motion.div
                        key={item.name}
                        onMouseEnter={() => setActiveSkill(item.name)}
                        onClick={() => setActiveSkill(item.name)}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className={`border-t-2 pt-4 px-3 pb-3 rounded-b-xl cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[#C88F9F] bg-[#F6E5E9]/45'
                            : 'border-[#EFD9DE] hover:border-[#C88F9F] hover:bg-[#F6E5E9]/25'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <Icon
                            size={17}
                            className={`transition-transform duration-200 ${
                              isSelected ? 'text-[#513843] scale-110' : 'text-[#C88F9F]'
                            }`}
                          />
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95727F]">
                            {item.tag}
                          </span>
                        </div>
                        <h4 className="font-serif text-2xl font-semibold text-[#513843]">
                          {item.name}
                        </h4>
                        <p className="text-sm text-[#95727F] mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Compact Horizontal List of Remaining Competencies */}
                <div className="divide-y divide-[#EFD9DE] border-y border-[#EFD9DE]">
                  {COMPACT_FINANCE_SKILLS.map((skill) => {
                    const Icon = skill.icon;
                    const isSelected = activeSkill === skill.name;
                    return (
                      <motion.div
                        key={skill.name}
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        onClick={() => setActiveSkill(skill.name)}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.18 }}
                        className={`py-3 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#F6E5E9]/50 border-l-2 border-l-[#C88F9F]'
                            : 'hover:bg-[#F6E5E9]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={16}
                            className={`shrink-0 transition-transform duration-200 ${
                              isSelected ? 'text-[#513843] scale-110' : 'text-[#C88F9F]'
                            }`}
                          />
                          <h4 className="font-serif text-xl font-semibold text-[#513843]">
                            {skill.name}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#95727F] sm:text-right">
                          {skill.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {(showEnterprise || showTools) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-[#EFD9DE]">
            <div className="lg:col-span-6 space-y-8">
              {showEnterprise && (
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843] mb-4">
                    Enterprise Applications
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 border-l-2 border-[#C88F9F] pl-5">
                    <div className="shrink-0 pt-1">
                      <SapLogo />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                      <div>
                        <h4 className="font-serif text-xl font-semibold text-[#513843]">
                          SAP FICO
                        </h4>
                        <p className="text-xs sm:text-sm text-[#95727F] mt-1 leading-relaxed">
                          Financial accounting and controlling workflows in enterprise SAP.
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[#EFD9DE] sm:pl-5">
                        <h4 className="font-serif text-xl font-semibold text-[#513843]">
                          SAP Accounts Payable
                        </h4>
                        <p className="text-xs sm:text-sm text-[#95727F] mt-1 leading-relaxed">
                          Executing vendor postings, invoice clearing, and AP operations in SAP.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showTools && (
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843] mb-4">
                    Productivity &amp; Analytical Tools
                  </h3>
                  <div className="flex items-start gap-4 border-l-2 border-[#C88F9F] pl-5">
                    <div className="shrink-0 pt-0.5">
                      <ExcelLogo />
                    </div>
                    <div>
                      <h4 className="font-serif text-2xl font-semibold text-[#513843]">
                        Microsoft Excel
                      </h4>
                      <p className="text-sm text-[#95727F] mt-1 leading-relaxed">
                        Financial modeling, balance sheet analysis, and dynamic reporting.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <SkillsAnalytics3D />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
