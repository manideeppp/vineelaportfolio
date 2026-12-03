import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const CERTIFICATIONS = [
  {
    title: 'Investment Risk Management',
    issuer: 'Coursera',
  },
  {
    title: 'Discounted Cash Flow',
    issuer: 'Coursera',
  },
  {
    title: 'Create a Financial Statement Using Microsoft Excel',
    issuer: 'Coursera',
  },
];

export const CertificationsSection: React.FC = () => {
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
            Credentials
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#4E353F] mt-3">
            Floating <span className="italic rose-gold-text">Certifications.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-panel rounded-3xl p-7 flex flex-col justify-between border border-[#C9919E]/45 hover:rose-gold-glow transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C] mb-5">
                <Award size={20} />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4E353F] leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9919E] mt-5 pt-4 border-t border-[#C9919E]/20">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
