import { FC } from 'react';
import Link from 'next/link';
import { getAssetUrl } from '@/lib/api';
import { useAppStore } from '@/store';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

interface ProductCardProps {
  id: number | string;
  name: string;
  category: string;
  description?: string;
  image?: string | null;
  isFeatured?: boolean;
}

const ProductCard: FC<ProductCardProps> = ({
  id,
  name,
  category,
  description,
  image,
  isFeatured = false,
}) => {
  const { language } = useAppStore();
  const isEn = language === 'en';

  const imageSrc = image ? getAssetUrl(image) : '/assets/images/about-herbs.jpg';

  return (
    <div className="group relative flex flex-col h-full rounded-3xl overflow-hidden bg-white dark:bg-[#132216] border border-[#1F9D2F]/15 dark:border-white/10 shadow-[0_8px_30px_rgba(31,157,47,0.06)] hover:shadow-[0_22px_48px_rgba(31,157,47,0.16)] dark:hover:shadow-[0_22px_48px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500">
      {/* Specimen Photography Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2f5ee] dark:bg-black/40">
        <img
          src={imageSrc}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/images/about-herbs.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08240c]/70 via-transparent to-black/15 opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Category Pill & Featured Badge */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase text-white bg-[#1F9D2F]/90 backdrop-blur-md border border-white/20">
            {category}
          </span>
          {isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#f5ba41] text-[#111e10] shadow-sm">
              {isEn ? 'Featured' : 'مميز'}
            </span>
          )}
        </div>

        {/* Bottom Origin & Quick WhatsApp */}
        <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white tracking-wide">
            <FiCheckCircle className="w-3.5 h-3.5 text-[#f5ba41]" />
            {isEn ? 'Egypt Export Grade' : 'درجة تصدير مصرية'}
          </span>

          <a
            href={`https://wa.me/201021500622?text=${encodeURIComponent(
              `Hello Falcon Herbs, I would like to inquire about ${name}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Inquire via WhatsApp"
            className="w-8 h-8 rounded-full bg-white/95 hover:bg-[#1F9D2F] text-[#1F9D2F] hover:text-white flex items-center justify-center text-sm shadow-md transition-all hover:scale-110"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* Specimen Card Body */}
      <div className="flex flex-col flex-grow p-6">
        <h3 className="font-['Outfit'] text-xl font-extrabold text-[#111e10] dark:text-white mb-2 line-clamp-1 group-hover:text-[#1F9D2F] dark:group-hover:text-[#4ade80] transition-colors">
          <Link href={`/products/${id}`}>{name}</Link>
        </h3>
        <p className="font-['Plus_Jakarta_Sans'] text-xs sm:text-sm text-[#526256] dark:text-neutral-400 line-clamp-2 mb-5 leading-relaxed flex-grow">
          {description
            ? description
            : `${category} • ${isEn ? 'ISO 22000 & Organic Certified Harvest' : 'محصول عضوي معتمد بشهادات دولية'}`}
        </p>

        <div className="pt-4 border-t border-[#1F9D2F]/15 dark:border-white/10 flex items-center justify-between">
          <Link
            href={`/products/${id}`}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1F9D2F] dark:text-[#4ade80] uppercase tracking-wider group/link"
          >
            <span>{isEn ? 'View Specifications' : 'مواصفات المنتج'}</span>
            <FiArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </Link>
          <span className="px-2.5 py-0.5 rounded-full bg-[#f5ba41]/20 text-[#b87d14] dark:text-[#f5ba41] text-[10px] font-extrabold">
            {isEn ? 'FCL / LCL' : 'حاويات'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
