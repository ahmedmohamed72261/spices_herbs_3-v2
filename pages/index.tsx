import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import VibrantBotanicalsHero from "@/components/VibrantBotanicalsHero";
import { motion, AnimatePresence } from "motion/react";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api from "@/lib/api";
import {
  FiAnchor,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiCompass,
  FiGlobe,
  FiShield,
  FiSliders,
  FiStar,
  FiSun,
} from "react-icons/fi";

interface Product {
  id: number | string;
  name_en: string;
  name_ar: string;
  short_description_en?: string;
  short_description_ar?: string;
  description_en?: string;
  description_ar?: string;
  image: string | null;
  category?: { name_en?: string; name_ar?: string; name?: string; slug?: string };
}

const Home = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";

  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<"legacy" | "standards">("legacy");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const defaultProducts: Product[] = [
    {
      id: 1,
      name_en: "Organic Dried Peppermint",
      name_ar: "نعناع فلفلي عضوي مجفف",
      short_description_en:
        "High-essential-oil aromatic Egyptian peppermint leaves, sun-cured & optically cleaned.",
      short_description_ar:
        "أوراق نعناع فلفلي مصري عالي الزيوت الطيارة ومنقى آلياً للتصدير.",
      category: { name_en: "Herbs", name_ar: "أعشاب", slug: "herbs" },
      image: "/assets/images/feature-herbs1.jpg",
    },
    {
      id: 2,
      name_en: "Pure Sweet Fennel Seeds",
      name_ar: "بذور الشمر العضوية الحلوة",
      short_description_en:
        "Golden-green whole aromatic fennel seeds graded at 99.5% export purity.",
      short_description_ar:
        "بذور شمر ذهبية خضراء كاملة بنقاء تصديري يتجاوز 99.5%.",
      category: { name_en: "Seeds", name_ar: "بذور", slug: "seeds" },
      image: "/assets/images/choose-herbs1.jpg",
    },
    {
      id: 3,
      name_en: "Whole Chamomile Flowers",
      name_ar: "زهور البابونج الكاملة",
      short_description_en:
        "Hand-picked whole German chamomile heads ideal for premium European tea infusions.",
      short_description_ar:
        "أزهار بابونج ألماني كاملة مقطوفة يدوياً ومثالية لخلطات الشاي الفاخرة.",
      category: { name_en: "Herbs", name_ar: "أعشاب", slug: "herbs" },
      image: "/assets/images/feature-herbs2.jpg",
    },
    {
      id: 4,
      name_en: "Crushed Basil Leaves",
      name_ar: "أوراق ريحان مجروشة",
      short_description_en:
        "Vibrant Mediterranean-grade sweet basil crushed to exact culinary mesh specs.",
      short_description_ar:
        "أوراق ريحان مجروشة فائقة العطرية بمواصفات قياسية للصناعات الغذائية.",
      category: { name_en: "Herbs", name_ar: "أعشاب", slug: "herbs" },
      image: "/assets/images/choose-herbs2.jpg",
    },
    {
      id: 5,
      name_en: "Egyptian Anise Seeds",
      name_ar: "بذور اليانسون المصري الفاخر",
      short_description_en:
        "Steam-sterilized, machine-sorted whole anise seeds with sweet essential oil profile.",
      short_description_ar:
        "بذور يانسون منقى ومعقمة بالبخار بنكهة عطرية نقية للتصدير.",
      category: { name_en: "Seeds", name_ar: "بذور", slug: "seeds" },
      image: "/assets/images/choose-herbs3.jpg",
    },
    {
      id: 6,
      name_en: "Organic Thyme Leaves",
      name_ar: "أوراق الزعتر العضوي",
      short_description_en:
        "Rich thymol-profile leaves processed under ISO 22000 for global culinary & pharma blends.",
      short_description_ar:
        "زعتر غني بالثيمول ومجهز وفق شهادة ISO 22000 للاستخدامات الغذائية والطبية.",
      category: { name_en: "Spices", name_ar: "توابل", slug: "spices" },
      image: "/assets/images/feature-herbs3.jpg",
    },
  ];

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/products");
        const data = res.data?.data || res.data;
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.slice(0, 9));
          return;
        }
      } catch {
        // fallback below
      }
      setProducts(defaultProducts);
    })();
  }, []);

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
        ? "“We source peppermint and chamomile from Falcon Herbs, and batch-to-batch consistency is remarkable. Cleanliness, aroma, and lab certificates arrive port-ready every shipment.”"
        : "“نستورد النعناع والبابونج من فالكون هيربس، وثبات الجودة بين الشحنات مذهل. النظافة والرائحة العطرية وشهادات المعمل تصل جاهزة للميناء في كل مرة.”",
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
        ? "“Their certified organic fennel and anise seeds anchor our wellness formulations. Traceability records and phytosanitary clearance make Asian imports effortless.”"
        : "“بذور الشمر واليانسون العضوية المعتمدة تمثل ركيزة منتجاتنا. وثائق التتبع والشهادات الصحية النباتية تجعل الاستيراد سلساً للغاية.”",
    },
    {
      id: 3,
      image: "/assets/images/testi3.jpg",
      name: "Maria Rossi",
      country: "Italy",
      role: isEn
        ? "Product Development Lead, Mediterranean Flavors"
        : "رئيسة تطوير المنتجات، Mediterranean Flavors (إيطاليا)",
      text: isEn
        ? "“The essential-oil depth of Falcon Herbs’ basil and oregano elevates our culinary lines immediately. They set the standard for Egyptian botanical export.”"
        : "“عمق الزيوت العطرية في ريحان وأوريجانو فالكون هيربس يرفع مستوى خلطاتنا فوراً. إنهم المعيار الذهبي لتصدير النباتات المصرية.”",
    },
    {
      id: 4,
      image: "/assets/images/testi4.jpg",
      name: "Omar El-Sayed",
      country: "UAE",
      role: isEn
        ? "Supply Chain Director, Gulf Organics"
        : "مدير سلسلة التوريد، Gulf Organics (الإمارات)",
      text: isEn
        ? "“Punctual container loading, hygienic multi-ply export sacks, and zero moisture issues across four years of continuous partnership.”"
        : "“التزام دقيق بمواعيد الحاويات وتغليف تصديري متعدد الطبقات فائق النظافة خلال أكثر من أربع سنوات من الشراكة المستمرة.”",
    },
  ];

  const pillars = [
    {
      code: "01",
      tag: isEn ? "CULTIVATION" : "الزراعة المستدامة",
      title: isEn ? "Nile Valley Organic Soils" : "أراضي وادي النيل الخصبة",
      desc: isEn
        ? "Cultivated alongside contracted farms in Fayoum and Upper Egypt without synthetic pesticides or chemical fertilizers."
        : "زراعة تعاقدية في أراضي الفيوم وصعيد مصر دون أي مبيدات أو أسمدة كيميائية مصنعة.",
      image: "/assets/images/feature-herbs1.jpg",
      icon: FiSun,
    },
    {
      code: "02",
      tag: isEn ? "OPTICAL SORTING & LAB" : "الفرز الضوئي والمعمل",
      title: isEn ? "99.5% Precision Processing" : "معالجة وتنقية بدقة 99.5%",
      desc: isEn
        ? "Modern color sorting, vibrating sieves, magnetic metal separation, and steam sterilization calibrated per buyer mesh spec."
        : "فرز بصري حديث وغربلة دقيقة وفصل معادن وتعقيم بالبخار وفق مواصفات كل عميل.",
      image: "/assets/images/feature-herbs2.jpg",
      icon: FiSliders,
    },
    {
      code: "03",
      tag: isEn ? "GLOBAL MARITIME EXPORT" : "الشحن والتصدير العالمي",
      title: isEn ? "Seamless Port-to-Port Trade" : "شحن موثوق لموانئ العالم",
      desc: isEn
        ? "Complete FCL & LCL logistics via Alexandria and Damietta ports backed by EUR.1, CoA, and Phytosanitary dossiers."
        : "حاويات كاملة وجزئية عبر موانئ الإسكندرية ودمياط مع كامل شهادات المنشأ والتحليل المعملي.",
      image: "/assets/images/feature-herbs3.jpg",
      icon: FiAnchor,
    },
  ];

  const categoryTabs = [
    { id: "all", label: isEn ? "All Botanicals" : "جميع المحاصيل" },
    { id: "herbs", label: isEn ? "Medicinal Herbs" : "الأعشاب الطبية" },
    { id: "seeds", label: isEn ? "Aromatic Seeds" : "البذور العطرية" },
    { id: "spices", label: isEn ? "Whole Spices" : "التوابل والبهارات" },
  ];

  const filteredProducts = (
    selectedCategory === "all"
      ? products
      : products.filter((p) => {
          const catText = `${p.category?.slug || ""} ${p.category?.name_en || ""} ${p.category?.name || ""}`.toLowerCase();
          return catText.includes(selectedCategory);
        })
  ).slice(0, 6);

  return (
    <Layout title={t.home.heroTitle}>
      {/* §1 ARCHITECTURAL EDITORIAL HERO */}
      <VibrantBotanicalsHero />

      {/* §2 BENTO PILLARS STRIP: FARM TO PORT */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0e1a10] border-y border-[#1F9D2F]/10 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b87d14] dark:text-[#f5ba41] mb-3">
                <FiCompass className="w-3.5 h-3.5" />
                <span>{isEn ? "Supply Chain Architecture" : "منظومة الجودة المتكاملة"}</span>
              </span>
              <h2 className="font-['Outfit'] text-3xl sm:text-4xl font-black text-[#111e10] dark:text-white leading-tight">
                {isEn
                  ? "Three Disciplines Behind Every Shipment"
                  : "ثلاث ركائز خلف كل شحنة تصدير"}
              </h2>
            </div>
            <Link
              href="/export"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1F9D2F] dark:text-[#4ade80] hover:underline shrink-0"
            >
              <span>{isEn ? "Explore Export Workflow" : "استعرض خطوات التصدير"}</span>
              <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {pillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.code}
                  className="group relative rounded-3xl overflow-hidden bg-[#FBFAF6] dark:bg-[#132216] border border-[#1F9D2F]/12 dark:border-white/10 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08240c]/80 via-[#08240c]/20 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#09150E]/90 text-[10px] font-extrabold tracking-widest text-[#111e10] dark:text-[#4ade80]">
                        {item.code} / {item.tag}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#f5ba41] text-[#111e10] flex items-center justify-center shadow-md">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <h3 className="font-['Outfit'] text-xl font-extrabold text-[#111e10] dark:text-white mb-2.5 group-hover:text-[#1F9D2F] dark:group-hover:text-[#4ade80] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#526256] dark:text-neutral-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* §3 ABOUT FALCON HERBS: EDITORIAL STORYTELLING */}
      <section className="py-20 lg:py-28 bg-[#FBFAF6] dark:bg-[#09130b] transition-colors duration-300">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Gallery Image Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-tl-[64px] rounded-br-[64px] rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-white/10">
                <img
                  src="/assets/images/about-herbs.jpg"
                  alt="Falcon Herbs Harvest Selection"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#08240c]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Experience Plate */}
              <div className="hidden sm:flex items-center gap-4 absolute -bottom-6 -right-4 rtl:-right-auto rtl:-left-4 p-5 rounded-2xl bg-white dark:bg-[#132216] shadow-2xl border border-[#1F9D2F]/15 dark:border-[#4ade80]/20">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#111e10] to-[#1F9D2F] text-white flex items-center justify-center font-['Outfit'] font-black text-xl shadow-md">
                  25+
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#111e10] dark:text-white uppercase tracking-wider">
                    {isEn ? "Years in Botanical Export" : "عاماً في التصدير النباتي"}
                  </div>
                  <div className="text-xs text-[#526256] dark:text-neutral-400 mt-0.5">
                    {isEn ? "Serving 40+ Countries Globally" : "نخدم أكثر من 40 دولة عالمياً"}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 dark:bg-[#4ade80]/10 text-[#1F9D2F] dark:text-[#4ade80] font-bold text-xs uppercase tracking-[0.16em] mb-4">
                <FiAward className="w-3.5 h-3.5" />
                <span>{isEn ? "About Falcon Herbs" : "عن فالكون هيربس"}</span>
              </span>

              <h2 className="font-['Outfit'] text-3xl sm:text-5xl font-black text-[#111e10] dark:text-white leading-[1.12] mb-6">
                {isEn ? "Trusted Source of Pure" : "المصدر الموثوق للأعشاب"} <br />
                <span className="font-editorial italic font-semibold text-[#1F9D2F] dark:text-[#4ade80]">
                  {isEn ? "Egyptian Herbs & Seeds" : "والتوابل والبذور المصرية"}
                </span>
              </h2>

              <p className="text-[#455649] dark:text-neutral-300 text-base sm:text-[17px] leading-relaxed mb-8">
                {isEn
                  ? "Falcon Herbs partners directly with Nile Valley growers to deliver clean, pesticide-screened dried botanicals, herbal teas, and whole spices tailored for international tea blenders, nutraceutical brands, and food manufacturers."
                  : "تتعاون فالكون هيربس مباشرة مع مزارعي وادي النيل لتوفير النباتات الطبية المجففة وشاي الأعشاب والتوابل الكاملة المفحوصة معملياً لكبرى مصانع الأغذية والمشروبات حول العالم."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#132216] border border-[#1F9D2F]/12 dark:border-white/10 shadow-sm">
                  <div className="flex items-center gap-2.5 text-[#111e10] dark:text-white font-bold text-base mb-2">
                    <span className="w-7 h-7 rounded-full bg-[#1F9D2F]/10 dark:bg-[#4ade80]/15 text-[#1F9D2F] dark:text-[#4ade80] flex items-center justify-center">
                      <FiCompass className="w-3.5 h-3.5" />
                    </span>
                    <span>{isEn ? "Our Vision" : "رؤيتنا"}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#526256] dark:text-neutral-400 leading-relaxed">
                    {isEn
                      ? "Setting the benchmark for traceable, sustainable Egyptian botanical supply."
                      : "تقديم المعيار الرائد لتوريد النباتات المصرية المستدامة والقابلة للتتبع."}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#132216] border border-[#1F9D2F]/12 dark:border-white/10 shadow-sm">
                  <div className="flex items-center gap-2.5 text-[#111e10] dark:text-white font-bold text-base mb-2">
                    <span className="w-7 h-7 rounded-full bg-[#f5ba41]/20 text-[#b87d14] dark:text-[#f5ba41] flex items-center justify-center">
                      <FiShield className="w-3.5 h-3.5" />
                    </span>
                    <span>{isEn ? "Core Standards" : "معاييرنا"}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#526256] dark:text-neutral-400 leading-relaxed">
                    {isEn
                      ? "Integrity • Cleanroom Processing • Third-Party Lab Validation"
                      : "النزاهة • التجهيز المعقم • فحص معملي معتمد دولياً"}
                  </p>
                </div>
              </div>

              <Link href="/about" className="modern-pill-btn">
                <span>{isEn ? "Discover Our Heritage" : "اكتشف قصتنا الكاملة"}</span>
                <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* §4 CONTRASTING DEEP EMERALD BAND: HERITAGE VS INTERNATIONAL STANDARDS */}
      <section className="relative py-20 lg:py-28 bg-[#0b2810] text-white overflow-hidden">
        <div className="absolute -top-24 right-0 w-[440px] h-[440px] bg-[#1F9D2F]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[380px] h-[380px] bg-[#f5ba41]/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5ba41] mb-3">
                <FiShield className="w-3.5 h-3.5" />
                <span>{isEn ? "Why Global Buyers Choose Us" : "لماذا يختارنا المستوردون"}</span>
              </span>
              <h2 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-black text-[#FBFAF6] leading-tight">
                {isEn
                  ? "Tradition Meets Certified Quality"
                  : "تراث الزراعة يلتقي بمعايير الجودة"}
              </h2>
            </div>

            {/* Tab Switcher */}
            <div className="inline-flex p-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/15 self-start lg:self-auto">
              <button
                onClick={() => setActiveTab("legacy")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "legacy"
                    ? "bg-[#f5ba41] text-[#111e10] shadow-md"
                    : "text-neutral-200 hover:text-white"
                }`}
              >
                {isEn ? "Agricultural Legacy" : "تراثنا الزراعي"}
              </button>
              <button
                onClick={() => setActiveTab("standards")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "standards"
                    ? "bg-[#f5ba41] text-[#111e10] shadow-md"
                    : "text-neutral-200 hover:text-white"
                }`}
              >
                {isEn ? "Global Standards" : "المعايير الدولية"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {activeTab === "legacy" ? (
                <motion.div
                  key="legacy"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  <div className="lg:col-span-7">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FBFAF6] mb-4">
                      {isEn
                        ? "Rooted in the Fertile Lands of Egypt"
                        : "جذور راسخة في خصوبة أراضي مصر"}
                    </h3>
                    <p className="text-neutral-300 text-base leading-relaxed mb-8">
                      {isEn
                        ? "Decades of dedicated cultivation across basil, peppermint, thyme, oregano, anise, and fennel fields allow us to harvest at peak volatile oil concentration, combining sun-cured traditions with automated optical sorting."
                        : "عقود من الخبرة في زراعة الريحان والنعناع والزعتر واليانسون والشمر تمكّننا من الحصاد عند أعلى تركيز للزيوت الطيارة مع أحدث خطوط الفرز والغربلة."}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        isEn ? "100% Natural & Organic Botanicals" : "أعشاب طبيعية وعضوية 100%",
                        isEn ? "ISO 22000 & HACCP Accredited" : "معتمد ISO 22000 و HACCP",
                        isEn ? "50+ International Port Network" : "شحن لأكثر من 50 ميناء دولي",
                        isEn ? "Contracted Sustainable Farms" : "زراعة تعاقدية مستدامة",
                      ].map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 text-sm font-semibold text-neutral-100"
                        >
                          <FiCheckCircle className="text-[#4ade80] text-lg shrink-0" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                    <img
                      src="/assets/images/choose-herbs1.jpg"
                      alt="Herbs Harvesting"
                      className="rounded-2xl h-64 sm:h-72 w-full object-cover border border-white/10"
                    />
                    <img
                      src="/assets/images/choose-herbs2.jpg"
                      alt="Precision Sorting"
                      className="rounded-2xl h-64 sm:h-72 w-full object-cover border border-white/10 mt-6"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="standards"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  <div className="lg:col-span-7">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FBFAF6] mb-4">
                      {isEn
                        ? "Strict Compliance & Complete Traceability"
                        : "امتثال صارم وتتبع كامل للشحنات"}
                    </h3>
                    <p className="text-neutral-300 text-base leading-relaxed mb-8">
                      {isEn
                        ? "Every lot undergoes independent Eurofins/SGS laboratory verification for pesticide residues, heavy metals, moisture levels, and microbiological purity before export container sealing."
                        : "تخضع كل تشغيلة لفحص معملي مستقل للتأكد من خلوها من متبقيات المبيدات والمعادن الثقيلة ونسب الرطوبة والميكروبات قبل إغلاق الحاوية."}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        isEn ? "Full Lot-Level Traceability" : "تتبع كامل على مستوى التشغيلة",
                        isEn ? "Private Label & Bulk Sacks" : "تعبئة جملة وعلامات تجارية",
                        isEn ? "Fumigation & Phytosanitary" : "شهادات تبخير وصحة نباتية",
                        isEn ? "Agronomist Field Supervision" : "إشراف مهندسين زراعيين",
                      ].map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 text-sm font-semibold text-neutral-100"
                        >
                          <FiCheckCircle className="text-[#f5ba41] text-lg shrink-0" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                    <img
                      src="/assets/images/choose-herbs3.jpg"
                      alt="Lab Tested Seeds"
                      className="rounded-2xl h-64 sm:h-72 w-full object-cover border border-white/10"
                    />
                    <img
                      src="/assets/images/choose-herbs4.jpeg"
                      alt="Export Packaging"
                      className="rounded-2xl h-64 sm:h-72 w-full object-cover border border-white/10 mt-6"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* §5 CURATED EXPORT SPECIMENS (INTERACTIVE CATEGORY FILTER) */}
      <section className="py-20 lg:py-28 bg-[#FBFAF6] dark:bg-[#09130b] transition-colors duration-300">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b87d14] dark:text-[#f5ba41] mb-3">
                <FiGlobe className="w-3.5 h-3.5" />
                <span>{isEn ? "Export Selection" : "مختارات التصدير"}</span>
              </span>
              <h2 className="font-['Outfit'] text-3xl sm:text-5xl font-black text-[#111e10] dark:text-white leading-tight">
                {isEn ? "Signature Harvest Portfolio" : "أبرز منتجاتنا العضوية"}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === tab.id
                      ? "bg-[#1F9D2F] text-white shadow-sm"
                      : "bg-white dark:bg-[#132216] text-[#526256] dark:text-neutral-300 border border-[#1F9D2F]/15 dark:border-white/10 hover:border-[#1F9D2F]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
            {(filteredProducts.length > 0 ? filteredProducts : defaultProducts.slice(0, 6)).map(
              (product) => (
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
              )
            )}
          </div>

          <div className="text-center">
            <Link href="/products" className="modern-pill-btn">
              <span>{isEn ? "View Full Product Directory" : "عرض الدليل الكامل للمنتجات"}</span>
              <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* §6 GLOBAL PARTNERS ENDORSEMENTS */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0e1a10] border-t border-[#1F9D2F]/10 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b87d14] dark:text-[#f5ba41] mb-3">
              <FiStar className="w-3.5 h-3.5" />
              <span>{isEn ? "Buyer Endorsements" : "شهادات شركاء النجاح"}</span>
            </span>
            <h2 className="font-['Outfit'] text-3xl sm:text-4xl font-black text-[#111e10] dark:text-white">
              {isEn ? "Trusted by International Importers" : "ثقة المستوردين حول العالم"}
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-3xl bg-[#FBFAF6] dark:bg-[#132216] border border-[#1F9D2F]/12 dark:border-white/10 p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center gap-8"
            >
              <div className="relative shrink-0">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-[#f5ba41]/40 shadow-lg">
                  <img
                    src={testimonials[activeTestimonial].image}
                    alt={testimonials[activeTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#111e10] text-white text-[10px] font-bold tracking-wider uppercase whitespace-nowrap">
                  {testimonials[activeTestimonial].country}
                </span>
              </div>

              <div className="flex-1 text-center md:text-left rtl:md:text-right">
                <div className="flex items-center justify-center md:justify-start rtl:md:justify-end gap-1 text-[#f5ba41] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 fill-[#f5ba41]" />
                  ))}
                </div>
                <p className="font-editorial text-lg sm:text-xl italic text-[#111e10] dark:text-neutral-100 leading-relaxed mb-6">
                  {testimonials[activeTestimonial].text}
                </p>
                <div>
                  <h3 className="font-['Outfit'] text-lg font-extrabold text-[#1F9D2F] dark:text-[#4ade80]">
                    {testimonials[activeTestimonial].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526256] dark:text-neutral-400">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setActiveTestimonial(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="w-10 h-10 rounded-full bg-[#FBFAF6] dark:bg-[#132216] border border-[#1F9D2F]/20 dark:border-white/10 text-[#111e10] dark:text-white hover:bg-[#111e10] hover:text-white dark:hover:bg-[#4ade80] dark:hover:text-[#111e10] flex items-center justify-center transition-colors"
            >
              <FiChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeTestimonial === idx
                      ? "w-8 bg-[#1F9D2F] dark:bg-[#4ade80]"
                      : "w-2 bg-[#1F9D2F]/25 dark:bg-white/20"
                  }`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
              }
              className="w-10 h-10 rounded-full bg-[#FBFAF6] dark:bg-[#132216] border border-[#1F9D2F]/20 dark:border-white/10 text-[#111e10] dark:text-white hover:bg-[#111e10] hover:text-white dark:hover:bg-[#4ade80] dark:hover:text-[#111e10] flex items-center justify-center transition-colors"
            >
              <FiChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* §7 EXPORT CONCIERGE BANNER */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-[#FBFAF6] dark:bg-[#09130b]">
        <div
          className="relative max-w-[1280px] mx-auto rounded-3xl py-16 sm:py-20 px-6 sm:px-12 text-center text-white overflow-hidden shadow-2xl border border-[#f5ba41]/30"
          style={{
            backgroundImage: "url('/assets/images/call-do_bg.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#08240c]/92 via-[#0f5c1b]/88 to-[#071409]/95 z-0" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#f5ba41] font-bold text-xs uppercase tracking-[0.18em] mb-5">
              <span>{isEn ? "Direct Export Inquiries" : "استفسارات التصدير المباشر"}</span>
            </span>
            <h2 className="font-['Outfit'] text-3xl sm:text-5xl font-black text-white mb-5 leading-tight">
              {isEn
                ? "Ready to Source Certified Nile Valley Botanicals?"
                : "جاهز لتوريد أنقى الأعشاب والتوابل المصرية؟"}
            </h2>
            <p className="text-neutral-200 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              {isEn
                ? "Request batch lab reports, harvest calendars, and competitive FOB or CIF container quotations tailored to your destination port."
                : "اطلب نتائج الفحص المعملي وجداول الحصاد وعروض الأسعار التنافسية بنظام FOB أو CIF لميناء الوصول."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/contact" className="modern-pill-btn-white">
                <span>{isEn ? "Request Export Quote" : "اطلب عرض أسعار"}</span>
                <FiArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
              >
                <span>{isEn ? "Download Catalogs" : "تحميل الكتالوج"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
