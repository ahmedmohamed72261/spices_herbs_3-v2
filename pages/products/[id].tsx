import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import ProductCard from '@/components/ProductCard';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import api, { getAssetUrl } from '@/lib/api';
import {
  FiArrowLeft,
  FiCheck,
  FiMapPin,
  FiLayers,
  FiDroplet,
  FiAward,
  FiCloud,
  FiArchive,
  FiClock,
  FiSend,
  FiShare2,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { GetStaticProps, GetStaticPaths } from 'next';

interface Product {
  id: number | string;
  name_en: string;
  name_ar: string;
  short_description_en?: string;
  short_description_ar?: string;
  description_en?: string;
  description_ar?: string;
  image: string | null;
  images?: string[] | null;
  category?: {
    id?: number | string;
    name_en?: string;
    name_ar?: string;
    name?: string;
  };
  price?: number | string;
  sku?: string;
  stock?: number;
  is_featured?: boolean;
  origin?: string;
  form?: string;
  color?: string;
  purity?: string;
  moisture?: string;
  packaging?: string;
  shelf_life?: string;
  certifications?: string[];
  export_availability?: string;
}

interface ProductDetailsProps {
  product: Product | null;
  suggestedProducts: Product[];
}

const specIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  origin: FiMapPin,
  form: FiLayers,
  color: FiDroplet,
  purity: FiAward,
  moisture: FiCloud,
  packaging: FiArchive,
  shelf_life: FiClock,
  export_availability: FiSend,
};

