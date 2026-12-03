import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
];

export const ContactSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="contact" className="relative pt-14 pb-8 px-6 md:px-12 lg:px-16 border-t border-[#EFD9DE]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-[#EFD9DE]">
          {/* Left: Executive Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-3"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
              Contact
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#513843] leading-tight">
              Let&apos;s Talk <span className="italic text-[#C88F9F]">Numbers.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#95727F] leading-relaxed max-w-md pt-1">
              Open to connecting with professionals, exploring opportunities and discussing finance,
              accounting and business.
            </p>
          </motion.div>

          {/* Right: Clean Professional Contact Channels */}
          <div className="lg:col-span-7 divide-y divide-[#EFD9DE] border-y border-[#EFD9DE]">
            <a
              href="mailto:vineelapatnaik.work@gmail.com"
              className="py-5 flex items-center justify-between gap-4 group hover:bg-[#F6E5E9]/30 px-3 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <Mail size={18} className="text-[#C88F9F]" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#95727F]">
                  Email
                </span>
              </div>
              <span className="text-sm sm:text-base font-medium text-[#513843] group-hover:text-[#C88F9F] transition-colors">
                vineelapatnaik.work@gmail.com
              </span>
            </a>

            <a
              href="https://www.linkedin.com/search/results/all/?keywords=Vineela%20K"
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group hover:bg-[#F6E5E9]/30 px-3 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <Linkedin size={18} className="text-[#C88F9F]" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#95727F]">
                  LinkedIn
                </span>
              </div>
              <span className="text-sm sm:text-base font-medium text-[#513843] inline-flex items-center gap-1.5 group-hover:text-[#C88F9F] transition-colors">
                <span>Vineela K.</span>
                <ArrowUpRight size={15} />
              </span>
            </a>
          </div>
        </div>

        {/* Professional Multi-Column Footer */}
        <footer className="pt-10 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#EFD9DE]">
            <div className="md:col-span-5 space-y-2">
              <p className="font-serif text-2xl font-semibold text-[#513843]">
                K. Vineela <span className="italic text-[#C88F9F]">Patnaik</span>
              </p>
              <p className="text-xs sm:text-sm text-[#95727F] max-w-sm leading-relaxed">
                Finance Professional · Management Trainee at APPCC · MBA Finance from SRM IST
                Chennai.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#95727F] mb-3">
                Navigation
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                {QUICK_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left text-xs sm:text-sm text-[#513843] hover:text-[#C88F9F] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#95727F] mb-3">
                Direct
              </p>
              <p className="text-xs sm:text-sm text-[#513843]">vineelapatnaik.work@gmail.com</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#95727F]">
            <p>© {new Date().getFullYear()} K. Vineela Patnaik. All rights reserved.</p>
            <p>Finance &amp; Accounting · SAP FICO / AP</p>
          </div>
        </footer>
      </div>
    </section>
  );
};
