import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import api from '@/lib/api';
import { FiMapPin, FiMail, FiPhone, FiClock, FiArrowRight, FiCheck, FiSend } from 'react-icons/fi';

interface ContactInfoData {
  address?: string;
  email?: string;
  phone?: string;
  workingHours?: string;
}

export default function ContactPage() {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const [contactInfo, setContactInfo] = useState<ContactInfoData>({
    address: '1250 Industrial Park Drive, Portland, OR 97230',
    email: 'info@kingdomspicesherbs.com',
    phone: '+1 (503) 555-7890',
    workingHours: 'Mon - Fri (8:00am - 6:00pm)',
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Fetch contact details from API if available
  useEffect(() => {
    async function fetchContactDetails() {
      try {
        const res = await api.get('/contact');
        if (res.data?.success && Array.isArray(res.data.data)) {
          const items = res.data.data;
          const addr = items.find((i: any) => i.type === 'address');
          const em = items.find((i: any) => i.type === 'email');
          const ph = items.find((i: any) => i.type === 'phone');
          setContactInfo((prev) => ({
            ...prev,
            address: addr ? addr.value : prev.address,
            email: em ? em.value : prev.email,
            phone: ph ? ph.value : prev.phone,
          }));
        }
      } catch (err) {
        // Fallback default info is already loaded
      }
    }
    fetchContactDetails();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/messages', {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (err) {
      // In case of demo without backend, gracefully inform user
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title={isEn ? 'Contact Us - Kingdom of Spices & Herbs' : 'تواصل معنا - مملكة التوابل والأعشاب'}>
      {/* ── BREADCRUMB ── */}
      <Breadcrumb
        title={isEn ? 'Contact' : 'تواصل معنا'}
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: isEn ? 'Contact US' : 'تواصل معنا' },
        ]}
      />

      {/* ── CONTACT SECTION ── */}
      <section className="py-20 md:py-28 bg-[#FBFAF6] dark:bg-[#0c140e] transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Title */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>📩</span>
              <span>{isEn ? 'Direct Communication' : 'تواصل مباشر'}</span>
            </span>
            <h1 className="font-['Outfit'] text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white">
              {isEn ? 'Get a Free Consultation & Quote' : 'احصل على استشارة وعرض أسعار مجاناً'}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Contact Info Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white dark:bg-[#142316] p-8 md:p-10 shadow-xl border border-neutral-100 dark:border-white/5">
                <h4 className="font-['Outfit'] text-2xl font-bold text-[#1F9D2F] mb-8">
                  {isEn ? 'Contact Information' : 'معلومات التواصل'}
                </h4>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <FiMapPin className="text-xl" />
                    </div>
                    <div>
                      <h5 className="font-['Outfit'] text-base font-bold text-neutral-900 dark:text-white mb-1">
                        {isEn ? 'Headquarters & Factory' : 'المقر والمصنع'}
                      </h5>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                        {contactInfo.address}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <FiMail className="text-xl" />
                    </div>
                    <div>
                      <h5 className="font-['Outfit'] text-base font-bold text-neutral-900 dark:text-white mb-1">
                        {isEn ? 'Email Inquiries' : 'البريد الإلكتروني'}
                      </h5>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 font-['Plus_Jakarta_Sans']">
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="hover:text-[#1F9D2F] transition-colors"
                        >
                          {contactInfo.email}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <FiPhone className="text-xl" />
                    </div>
                    <div>
                      <h5 className="font-['Outfit'] text-base font-bold text-neutral-900 dark:text-white mb-1">
                        {isEn ? 'Direct Line & WhatsApp' : 'الهاتف والواتساب'}
                      </h5>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 font-['Plus_Jakarta_Sans']">
                        <a
                          href={`tel:${contactInfo.phone}`}
                          className="hover:text-[#1F9D2F] transition-colors"
                        >
                          {contactInfo.phone}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1F9D2F]/10 text-[#1F9D2F] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <FiClock className="text-xl" />
                    </div>
                    <div>
                      <h5 className="font-['Outfit'] text-base font-bold text-neutral-900 dark:text-white mb-1">
                        {isEn ? 'Working Hours' : 'ساعات العمل'}
                      </h5>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 font-['Plus_Jakarta_Sans']">
                        {contactInfo.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Make an Appointment Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white dark:bg-[#142316] p-8 md:p-12 shadow-xl border border-neutral-100 dark:border-white/5">
                <p className="font-['Outfit'] text-2xl font-bold text-neutral-900 dark:text-white mb-8">
                  {isEn ? 'Make an Appointment or Inquiry' : 'احجز موعداً أو راسلنا'}
                </p>

                {submitted ? (
                  <div className="bg-[#1F9D2F]/10 border border-[#1F9D2F] text-[#1F9D2F] p-8 rounded-2xl text-center">
                    <div className="w-14 h-14 bg-[#1F9D2F] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <FiCheck className="text-3xl" />
                    </div>
                    <h5 className="font-['Outfit'] font-bold text-xl mb-2 text-neutral-900 dark:text-white">
                      {isEn ? 'Thank You!' : 'شكراً لتواصلك معنا!'}
                    </h5>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 font-['Plus_Jakarta_Sans'] mb-6">
                      {isEn
                        ? 'Your message has been received. Our export team will respond within 24 hours.'
                        : 'تم استلام رسالتك بنجاح. سيتواصل معك فريق التصدير خلال 24 ساعة.'}
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold uppercase tracking-wider text-[#1F9D2F] underline"
                    >
                      {isEn ? 'Send Another Message' : 'إرسال رسالة أخرى'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          placeholder={isEn ? 'First Name' : 'الاسم الأول'}
                          className="w-full h-[52px] px-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-black/20 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#1F9D2F] transition-all font-['Plus_Jakarta_Sans'] text-sm"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          placeholder={isEn ? 'Last Name' : 'اسم العائلة'}
                          className="w-full h-[52px] px-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-black/20 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#1F9D2F] transition-all font-['Plus_Jakarta_Sans'] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={isEn ? 'Your Email' : 'البريد الإلكتروني'}
                          className="w-full h-[52px] px-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-black/20 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#1F9D2F] transition-all font-['Plus_Jakarta_Sans'] text-sm"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder={isEn ? 'Your Phone (with country code)' : 'رقم الهاتف (مع كود الدولة)'}
                          className="w-full h-[52px] px-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-black/20 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#1F9D2F] transition-all font-['Plus_Jakarta_Sans'] text-sm"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={isEn ? 'Your Message & Specifications Request...' : 'رسالتك أو مواصفات الشحنة المطلوبة...'}
                        className="w-full p-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-black/20 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#1F9D2F] transition-all font-['Plus_Jakarta_Sans'] text-sm resize-none"
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="modern-pill-btn w-full sm:w-auto justify-center"
                      >
                        <span>{submitting ? (isEn ? 'Sending Message...' : 'جاري الإرسال...') : (isEn ? 'Send Message Now' : 'إرسال الرسالة الآن')}</span>
                        <FiArrowRight className="text-base" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GOOGLE MAP SECTION (Modern Rounded) ── */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-white/10 relative">
          <iframe
            id="gmap_canvas"
            title="Location Map"
            className="w-full h-full border-0 filter dark:contrast-125 dark:brightness-90"
            src="https://maps.google.com/maps?q=Portland%2C%20OR%2097230&t=&z=12&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>
    </Layout>
  );
}