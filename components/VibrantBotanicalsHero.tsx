import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppStore } from "@/store";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function VibrantBotanicalsHero() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const whatsappMessage = encodeURIComponent(
    "Hello Kingdom Spices & Herbs! I am inquiring about wholesale export and bulk orders for your Certified Organic Egyptian Herbs, Spices and Seeds."
  );
  const whatsappUrl = `https://wa.me/2001021500622?text=${whatsappMessage}`;

  return (
    <section
      className="relative w-full h-[100dvh] min-h-[560px] max-h-[100dvh] lg:h-auto lg:min-h-[720px] xl:min-h-[780px] lg:max-h-none select-none overflow-hidden flex flex-col justify-between lg:justify-center pt-16 sm:pt-20 lg:pt-28 pb-4 sm:pb-8 lg:pb-16"
      style={{
        background:
          "linear-gradient(116deg, #1F9D2F 0%, #1F9D2F 48.5%, #f5ba41 48.7%, #f5ba41 100%)",
      }}
    >
      {/* Subtle organic ambient radial light */}
      <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />

      {/* ──────────────────────────────────────────────────────────────────
          MAIN HERO STAGE (FULL WIDTH CONTENT GRID - PERFECT ON MOBILE & DESKTOP)
      ────────────────────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 my-auto relative z-20 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-6 lg:gap-8 items-center my-auto">
          
          {/* ══════════════════════════════════════════════════════════════
              TEXT COLUMN: HEADLINE, SUBTITLE & COMPACT CTAs
          ══════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left rtl:lg:text-right max-w-2xl xl:max-w-3xl mx-auto lg:mx-0">
            {/* Signature Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-['Outfit'] font-black text-[33px] sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[76px] 2xl:text-[84px] leading-[1.08] lg:leading-[1.04] text-white tracking-tight drop-shadow-sm"
            >
              {isEn ? (
                <>
                  <span className="inline-flex items-baseline flex-wrap justify-center lg:justify-start gap-x-1.5">
                    <span>Pure Organic</span>{" "}
                    <span className="font-caveat font-bold text-[40px] sm:text-5xl md:text-7xl lg:text-[74px] xl:text-[96px] 2xl:text-[104px] text-neutral-950 inline-block -rotate-2 px-1">
                      Herbs
                    </span>
                  </span>
                  <br />
                  <span>& Egyptian Spices</span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-baseline flex-wrap justify-center lg:justify-start gap-x-1.5">
                    <span>أعشاب وتوابل</span>{" "}
                    <span className="font-caveat font-bold text-[38px] sm:text-5xl md:text-7xl lg:text-[70px] xl:text-[92px] 2xl:text-[100px] text-neutral-950 inline-block -rotate-2 px-1">
                      عضوية نقية
                    </span>
                  </span>
                  <br />
                  <span>من مزارع وادي النيل</span>
                </>
              )}
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-2 sm:mt-3 lg:mt-6 text-[13px] sm:text-base md:text-lg lg:text-xl text-white/95 font-medium font-['Plus_Jakarta_Sans'] max-w-xl leading-snug lg:leading-relaxed"
            >
              {isEn
                ? "Cultivated with care in the fertile soils of Egypt. Certified organic herbs, aromatic spices, and seeds exported worldwide."
                : "تُزرع بعناية فائقة في أراضي مصر الخصبة. أعشاب وتوابل وبذور عضوية معتمدة للتصدير الدولي إلى أكثر من 50 ميناء حول العالم."}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3.5 lg:gap-5 mt-2.5 sm:mt-4 lg:mt-8"
            >
              {/* Primary Explore Products */}
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2 sm:py-3.5 rounded-full bg-[#111e10] hover:bg-black text-white font-bold text-xs sm:text-sm lg:text-base tracking-wide shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>{isEn ? "Explore Products" : "استكشف منتجاتنا"}</span>
                <FiArrowRight className="text-xs sm:text-sm" />
              </Link>

              {/* WhatsApp Quote */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2 sm:py-3.5 rounded-full bg-white/95 hover:bg-white text-neutral-950 font-bold text-xs sm:text-sm lg:text-base backdrop-blur-md border border-white/80 hover:scale-105 transition-all shadow-sm"
              >
                <FaWhatsapp className="text-sm sm:text-base text-[#1F9D2F]" />
                <span>{isEn ? "Wholesale" : "تسعير جملة"}</span>
              </a>

              {/* Download Catalog (Shown on sm+) */}
              <Link
                href="/catalog"
                className="hidden sm:inline-block text-white font-bold text-xs sm:text-sm lg:text-base underline underline-offset-4 decoration-white/70 hover:decoration-white transition-colors ml-1"
              >
                {isEn ? "Catalog" : "الكتالوج"}
              </Link>
            </motion.div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              RIGHT COLUMN: BOTANICAL HERBS MEDALLION WITH 4 BALANCED PILLS
              (Prominent centerpiece framed cleanly by 4 floating pills)
          ══════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-3 sm:mt-5 lg:mt-0">
            <div className="relative w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[540px] mx-auto flex items-center justify-center">
              
              {/* ── Main Centerpiece: Cutout Image (Substantially Enlarged on Mobile & Desktop) ── */}
              <motion.div
                animate={{
                  y: [-6, 6, -6],
                  rotate: [0, 0.6, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-[285px] sm:w-[360px] lg:w-full flex items-center justify-center filter drop-shadow-[0_18px_35px_rgba(0,0,0,0.24)]"
                title={
                  isEn
                    ? "Egyptian Living Botanicals - Kingdom Spices & Herbs"
                    : "الأعشاب الطبيعية المصرية - كينجدوم سبايسز هيربس"
                }
              >
                <img
                  src="/images/hero.png"
                  alt="Egyptian Natural Fresh Herbs"
                  className="w-full h-auto object-contain select-none"
                />
              </motion.div>

              {/* ── Soft Ambient Shadow Beneath Herbs ── */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-48 sm:w-72 lg:w-80 h-6 sm:h-9 rounded-full bg-black/20 blur-xl pointer-events-none" />

              {/* ══════════════════════════════════════════════════════════════
                  THE 4 BALANCED PILLS (2 on Left, 2 on Right Framing Herbs!)
              ══════════════════════════════════════════════════════════════ */}

              {/* Pill 1: Top-Left "100% Organic" */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1 sm:top-3 left-0 sm:left-2 lg:top-2 lg:-left-6 xl:-left-10 lg:right-auto z-20 w-fit whitespace-nowrap pointer-events-auto"
              >
                <div className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 lg:px-4 lg:py-2 rounded-[9999px] bg-[#f4ece1] text-neutral-900 font-bold text-[10px] sm:text-xs lg:text-sm shadow-md border border-white/90 flex items-center gap-1 sm:gap-1.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <FiCheck className="text-emerald-700 font-extrabold text-xs sm:text-sm" />
                  <span>{isEn ? "100% Organic" : "عضوي 100%"}</span>
                </div>
              </motion.div>

              {/* Pill 2: Top-Right "Egyptian Mint" */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
                className="absolute top-2.5 sm:top-4 right-0 sm:right-2 lg:top-4 lg:-right-6 xl:-right-10 lg:left-auto z-20 w-fit whitespace-nowrap pointer-events-auto"
              >
                <div className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 lg:px-4 lg:py-2 rounded-[9999px] bg-[#c8ded5] text-neutral-900 font-bold text-[10px] sm:text-xs lg:text-sm shadow-md border border-white/90 flex items-center gap-1 sm:gap-1.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <span>🌿</span>
                  <span>{isEn ? "Egyptian Mint" : "نعناع بلدي"}</span>
                </div>
              </motion.div>

              {/* Pill 3: Mid-Left "Fresh Ginger" */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute bottom-10 sm:bottom-14 left-0 sm:left-1 lg:bottom-[24%] lg:-left-8 xl:-left-12 lg:right-auto z-20 w-fit whitespace-nowrap pointer-events-auto"
              >
                <div className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 lg:px-4 lg:py-2 rounded-[9999px] bg-[#f4ece1] text-neutral-900 font-bold text-[10px] sm:text-xs lg:text-sm shadow-md border border-white/90 flex items-center gap-1 sm:gap-1.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <span>🫚</span>
                  <span>{isEn ? "Fresh Ginger" : "زنجبيل طازج"}</span>
                </div>
              </motion.div>

              {/* Pill 4: Bottom-Right "Wild Rosemary" (Fixed stretch on large screen) */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.9,
                }}
                className="absolute bottom-1 sm:bottom-3 right-0 sm:right-2 lg:bottom-3 lg:-right-4 xl:-right-8 lg:left-auto z-20 w-fit whitespace-nowrap pointer-events-auto"
              >
                <div className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 lg:px-4 lg:py-2 rounded-[9999px] bg-[#e3ded4] text-neutral-900 font-bold text-[10px] sm:text-xs lg:text-sm shadow-md border border-white/90 flex items-center gap-1 sm:gap-1.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <span>🌱</span>
                  <span>
                    {isEn ? "Wild Rosemary" : "روزماري بري"}
                  </span>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>

      {/* Subtle bottom decorative line */}
      <div className="w-full h-1 bg-gradient-to-r from-emerald-600/30 via-amber-500/30 to-transparent shrink-0" />
    </section>
  );
}
