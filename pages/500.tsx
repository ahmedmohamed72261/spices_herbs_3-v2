import React from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { FiAlertTriangle, FiArrowRight } from 'react-icons/fi';

export default function Custom500() {
  const { language } = useAppStore();
  const isEn = language === 'en';

  return (
    <Layout title={isEn ? '500 - Server Error' : '500 - خطأ في الخادم'}>
      <Breadcrumb
        title="500"
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: '500' },
        ]}
      />
      <div className="py-28 bg-[#FBFAF6] dark:bg-[#09130b] flex flex-col items-center justify-center text-center px-4">
        <span className="stroke-num text-8xl md:text-9xl font-black mb-4 select-none">
          500
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1B1B1B] dark:text-white mb-4">
          {isEn ? 'Internal Server Error' : 'حدث خطأ في الخادم'}
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-300 max-w-md mb-8">
          {isEn
            ? 'We are experiencing a temporary issue. Please try refreshing or return to the homepage.'
            : 'نحن نواجه مشكلة تقنية مؤقتة. يرجى إعادة المحاولة أو العودة للصفحة الرئيسية.'}
        </p>
        <Link href="/" className="gardenic-btn">
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
          <span className="gardenic-btn-icon">
            <FiArrowRight />
          </span>
        </Link>
      </div>
    </Layout>
  );
}
