import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative pt-24 pb-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="glass-panel-rose rounded-[2.5rem] p-8 sm:p-14 text-center relative overflow-hidden rose-gold-glow"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#F4C8D5]/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9919E]">
              Let&apos;s Connect
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#4E353F] leading-tight">
              Let&apos;s Create Meaningful{' '}
              <span className="italic rose-gold-text">Connections.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#795563]/90 leading-relaxed">
              Open to connecting with professionals, exploring opportunities and discussing
              finance, accounting and business.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            <a
              href="mailto:vineelapatnaik.work@gmail.com"
              className="glass-panel rounded-2xl p-5 flex flex-col items-center gap-2 hover:-translate-y-1 hover:rose-gold-glow transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C]">
                <Mail size={20} />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C9919E]">
                Email
              </span>
              <span className="text-sm font-medium text-[#4E353F] break-all group-hover:text-[#A66E7C] transition-colors">
                vineelapatnaik.work@gmail.com
              </span>
            </a>

            <a
              href="tel:+918500854229"
              className="glass-panel rounded-2xl p-5 flex flex-col items-center gap-2 hover:-translate-y-1 hover:rose-gold-glow transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C]">
                <Phone size={20} />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C9919E]">
                Phone
              </span>
              <span className="text-sm font-medium text-[#4E353F] group-hover:text-[#A66E7C] transition-colors">
                +91 8500854229
              </span>
            </a>

            <a
              href="https://www.linkedin.com/search/results/all/?keywords=Vineela%20K"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-2xl p-5 flex flex-col items-center gap-2 hover:-translate-y-1 hover:rose-gold-glow transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F8DDE5] to-[#E8D5C5] border border-[#C9919E]/40 flex items-center justify-center text-[#A66E7C]">
                <Linkedin size={20} />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C9919E]">
                LinkedIn
              </span>
              <span className="text-sm font-medium text-[#4E353F] inline-flex items-center gap-1 group-hover:text-[#A66E7C] transition-colors">
                <span>Vineela K</span>
                <ArrowUpRight size={14} />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Elegant Pastel Pink Footer */}
        <footer className="mt-16 pt-8 border-t border-[#C9919E]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#795563]/80">
          <p className="font-serif text-base font-semibold text-[#4E353F]">
            K. Vineela Patnaik <span className="text-[#C9919E] italic">· Finance Portfolio</span>
          </p>
          <p>© {new Date().getFullYear()} K. Vineela Patnaik. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};
