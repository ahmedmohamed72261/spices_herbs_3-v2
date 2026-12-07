import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';

interface AppLoadingProps {
  show: boolean;
}

export default function AppLoading({ show }: AppLoadingProps) {
  const { language } = useAppStore();
  const isEn = language === 'en';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#06130B]/95 dark:bg-[#040B07]/98 backdrop-blur-2xl text-white select-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            filter: 'blur(10px)',
            transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-live="polite"
          aria-busy="true"
        >
          {/* Ambient Botanical Glow Spotlights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-[#1F9D2F]/20 via-[#6EC078]/15 to-[#d97706]/10 blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-[#1F9D2F]/15 blur-2xl pointer-events-none" />

          {/* Central Animated Content Card */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-7 px-8 py-10"
            initial={{ scale: 0.92, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Orbital Botanical Emblem with Logo */}
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
              {/* Outer Glowing Rotating Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-dashed border-[#1F9D2F]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />

              {/* Middle Emerald Speed Ring */}
              <motion.div
                className="absolute inset-1.5 rounded-full border-2 border-transparent border-t-[#1F9D2F] border-r-[#6EC078]/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />

              {/* Inner Counter-Rotating Amber-Gold Ring */}
              <motion.div
                className="absolute inset-4 rounded-full border-2 border-transparent border-b-[#d97706]/80 border-l-[#10b981]/60"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />

              {/* Center Frosted Glass Capsule with Falcon Herbs Logo */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-[0_0_32px_rgba(31,157,47,0.45)] flex items-center justify-center p-2 ring-2 ring-[#6EC078]/50">
                <motion.img
                  src="/assets/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs"
                  className="w-full h-full object-contain rounded-full"
                  animate={{ scale: [0.95, 1.03, 0.95] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>

              {/* Orbiting Satellite Particle */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#6EC078] shadow-[0_0_10px_#6EC078] absolute top-0 left-1/2 -translate-x-1/2" />
              </motion.div>
            </div>

            {/* Brand Typography */}
            <div className="flex flex-col items-center gap-1.5 text-center">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight font-['Outfit','Cairo',sans-serif] bg-gradient-to-r from-white via-[#e8f5e9] to-[#6EC078] bg-clip-text text-transparent">
                {isEn ? 'Falcon Herbs Egypt' : 'فالكون هيربس مصر'}
              </h2>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400/80 font-['Plus_Jakarta_Sans',sans-serif]">
                {isEn ? 'Pure Organic Botanicals • Global Export' : 'أعشاب وتوابل عضوية فاخرة • جودة التصدير'}
              </p>
            </div>

            {/* Modern Pill Progress Bar & Dynamic Status */}
            <div className="flex flex-col items-center gap-3 w-full max-w-[240px]">
              {/* Frosted Progress Track */}
              <div className="w-full h-1.5 rounded-full bg-white/10 backdrop-blur-md overflow-hidden relative border border-white/10 shadow-inner">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1F9D2F] via-[#6EC078] to-[#fbbf24] rounded-full w-full"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </div>

              {/* Status Hint */}
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400 font-['Plus_Jakarta_Sans','Cairo',sans-serif]">
                <span>{isEn ? "Harvesting nature's finest" : 'جاري تحضير خيرات الطبيعة'}</span>
                <span className="inline-flex gap-0.5">
                  <motion.span
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                  >
                    .
                  </motion.span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
