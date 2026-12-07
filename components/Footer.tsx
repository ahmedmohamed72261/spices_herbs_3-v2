import { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { FiArrowRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Footer = () => {
  const { language } = useAppStore();
  const isEn = language === 'en';
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative text-white overflow-hidden bg-[#071409] border-t border-[#1F9D2F]/30">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/assets/images/footer_bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#071709]/95 via-[#071409]/95 to-[#040b05]/98 z-0" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-5">
              <Link href="/" className="inline-flex items-center gap-3 group">
                <div className="bg-white rounded-xl p-1.5 shadow-md ring-1 ring-[#1F9D2F]/40">
                  <img
                    src="/assets/images/falcon-herbs-logo.jpg"
                    alt="Falcon Herbs"
                    className="h-10 w-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-['Outfit'] font-black text-xl tracking-wide text-white uppercase">
                    {isEn ? 'Falcon Herbs' : 'فالكون هيربس'}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#f5ba41] uppercase mt-1">
                    {isEn ? 'Egypt Organic Export' : 'تصدير الأعشاب المصرية'}
                  </span>
                </div>
              </Link>
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed mb-7 max-w-sm font-['Plus_Jakarta_Sans']">
              {isEn
                ? 'Cultivating and exporting certified organic Egyptian herbs, aromatic seeds, and fine botanical spices to over 50 international ports.'
                : 'زراعة وتصدير الأعشاب العضوية والبذور العطرية والتوابل المصرية المعتمدة إلى أكثر من 50 ميناء حول العالم.'}
            </p>

            {/* Newsletter Pill Form */}
            <form
              onSubmit={handleSubscribe}
              className="relative flex items-center max-w-[360px] rounded-full p-1 bg-white/5 backdrop-blur-xl border border-white/15 focus-within:border-[#f5ba41]/60 transition-colors"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? 'Subscribe to harvest updates...' : 'اشترك في نشرة الحصاد...'}
                className="w-full h-10 bg-transparent text-white px-4 text-xs sm:text-sm outline-none placeholder:text-neutral-400"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 w-9 h-9 rounded-full bg-[#1F9D2F] hover:bg-[#f5ba41] text-white hover:text-[#111e10] flex items-center justify-center transition-colors shadow-md"
              >
                <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </form>
            {subscribed && (
              <span className="text-[#4ade80] text-xs font-bold mt-2">
                {isEn ? 'Subscribed to harvest updates.' : 'تم الاشتراك في نشرة الحصاد بنجاح.'}
              </span>
            )}
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 lg:col-start-5">
            <h2 className="font-['Outfit'] text-lg font-bold text-white mb-5">
              {isEn ? 'Export Desk' : 'مكتب التصدير'}
            </h2>
            <div className="space-y-4 text-neutral-300 text-sm">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-[#f5ba41] shrink-0 mt-1 text-base" />
                <span className="leading-relaxed">10th of Ramadan &amp; Fayoum Export Hub, Egypt</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-[#f5ba41] shrink-0 text-base" />
                <a href="mailto:export@falconherbs.com" className="hover:text-[#4ade80] transition-colors">
                  export@falconherbs.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-[#f5ba41] shrink-0 text-base" />
                <a href="tel:+201021500622" className="hover:text-[#4ade80] transition-colors" dir="ltr">
                  +20 102 150 0622
                </a>
              </div>
              <div className="flex items-center gap-3 text-neutral-400 text-xs pt-1">
                <FiClock className="text-[#f5ba41] shrink-0" />
                <span>{isEn ? 'Sun - Thu (8am - 6pm EET)' : 'الأحد - الخميس (8 ص - 6 م)'}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-['Outfit'] text-lg font-bold text-white mb-5">
              {isEn ? 'Navigation' : 'روابط سريعة'}
            </h2>
            <ul className="space-y-2.5 text-neutral-300 text-sm">
              {[
                { href: '/', label: isEn ? 'Home' : 'الرئيسية' },
                { href: '/about', label: isEn ? 'About Us' : 'من نحن' },
                { href: '/products', label: isEn ? 'Products' : 'المنتجات' },
                { href: '/certificates', label: isEn ? 'Certificates' : 'الشهادات' },
                { href: '/service', label: isEn ? 'Services' : 'خدماتنا' },
                { href: '/team', label: isEn ? 'Our Team' : 'فريقنا' },
                { href: '/contact', label: isEn ? 'Contact' : 'تواصل معنا' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#4ade80] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f5ba41]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Latest Briefs */}
          <div className="lg:col-span-3">
            <h2 className="font-['Outfit'] text-lg font-bold text-white mb-5">
              {isEn ? 'Quality Insights' : 'أخبار الجودة'}
            </h2>

            <Link
              href="/certificates"
              className="flex gap-3.5 pb-4 mb-4 border-b border-white/10 group"
            >
              <div className="w-16 h-16 shrink-0 overflow-hidden rounded-2xl bg-white/10">
                <img
                  src="/assets/images/feature-herbs1.jpg"
                  alt="Organic Harvest"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div>
                <h6 className="text-xs sm:text-sm leading-snug font-semibold text-neutral-200 group-hover:text-[#4ade80] transition-colors mb-1">
                  {isEn
                    ? 'EU & USDA Organic Traceability Standards'
                    : 'معايير التتبع والاعتماد العضوي الأوروبي'}
                </h6>
                <p className="text-[11px] text-[#f5ba41]">
                  {isEn ? 'Quality Protocol' : 'بروتوكول الجودة'}
                </p>
              </div>
            </Link>

            <Link href="/export" className="flex gap-3.5 group">
              <div className="w-16 h-16 shrink-0 overflow-hidden rounded-2xl bg-white/10">
                <img
                  src="/assets/images/feature-herbs2.jpg"
                  alt="Processing & Shipping"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div>
                <h6 className="text-xs sm:text-sm leading-snug font-semibold text-neutral-200 group-hover:text-[#4ade80] transition-colors mb-1">
                  {isEn
                    ? 'FCL Container Preparation & Phytosanitary Clearance'
                    : 'تجهيز حاويات التصدير والشهادات النباتية'}
                </h6>
                <p className="text-[11px] text-[#f5ba41]">
                  {isEn ? 'Logistics & Export' : 'اللوجستيات والشحن'}
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span className="text-[#f5ba41] font-bold">Falcon Herbs Egypt</span>.{' '}
            {isEn ? 'All Rights Reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              {isEn ? 'Quality Policy' : 'سياسة الجودة'}
            </Link>
            <Link href="/catalog" className="hover:text-white transition-colors">
              {isEn ? 'Specs Catalog' : 'كتالوج المواصفات'}
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {isEn ? 'Export Desk' : 'اتصل بنا'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
