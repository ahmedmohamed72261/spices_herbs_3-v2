import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { useApi } from '@/hooks/useApi';
import { getAssetUrl } from '@/lib/api';
import { FiGlobe, FiPackage, FiTruck, FiShield, FiFileText, FiCheck, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';

export default function ExportPage() {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const { exportCountries, fetchExportCountries } = useApi();

  useEffect(() => {
    fetchExportCountries();
  }, [fetchExportCountries]);

  const steps = [
    {
      num: '01',
      icon: FiGlobe,
      title: isEn ? 'Direct Ethical Sourcing' : 'الزراعة والحصاد المباشر',
      desc: isEn
        ? 'Cultivated in rich Egyptian soils following strict Good Agricultural Practices (GAP) and organic standards.'
        : 'تزرع في تربة مصرية غنية باتباع الممارسات الزراعية الجيدة الصارمة والمعايير العضوية.',
    },
    {
      num: '02',
      icon: FiShield,
      title: isEn ? 'Laboratory Quality Testing' : 'الفحص المعملي ومراقبة الجودة',
      desc: isEn
        ? 'Batch-by-batch analysis for essential oil purity, moisture content, pesticide residue, and microbial limits.'
        : 'فحص كل شحنة للتأكد من نسب الزيوت الطيارة، ونسب الرطوبة، وخلوها من متبقيات المبيدات.',
    },
    {
      num: '03',
      icon: FiPackage,
      title: isEn ? 'Hygienic Custom Packaging' : 'التجهيز والتعبئة المخصصة',
      desc: isEn
        ? 'Packed in multi-ply paper bags, polypropylene woven sacks, or food-grade sealed cartons with your custom labeling.'
        : 'تعبئة في أكياس ورقية متعددة الطبقات أو أجولة بولي بروبيلين أو كراتين محكمة الإغلاق مع ملصقات العميل.',
    },
    {
      num: '04',
      icon: FiFileText,
      title: isEn ? 'Full Export Documentation' : 'التوثيق وشهادات التصدير',
      desc: isEn
        ? 'Issuing Phytosanitary Certificates, Certificates of Origin, Bills of Lading, Non-GMO declarations, and EUR.1.'
        : 'إصدار الشهادات الصحية النباتية، وشهادات المنشأ، وبوليصة الشحن، وشهادات عدم التعديل الوراثي.',
    },
    {
      num: '05',
      icon: FiTruck,
      title: isEn ? 'Multimodal Freight Logistics' : 'الشحن البحري والجوي الدولي',
      desc: isEn
        ? 'FCL (Full Container Load) and LCL shipments through Alexandria, Damietta, and Port Said ports worldwide.'
        : 'شحن حاويات كاملة وجزئية عبر موانئ الإسكندرية ودمياط وبورسعيد إلى جميع الموانئ العالمية.',
    },
    {
      num: '06',
      icon: FiCheck,
      title: isEn ? 'Timely Port Delivery' : 'التسليم الدقيق والدعم المستمر',
      desc: isEn
        ? 'Real-time shipment tracking, direct customs clearance assistance, and seamless port-to-warehouse handoff.'
        : 'تتبع لحظي للشحنة ودعم التخليص الجمركي وتنسيق تسليم البضائع حتى مستودع العميل.',
    },
  ];

  const capabilities = isEn
    ? [
        'Full Container Load (FCL 20ft & 40ft High Cube) shipping worldwide',
        'Less than Container Load (LCL) consolidation for flexible trial orders',
        'Air freight logistics for urgent, high-value essential oils and herbs',
        'Official Phytosanitary, Fumigation, and Lab Analysis certification',
        'Custom private-label packaging and barcode labeling solutions',
        'Strict compliance with USDA, EU Organic, and FDA import mandates',
      ]
    : [
        'شحن حاويات كاملة (FCL 20ft & 40ft HQ) لجميع موانئ العالم',
        'شحن حاويات جزئية (LCL) للطلبات التجريبية والكميات المتوسطة',
        'شحن جوي سريع للشحنات العاجلة والزيوت النباتية عالية القيمة',
        'شهادات فحص معملي وصحة نباتية وتبخير معتمدة دولياً',
        'تعبئة بعلامات تجارية خاصة وحلول الباركود والتغليف المخصص',
        'التزام تام بمعايير الزراعة العضوية الأوروبية وهيئة الغذاء والدواء الأمريكية',
      ];

  return (
    <Layout title={isEn ? 'Export & Logistics - Kingdom of Spices & Herbs' : 'التصدير والخدمات اللوجستية - مملكة التوابل والأعشاب'}>
      {/* ── BREADCRUMB ── */}
      <Breadcrumb
        title={isEn ? 'Export & Logistics' : 'التصدير والخدمات اللوجستية'}
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: isEn ? 'Export' : 'التصدير' },
        ]}
      />

      {/* ── EXPORT PROCESS (Gardenic 6-box grid with stroke numbers) ── */}
      <section className="py-20 md:py-28 bg-[#FBFAF6] dark:bg-[#121c14] transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#1F9D2F] font-bold text-sm tracking-wider uppercase mb-2 inline-block">
              {isEn ? 'How It Works' : 'كيف نعمل'}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#1B1B1B] dark:text-white leading-tight">
              {isEn ? (
                <>
                  Our Seamless Global <br /> Export & Logistics Process
                </>
              ) : (
                <>
                  خطوات التصدير والشحن الدولي <br /> من مزارعنا إلى مستودعك
                </>
              )}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white dark:bg-[#1a291d] p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 border border-neutral-100 dark:border-neutral-800 relative group overflow-hidden"
              >
                {/* Top row: Icon and stroke number */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-16 h-16 bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center text-2xl group-hover:bg-[#1F9D2F] group-hover:text-white transition-colors duration-300">
                    <step.icon />
                  </div>
                  <span className="stroke-num text-5xl font-extrabold select-none">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#1B1B1B] dark:text-white mb-4 group-hover:text-[#1F9D2F] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {step.desc}
                </p>

                <div className="mt-8 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                  <span className="inline-flex items-center text-xs font-bold text-[#1F9D2F] uppercase tracking-wider group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform">
                    {isEn ? 'Certified Standard' : 'معيار معتمد'} →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES & LAB BANNER ── */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#152317] border-t border-neutral-200/60 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Image with badge */}
            <div className="relative">
              <div className="relative overflow-hidden shadow-2xl">
                <img
                  src="/assets/images/about-herbs.jpg"
                  alt="Export logistics"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating Counter Badge */}
              <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 bg-[#1F9D2F] text-white p-6 shadow-2xl hidden sm:flex items-center gap-4">
                <div className="text-4xl font-extrabold font-['Nunito']">50+</div>
                <div className="text-xs uppercase font-bold tracking-wider leading-tight">
                  {isEn ? <>Worldwide Ports <br /> Regularly Served</> : <>ميناء عالمي <br /> نشحن إليه دورياً</>}
                </div>
              </div>
            </div>

            {/* Right: Capabilities list */}
            <div>
              <span className="text-[#1F9D2F] font-bold text-sm tracking-wider uppercase mb-2 inline-block">
                {isEn ? 'Export Capabilities' : 'قدرات التصدير'}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B1B1B] dark:text-white mb-6 leading-tight">
                {isEn ? (
                  <>Reliable Global Supply Chain & Bulk Packaging</>
                ) : (
                  <>سلسلة توريد عالمية وتعبئة مخصصة للتصدير</>
                )}
              </h2>
              <p className="text-base text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed">
                {isEn
                  ? 'We maintain full cold-chain integrity and rigorous pest control protocols from cultivation to container sealing, ensuring your herbs and spices reach your destination in pristine condition.'
                  : 'نحافظ على سلامة سلسلة التوريد وبروتوكولات مكافحة الآفات الصارمة من الحصاد حتى إغلاق الحاوية، مما يضمن وصول الأعشاب والتوابل بجودة طازجة ممتازة.'}
              </p>

              <div className="space-y-4 mb-8">
                {capabilities.map((cap, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#1F9D2F]/15 text-[#1F9D2F] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </span>
                    <span className="text-sm md:text-base font-semibold text-[#1B1B1B] dark:text-neutral-200">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <Link href="/contact" className="gardenic-btn">
                  <span>{isEn ? 'Request Export Quotation' : 'طلب عرض سعر تصدير'}</span>
                  <span className="gardenic-btn-icon">
                    <FiArrowRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPORT DESTINATIONS (If Available) ── */}
      {exportCountries && exportCountries.length > 0 && (
        <section className="py-20 bg-[#FBFAF6] dark:bg-[#121c14] border-t border-neutral-200/60 dark:border-neutral-800">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[#1F9D2F] font-bold text-sm tracking-wider uppercase mb-2 inline-block">
              {isEn ? 'International Reach' : 'الوجهات الدولية'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B1B1B] dark:text-white mb-12">
              {isEn ? 'Countries We Regularly Export To' : 'الدول التي نصدر إليها بانتظام'}
            </h2>

            <div className="flex flex-wrap justify-center gap-6">
              {exportCountries.map((c: any) => (
                <div
                  key={c._id || c.id}
                  className="bg-white dark:bg-[#1a291d] px-6 py-4 shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center gap-3"
                >
                  {c.flag && (
                    <img
                      src={getAssetUrl(c.flag)}
                      alt={c.name_en || c.name}
                      className="w-7 h-5 object-cover rounded shadow-sm"
                    />
                  )}
                  <span className="text-sm font-bold text-[#1B1B1B] dark:text-white">
                    {isEn ? (c.name_en || c.name) : (c.name_ar || c.name)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}