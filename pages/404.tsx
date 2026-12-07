import React from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { FiHome, FiArrowRight } from 'react-icons/fi';

export default function Custom404() {
  const { language } = useAppStore();
  const isEn = language === 'en';

  return (
    <Layout title={isEn ? '404 - Page Not Found' : '404 - الصفحة غير موجودة'}>
      <Breadcrumb
        title="404"
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: '404' },
        ]}
      />
      <div className="py-28 bg-[#FBFAF6] dark:bg-[#09130b] flex flex-col items-center justify-center text-center px-4">
        <span className="stroke-num text-8xl md:text-9xl font-black mb-4 select-none">
          404
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1B1B1B] dark:text-white mb-4">
          {isEn ? 'Oops! Page Not Found' : 'عذراً! الصفحة غير موجودة'}
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-300 max-w-md mb-8">
          {isEn
            ? 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.'
            : 'الصفحة التي تبحث عنها ربما تم حذفها أو تغيير اسمها أو أنها غير متاحة حالياً.'}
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