const ProductDetails = ({ product, suggestedProducts }: ProductDetailsProps) => {
  const router = useRouter();
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const [selectedImage, setSelectedImage] = useState<string | null>(product?.image || null);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (typeof window !== 'undefined') {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      }
    } catch { }
  };

  const specFields = [
    { label: isEn ? 'Origin' : 'بلد المنشأ', key: 'origin' },
    { label: isEn ? 'Form' : 'الشكل', key: 'form' },
    { label: isEn ? 'Color' : 'اللون', key: 'color' },
    { label: isEn ? 'Purity' : 'النقاء', key: 'purity' },
    { label: isEn ? 'Moisture' : 'الرطوبة', key: 'moisture' },
    { label: isEn ? 'Packaging' : 'التغليف', key: 'packaging' },
    { label: isEn ? 'Shelf Life' : 'مدة الصلاحية', key: 'shelf_life' },
    { label: isEn ? 'Export Availability' : 'التوفر للتصدير', key: 'export_availability' },
  ];

  if (!product) {
    return (
      <Layout title={t.products.title}>
        <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F6F4EC] dark:bg-[#07100A] px-6">
          <div className="w-16 h-16 rounded-full bg-[#11693A]/10 text-[#11693A] dark:text-[#34d399] flex items-center justify-center mb-6">
            <FiArchive className="w-7 h-7" />
          </div>
          <p className="font-['Outfit'] text-2xl font-bold text-neutral-900 dark:text-white mb-8">{t.common.noData}</p>
          <button
            onClick={() => router.push('/products')}
            className="modern-pill-btn"
          >
            <FiArrowLeft className="w-4 h-4 mr-2" />
            <span>{isEn ? "Back to Products" : "العودة للمنتجات"}</span>
          </button>
        </div>
      </Layout>
    );
  }

  const productName = isEn ? product.name_en : product.name_ar;
  const productDesc = isEn
    ? product.description_en || product.short_description_en
    : product.description_ar || product.short_description_ar;
  const categoryName = (isEn
    ? product.category?.name_en || (product.category as any)?.name
    : product.category?.name_ar || (product.category as any)?.name) || (isEn ? "Botanical" : "نباتي");

  return (
    <Layout title={`${productName} - Falcon Herbs`}>

      {/* ── Modern Breadcrumb Area ── */}
      <Breadcrumb
        title={productName}
        currentPage={productName}
        parentPage={{ label: isEn ? "Products" : "المنتجات", href: "/products" }}
      />

      {/* ── Product Details Section ── */}
      <section className="py-20 lg:py-28 bg-[#F6F4EC] dark:bg-[#07100A]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">

            {/* Left Image Section */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-[#0F1C14] border border-neutral-200 dark:border-white/5 relative">
                <img
                  src={selectedImage ? getAssetUrl(selectedImage) : '/assets/images/about-herbs.jpg'}
                  alt={productName}
                  className="w-full h-[420px] sm:h-[520px] object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/about-herbs.jpg';
                  }}
                />
              </div>

              {/* Gallery Thumbnails */}
              {product.images && product.images.length > 0 && (
                <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
                  <button
                    onClick={() => setSelectedImage(product.image)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === product.image ? 'border-[#11693A] scale-105' : 'border-transparent opacity-70'
                      }`}
                  >
                    <img src={getAssetUrl(product.image || '')} alt="Main" className="w-full h-full object-cover" />
                  </button>
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-[#11693A] scale-105' : 'border-transparent opacity-70'
                        }`}
                    >
                      <img src={getAssetUrl(img)} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Information Section */}
            <div className="lg:col-span-6">
              <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0F1C14] shadow-xl border border-neutral-100 dark:border-white/5">

                {/* Category Pill */}
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#11693A]/15 text-[#11693A] text-xs font-bold uppercase tracking-widest mb-4 font-['Plus_Jakarta_Sans']">
                  {categoryName}
                </span>

                {/* Product Title */}
                <h1 className="font-['Outfit'] text-[34px] sm:text-[46px] font-extrabold text-neutral-900 dark:text-white leading-tight mb-6">
                  {productName}
                </h1>

                {/* Description */}
                <p className="text-neutral-600 dark:text-neutral-300 text-[16px] sm:text-[17px] leading-relaxed mb-8 font-['Plus_Jakarta_Sans']">
                  {productDesc}
                </p>

                {/* Meta list */}
                <div className="space-y-3 py-6 border-y border-neutral-100 dark:border-white/10 text-sm sm:text-base mb-8 font-['Plus_Jakarta_Sans']">
                  <p>
                    <strong className="text-neutral-900 dark:text-white">{isEn ? "Category:" : "التصنيف:"}</strong>{' '}
                    <span className="text-[#11693A] font-semibold">{categoryName}</span>
                  </p>
                  <p>
                    <strong className="text-neutral-900 dark:text-white">{isEn ? "Supply Grade:" : "درجة التوريد:"}</strong>{' '}
                    <span className="text-neutral-600 dark:text-neutral-400">{isEn ? "100% Organic Wholesale Export" : "تصدير بالجملة عضوي 100%"}</span>
                  </p>
                </div>

                {/* Actions: Modern Pill Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/201021500622?text=Hello,%20I%20am%20interested%20in%20ordering%20${encodeURIComponent(productName)}%20from%20Falcon%20Herbs.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-['Plus_Jakarta_Sans'] font-bold rounded-full shadow-[0_8px_20px_-6px_rgba(37,211,102,0.5)] transition-all hover:-translate-y-0.5 text-sm"
                  >
                    <FaWhatsapp className="text-lg" />
                    <span>{isEn ? "Order via WhatsApp" : "اطلب عبر واتساب"}</span>
                  </a>

                  <button
                    onClick={handleShare}
                    className="modern-pill-btn-white"
                  >
                    <FiShare2 className="text-base" />
                    <span>{isEn ? "Share Link" : "مشاركة الرابط"}</span>
                  </button>

                  {copied && (
                    <span className="text-[#11693A] font-bold text-xs sm:text-sm block w-full mt-2 font-['Plus_Jakarta_Sans']">
                      {isEn ? "✓ Product link copied to clipboard!" : "✓ تم نسخ رابط المنتج إلى الحافظة!"}
                    </span>
                  )}
                </div>

              </div>
            </div>

          </div>

          {/* Specifications Table */}
          <div className="rounded-3xl bg-white dark:bg-[#0F1C14] p-8 sm:p-12 shadow-xl border border-neutral-100 dark:border-white/5 mb-24">
            <h2 className="font-['Outfit'] text-[26px] sm:text-[30px] font-bold text-neutral-900 dark:text-white mb-8 border-b border-neutral-100 dark:border-white/10 pb-4">
              {isEn ? "Technical Specifications" : "المواصفات الفنية للتصدير"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {specFields.map((field) => {
                const value = (product as any)[field.key];
                if (!value) return null;
                const Icon = specIcons[field.key] || FiCheck;
                return (
                  <div key={field.key} className="flex items-center justify-between p-4.5 rounded-2xl bg-[#F6F4EC] dark:bg-[#07100A] border border-neutral-100 dark:border-white/5 font-['Plus_Jakarta_Sans']">
                    <span className="flex items-center gap-2.5 font-bold text-neutral-900 dark:text-white text-sm">
                      <Icon className="text-[#11693A] text-base" />
                      {field.label}
                    </span>
                    <span className="text-neutral-600 dark:text-neutral-300 font-medium text-sm">
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Products */}
          {suggestedProducts.length > 0 && (
            <div>
              <div className="text-center max-w-xl mx-auto mb-14">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11693A]/10 text-[#11693A] font-bold text-xs uppercase tracking-widest mb-3">
                  <span>{isEn ? "Explore More" : "منتجات أخرى"}</span>
                </span>
                <h2 className="font-['Outfit'] text-[32px] sm:text-[42px] font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  {isEn ? "Related Botanical Products" : "منتجات نباتية ذات صلة"}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {suggestedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    id={p.id}
                    name={isEn ? p.name_en : p.name_ar}
                    category={
                      (isEn
                        ? p.category?.name_en || p.category?.name
                        : p.category?.name_ar || p.category?.name) || (isEn ? "Botanical" : "نباتي")
                    }
                    description={
                      isEn
                        ? p.short_description_en || p.description_en
                        : p.short_description_ar || p.description_ar
                    }
                    image={p.image}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id as string;
  try {
    const res = await api.get(`/products/${id}`);
    const product = res.data?.data || res.data || null;

    let suggestedProducts: Product[] = [];
    try {
      const suggestRes = await api.get('/products');
      const all = suggestRes.data?.data || suggestRes.data || [];
      if (Array.isArray(all)) {
        suggestedProducts = all.filter((p: any) => p._id !== id && p.id !== id).slice(0, 3);
      }
    } catch { }

    return {
      props: {
        product: product ? { ...product, id: product.id ?? product._id } : null,
        suggestedProducts: suggestedProducts.map((p: any) => ({ ...p, id: p.id ?? p._id })),
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      props: {
        product: null,
        suggestedProducts: [],
      },
      revalidate: 60,
    };
  }
};

export default ProductDetails;
