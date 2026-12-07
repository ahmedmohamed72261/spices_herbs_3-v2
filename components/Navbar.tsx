import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "motion/react";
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
  const isEn = language === "en";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
              .sort((a: any, b: any) => a.order - b.order)
          );
        }
      } catch {
        // fallback
      }
    })();
  }, [language, t.nav]);

  const navLinks = [
    { href: "/", label: isEn ? "Home" : "الرئيسية" },
    { href: "/about", label: isEn ? "About" : "من نحن" },
    {
      href: "/products",
      label: isEn ? "Products" : "المنتجات",
      hasDropdown: true,
    },
    { href: "/certificates", label: isEn ? "Certificates" : "الشهادات" },
    { href: "/service", label: isEn ? "Services" : "خدماتنا" },
    { href: "/team", label: isEn ? "Team" : "فريقنا" },
    { href: "/contact", label: isEn ? "Contact" : "تواصل معنا" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 pointer-events-none px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
      <div className="max-w-[1380px] mx-auto pointer-events-auto">
        <nav
          className={`w-full transition-all duration-300 rounded-full flex items-center justify-between px-4 sm:px-6 py-2.5 ${
            isScrolled
              ? "bg-white/95 dark:bg-[#09130b]/95 backdrop-blur-2xl shadow-[0_14px_40px_rgba(0,0,0,0.14)] border border-[#1F9D2F]/20 dark:border-[#f5ba41]/25"
              : "bg-white/90 dark:bg-[#09130b]/90 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.45)] border border-white/80 dark:border-white/15"
          }`}
        >
          {/* ── Falcon Herbs Brand Lockup ── */}
          <Link href="/" className="inline-flex items-center gap-3 shrink-0 group">
            <div className="bg-white rounded-xl p-1 shadow-sm ring-1 ring-[#1F9D2F]/30 group-hover:ring-[#f5ba41] transition-all duration-300">
              <img
                src="/assets/images/falcon-herbs-logo.jpg"
                alt="Falcon Herbs"
                className="h-8 sm:h-9 w-auto object-contain rounded-lg"
              />
            </div>
            <div className="flex flex-col text-left rtl:text-right">
              <span className="font-['Outfit'] font-black text-base sm:text-lg tracking-[0.04em] text-[#111e10] dark:text-white uppercase leading-none flex items-center gap-1.5 whitespace-nowrap">
                <span>{isEn ? "FALCON HERBS" : "فالكون هيربس"}</span>
                <span className="w-2 h-2 rounded-full bg-[#f5ba41] inline-block shadow-[0_0_8px_#f5ba41]" />
              </span>
              <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[8.5px] sm:text-[9.5px] tracking-[0.22em] text-[#1F9D2F] dark:text-[#4ade80] uppercase leading-none mt-1 whitespace-nowrap">
                {isEn ? "EGYPT ORGANIC EXPORT" : "تصدير الأعشاب المصرية"}
              </span>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isActive = router.pathname === link.href;
              return (
                <div key={link.href} className="relative group py-1">
                  <Link
                    href={link.href}
                    className={`font-['Plus_Jakarta_Sans'] text-[13.5px] font-bold px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1 whitespace-nowrap ${
                      isActive
                        ? "bg-[#1F9D2F] text-white shadow-sm"
                        : "text-[#111e10] dark:text-neutral-200 hover:text-[#1F9D2F] dark:hover:text-[#f5ba41] hover:bg-[#1F9D2F]/10 dark:hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <FiChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 ${
                          isActive
                            ? "text-white"
                            : "text-[#526256] dark:text-neutral-400"
                        }`}
                      />
                    )}
                  </Link>

                  {/* Products Dropdown */}
                  {link.hasDropdown && (
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute top-full left-0 rtl:left-auto rtl:right-0 mt-2 w-64 bg-white dark:bg-[#0e1a10] backdrop-blur-2xl shadow-2xl border border-[#1F9D2F]/20 dark:border-[#f5ba41]/25 p-2 z-50 rounded-2xl">
                      <Link
                        href="/products"
                        className="block px-4 py-2.5 rounded-xl text-sm font-bold text-[#111e10] dark:text-white hover:bg-[#1F9D2F] hover:text-white transition-colors"
                      >
                        {isEn ? "All Botanical Products" : "جميع المنتجات النباتية"}
                      </Link>
                      <Link
                        href="/catalog"
                        className="block px-4 py-2 rounded-xl text-sm font-semibold text-[#526256] dark:text-neutral-300 hover:bg-[#1F9D2F]/10 dark:hover:bg-white/10 hover:text-[#1F9D2F] dark:hover:text-[#f5ba41] transition-colors"
                      >
                        {isEn ? "Download Catalogs" : "كتالوج المنتجات"}
                      </Link>
                      <Link
                        href="/export"
                        className="block px-4 py-2 rounded-xl text-sm font-semibold text-[#526256] dark:text-neutral-300 hover:bg-[#1F9D2F]/10 dark:hover:bg-white/10 hover:text-[#1F9D2F] dark:hover:text-[#f5ba41] transition-colors border-b border-neutral-100 dark:border-white/10 mb-1 pb-2.5"
                      >
                        {isEn ? "Export & Logistics" : "التصدير واللوجستيات"}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products?category=${cat.id}`}
                          className="block px-4 py-1.5 rounded-lg text-xs font-medium text-[#526256] dark:text-neutral-300 hover:bg-[#1F9D2F]/10 dark:hover:bg-white/10 hover:text-[#1F9D2F] dark:hover:text-[#4ade80] transition-colors"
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

          {/* ── Right Actions ── */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLanguage(isEn ? "ar" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-[#FBFAF6] dark:bg-white/10 hover:bg-[#f5ba41]/20 dark:hover:bg-white/20 text-[#111e10] dark:text-white border border-[#1F9D2F]/20 dark:border-white/15 transition-all whitespace-nowrap"
              title="Switch Language"
            >
              <FiGlobe className="text-xs text-[#1F9D2F] dark:text-[#4ade80]" />
              <span>{isEn ? "العربية" : "English"}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FBFAF6] dark:bg-white/10 hover:bg-[#f5ba41]/25 dark:hover:bg-white/20 text-[#111e10] dark:text-white border border-[#1F9D2F]/20 dark:border-white/15 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <FiMoon className="w-3.5 h-3.5 text-[#111e10]" />
              ) : (
                <FiSun className="w-3.5 h-3.5 text-[#f5ba41]" />
              )}
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#111e10] hover:bg-black text-white dark:bg-[#f5ba41] dark:hover:bg-[#fbcc66] dark:text-[#111e10] font-['Plus_Jakarta_Sans'] font-bold text-xs tracking-wide shadow-md hover:scale-[1.03] active:scale-95 transition-all group whitespace-nowrap ml-1 rtl:ml-0 rtl:mr-1"
            >
              <span>{isEn ? "Get Export Quote" : "اطلب تسعير تصدير"}</span>
              <span className="w-6 h-6 rounded-full bg-[#f5ba41] dark:bg-[#111e10] text-[#111e10] dark:text-[#f5ba41] flex items-center justify-center">
                <FiArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </span>
            </Link>
          </div>

          {/* ── Mobile Trigger, Theme & Lang ── */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FBFAF6] dark:bg-white/10 text-[#111e10] dark:text-white border border-[#1F9D2F]/20 dark:border-white/15"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <FiMoon className="w-3.5 h-3.5" />
              ) : (
                <FiSun className="w-3.5 h-3.5 text-[#f5ba41]" />
              )}
            </button>
            <button
              onClick={() => setLanguage(isEn ? "ar" : "en")}
              className="px-2.5 py-1 text-xs font-bold rounded-full bg-[#FBFAF6] dark:bg-white/10 text-[#111e10] dark:text-white border border-[#1F9D2F]/20 dark:border-white/15"
            >
              {isEn ? "عربي" : "EN"}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full bg-[#1F9D2F] text-white"
              aria-label="Toggle Navigation"
            >
              {isMenuOpen ? (
                <FiX className="w-4 h-4" />
              ) : (
                <FiMenu className="w-4 h-4" />
              )}
            </button>
          </div>
        </nav>

        {/* ── Mobile Navigation Drawer ── */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-white/95 dark:bg-[#0e1a10]/95 backdrop-blur-2xl border border-[#1F9D2F]/20 dark:border-white/15 px-5 py-5 shadow-2xl rounded-3xl"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                      router.pathname === link.href
                        ? "bg-[#1F9D2F] text-white"
                        : "text-[#111e10] dark:text-neutral-100 hover:bg-[#1F9D2F]/10 dark:hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 mt-1 border-t border-neutral-100 dark:border-white/10 flex flex-col gap-2">
                  <div className="flex gap-2">
                    <Link
                      href="/catalog"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 text-center px-3 py-2 rounded-xl text-xs font-bold bg-[#FBFAF6] dark:bg-white/10 text-[#111e10] dark:text-neutral-200 border border-[#1F9D2F]/15"
                    >
                      {isEn ? "Catalog" : "الكتالوج"}
                    </Link>
                    <Link
                      href="/export"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 text-center px-3 py-2 rounded-xl text-xs font-bold bg-[#FBFAF6] dark:bg-white/10 text-[#111e10] dark:text-neutral-200 border border-[#1F9D2F]/15"
                    >
                      {isEn ? "Export Hub" : "التصدير"}
                    </Link>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full py-3 rounded-full bg-[#f5ba41] text-[#111e10] font-bold text-center text-sm shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>{isEn ? "Get Export Quote" : "اطلب تسعير تصدير"}</span>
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
