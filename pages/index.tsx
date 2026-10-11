import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import VibrantBotanicalsHero from "@/components/VibrantBotanicalsHero";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api from "@/lib/api";
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
  FiAward,
  FiGlobe,
  FiShield,
  FiStar,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

interface Product {
  id: number | string;
  name_en: string;
  name_ar: string;
  short_description_en?: string;
  short_description_ar?: string;
  description_en?: string;
  description_ar?: string;
  image: string | null;
  category?: { name_en?: string; name_ar?: string; name?: string };
}

const Home = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";

  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<"legacy" | "standards">("legacy");
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Slides from old project
  const slides = [
    {
      type: "video",
      src: "/assets/images/slider1.mp4",
      badge: isEn ? "100% Pure Organic Botanicals" : "أعشاب عضوية نقية 100%",
      title: isEn ? "Pure Organic Herbs" : "أعشاب عضوية نقية",
      description: isEn
        ? "Every leaf tells a story. At Kingdom Spices Herbs, our organic herbs carry the essence of fertile lands, clean air, and dedicated hands that nurture them to perfection."
        : "كل ورقة تروي حكاية. في كينجدوم سبايسز هيربس، تحمل أعشابنا العضوية نقاء الأراضي الخصبة والهواء النظيف والأيدي التي ترعاها بعناية حتى تصل إليكم بأعلى جودة.",
    },
    {
      type: "image",
      src: "/assets/images/slider2.jpeg",
      badge: isEn ? "Sustainable Agricultural Excellence" : "تميز زراعي بيئي مستدام",
      title: isEn ? "Farming with Care" : "زراعة برعاية فائقة",
      description: isEn
        ? "Behind every harvest are hardworking farmers who follow eco-friendly practices. We work hand in hand with them to ensure each crop is pure, safe, and sustainable."
        : "خلف كل حصاد مزارعون مخلصون يتبعون ممارسات بيئية مستدامة. نعمل معهم يداً بيد لضمان نقاء وسلامة كل محصول.",
    },
    {
      type: "image",
      src: "/assets/images/slider3.jpg",
      badge: isEn ? "Trusted Across 50+ Global Ports" : "موثوق به في أكثر من 50 ميناء دولي",
      title: isEn ? "Global Export Leader" : "ريادة عالمية في التصدير",
      description: isEn
        ? "Our journey doesn't stop at the farm. We carefully pack, certify, and export our herbs across the globe, ensuring that every client receives authentic quality."
        : "رحلتنا لا تنتهي في المزرعة؛ نقوم بالتجهيز والفحص والاعتماد والتصدير لمختلف قارات العالم مع ضمان أقصى درجات الجودة.",
    },
    {
      type: "image",
      src: "/assets/images/slider4.jpeg",
      badge: isEn ? "Protecting Nature for Tomorrow" : "نحمي الطبيعة من أجل الغد",
      title: isEn ? "For a Greener Future" : "من أجل مستقبل أكثر اخضراراً",
      description: isEn
        ? "We are guardians of nature. Every decision we make — from farming to exporting — is rooted in protecting our planet and securing a greener tomorrow."
        : "نحن حماة الطبيعة. كل خطوة نخطوها من الزراعة حتى التصدير تهدف إلى حماية كوكبنا وتأمين مستقبل أكثر اخضراراً واستدامة.",
    },
  ];

  // Testimonials directly from old project
  const testimonials = [
    {
      id: 1,
      image: "/assets/images/testi1.jpg",
      name: "Anna Müller",
      country: "Germany",
      role: isEn
        ? "Procurement Director, HerbalTea GmbH"
        : "مديرة المشتريات، شركة HerbalTea (ألمانيا)",
      text: isEn
        ? "“We source peppermint and chamomile from Kingdom Spices Herbs, and the consistency is outstanding. Their herbs are always fresh, aromatic, and perfectly suited for our tea blends sold across Europe.”"
        : "“نستورد النعناع والبابونج من كينجدوم سبايسز هيربس، وثبات الجودة مذهل للغاية. أعشابهم دائماً طازجة وذات رائحة عطرية ممتازة وتناسب خلطات الشاي لدينا في أوروبا.”",
    },
    {
      id: 2,
      image: "/assets/images/testi2.jpg",
      name: "David Chen",
      country: "Singapore",
      role: isEn
        ? "CEO, GreenLife Naturals"
        : "الرئيس التنفيذي، GreenLife Naturals (سنغافورة)",
      text: isEn
        ? "“Their certified organic fennel and anise seeds have been crucial for our natural wellness product line. The traceability and export documentation are seamless, making global trade effortless.”"
        : "“كانت بذور الشمر واليانسون العضوية المعتمدة مهمة جداً لخط منتجاتنا الصحية. التتبع ووثائق التصدير سلسة للغاية ومريحة.”",
    },
    {
      id: 3,
      image: "/assets/images/testi3.jpg",
      name: "Maria Rossi",
      country: "Italy",
      role: isEn
        ? "Product Development Head, Mediterranean Flavors"
        : "رئيسة تطوير المنتجات، Mediterranean Flavors (إيطاليا)",
      text: isEn
        ? "“The aroma of their basil and oregano takes our culinary blends to the next level. Kingdom Spices Herbs represents the pinnacle of Mediterranean herb cultivation.”"
        : "“الرائحة الزكية لريحانهم وأوريجانوهم تأخذ منتجاتنا لمستوى رفيع. تمثل كينجدوم سبايسز هيربس قمة التميز في زراعة الأعشاب المتوسطية.”",
    },
    {
      id: 4,
      image: "/assets/images/testi4.jpg",
      name: "Omar El-Sayed",
      country: "UAE",
      role: isEn
        ? "Supply Chain Manager, Gulf Organics"
        : "مدير سلسلة التوريد، Gulf Organics (الإمارات)",
      text: isEn
        ? "“Reliable shipping schedules, immaculate packaging, and supreme product cleanliness. They have been our trusted agricultural partners for over four years.”"
        : "“مواعيد شحن دقيقة، وتغليف ممتاز، ونظافة فائقة للمنتجات. إنهم شركاؤنا الزراعيون الموثوق بهم منذ أكثر من 4 سنوات.”",
    },
  ];

  // Fetch featured products or fallback
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/products");
        const data = res.data?.data || res.data;
        if (Array.isArray(data) && data.length > 0) {
          setFeaturedProducts(data.slice(0, 6));
          return;
        }
      } catch {
        // use fallback
      }
      setFeaturedProducts(defaultProducts);
    })();
  }, []);

  const defaultProducts: Product[] = [
    {
      id: 1,
      name_en: "Organic Dried Peppermint",
      name_ar: "نعناع فلفلي عضوي مجفف",
      short_description_en: "Premium fragrant Egyptian peppermint leaves.",
      short_description_ar: "أوراق نعناع فلفلي مصري عالي النقاوة والرائحة.",
      category: { name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs1.jpg",
    },
    {
      id: 2,
      name_en: "Pure Sweet Fennel Seeds",
      name_ar: "بذور الشمر العضوية الحلوة",
      short_description_en: "Golden green aromatic whole fennel seeds.",
      short_description_ar: "بذور شمر ذهبية خضراء ذات نكهة عطرية غنية.",
      category: { name_en: "Seeds", name_ar: "بذور" },
      image: "/assets/images/choose-herbs1.jpg",
    },
    {
      id: 3,
      name_en: "Whole Chamomile Flowers",
      name_ar: "زهور البابونج الكاملة",
      short_description_en: "Naturally sun-dried premium German chamomile flowers.",
      short_description_ar: "أزهار بابونج ألماني مجففة تحت أشعة الشمس.",
      category: { name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs2.jpg",
    },
    {
      id: 4,
      name_en: "Crushed Basil Leaves",
      name_ar: "أوراق ريحان مجروشة",
      short_description_en: "Intense aroma Mediterranean-grade dried basil.",
      short_description_ar: "ريحان مجفف عالي العطرية للتصدير الغذائي.",
      category: { name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/choose-herbs2.jpg",
    },
    {
      id: 5,
      name_en: "Egyptian Anise Seeds",
      name_ar: "بذور اليانسون المصري الفاخر",
      short_description_en: "Machine-cleaned whole anise seeds, 99.5% purity.",
      short_description_ar: "بذور يانسون منقى آلياً بنقاء يتجاوز 99.5%.",
      category: { name_en: "Seeds", name_ar: "بذور" },
      image: "/assets/images/choose-herbs3.jpg",
    },
    {
      id: 6,
      name_en: "Organic Thyme Leaves",
      name_ar: "أوراق الزعتر العضوي",
      short_description_en: "Rich in essential thymol oils for culinary and extract use.",
      short_description_ar: "زعتر غني بزيوت الثيمول للاستخدام الغذائي والصحي.",
      category: { name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs3.jpg",
    },
  ];

  return (
    <Layout title={t.home.heroTitle}>
      
      {/* ══════════════════════════════════════════════════════
          §1  VIBRANT LIVING BOTANICALS HERO SECTION
      ════════════════════════════════════════════════════ */}
      <VibrantBotanicalsHero />

      {/* ══════════════════════════════════════════════════════
          §2  HERBS FEATURE SECTION (01, 02, 03 MODERN CARDS)
      ════════════════════════════════════════════════════ */}
      <section className="relative z-20 bg-[#FBFAF6] dark:bg-[#0c140e] py-20 lg:py-28">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Box 1 */}
            <div className="group relative rounded-3xl overflow-hidden modern-card bg-white dark:bg-[#121f15] border border-neutral-100 dark:border-white/5 shadow-md">
              <div className="h-[280px] w-full overflow-hidden relative">
                <img
                  src="/assets/images/feature-herbs1.jpg"
                  alt="Organic Farming"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              <div className="p-7 relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="stroke-num text-5xl font-black leading-none group-hover:text-[#1F9D2F] transition-colors">
                    01
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center font-bold">
                    🌿
                  </div>
                </div>
                <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#1F9D2F] transition-colors">
                  {isEn ? "Organic Farming" : "زراعة عضوية"}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                  {isEn
                    ? "Ethical cultivation on virgin Egyptian soils adhering strictly to international bio-organic guidelines."
                    : "زراعة أخلاقية في تربة مصرية بكر باتباع إرشادات الزراعة الحيوية العضوية الدولية."}
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="group relative rounded-3xl overflow-hidden modern-card bg-white dark:bg-[#121f15] border border-neutral-100 dark:border-white/5 shadow-md">
              <div className="h-[280px] w-full overflow-hidden relative">
                <img
                  src="/assets/images/feature-herbs2.jpg"
                  alt="Modern Processing"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              <div className="p-7 relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="stroke-num text-5xl font-black leading-none group-hover:text-[#1F9D2F] transition-colors">
                    02
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center font-bold">
                    ⚙️
                  </div>
                </div>
                <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#1F9D2F] transition-colors">
                  {isEn ? "Modern Processing" : "معالجة حديثة"}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                  {isEn
                    ? "Advanced optical sorting, automated sieving, metal detection, and laboratory analysis for every batch."
                    : "فرز بصري متطور، وغربلة آلية، وفحص الكشف عن المعادن والتحليل المعملي لكل شحنة."}
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="group relative rounded-3xl overflow-hidden modern-card bg-white dark:bg-[#121f15] border border-neutral-100 dark:border-white/5 shadow-md">
              <div className="h-[280px] w-full overflow-hidden relative">
                <img
                  src="/assets/images/feature-herbs3.jpg"
                  alt="Worldwide Export"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              <div className="p-7 relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="stroke-num text-5xl font-black leading-none group-hover:text-[#1F9D2F] transition-colors">
                    03
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center font-bold">
                    🚢
                  </div>
                </div>
                <h3 className="font-['Outfit'] text-[24px] font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#1F9D2F] transition-colors">
                  {isEn ? "Worldwide Export" : "تصدير عالمي"}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                  {isEn
                    ? "Seamless logistics by sea and air, compliant phytosanitary documentation, and reliable port delivery."
                    : "شحن بحري وجوي سلس، وشهادات صحية نباتية مطابقة، وتسليم موثوق في مختلف الموانئ."}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §3  HERBS ABOUT SECTION (PREMIUM QUALITY HERBS)
      ════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101a12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image with Floating Pill */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FBFAF6] dark:border-white/5">
                <img
                  src="/assets/images/about-herbs.jpg"
                  alt="About Kingdom Herbs"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#032b07]/50 to-transparent pointer-events-none" />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 p-6 rounded-2xl bg-white/95 dark:bg-[#142316]/95 backdrop-blur-xl shadow-2xl border border-neutral-100 dark:border-white/10 hidden sm:flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1F9D2F] text-white flex items-center justify-center font-black text-xl font-['Outfit'] shadow-md">
                  25+
                </div>
                <div>
                  <div className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider font-['Plus_Jakarta_Sans']">
                    {isEn ? "Years Experience" : "عاماً من الخبرة"}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {isEn ? "Pioneers in Botanical Export" : "رواد في تصدير النباتات الطبية"}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6">
              {/* Modern Subtitle Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-4">
                <span>🌿</span>
                <span>{isEn ? "About Kingdom Spices & Herbs" : "عن كينجدوم سبايسز هيربس"}</span>
              </div>

              {/* Section Main Title */}
              <h2 className="font-['Outfit'] text-[36px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white leading-[1.15] mb-6">
                {isEn ? "Premium Quality Herbs," : "أعشاب وتوابل وبذور"} <br />
                <span className="text-[#1F9D2F]">
                  {isEn ? "Spices & Seeds" : "عالية الجودة للتصدير"}
                </span>
              </h2>

              {/* Description */}
              <p className="text-neutral-600 dark:text-neutral-300 text-[16px] sm:text-[17px] leading-relaxed mb-8 font-['Plus_Jakarta_Sans']">
                {isEn
                  ? "Kingdom Spices & Herbs is a global exporter of medicinal herbs, spices, legumes, and seeds. With years of expertise, we blend traditional farming with modern technology to provide sustainable and internationally certified products that support food, wellness, and cosmetic industries."
                  : "تعد كينجدوم سبايسز هيربس مُصدراً عالمياً رائداً للأعشاب الطبية والبهارات والبقوليات والبذور. مع عقود من الخبرة، ندمج الزراعة المستدامة مع تقنيات الفرز والمعالجة الحديثة لتقديم منتجات معتمدة دولياً ومطلوبة في الأسواق العالمية."}
              </p>

              {/* 2 Single Boxes (Vision & Values) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                <div className="p-5 rounded-2xl bg-[#FBFAF6] dark:bg-[#152118] border border-neutral-100 dark:border-white/5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-bold text-base mb-2 font-['Outfit']">
                    <span className="w-6 h-6 rounded-full bg-[#1F9D2F] text-white flex items-center justify-center text-xs">
                      <FiCheck />
                    </span>
                    <span>{isEn ? "Our Vision" : "رؤيتنا"}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                    {isEn
                      ? "To become the leading global supplier of premium and sustainable herbal ingredients."
                      : "أن نكون المورد العالمي الرائد للمكونات العشبية الفاخرة والمستدامة."}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FBFAF6] dark:bg-[#152118] border border-neutral-100 dark:border-white/5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-bold text-base mb-2 font-['Outfit']">
                    <span className="w-6 h-6 rounded-full bg-[#1F9D2F] text-white flex items-center justify-center text-xs">
                      <FiCheck />
                    </span>
                    <span>{isEn ? "Core Values" : "قيمنا"}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                    {isEn
                      ? "Integrity • Sustainability • Lab Excellence • Longterm Partnership"
                      : "النزاهة • الاستدامة • الدقة المعملية • الشراكة الموثوقة"}
                  </p>
                </div>
              </div>

              {/* Read More button */}
              <Link href="/about" className="modern-pill-btn">
                <span>{isEn ? "Read More About Us" : "اقرأ المزيد عنا"}</span>
                <FiArrowRight className="text-base" />
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §4  WHY CHOOSE US SECTION (OUR LEGACY VS OUR STANDARDS TABS)
      ════════════════════════════════════════════════════ */}
      <section className="relative py-24 lg:py-32 bg-[#FBFAF6] dark:bg-[#0c140e] overflow-hidden">
        {/* Animated Leaf Shape */}
        <div className="absolute top-8 left-8 pointer-events-none opacity-30 dark:opacity-10 animate-dance2">
          <img
            src="/assets/images/choose-shape.png"
            alt="Leaf Shape"
            className="w-28 h-auto object-contain"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
          
          {/* Header Title */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>🌿</span>
              <span>{isEn ? "Why Choose Us" : "لماذا تختارنا"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              {isEn
                ? "Excellence in Medicinal Herbs & Spices"
                : "التميز في الأعشاب الطبية والتوابل"}
            </h2>
          </div>

          {/* Modern White Card with Tabs */}
          <div className="rounded-3xl bg-white dark:bg-[#142316] p-8 sm:p-12 shadow-xl border border-neutral-100 dark:border-white/5">
            
            {/* Tabs Pill Switcher */}
            <div className="inline-flex p-1.5 bg-neutral-100 dark:bg-white/5 rounded-full mb-10 border border-neutral-200 dark:border-white/10">
              <button
                onClick={() => setActiveTab("legacy")}
                className={`px-8 py-2.5 rounded-full font-['Plus_Jakarta_Sans'] text-sm sm:text-base font-bold transition-all ${
                  activeTab === "legacy"
                    ? "bg-[#1F9D2F] text-white shadow-md"
                    : "text-neutral-700 dark:text-neutral-300 hover:text-[#1F9D2F]"
                }`}
              >
                {isEn ? "Our Legacy" : "تراثنا الزراعي"}
              </button>

              <button
                onClick={() => setActiveTab("standards")}
                className={`px-8 py-2.5 rounded-full font-['Plus_Jakarta_Sans'] text-sm sm:text-base font-bold transition-all ${
                  activeTab === "standards"
                    ? "bg-[#1F9D2F] text-white shadow-md"
                    : "text-neutral-700 dark:text-neutral-300 hover:text-[#1F9D2F]"
                }`}
              >
                {isEn ? "Our Standards" : "معاييرنا الدولية"}
              </button>
            </div>

            {/* Tab Contents */}
            <AnimatePresence mode="wait">
              {activeTab === "legacy" ? (
                <motion.div
                  key="legacy"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  <div className="lg:col-span-7">
                    <p className="text-neutral-600 dark:text-neutral-300 text-[16px] sm:text-[17px] leading-relaxed mb-8 font-['Plus_Jakarta_Sans']">
                      {isEn ? (
                        <>
                          With decades of experience in cultivating <b>basil, peppermint, thyme, oregano, anise, fennel,</b> and many more, we combine traditional farming methods with modern processing technologies. Every product is grown naturally, carefully harvested, and processed under strict global certifications.
                        </>
                      ) : (
                        <>
                          مع عقود من الخبرة في زراعة <b>الريحان، والنعناع، والزعتر، والأوريجانو، واليانسون، والشمر،</b> نجمع بين أساليب الزراعة الأصيلة وتقنيات المعالجة والفرز الحديثة. يتم زراعة كل محصول بطرق طبيعية ومعالجته تحت شهادات جودة معتمدة.
                        </>
                      )}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                      <div className="rounded-2xl overflow-hidden shadow-md h-[220px]">
                        <img
                          src="/assets/images/choose-herbs1.jpg"
                          alt="Herbs Legacy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-3.5">
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "100% Natural & Organic Herbs" : "أعشاب طبيعية وعضوية 100%"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Certified ISO 22000 & HACCP" : "شهادات ISO 22000 و HACCP"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Global Export to 40+ Countries" : "تصدير لأكثر من 40 دولة حول العالم"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Sustainable & Ethical Farming" : "زراعة بيئية ومستدامة وأخلاقية"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-3xl overflow-hidden shadow-2xl h-[360px] sm:h-[400px]">
                      <img
                        src="/assets/images/choose-herbs2.jpg"
                        alt="Sustainable Processing"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="standards"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  <div className="lg:col-span-7">
                    <p className="text-neutral-600 dark:text-neutral-300 text-[16px] sm:text-[17px] leading-relaxed mb-8 font-['Plus_Jakarta_Sans']">
                      {isEn ? (
                        <>
                          Our philosophy is rooted in <b>purity, transparency, and sustainability.</b> We work closely with local farmers to ensure fair trade practices while delivering herbal ingredients that support health, wellness, and global food innovation.
                        </>
                      ) : (
                        <>
                          ترتكز فلسفتنا على <b>النقاء والشفافية والاستدامة البيئية.</b> نتعاون عن كثب مع المزارعين لضمان التجارة العادلة وتقديم مكونات عشبية تدعم الصحة العامة والابتكار الغذائي الدولي.
                        </>
                      )}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                      <div className="rounded-2xl overflow-hidden shadow-md h-[220px]">
                        <img
                          src="/assets/images/choose-herbs3.jpg"
                          alt="Herbal Standards"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-3.5">
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Fair Trade & Farmer Partnerships" : "تجارة عادلة وشراكة مع المزارعين"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Award-Winning Product Quality" : "جودة حاصلة على شهادات التميز"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Competitive Pricing Worldwide" : "أسعار تصدير تنافسية ومميزة"}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold text-sm sm:text-[15px]">
                          <FiCheckCircle className="text-[#1F9D2F] text-xl shrink-0" />
                          <span>{isEn ? "Expert Agronomists on Staff" : "مهندسون زراعيون وخبراء أغذية"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-3xl overflow-hidden shadow-2xl h-[360px] sm:h-[400px]">
                      <img
                        src="/assets/images/choose-herbs4.jpeg"
                        alt="Global Export Standards"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §5  OUR PRODUCTS SECTION (WITH WORK_BG PARALLAX HEADER)
      ════════════════════════════════════════════════════ */}
      <section className="relative pt-24 pb-20 bg-[#FBFAF6] dark:bg-[#0c140e]">
        {/* Parallax Header Strip matching work_bg.jpg */}
        <div
          className="relative py-24 px-6 text-center text-white"
          style={{
            backgroundImage: "url('/assets/images/work_bg.jpg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/65 z-0" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#4ade80] font-bold text-xs uppercase tracking-widest mb-3">
              <span>🌿</span>
              <span>{isEn ? "Our Products" : "منتجاتنا"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[36px] sm:text-[50px] font-extrabold text-white tracking-tight leading-tight">
              {isEn ? "Explore Our Premium Quality Products" : "استكشف منتجاتنا الفاخرة عالية الجودة"}
            </h2>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 -mt-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={isEn ? product.name_en : product.name_ar}
                category={
                  (isEn
                    ? product.category?.name_en || product.category?.name
                    : product.category?.name_ar || product.category?.name) ||
                  (isEn ? "Botanical" : "نباتي")
                }
                description={
                  isEn
                    ? product.short_description_en || product.description_en
                    : product.short_description_ar || product.description_ar
                }
                image={product.image}
              />
            ))}
          </div>

          <div className="text-center pt-2">
            <Link href="/products" className="modern-pill-btn">
              <span>{isEn ? "View All Products" : "عرض جميع المنتجات"}</span>
              <FiArrowRight className="text-base" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §6  TESTIMONIALS SECTION (ORIGINAL CLIENT FEEDBACK)
      ════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101a12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>⭐</span>
              <span>{isEn ? "Client Feedback" : "آراء عملائنا الدوليين"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[36px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {isEn ? "What Our Global Partners Say" : "ماذا يقول شركاؤنا حول العالم"}
            </h2>
          </div>

          {/* Testimonial Modern Frosted Card Display */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="relative flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 rounded-3xl bg-[#FBFAF6] dark:bg-[#152317] border border-neutral-200/80 dark:border-white/10 shadow-2xl"
              >
                {/* Client Avatar with Quote Icon */}
                <div className="relative shrink-0">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white dark:border-white/10 shadow-xl">
                    <img
                      src={testimonials[activeTestimonial].image}
                      alt={testimonials[activeTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-0 right-0 w-10 h-10 rounded-full bg-[#1F9D2F] flex items-center justify-center p-2.5 shadow-md">
                    <img
                      src="/assets/images/testi-icon.png"
                      alt="quote icon"
                      className="w-full h-full object-contain filter brightness-0 invert"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left rtl:md:text-right">
                  {/* Star Rating */}
                  <div className="flex items-center justify-center md:justify-start rtl:md:justify-end gap-1 text-amber-400 text-base mb-4">
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                  </div>

                  <p className="text-neutral-700 dark:text-neutral-200 text-lg sm:text-xl italic leading-relaxed mb-6 font-light font-['Plus_Jakarta_Sans']">
                    {testimonials[activeTestimonial].text}
                  </p>
                  <div>
                    <h3 className="font-['Outfit'] text-[22px] font-bold text-[#1F9D2F] mb-1">
                      {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm font-['Plus_Jakarta_Sans']">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-3 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 transition-all duration-300 rounded-full ${
                    activeTestimonial === idx
                      ? "w-8 bg-[#1F9D2F]"
                      : "w-2.5 bg-neutral-300 dark:bg-white/20 hover:bg-[#1F9D2F]/60"
                  }`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §7  CALL TO ACTION BANNER (CALL-DO-ACTION)
      ════════════════════════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FBFAF6] dark:bg-[#0c140e]">
        <div
          className="relative max-w-[1240px] mx-auto rounded-3xl py-20 px-6 sm:px-12 text-center text-white overflow-hidden shadow-2xl"
          style={{
            backgroundImage: "url('/assets/images/call-do_bg.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <div className="absolute inset-0 bg-black/65 z-0" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#4ade80] font-bold text-xs uppercase tracking-widest mb-4">
              <span>🌿</span>
              <span>{isEn ? "Direct Export Inquiries" : "استفسارات التصدير المباشر"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[48px] font-extrabold text-white mb-6 leading-tight">
              {isEn
                ? "Ready to Source Authentic Organic Botanicals?"
                : "جاهز لبدء استيراد أفضل الأعشاب والنباتات العضوية؟"}
            </h2>
            <p className="text-neutral-200 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed font-['Plus_Jakarta_Sans']">
              {isEn
                ? "Get in touch with our export team and receive detailed product specifications, lab certificates, and a competitive port-to-port quote."
                : "تواصل مع فريق التصدير للحصول على مواصفات المنتجات والشهادات المعملية وعروض الأسعار التنافسية."}
            </p>
            <Link href="/contact" className="modern-pill-btn-white shadow-2xl">
              <span>{isEn ? "Contact Us Today" : "تواصل معنا اليوم"}</span>
              <FiArrowRight className="text-base" />
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default Home;
