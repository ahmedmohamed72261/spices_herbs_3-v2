import { motion } from 'motion/react';
import { useAppStore } from '@/store';

interface PageLoaderProps {
  className?: string;
  label?: string;
}

export function PageLoader({ className = '', label }: PageLoaderProps) {
  const { language } = useAppStore();
  const isEn = language === 'en';
  const text = label ?? (isEn ? 'Loading botanical content...' : 'جاري تحميل المحتوى الطبيعي...');

  return (
    <div
      className={`flex min-h-[260px] flex-col items-center justify-center gap-5 p-8 select-none ${className}`}
      role="status"
      aria-live="polite"
    >
      {/* Dual Modern Orbital Rings */}
      <div className="relative w-14 h-14 flex items-center justify-center">
        {/* Ambient Ring Glow */}
        <div className="absolute inset-0 rounded-full bg-[#1F9D2F]/15 blur-lg pointer-events-none" />

        {/* Outer Emerald Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-[#1F9D2F]/20 border-t-[#1F9D2F] border-r-[#6EC078]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner Amber Counter Ring */}
        <motion.div
          className="absolute inset-2 rounded-full border-2 border-transparent border-b-[#d97706] border-l-[#10b981]"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Core Glowing Emerald Pulse */}
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-[#1F9D2F] shadow-[0_0_12px_#1F9D2F]"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Modern Status Text */}
      <div className="flex flex-col items-center gap-1">
        <motion.p
          className="text-xs sm:text-sm font-semibold tracking-wider text-neutral-600 dark:text-neutral-300 font-['Plus_Jakarta_Sans','Cairo',sans-serif]"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {text}
        </motion.p>
      </div>
    </div>
  );
}

export default PageLoader;
