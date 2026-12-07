import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { motion } from 'motion/react';
import { FiChevronRight } from 'react-icons/fi';

interface BreadcrumbProps {
  title: string;
  currentPage?: string;
  parentPage?: { label: string; href: string };
  path?: { label: string; href?: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  title,
  currentPage,
  parentPage,
  path,
}) => {
  const { language } = useAppStore();
  const isEn = language === 'en';

  let links: { label: string; href: string }[] = [];
  let current = currentPage || '';

  if (path && path.length > 0) {
    links = path.filter((p) => p.href).map((p) => ({ label: p.label, href: p.href! }));
    const lastItem = path[path.length - 1];
    current = current || lastItem.label;
  } else {
    links.push({ label: isEn ? 'Home' : 'الرئيسية', href: '/' });
    if (parentPage) {
      links.push(parentPage);
    }
    if (!current) {
      current = title;
    }
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#0b2a10] pt-32 pb-16 sm:pt-36 sm:pb-20">
      {/* Subtle botanical photo backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
        style={{ backgroundImage: "url('/assets/images/bridcumb_bg.png')" }}
      />
      {/* Signature Hero Emerald + Gold wash */}
      <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(15,92,27,0.95)_0%,rgba(8,36,12,0.92)_65%,rgba(184,125,20,0.45)_100%)]" />
      <div className="absolute -top-24 right-1/4 w-[420px] h-[220px] bg-[#f5ba41]/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[380px] h-[200px] bg-[#1F9D2F]/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold tracking-[0.16em] uppercase text-[#f5ba41] mb-5"
        >
          <span>{isEn ? 'Falcon Herbs Egypt' : 'فالكون هيربس مصر'}</span>
        </motion.div>

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-['Outfit'] text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6"
        >
          {title}
        </motion.h1>

        {/* Clean Breadcrumb Trail */}
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-neutral-200"
          aria-label="Breadcrumb"
        >
          {links.map((link, idx) => (
            <React.Fragment key={idx}>
              <Link
                href={link.href}
                className="text-neutral-200 hover:text-[#4ade80] transition-colors"
              >
                {link.label}
              </Link>
              <FiChevronRight className="w-3.5 h-3.5 text-white/40 rtl:rotate-180" />
            </React.Fragment>
          ))}
          <span className="text-[#f5ba41] font-bold">{current}</span>
        </motion.nav>
      </div>
    </section>
  );
};

export default Breadcrumb;
