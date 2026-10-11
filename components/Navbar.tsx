import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api from "@/lib/api";
import {
  FiChevronDown,
  FiMenu,
  FiX,
  FiArrowRight,
  FiSun,
  FiMoon,
  FiGlobe,
} from "react-icons/fi";

export default function Navbar() {
  const router = useRouter();
  const { language, setLanguage, theme, toggleTheme } = useAppStore();
  const t = translations[language];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch categories for product dropdown
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/categories");
        const data = res.data?.data || res.data;
        if (Array.isArray(data)) {
          const slugToKey: Record<string, string> = {
            herbs: t.nav.herbs,
            spices: t.nav.spices,
            seeds: t.nav.seeds,
            "dried-flowers": t.nav.driedFlowers,
            "herbal-teas": t.nav.herbalTeas,
            botanicals: t.nav.botanicals,
          };
          setCategories(
            data
              .filter((c: any) => c.is_active !== false)
              .map((c: any) => ({
                id: c._id || c.id,
                order: c.order ?? 0,
                slug: c.slug,
                label:
                  slugToKey[c.slug] ||
                  (language === "en" ? c.name_en : c.name_ar),
              }))
              .sort((a: any, b: any) => a.order - b.order),
          );
        }
      } catch {
        // fallback
      }
    })();
  }, [language, t.nav]);

  const navLinks = [
    { href: "/", label: language === "en" ? "Home" : "الرئيسية" },
    { href: "/about", label: language === "en" ? "About" : "من نحن" },
    {
      href: "/products",
      label: language === "en" ? "Products" : "المنتجات",
      hasDropdown: true,
    },
    {
      href: "/certificates",
      label: language === "en" ? "Certificates" : "الشهادات",
    },
    {
      href: "/service",
      label: language === "en" ? "Our Service" : "خدماتنا",
    },
    { href: "/team", label: language === "en" ? "Our Team" : "فريقنا" },
    { href: "/contact", label: language === "en" ? "Contact" : "اتصل بنا" },
  ];

  const isHomePage = router.pathname === "/";

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 transition-all duration-300 pointer-events-none">
      <div className="max-w-[1440px] mx-auto pointer-events-auto">
        <nav
          className={`w-full transition-all duration-300 rounded-full flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 ${
            isScrolled
              ? "bg-white/92 dark:bg-[#0c160e]/95 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-neutral-200/80 dark:border-white/10"
              : isHomePage
                ? "bg-white/35 dark:bg-[#121c13]/75 backdrop-blur-xl border border-white/60 dark:border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
                : "bg-white/90 dark:bg-[#0c160e]/95 backdrop-blur-xl shadow-lg border border-neutral-200/80 dark:border-white/10"
          }`}
        >
          {/* ── Brand Text Title Logo (Replaced Raster Image Logo) ── */}
          <Link href="/" className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-2xl bg-gradient-to-br from-[#10b981]/25 via-[#059669]/30 to-[#047857]/40 border border-[#10b981]/40 shadow-[0_0_20px_rgba(16,185,129,0.35)] flex items-center justify-center text-base sm:text-lg group-hover:scale-105 group-hover:rotate-6 transition-all duration-300 backdrop-blur-md">
              🌿
            </div>
            <div className="flex flex-col text-left rtl:text-right">
              <span className="font-['Outfit'] font-black text-lg sm:text-xl lg:text-[22px] tracking-[0.06em] text-neutral-950 dark:text-white uppercase leading-none group-hover:text-emerald-600 dark:group-hover:text-[#34d399] transition-colors flex items-center gap-1">
                <span>{language === "en" ? "KINGDOM" : "كينجدوم"}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] inline-block shadow-[0_0_8px_#10b981]" />
              </span>
              <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[8.5px] sm:text-[9.5px] tracking-[0.24em] bg-gradient-to-r from-emerald-600 to-amber-500 dark:from-[#34d399] dark:to-[#facc15] bg-clip-text text-transparent uppercase leading-none mt-1">
                {language === "en" ? "SPICES & HERBS" : "للأعشاب والتوابل"}
              </span>
            </div>
          </Link>

          {/* ── Desktop Navigation Links ── */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = router.pathname === link.href;
              return (
                <div key={link.href} className="relative group py-1">
                  <Link
                    href={link.href}
                    className={`font-['Plus_Jakarta_Sans'] text-sm font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 relative ${
                      isActive
                        ? "bg-[#1b2b1a] dark:bg-[#22c55e] text-white dark:text-neutral-950 shadow-sm"
                        : "text-neutral-900 dark:text-neutral-100 hover:text-black dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <FiChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 ${
                          isActive
                            ? "text-white dark:text-neutral-950"
                            : "text-neutral-700 dark:text-neutral-300"
                        }`}
                      />
                    )}
                  </Link>

                  {/* Dropdown for Products */}
                  {link.hasDropdown && (
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 absolute top-full left-0 mt-2 w-64 bg-white/95 dark:bg-[#0f1b11]/98 backdrop-blur-2xl shadow-2xl border border-neutral-200/80 dark:border-emerald-900/60 p-2 z-50 rounded-2xl">
                      <Link
                        href="/products"
                        className="block px-4 py-2.5 rounded-xl text-sm font-bold text-neutral-900 dark:text-white hover:bg-[#1b2b1a] dark:hover:bg-[#22c55e] hover:text-white dark:hover:text-neutral-950 transition-colors"
                      >
                        {language === "en" ? "All Products" : "جميع المنتجات"}
                      </Link>
                      <Link
                        href="/catalog"
                        className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-[#1b2b1a] dark:hover:bg-[#22c55e] hover:text-white dark:hover:text-neutral-950 transition-colors"
                      >
                        {language === "en" ? "Product Catalog" : "كتالوج المنتجات"}
                      </Link>
                      <Link
                        href="/export"
                        className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-[#1b2b1a] dark:hover:bg-[#22c55e] hover:text-white dark:hover:text-neutral-950 transition-colors border-b border-neutral-100 dark:border-white/10 mb-1"
                      >
                        {language === "en" ? "Export & Logistics" : "التصدير واللوجستيات"}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products?category=${cat.id}`}
                          className="block px-4 py-2 rounded-lg text-sm text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 hover:text-[#1b2b1a] dark:hover:text-[#4ade80] transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Right Actions: Language Switcher + Theme Toggle + Contact CTA ── */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-white/50 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-neutral-950 dark:text-white border border-white/70 dark:border-white/20 shadow-sm transition-all hover:scale-105"
              title="Switch Language"
            >
              <FiGlobe className="text-xs" />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/50 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-neutral-950 dark:text-white border border-white/70 dark:border-white/20 shadow-sm transition-all hover:scale-105"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <FiMoon className="w-3.5 h-3.5 text-neutral-950" />
              ) : (
                <FiSun className="w-3.5 h-3.5 text-amber-400" />
              )}
            </button>

            {/* Contact Pill CTA */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#1b2b1a] hover:bg-[#111e10] text-white dark:bg-[#22c55e] dark:hover:bg-[#16a34a] dark:text-neutral-950 dark:font-extrabold font-['Plus_Jakarta_Sans'] font-bold text-xs sm:text-sm shadow-[0_8px_20px_rgba(27,43,26,0.35)] dark:shadow-[0_8px_20px_rgba(34,197,94,0.35)] hover:scale-105 active:scale-95 transition-all group ml-1"
            >
              <span>{language === "en" ? "Contact US" : "اتصل بنا"}</span>
              <span className="w-5 h-5 rounded-full bg-white/20 dark:bg-black/20 flex items-center justify-center text-xs group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                <FiArrowRight />
              </span>
            </Link>
          </div>

          {/* ── Mobile Trigger & Quick Lang ── */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="px-2.5 py-1 text-xs font-bold rounded-full bg-white/60 dark:bg-white/10 text-neutral-950 dark:text-white border border-white/80 dark:border-white/20"
            >
              {language === "en" ? "عربي" : "EN"}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full bg-white/60 dark:bg-white/10 text-neutral-950 dark:text-white border border-white/80 dark:border-white/20 hover:bg-white dark:hover:bg-white/20 transition-colors"
              aria-label="Toggle Navigation"
            >
              {isMenuOpen ? (
                <FiX className="w-5 h-5" />
              ) : (
                <FiMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* ── Modern Floating Mobile Drawer ── */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-white/95 dark:bg-[#0c160e]/98 backdrop-blur-2xl border border-neutral-200/80 dark:border-white/15 px-6 py-6 shadow-2xl rounded-3xl"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-base font-bold transition-colors ${
                      router.pathname === link.href
                        ? "bg-[#1b2b1a] dark:bg-[#22c55e] text-white dark:text-neutral-950"
                        : "text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-neutral-100 dark:border-white/10 flex flex-col gap-2">
                  <Link
                    href="/catalog"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-neutral-600 dark:text-neutral-300"
                  >
                    {language === "en" ? "Product Catalog" : "كتالوج المنتجات"}
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-2 w-full py-3 rounded-full bg-[#1b2b1a] dark:bg-[#22c55e] text-white dark:text-neutral-950 font-bold text-center text-sm shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>{language === "en" ? "Contact US" : "اتصل بنا"}</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
