import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

const Service = () => {
  const { language } = useAppStore();
  const isEn = language === 'en';

  const mainServices = [
    {
      icon: '/assets/images/service-icon1.png',
      shape: '/assets/images/service-shape1.png',
      title: isEn ? "Herbs Cultivation" : "زراعة الأعشاب",
      desc: isEn
        ? "We grow high-quality basil, peppermint, thyme, and oregano under sustainable farming practices."
        : "نزرع الريحان والنعناع والزعتر والأوريجانو عالي الجودة تحت ممارسات زراعية مستدامة وصديقة للبيئة.",
    },
    {
      icon: '/assets/images/service-icon2.png',
      shape: '/assets/images/service-shape2.png',
      title: isEn ? "Seeds & Legumes" : "البذور والبقوليات",
      desc: isEn
        ? "Exporting fennel, anise, and legumes with full traceability and international quality certification."
        : "تصدير الشمر واليانسون والبقوليات مع تتبع دقيق وشهادات جودة معتمدة دولياً.",
    },
    {
      icon: '/assets/images/service-icon3.png',
      shape: '/assets/images/service-shape3.png',
      title: isEn ? "Spices Export" : "تصدير التوابل",
      desc: isEn
        ? "Supplying premium turmeric, ginger, cumin, and coriander to global markets with guaranteed freshness."
        : "توريد الكركم والزنجبيل والكمون والكزبرة للأسواق العالمية مع نضارة وجودة مضمونة.",
    },
    {
      icon: '/assets/images/service-icon4.png',
      shape: '/assets/images/service-shape4.png',
      title: isEn ? "Custom Packaging" : "التعبئة والتغليف المخصص",
      desc: isEn
        ? "Providing flexible bulk and retail packaging solutions tailored to client requirements worldwide."
        : "توفير حلول تعبئة مرنة بالجملة وبالتجزئة مصممة خصيصاً لتناسب احتياجات العملاء حول العالم.",
    },
  ];

  const popularServices = [
    {
      num: "01",
      title: isEn ? "Herbal Sourcing" : "توريد الأعشاب الخام",
      desc: isEn
        ? "We source medicinal herbs like chamomile, hibiscus, and calendula directly from trusted farms."
        : "توريد الأعشاب الطبية مثل البابونج والكركديه والآذريون مباشرة من المزارع الموثوقة.",
    },
    {
      num: "02",
      title: isEn ? "Quality Control" : "مراقبة وضمان الجودة",
      desc: isEn
        ? "Strict testing and inspection to ensure only the finest herbs, seeds, and spices are exported."
        : "فحص واختبار دقيق لضمان تصدير أفضل وأجود المحاصيل والبهارات الخالية من الشوائب.",
    },
    {
      num: "03",
      title: isEn ? "Global Shipping" : "الشحن واللوجستيات الدولية",
      desc: isEn
        ? "Efficient worldwide logistics ensuring timely delivery of bulk and packaged herbs and spices."
        : "شحن بحري وجوي سريع يضمن وصول الشحنات السائبة والمعبأة في مواعيدها المحددة بدقة.",
    },
    {
      num: "04",
      title: isEn ? "Private Labeling" : "التسمية الخاصة والعلامات التجارية",
      desc: isEn
        ? "We provide white-label and private-label solutions for international distributors and retailers."
        : "حلول تسمية وتغليف مخصصة للعلامات التجارية لتجار التجزئة والموزعين في مختلف الأسواق.",
    },
    {
      num: "05",
      title: isEn ? "Consultancy" : "الاستشارات الفنية والزراعية",
      desc: isEn
        ? "Expert advice on sourcing, certifications, and entering global markets for herbs and spices."
        : "مشورة متخصصة حول مصادر التوريد، استيفاء الشهادات، ودخول الأسواق العالمية بنجاح.",
    },
    {
      num: "06",
      title: isEn ? "Custom Blends" : "الخلطات والتركيبات المخصصة",
      desc: isEn
        ? "We prepare tailored spice blends and herbal mixes according to client specifications."
        : "إعداد خلطات بهارات وأعشاب مخصصة بنسب ومواصفات دقيقة يحددها العميل.",
    },
  ];

  return (
    <Layout title={isEn ? "Our Service - Kingdom Spices Herbs" : "خدماتنا - كينجدوم سبايسز هيربس"}>
      
      {/* ── Modern Breadcrumb Area ── */}
      <Breadcrumb
        title={isEn ? "Our Service" : "خدماتنا"}
        currentPage={isEn ? "Our Service" : "خدماتنا"}
      />

      {/* ── Section 1: Quality Herbs & Spices Solutions ── */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101a12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          
          <div className="mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>🌿</span>
              <span>{isEn ? "Integrated Solutions" : "حلول متكاملة"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              {isEn ? "Quality Herbs & Spices Solutions" : "حلول الأعشاب والتوابل فائقة الجودة"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left 4 Service Boxes */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {mainServices.map((svc, idx) => (
                  <div
                    key={idx}
                    className="p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#142316] border border-neutral-100 dark:border-white/5 relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 group modern-card"
                  >
                    {/* Icon and Shape */}
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/10 flex items-center justify-center p-3.5 shadow-sm group-hover:bg-[#1F9D2F] transition-colors">
                        <img
                          src={svc.icon}
                          alt={svc.title}
                          className="w-full h-full object-contain group-hover:filter group-hover:brightness-0 group-hover:invert transition-all"
                        />
                      </div>
                      <img
                        src={svc.shape}
                        alt="shape"
                        className="absolute -top-3 right-0 w-8 h-8 object-contain opacity-40 group-hover:opacity-80 transition-opacity"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <h3 className="font-['Outfit'] text-[22px] font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#1F9D2F] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                      {svc.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Thumb Image */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FBFAF6] dark:border-white/5 h-[440px] sm:h-[500px] relative">
                <img
                  src="/assets/images/service-thumb_bg.jpg"
                  alt="Our Botanical Service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── Section 2: Popular Services We Offer ── */}
      <section className="py-24 bg-[#FBFAF6] dark:bg-[#0c140e]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>⚙️</span>
              <span>{isEn ? "Popular Capabilities" : "قدراتنا وخدماتنا"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {isEn ? "Popular Services We Offer" : "أبرز الخدمات التي نقدمها لعملائنا"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularServices.map((ps, idx) => (
              <div
                key={idx}
                className="relative p-8 rounded-3xl bg-white dark:bg-[#142316] border border-neutral-100 dark:border-white/5 shadow-md overflow-hidden modern-card group"
              >
                {/* Outlined Stroke Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#F4FAF4] dark:bg-white/10 flex items-center justify-center p-2.5">
                    <img
                      src="/assets/images/service-home-icon1.png"
                      alt="icon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="stroke-num text-5xl font-black leading-none group-hover:text-[#1F9D2F] transition-colors">
                    {ps.num}
                  </span>
                </div>

                <h3 className="font-['Outfit'] text-[22px] font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-[#1F9D2F] transition-colors">
                  {ps.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                  {ps.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/contact" className="modern-pill-btn">
              <span>{isEn ? "Request Custom Service Quote" : "اطلب عرض سعر لخدمتك"}</span>
              <FiArrowRight className="text-base" />
            </Link>
          </div>

        </div>
      </section>

    </Layout>
  );
};

export default Service;
