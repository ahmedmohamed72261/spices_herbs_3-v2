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
    <footer
      className="relative text-white overflow-hidden bg-[#0c140d]"
      style={{
        backgroundImage: "url('/assets/images/footer_bg.jpg')",
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay with emerald gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#061008]/90 via-[#071209]/92 to-[#040905]/96 z-0" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 lg:px-12 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Widget 1: Logo & Newsletter (4 cols) */}
          <div className="lg:col-span-4 flex flex-col pr-2">
            <div className="mb-6">
              <Link href="/" className="inline-block group">
                <img
                  src="/assets/images/logo.png"
                  alt="Kingdom Spices Herbs"
                  className="h-11 sm:h-12 w-auto object-contain filter brightness-110 transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </Link>
            </div>
            
            <p className="text-neutral-300 text-sm sm:text-[15px] leading-relaxed mb-8 max-w-sm font-['Plus_Jakarta_Sans'] font-light">
              {isEn
                ? 'Kingdom Spices Herbs — Pure organic herbs, spices, and seeds. Cultivating nature’s finest with sustainable farming and global export processing.'
                : 'كينجدوم سبايسز هيربس — أعشاب وتوابل وبذور عضوية نقية. نزرع خيرات الطبيعة بزراعة مستدامة ومعالجة تصديرية متطورة تلبي أعلى المقاييس الدولية.'}
            </p>

            {/* Modern Pill Newsletter Form */}
            <form onSubmit={handleSubscribe} className="relative flex items-center max-w-[360px] rounded-full p-1 bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "Your email address..." : "أدخل بريدك الإلكتروني..."}
                className="w-full h-11 bg-transparent text-white px-5 text-xs sm:text-sm outline-none placeholder:text-neutral-400 font-['Plus_Jakarta_Sans']"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 w-10 h-10 rounded-full bg-[#1F9D2F] hover:bg-[#15803d] text-white flex items-center justify-center transition-all shadow-md hover:scale-105"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <span className="text-[#4ade80] text-xs font-bold mt-2 font-['Plus_Jakarta_Sans']">
                {isEn ? '✓ Thank you for subscribing!' : '✓ شكراً لاشتراكك معنا!'}
              </span>
            )}
          </div>

          {/* Widget 2: Get In Touch (3 cols) */}
          <div className="lg:col-span-3 lg:col-start-5">
            <h2 className="font-['Outfit'] text-[22px] font-bold text-white mb-6">
              {isEn ? 'Get In Touch' : 'تواصل معنا'}
            </h2>
            <div className="space-y-4 text-neutral-300 text-sm font-['Plus_Jakarta_Sans']">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-[#1F9D2F] shrink-0 mt-1 text-base" />
                <span className="leading-relaxed">1250 Industrial Park Drive, Portland, OR 97230</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-[#1F9D2F] shrink-0 text-base" />
                <a href="mailto:info@kingdomspicesherbs.com" className="hover:text-[#4ade80] transition-colors">
                  info@kingdomspicesherbs.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-[#1F9D2F] shrink-0 text-base" />
                <a href="tel:+15035557890" className="hover:text-[#4ade80] transition-colors">
                  +1 (503) 555-7890
                </a>
              </div>
              <div className="flex items-center gap-3 text-neutral-400 text-xs pt-1">
                <FiClock className="text-[#1F9D2F] shrink-0" />
                <span>{isEn ? 'Mon - Fri ( 8am - 6pm )' : 'من الاثنين إلى الجمعة ( 8 ص - 6 م )'}</span>
              </div>
            </div>
          </div>

          {/* Widget 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h2 className="font-['Outfit'] text-[22px] font-bold text-white mb-6">
              {isEn ? 'Quick Links' : 'روابط سريعة'}
            </h2>
            <ul className="space-y-2.5 text-neutral-300 text-sm font-['Plus_Jakarta_Sans']">
              <li>
                <Link href="/" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'Home' : 'الرئيسية'}</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'About Us' : 'من نحن'}</span>
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'Products' : 'المنتجات'}</span>
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'Certificates' : 'الشهادات'}</span>
                </Link>
              </li>
              <li>
                <Link href="/service" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'Our Service' : 'خدماتنا'}</span>
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#4ade80] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F9D2F]" />
                  <span>{isEn ? 'Our Team' : 'فريقنا'}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Widget 4: Last Blog Post (3 cols) */}
          <div className="lg:col-span-3">
            <h2 className="font-['Outfit'] text-[22px] font-bold text-white mb-6">
              {isEn ? 'Latest Insights' : 'أحدث المقالات'}
            </h2>
            
            {/* Post 1 */}
            <div className="flex gap-4 pb-4 mb-4 border-b border-white/10 group">
              <div className="w-16 h-16 shrink-0 overflow-hidden rounded-2xl bg-white/10 shadow-md">
                <img
                  src="/assets/images/recent1.png"
                  alt="Recent Blog"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <h6 className="text-[13px] leading-snug font-medium text-neutral-200 group-hover:text-[#4ade80] transition-colors mb-1 font-['Plus_Jakarta_Sans']">
                  <a href="#">Starting An Organic Garden For Global Export</a>
                </h6>
                <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                  <FiClock className="w-3 h-3 text-[#1F9D2F]" />
                  <span>Mar 04, 2025</span>
                </p>
              </div>
            </div>

            {/* Post 2 */}
            <div className="flex gap-4 group">
              <div className="w-16 h-16 shrink-0 overflow-hidden rounded-2xl bg-white/10 shadow-md">
                <img
                  src="/assets/images/recent2.png"
                  alt="Recent Blog"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <h6 className="text-[13px] leading-snug font-medium text-neutral-200 group-hover:text-[#4ade80] transition-colors mb-1 font-['Plus_Jakarta_Sans']">
                  <a href="#">The Complete Laboratory Guide For Botanicals</a>
                </h6>
                <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                  <FiClock className="w-3 h-3 text-[#1F9D2F]" />
                  <span>Mar 04, 2025</span>
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-neutral-400 font-['Plus_Jakarta_Sans'] gap-4">
          <p>
            Copyright ©{new Date().getFullYear()}{' '}
            <span className="text-[#1F9D2F] font-bold">Kingdom Spices Herbs</span>. All Rights Reserved
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
