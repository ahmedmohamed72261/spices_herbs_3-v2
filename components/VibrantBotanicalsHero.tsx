import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useAppStore } from "@/store";
import {
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiCompass,
  FiShield,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function VibrantBotanicalsHero() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const whatsappMessage = encodeURIComponent(
    "Hello Falcon Herbs! I am inquiring about wholesale export and bulk orders for Certified Organic Egyptian Herbs, Spices and Seeds."
  );
  const whatsappUrl = `https://wa.me/2001021500622?text=${whatsappMessage}`;

  return (
    <section
      className="relative w-full min-h-[680px] lg:min-h-[780px] select-none overflow-hidden flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 bg-[linear-gradient(116deg,#1F9D2F_0%,#1F9D2F_48.5%,#f5ba41_48.7%,#f5ba41_100%)] dark:bg-[linear-gradient(116deg,#0f5c1b_0%,#0f5c1b_48.5%,#b87d14_48.7%,#b87d14_100%)]"
    >
      {/* Subtle radial spotlight & fine grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(255,255,255,0.16),transparent_60%)] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* ══════════════════════════════════════════════════
              LEFT COLUMN: ENHANCED EDITORIAL HERO COPY ON #1F9D2F GREEN
          ══════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left rtl:lg:text-right">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] shadow-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#f5ba41]" />
              <span>
                {isEn
                  ? "ISO 22000 & EU Organic • Nile Valley Export"
                  : "أيزو 22000 وعضوي أوروبي • تصدير وادي النيل"}
              </span>
            </motion.div>

            {/* Enhanced Modern Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-['Outfit'] font-black text-4xl sm:text-5xl xl:text-[62px] leading-[1.06] text-white tracking-tight drop-shadow-sm mb-6"
            >
              {isEn ? (
                <>
                  Pure Organic{" "}
                  <span className="font-editorial italic font-semibold text-[#f5ba41]">
                    Botanicals
                  </span>
                  <br />
                  &amp; Egyptian Spices
                </>
              ) : (
                <>
                  أعشاب وتوابل{" "}
                  <span className="font-editorial italic font-semibold text-[#f5ba41]">
                    عضوية نقية
                  </span>
                  <br />
                  من مزارع وادي النيل
                </>
              )}
            </motion.h1>

            {/* Clean Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm sm:text-base lg:text-lg text-white/95 font-['Plus_Jakarta_Sans'] font-medium leading-relaxed max-w-xl mb-8"
            >
              {isEn
                ? "Cultivated in the fertile soils of Fayoum and Upper Egypt, optical-sorted and lab-tested for wholesale export to 50+ ports worldwide."
                : "تُزرع في أراضي الفيوم وصعيد مصر الخصبة، وتُفرز بصرياً وتُفحص معملياً للتصدير بالجملة لأكثر من 50 ميناء حول العالم."}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-9"
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#111e10] hover:bg-black text-white font-['Plus_Jakarta_Sans'] font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_28px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 transition-all"
              >
                <span>{isEn ? "Explore Products" : "استكشف منتجاتنا"}</span>
                <span className="w-8 h-8 rounded-full bg-[#f5ba41] text-[#111e10] flex items-center justify-center">
                  <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
                </span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FBFAF6] text-[#0f3b14] font-['Plus_Jakarta_Sans'] font-bold text-xs sm:text-sm shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <FaWhatsapp className="text-base text-[#1F9D2F]" />
                <span>{isEn ? "Wholesale Quote" : "تسعير جملة"}</span>
              </a>

              <Link
                href="/catalog"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#f5ba41] font-bold text-xs sm:text-sm underline underline-offset-4 decoration-white/60 hover:decoration-[#f5ba41] transition-colors px-2"
              >
                <span>{isEn ? "Catalog" : "الكتالوج"}</span>
              </Link>
            </motion.div>

            {/* Structured Export Telemetry Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="w-full max-w-lg grid grid-cols-3 gap-4 pt-6 border-t border-white/25"
            >
              <div className="text-center lg:text-left rtl:lg:text-right">
                <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-white">
                  50<span className="text-[#f5ba41]">+</span>
                </div>
                <div className="text-[11px] font-semibold text-white/85">
                  {isEn ? "Global Ports" : "ميناء دولي"}
                </div>
              </div>
              <div className="text-center lg:text-left rtl:lg:text-right border-x border-white/25 px-3">
                <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-white">
                  99.5<span className="text-[#f5ba41]">%</span>
                </div>
                <div className="text-[11px] font-semibold text-white/85">
                  {isEn ? "Purity Standard" : "نقاء معملي"}
                </div>
              </div>
              <div className="text-center lg:text-left rtl:lg:text-right">
                <div className="font-['Outfit'] text-2xl sm:text-3xl font-black text-white">
                  25<span className="text-[#f5ba41]">+</span>
                </div>
                <div className="text-[11px] font-semibold text-white/85">
                  {isEn ? "Years Legacy" : "عاماً خبرة"}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ══════════════════════════════════════════════════
              RIGHT COLUMN: 3D BOTANICAL MEDALLION & LAYERED SPECIMEN STAGE
          ══════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-4 pb-6 lg:py-0">
            <div className="relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[530px] aspect-square flex items-center justify-center">
              {/* Outer Rotating Orbital Seal Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 sm:inset-5 rounded-full border border-dashed border-[#111e10]/25 dark:border-white/25 pointer-events-none"
              />

              {/* Secondary Offset Decorative Halo */}
              <div className="absolute inset-9 sm:inset-11 rounded-full bg-white/30 dark:bg-black/25 backdrop-blur-sm border border-white/60 dark:border-white/15 shadow-[0_32px_70px_rgba(0,0,0,0.18)] pointer-events-none" />

              {/* Core Sculpted Emerald-Obsidian Medallion Behind Herbs */}
              <div className="absolute inset-14 sm:inset-16 rounded-full bg-gradient-to-br from-[#0f5c1b] via-[#1F9D2F] to-[#08240c] shadow-[inset_0_12px_36px_rgba(255,255,255,0.22),0_24px_50px_rgba(8,36,12,0.38)] border-2 border-[#f5ba41]/60 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(245,186,65,0.28),transparent_60%)]" />
                <div
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "radial-gradient(#ffffff 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />
              </div>

              {/* Grounded Volumetric Shadow */}
              <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 w-[58%] h-8 rounded-full bg-black/40 blur-xl pointer-events-none z-10" />

              {/* Pop-Out 3D Herb Centerpiece */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 w-[86%] sm:w-[88%] flex items-center justify-center -mt-4"
                title={
                  isEn
                    ? "Egyptian Organic Botanicals - Falcon Herbs"
                    : "الأعشاب العضوية المصرية - فالكون هيربس"
                }
              >
                <motion.img
                  animate={{ y: [-6, 6, -6], rotate: [-0.4, 0.5, -0.4] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  src="/images/hero.png"
                  alt="Egyptian Natural Fresh Herbs"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_28px_42px_rgba(0,0,0,0.42)]"
                />
              </motion.div>

              {/* Card 1 (Top-Left): Certification Badge */}
              <motion.div
                initial={{ opacity: 0, x: -16, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-2 sm:top-4 left-0 sm:-left-2 z-30 flex items-center gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-white/95 dark:bg-[#0e1a10]/95 backdrop-blur-xl shadow-[0_14px_30px_rgba(0,0,0,0.16)] border border-white dark:border-white/15"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#1F9D2F] text-white flex items-center justify-center shadow-sm shrink-0">
                  <FiAward className="w-4 h-4" />
                </div>
                <div className="text-left rtl:text-right">
                  <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-[#1F9D2F] dark:text-[#4ade80]">
                    {isEn ? "ISO 22000 & EU" : "شهادات دولية"}
                  </span>
                  <span className="block text-[11px] sm:text-xs font-black text-[#111e10] dark:text-white whitespace-nowrap">
                    {isEn ? "100% Organic Certified" : "عضوي معتمد 100%"}
                  </span>
                </div>
              </motion.div>

              {/* Card 2 (Top-Right): Lab Purity & Traceability Metric */}
              <motion.div
                initial={{ opacity: 0, x: 16, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute top-8 sm:top-12 right-0 sm:-right-3 z-30 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-[#111e10]/95 text-white backdrop-blur-xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] border border-[#f5ba41]/45"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg sm:text-xl font-['Outfit'] font-black text-[#f5ba41] leading-none">
                    99.5%
                  </span>
                  <FiShield className="w-4 h-4 text-[#4ade80]" />
                </div>
                <span className="block text-[10px] font-bold text-neutral-300 mt-0.5 whitespace-nowrap">
                  {isEn ? "Lab Purity Tested" : "نقاء مفحوص معملياً"}
                </span>
              </motion.div>

              {/* Card 3 (Bottom-Left): Live Crop Varieties Trio */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="absolute -bottom-1 sm:bottom-2 left-0 sm:-left-4 z-30 flex items-center gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-white/95 dark:bg-[#0e1a10]/95 backdrop-blur-xl shadow-[0_20px_42px_rgba(0,0,0,0.2)] border border-white dark:border-white/15"
              >
                <div className="flex -space-x-2.5 rtl:space-x-reverse shrink-0">
                  <img
                    src="/images/product/Spearmint.jpg"
                    alt="Spearmint"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-white dark:ring-[#0e1a10]"
                  />
                  <img
                    src="/images/product/Hibiscus.jpg"
                    alt="Hibiscus"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-white dark:ring-[#0e1a10]"
                  />
                  <img
                    src="/images/product/Fennel.jpg"
                    alt="Fennel"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-white dark:ring-[#0e1a10]"
                  />
                </div>
                <div className="text-left rtl:text-right pr-1">
                  <div className="flex items-center gap-1 text-[11px] sm:text-xs font-black text-[#111e10] dark:text-white whitespace-nowrap">
                    <FiCheckCircle className="w-3.5 h-3.5 text-[#1F9D2F] shrink-0" />
                    <span>{isEn ? "30+ Export Crops" : "30+ محصول تصديري"}</span>
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-[#1F9D2F] dark:text-[#4ade80] hover:underline mt-0.5"
                  >
                    <span>{isEn ? "Browse Harvests" : "تصفح المحاصيل"}</span>
                    <FiArrowRight className="w-3 h-3 rtl:rotate-180" />
                  </Link>
                </div>
              </motion.div>

              {/* Card 4 (Bottom-Right): Origin & Export Dispatch */}
              <motion.div
                initial={{ opacity: 0, x: 14, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="hidden sm:flex items-center gap-2.5 absolute bottom-6 -right-3 z-30 px-4 py-2.5 rounded-2xl bg-[#111e10]/95 text-white backdrop-blur-xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] border border-white/15"
              >
                <FiCompass className="w-4 h-4 text-[#f5ba41] shrink-0" />
                <div className="text-left rtl:text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#f5ba41]">
                    {isEn ? "Nile Valley" : "وادي النيل"}
                  </span>
                  <span className="block text-xs font-extrabold text-white whitespace-nowrap">
                    {isEn ? "FCL / LCL Port Ready" : "جاهز للشحن الدولي"}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bottom accent seam */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1F9D2F] via-[#f5ba41] to-[#1F9D2F]" />
    </section>
  );
}
