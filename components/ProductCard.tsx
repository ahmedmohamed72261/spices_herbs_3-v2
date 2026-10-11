import { FC } from 'react';
import Link from 'next/link';
import { getAssetUrl } from '@/lib/api';
import { useAppStore } from '@/store';
import { FiArrowRight, FiEye } from 'react-icons/fi';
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
    <div className="group relative w-full h-full pb-8">
      <div className="relative overflow-hidden rounded-3xl shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1.5 bg-white dark:bg-[#121e15] border border-neutral-100 dark:border-white/5">
        
        {/* Thumbnail Section */}
        <div className="relative h-[330px] sm:h-[370px] w-full overflow-hidden bg-neutral-100 dark:bg-black/30">
          <img
            src={imageSrc}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/images/about-herbs.jpg';
            }}
          />

          {/* Floating Category Badge */}
          <div className="absolute top-4 left-4 z-20">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold text-white bg-black/45 backdrop-blur-md border border-white/20 font-['Plus_Jakarta_Sans'] shadow-sm">
              {category}
            </span>
          </div>

          {/* Floating WhatsApp Quick Action */}
          <div className="absolute top-4 right-4 z-20">
            <a
              href={`https://wa.me/201021500622?text=${encodeURIComponent(
                `Hello, I would like to inquire about ${name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Inquire via WhatsApp"
              className="w-9 h-9 rounded-full bg-white/80 hover:bg-[#25D366] text-[#25D366] hover:text-white backdrop-blur-md flex items-center justify-center text-sm shadow-md transition-all hover:scale-110"
            >
              <FaWhatsapp />
            </a>
          </div>

          {/* Green hover gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#023307]/80 via-[#1F9D2F]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
            {/* Centered modern Eye / Detail icon button */}
            <Link
              href={`/products/${id}`}
              className="w-14 h-14 rounded-2xl bg-white/90 hover:bg-white text-[#1F9D2F] flex items-center justify-center shadow-2xl transition-all duration-300 transform scale-75 group-hover:scale-100 hover:rotate-6"
              title={name}
            >
              <FiEye className="text-2xl" />
            </Link>
          </div>

          {/* Featured badge */}
          {isFeatured && (
            <span className="absolute bottom-16 left-4 z-20 text-[10px] px-3 py-1 rounded-full bg-[#1F9D2F] text-white uppercase font-bold tracking-widest shadow-md">
              {isEn ? 'Featured' : 'مميز'}
            </span>
          )}
        </div>

        {/* Floating Content Box with Glassmorphism */}
        <div className="relative -mt-14 mx-4 p-5 rounded-2xl bg-white/95 dark:bg-[#152317]/95 backdrop-blur-xl shadow-xl border border-neutral-100 dark:border-white/10 transition-all duration-500 group-hover:border-[#1F9D2F]/40 z-20">
          <h3 className="font-['Outfit'] text-[20px] font-bold text-neutral-900 dark:text-white mb-1.5 line-clamp-1 transition-colors group-hover:text-[#1F9D2F]">
            <Link href={`/products/${id}`}>
              {name}
            </Link>
          </h3>
          <p className="font-['Plus_Jakarta_Sans'] text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mb-3">
            {description ? description : `${category} • 100% Organic Egyptian Export Grade`}
          </p>

          <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <Link
              href={`/products/${id}`}
              className="text-xs font-bold text-[#1F9D2F] hover:text-[#15803d] flex items-center gap-1.5 uppercase tracking-wider group/link"
            >
              <span>{isEn ? 'View Product' : 'عرض التفاصيل'}</span>
              <FiArrowRight className="text-xs group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1 transition-transform" />
            </Link>
            <span className="w-2 h-2 rounded-full bg-[#1F9D2F] opacity-75" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;