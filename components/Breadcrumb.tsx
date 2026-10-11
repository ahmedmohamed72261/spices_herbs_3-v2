import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { motion } from 'framer-motion';

interface BreadcrumbProps {
  title: string;
  currentPage?: string;
  parentPage?: { label: string; href: string };
  path?: { label: string; href?: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ title, currentPage, parentPage, path }) => {
  const { language } = useAppStore();
  const isEn = language === 'en';

  // If path is provided, extract links and current page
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
    <div
      className="relative w-full overflow-hidden flex flex-col justify-center items-center"
      style={{
        backgroundImage: "url('/assets/images/bridcumb_bg.png')",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        minHeight: '440px',
        paddingTop: '110px',
        paddingBottom: '50px',
      }}
    >
      {/* Modern gradient overlay: radial illumination + deep emerald vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(31, 157, 47, 0.45) 0%, rgba(2, 38, 5, 0.82) 60%, rgba(1, 20, 3, 0.94) 100%)',
        }}
      />

      {/* Subtle ambient blur glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#4ade80]/15 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 text-center w-full flex flex-col items-center justify-center">
        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-['Outfit'] font-extrabold text-[44px] sm:text-[56px] md:text-[68px] text-white mb-6 tracking-tight drop-shadow-lg"
        >
          {title}
        </motion.h1>

        {/* Modern frosted glass arched badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="inline-flex items-center gap-3 sm:gap-4 px-8 sm:px-12 py-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)] text-white font-medium text-sm sm:text-base tracking-wide flex-wrap justify-center border-t border-x border-white/20 backdrop-blur-xl"
          style={{
            backgroundColor: 'rgba(2, 50, 7, 0.88)',
            borderRadius: '24px 24px 0 0',
          }}
        >
          {links.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="text-white/80 hover:text-white transition-colors relative after:content-['/'] after:inline-block after:text-white/40 after:mx-2.5 sm:after:mx-3 font-['Plus_Jakarta_Sans'] font-medium"
            >
              {link.label}
            </Link>
          ))}
          <span className="text-[#80ed99] font-bold font-['Plus_Jakarta_Sans']">
            {current}
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default Breadcrumb;
