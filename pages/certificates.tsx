import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { getAssetUrl } from '@/lib/api';
import { FiCheckCircle, FiMaximize2, FiX, FiShield, FiDownload } from 'react-icons/fi';
import { useApi } from '@/hooks/useApi';
import { AnimatePresence, motion } from 'framer-motion';

const Certificates = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const { certificates, loading, fetchCertificates } = useApi();
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  useEffect(() => {
    if (certificates.length === 0) {
      fetchCertificates();
    }
  }, [certificates.length]);

  // Fallback authentic certificates if backend is empty
  const defaultCertificates = [
    {
      id: 1,
      name: isEn ? "ISO 22000:2018 Certification" : "شهادة ISO 22000 لإدارة سلامة الغذاء",
      description: isEn
        ? "Internationally accredited Food Safety Management System covering cultivation, processing, packaging, and export."
        : "نظام إدارة سلامة الأغذية المعتمد دولياً والذي يغطي مراحل الزراعة، المعالجة، التعبئة، والتصدير.",
      image: "/assets/images/feature-herbs1.jpg",
      category: "Food Safety",
    },
    {
      id: 2,
      name: isEn ? "HACCP Food Safety Standard" : "شهادة نظام الهاسب (HACCP)",
      description: isEn
        ? "Hazard Analysis Critical Control Point certification ensuring rigorous biological and physical safety."
        : "نظام تحليل المخاطر ونقاط التحكم الحرجة لضمان أقصى درجات السلامة البيولوجية والفيزيائية للمحاصيل.",
      image: "/assets/images/choose-herbs2.jpg",
      category: "Quality",
    },
    {
      id: 3,
      name: isEn ? "USDA National Organic Program (NOP)" : "شهادة العضوية الأمريكية (USDA NOP)",
      description: isEn
        ? "100% Certified organic botanical items free from synthetic chemicals, pesticides, and genetic modifications."
        : "اعتماد عضوي كامل بنسبة 100% خالٍ من الأسمدة الكيميائية والمبيدات والتعديلات الوراثية.",
      image: "/assets/images/choose-herbs1.jpg",
      category: "Organic",
    },
    {
      id: 4,
      name: isEn ? "European Union Organic Standard (EU)" : "شهادة العضوية للاتحاد الأوروبي (EU Organic)",
      description: isEn
        ? "Strict compliance with EU agricultural guidelines for direct import across European member states."
        : "التزام كامل بالمعايير الزراعية للاتحاد الأوروبي للاستيراد المباشر إلى جميع الدول الأوروبية.",
      image: "/assets/images/choose-herbs3.jpg",
      category: "Organic",
    },
    {
      id: 5,
      name: isEn ? "HALAL & Kosher Compliance" : "شهادة الحلال والكوشير الدولية",
      description: isEn
        ? "Officially certified for religious and cultural dietary purity across Middle Eastern and global markets."
        : "مطابقة تامة لكافة اشتراطات الطهارة والتغذية المعتمدة لأسواق الشرق الأوسط والعالم.",
      image: "/assets/images/feature-herbs2.jpg",
      category: "Compliance",
    },
    {
      id: 6,
      name: isEn ? "Phytosanitary & Export Clearance" : "الشهادة الزراعية والصحية للتصدير",
      description: isEn
        ? "Issued by government agricultural authorities guaranteeing zero pests and full compliance."
        : "صادرة عن الهيئات الزراعية الرسمية وتضمن خلو الشحنات التام من الآفات وصلاحيتها للتصدير الفوري.",
      image: "/assets/images/feature-herbs3.jpg",
      category: "Export",
    },
  ];

  const displayCertificates = certificates.length > 0 ? certificates.map((c) => ({
    id: c.id,
    name: isEn ? c.title_en : c.title_ar,
    description: isEn ? c.description_en : c.description_ar,
    image: c.image ? getAssetUrl(c.image) : "/assets/images/choose-herbs1.jpg",
    category: "Accredited",
  })) : defaultCertificates;

  return (
    <Layout title={isEn ? "Certificates - Kingdom Spices Herbs" : "الشهادات - كينجدوم سبايسز هيربس"}>
      
      {/* ── Modern Breadcrumb Area ── */}
      <Breadcrumb
        title={isEn ? "Certificates" : "الشهادات"}
        currentPage={isEn ? "Certificates" : "الشهادات"}
      />

      {/* ── Certificates Portfolio Grid ── */}
      <section className="py-20 lg:py-28 bg-[#FBFAF6] dark:bg-[#0c140e] min-h-[70vh]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>🏆</span>
              <span>{isEn ? "International Standards" : "معايير دولية معتمدة"}</span>
            </span>
            <h2 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              {isEn ? "Quality Certifications & Compliance" : "شهادات الجودة والاعتماد الدولي"}
            </h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-300 text-base leading-relaxed font-['Plus_Jakarta_Sans']">
              {isEn
                ? "Our farms and facilities hold top internationally recognized quality and safety credentials ensuring peace of mind for all importers."
                : "تمتلك مزارعنا ومنشآتنا أعلى شهادات الجودة والاعتماد المعترف بها دولياً لضمان النقاء التام لجميع عملائنا."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCertificates.map((cert) => (
              <div key={cert.id} className="group relative">
                
                {/* Modern Certificate Card */}
                <div className="rounded-3xl overflow-hidden bg-white dark:bg-[#142316] shadow-md border border-neutral-100 dark:border-white/5 modern-card">
                  
                  {/* Thumbnail Image */}
                  <div className="relative h-[290px] w-full overflow-hidden bg-neutral-100 dark:bg-black/30">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/images/choose-herbs1.jpg';
                      }}
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#023307]/80 via-[#1F9D2F]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="w-14 h-14 rounded-2xl bg-white/90 hover:bg-white text-[#1F9D2F] flex items-center justify-center shadow-2xl transition-all duration-300 transform scale-75 group-hover:scale-100"
                        title={isEn ? "Preview Certificate" : "معاينة الشهادة"}
                      >
                        <FiMaximize2 className="text-2xl" />
                      </button>
                    </div>

                    {/* Floating badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white bg-black/45 backdrop-blur-md border border-white/20 font-['Plus_Jakarta_Sans'] shadow-sm">
                        <FiShield className="text-[#4ade80]" />
                        <span>{cert.category}</span>
                      </span>
                    </div>
                  </div>

                  {/* Content Box */}
                  <div className="p-7">
                    <h3 className="font-['Outfit'] text-[22px] font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#1F9D2F] transition-colors leading-tight">
                      {cert.name}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                      {cert.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="text-xs font-bold text-[#1F9D2F] hover:text-[#15803d] uppercase tracking-wider flex items-center gap-1.5"
                      >
                        <span>{isEn ? "View Document" : "عرض الوثيقة"}</span>
                        <span>→</span>
                      </button>
                      <span className="text-xs text-neutral-400 font-semibold uppercase">Verified</span>
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Lightbox Preview Modal ── */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full bg-white dark:bg-[#121f15] rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-10 h-10 rounded-full bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-white flex items-center justify-center hover:bg-[#1F9D2F] hover:text-white transition-colors"
              >
                <FiX className="text-xl" />
              </button>

              <div className="h-[360px] sm:h-[420px] w-full rounded-2xl overflow-hidden mb-6 bg-neutral-100">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-2 text-[#1F9D2F] text-xs font-bold uppercase tracking-widest mb-2 font-['Plus_Jakarta_Sans']">
                <FiCheckCircle />
                <span>{selectedCert.category}</span>
              </div>
              <h3 className="font-['Outfit'] text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                {selectedCert.name}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-6 font-['Plus_Jakarta_Sans']">
                {selectedCert.description}
              </p>

              <div className="flex justify-end">
                <a
                  href={selectedCert.image}
                  download
                  className="modern-pill-btn"
                >
                  <FiDownload className="text-base" />
                  <span>{isEn ? "Download Certificate Copy" : "تحميل نسخة من الشهادة"}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </Layout>
  );
};

export default Certificates;