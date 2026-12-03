import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Users, Ship, Zap, Trophy } from 'lucide-react';

const LEADERSHIP_ITEMS = [
  {
    title: 'Edible Cutlery Project',
    desc: 'Managed HR tasks, marketing and budgeting activities.',
    icon: Leaf,
  },
  {
    title: 'Coordinator, SUNSKAR Fest',
    desc: 'Led event planning and inter-college management activities.',
    icon: Users,
  },
  {
    title: 'Industrial Visit, VCTPL Visakhapatnam',
    desc: 'Gained exposure to import/export logistics and container terminal operations.',
    icon: Ship,
  },
  {
    title: 'Industrial Visit, Dr. NTTPS Vijayawada',
    desc: 'Observed power plant workflows and energy-sector operations.',
    icon: Zap,
  },
  {
    title: 'First Place, Debate Competition',
    desc: 'Recognized for public speaking and argumentation skills.',
    icon: Trophy,
  },
];

export const LeadershipSection: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
            Beyond Academics
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#4E353F] mt-3">
            Leadership &amp; <span className="italic rose-gold-text">Exposure.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEADERSHIP_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-panel rounded-3xl p-7 hover:rose-gold-glow transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4E353F] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#795563]/85 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
