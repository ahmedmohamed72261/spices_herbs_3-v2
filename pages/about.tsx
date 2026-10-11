import { useState } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { FiChevronDown, FiTarget, FiEye, FiHeart, FiCheck, FiShield } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const About = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Exact FAQs from old project about-us.html
  const faqs = [
    {
      q: isEn ? "What herbs and spices do you export?" : "ما هي الأعشاب والتوابل التي تقومون بتصديرها؟",
      a: isEn
        ? "We export a wide variety including basil, peppermint, thyme, oregano, anise, fennel, hibiscus, chamomile, and many other seeds and legumes."
        : "نقوم بتصدير تشكيلة واسعة تشمل الريحان، النعناع، الزعتر، الأوريجانو، اليانسون، الشمر، الكركديه، البابونج، بالإضافة إلى البذور والبقوليات العضوية المتنوعة.",
    },
    {
      q: isEn ? "Do you provide organic certification?" : "هل تقدمون شهادات الاعتماد العضوي؟",
      a: isEn
        ? "Yes, all our products are certified organic and meet international quality and safety standards with full traceability."
        : "نعم، جميع منتجاتنا معتمدة عضوياً وتلبي معايير الجودة والسلامة الغذائية الدولية مع نظام تتبع دقيق لكل محصول.",
    },
    {
      q: isEn ? "What packaging options are available?" : "ما هي خيارات التعبئة والتغليف المتوفرة؟",
      a: isEn
        ? "We offer bulk packaging, retail-ready packaging, and custom solutions to meet the needs of our clients worldwide."
        : "نوفر التعبئة السائبة (شوالات كرافت وبالات معقمة مفرغة من الهواء)، وتعبئة التجزئة، وحلول تغليف مخصصة وفقاً لمتطلبات عملائنا حول العالم.",
    },
    {
      q: isEn ? "Can you handle large international orders?" : "هل يمكنكم تلبية طلبيات تصدير دولية ضخمة؟",
      a: isEn
        ? "Absolutely. With years of experience and a strong logistics network, we can ship herbs and spices in large quantities to multiple destinations globally."
        : "بالتأكيد. بفضل عقود من الخبرة وشبكة لوجستية متطورة، نشحن كميات تجارية ضخمة بالحاويات إلى مختلف موانئ العالم بكفاءة والتزام تام.",
    },
  ];

  return (
    <Layout title={isEn ? "About Us - Kingdom Spices Herbs" : "من نحن - كينجدوم سبايسز هيربس"}>
      
      {/* ── Modern Breadcrumb Area ── */}
      <Breadcrumb
        title={isEn ? "About Us" : "من نحن"}
        currentPage={isEn ? "About Us" : "من نحن"}
      />

      {/* ── Kingdom Herbs About Section ── */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101a12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image with Floating CEO Card */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FBFAF6] dark:border-white/5 relative">
                <img
                  src="/assets/images/about-herbs.jpg"
                  alt="About Kingdom Herbs"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#023307]/40 to-transparent pointer-events-none" />
              </div>

              {/* CEO Card */}
              <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 p-5 rounded-2xl bg-white/95 dark:bg-[#152317]/95 backdrop-blur-xl shadow-2xl border border-neutral-100 dark:border-white/10 hidden sm:flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#1F9D2F] shadow-md bg-neutral-100 shrink-0">
                  <img
                    src="/assets/images/ceo.png"
                    alt="Belal Mohamed"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/images/about-herbs.jpg';
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-['Outfit'] text-base font-bold text-[#1F9D2F] mb-0.5">
                    Belal Mohamed
                  </h3>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium font-['Plus_Jakarta_Sans']">
                    {isEn ? "Founder & CEO" : "المؤسس والرئيس التنفيذي"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-4">
                <span>🌿</span>
                <span>{isEn ? "About Kingdom Spices & Herbs" : "عن كينجدوم سبايسز هيربس"}</span>
              </div>

              <h2 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white leading-[1.15] mb-6">
                {isEn ? "Leading Exporter of" : "المُصدّر الرائد عالمياً لـ"} <br />
                <span className="text-[#1F9D2F]">
                  {isEn ? "Herbs, Seeds & Spices" : "الأعشاب والبذور والتوابل"}
                </span>
              </h2>

              <p className="text-neutral-600 dark:text-neutral-300 text-[16px] sm:text-[17px] leading-relaxed mb-8 font-['Plus_Jakarta_Sans']">
                {isEn
                  ? "With decades of expertise, Kingdom Spices & Herbs is one of the leading exporters of medicinal herbs, legumes, spices, and seeds. We provide basil, peppermint, thyme, oregano, anise, fennel, and much more—all cultivated sustainably, processed with care, and delivered worldwide with premium quality and certification."
                  : "مع عقود من الخبرة الممتدة، تعد كينجدوم سبايسز هيربس من كبرى الشركات المصدرة للأعشاب الطبية والبهارات والبقوليات والبذور. نوفر الريحان والنعناع والزعتر والأوريجانو واليانسون والشمر والعديد من المحاصيل المزروعة باستدامة والمجهزة وفق أرقى المعايير العالمية."}
              </p>

              {/* Counter Boxes (1500+ Projects, 250+ Clients) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FBFAF6] dark:bg-[#152317] border border-neutral-100 dark:border-white/5 shadow-sm">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-white dark:bg-white/10 flex items-center justify-center p-2.5 shadow-sm">
                    <img
                      src="/assets/images/about-icons1.png"
                      alt="counter icon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-['Outfit'] text-[32px] font-extrabold text-neutral-900 dark:text-white leading-none mb-1">
                      1500<span className="text-[#1F9D2F]">+</span>
                    </div>
                    <div className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-['Plus_Jakarta_Sans']">
                      {isEn ? "Projects Delivered" : "شحنة تم تسليمها"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FBFAF6] dark:bg-[#152317] border border-neutral-100 dark:border-white/5 shadow-sm">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-white dark:bg-white/10 flex items-center justify-center p-2.5 shadow-sm">
                    <img
                      src="/assets/images/about-icons1.png"
                      alt="counter icon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-['Outfit'] text-[32px] font-extrabold text-neutral-900 dark:text-white leading-none mb-1">
                      250<span className="text-[#1F9D2F]">+</span>
                    </div>
                    <div className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-['Plus_Jakarta_Sans']">
                      {isEn ? "Satisfied Clients" : "عميل راضٍ حول العالم"}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── Vision, Mission, Values (Modern Cards) ── */}
      <section className="py-20 bg-[#FBFAF6] dark:bg-[#0c140e]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-3xl bg-white dark:bg-[#142316] border border-neutral-100 dark:border-white/5 shadow-md modern-card">
              <div className="w-14 h-14 rounded-2xl bg-[#1F9D2F]/15 text-[#1F9D2F] flex items-center justify-center text-2xl mb-6">
                <FiTarget />
              </div>
              <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-3">
                {isEn ? "Our Mission" : "مهمتنا"}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                {isEn
                  ? "To supply international food, beverage, and wellness markets with sustainably grown, impeccably certified botanical ingredients."
                  : "تزويد أسواق الأغذية والمشروبات والصحة العالمية بمكونات نباتية مزروعة باستدامة ومعتمدة بأعلى معايير النقاء."}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-[#142316] border border-neutral-100 dark:border-white/5 shadow-md modern-card">
              <div className="w-14 h-14 rounded-2xl bg-[#209e2f]/15 text-[#209e2f] flex items-center justify-center text-2xl mb-6">
                <FiEye />
              </div>
              <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-3">
                {isEn ? "Our Vision" : "رؤيتنا"}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                {isEn
                  ? "To become the leading global supplier of premium and sustainable herbal ingredients, trusted on every continent."
                  : "أن نكون المورد العالمي الرائد للمكونات العشبية الفاخرة والمستدامة والموثوق به في مختلف قارات العالم."}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-[#142316] border border-neutral-100 dark:border-white/5 shadow-md modern-card">
              <div className="w-14 h-14 rounded-2xl bg-[#6EC078]/20 text-[#1F9D2F] flex items-center justify-center text-2xl mb-6">
                <FiHeart />
              </div>
              <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-3">
                {isEn ? "Our Values" : "قيمنا"}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                {isEn
                  ? "Integrity • Sustainability • Lab Excellence • Longterm Partnership with growers and global buyers."
                  : "النزاهة • الاستدامة • الدقة المعملية • الشراكة الطويلة مع المزارعين والمشترين الدوليين."}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── FAQ Section (Smooth Accordion) ── */}
      <section className="py-24 bg-white dark:bg-[#101a12]">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>❓</span>
              <span>{isEn ? "Common Questions" : "الأسئلة الشائعة"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[44px] font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {isEn ? "Frequently Asked Questions" : "إجابات على أكثر الاستفسارات"}
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FBFAF6] dark:bg-[#142316] border border-neutral-200/80 dark:border-white/5 overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left rtl:text-right flex items-center justify-between gap-4 font-['Outfit'] font-bold text-base sm:text-lg text-neutral-900 dark:text-white hover:text-[#1F9D2F] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown
                      className={`text-xl text-[#1F9D2F] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-['Plus_Jakarta_Sans'] border-t border-neutral-100 dark:border-white/5 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default About;
