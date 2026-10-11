import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { getAssetUrl } from '@/lib/api';
import { FiDownload, FiFileText, FiRefreshCw, FiArrowRight } from 'react-icons/fi';
import { useApi, Catalog } from '@/hooks/useApi';

const defaultCatalogs: Catalog[] = [
  {
    id: '1',
    title_en: 'Premium Herbs & Spices Catalog',
    title_ar: 'كتالوج الأعشاب والتوابل الفاخرة',
    description_en: 'Comprehensive specifications, harvesting calendars, essential oil profiles, and export packaging options.',
    description_ar: 'مواصفات شاملة ومواعيد الحصاد ونسب الزيوت وخيارات التعبئة والتغليف للتصدير.',
    image: '/assets/images/feature-herbs1.jpg',
    file: '/assets/catalog-herbs.pdf',
    version: '2025.1',
  },
  {
    id: '2',
    title_en: 'Organic Seeds & Legumes Guide',
    title_ar: 'دليل البذور والبقوليات العضوية',
    description_en: 'Detailed technical data sheets for sesame, cumin, fennel, coriander, and caraway seeds with purity standards.',
    description_ar: 'بيانات فنية مفصلة لبذور السمسم والكمون والشمر والكزبرة والكراوية مع معايير النقاوة.',
    image: '/assets/images/feature-herbs2.jpg',
    file: '/assets/catalog-seeds.pdf',
    version: '2025.1',
  },
  {
    id: '3',
    title_en: 'Quality Standards & Certifications',
    title_ar: 'معايير الجودة وشهادات الاعتماد',
    description_en: 'Our ISO 22000, USDA Organic, FDA registration, and international lab test protocols portfolio.',
    description_ar: 'ملف شهادات الآيزو 22000 والاعتماد العضوي وتسجيل هيئة الغذاء والدواء وبروتوكولات الفحص.',
    image: '/assets/images/feature-herbs3.jpg',
    file: '/assets/catalog-quality.pdf',
    version: '2025.1',
  },
];

export default function CatalogPage() {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const { catalogs: apiCatalogs, loading: apiLoading, errors, fetchCatalogs } = useApi();
  const loading = apiLoading.catalogs;
  const error = errors.catalogs;

  useEffect(() => {
    fetchCatalogs();
  }, [fetchCatalogs]);

  const displayedCatalogs =
    apiCatalogs && apiCatalogs.length > 0 ? apiCatalogs : defaultCatalogs;

  return (
    <Layout title={isEn ? 'Product Catalog - Kingdom of Spices & Herbs' : 'كتالوج المنتجات - مملكة التوابل والأعشاب'}>
      {/* ── BREADCRUMB ── */}
      <Breadcrumb
        title={isEn ? 'Product Catalog' : 'كتالوج المنتجات'}
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: isEn ? 'Catalog' : 'الكتالوج' },
        ]}
      />

      {/* ── CATALOG SECTION ── */}
      <section className="py-20 md:py-28 bg-[#FBFAF6] dark:bg-[#121c14] transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#1F9D2F] font-bold text-sm tracking-wider uppercase mb-2 inline-block">
              {isEn ? 'Technical Specifications' : 'المواصفات الفنية'}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#1B1B1B] dark:text-white leading-tight">
              {isEn ? (
                <>
                  Download Our Official <br /> Product Catalogs
                </>
              ) : (
                <>
                  تحميل الكتالوجات الرسمية <br /> لمواصفات المنتجات والتصدير
                </>
              )}
            </h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white dark:bg-[#1a291d] h-[450px] animate-pulse border border-neutral-100" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedCatalogs.map((catalog, index) => {
                const title = isEn ? catalog.title_en : catalog.title_ar;
                const desc = isEn ? catalog.description_en : catalog.description_ar;
                const defaultImg = (defaultCatalogs[index % 3].image as string) || '/assets/images/feature-herbs1.jpg';
                const imgUrl = (catalog.image
                  ? (catalog.image.startsWith('/') ? catalog.image : getAssetUrl(catalog.image))
                  : defaultImg) || defaultImg;

                return (
                  <div
                    key={catalog.id || index}
                    className="bg-white dark:bg-[#1a291d] shadow-sm hover:shadow-2xl transition-all duration-500 border border-neutral-100 dark:border-neutral-800 flex flex-col group overflow-hidden"
                  >
                    {/* Catalog Image */}
                    <div className="h-64 relative overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                      <img
                        src={imgUrl}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = defaultImg;
                        }}
                      />
                      <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-[#1F9D2F] text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {catalog.version ? `v${catalog.version}` : 'PDF'}
                      </div>
                    </div>

                    {/* Catalog Info */}
                    <div className="p-8 flex flex-col flex-1">
                      <h3 className="text-2xl font-bold text-[#1B1B1B] dark:text-white mb-3 group-hover:text-[#1F9D2F] transition-colors">
                        {title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 flex-1">
                        {desc}
                      </p>

                      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                        {catalog.file ? (
                          <a
                            href={catalog.file.startsWith('/') ? catalog.file : getAssetUrl(catalog.file)}
                            download
                            className="gardenic-btn w-full justify-center"
                          >
                            <span>{isEn ? 'Download Catalog' : 'تحميل الكتالوج'}</span>
                            <span className="gardenic-btn-icon">
                              <FiDownload />
                            </span>
                          </a>
                        ) : (
                          <a
                            href="/assets/images/about-herbs.jpg"
                            download
                            className="gardenic-btn w-full justify-center"
                          >
                            <span>{isEn ? 'Download PDF' : 'تحميل PDF'}</span>
                            <span className="gardenic-btn-icon">
                              <FiDownload />
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}