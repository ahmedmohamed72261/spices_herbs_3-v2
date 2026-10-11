import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import Breadcrumb from '@/components/Breadcrumb';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { useApi } from '@/hooks/useApi';
import { getAssetUrl } from '@/lib/api';
import { FiMail, FiPhone, FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';

interface TeamMemberItem {
  id?: string;
  _id?: string;
  name: string;
  position: string;
  image?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
}

const defaultTeamMembers: TeamMemberItem[] = [
  {
    name: 'Ruth Kelly',
    position: 'Operation Manager',
    image: '/assets/images/team-thumb1.jpg',
    email: 'ruth@kingdomspicesherbs.com',
    phone: '+1 (503) 555-7890',
    whatsapp: '+15035557890',
  },
  {
    name: 'Belal Mohamed',
    position: 'Founder & CEO',
    image: '/assets/images/team-thumb2.jpg',
    email: 'info@kingdomspicesherbs.com',
    phone: '+20 102 150 0622',
    whatsapp: '+201021500622',
  },
  {
    name: 'BM Taleb',
    position: 'Operation Manager',
    image: '/assets/images/team-thumb3.jpg',
    email: 'taleb@kingdomspicesherbs.com',
    phone: '+1 (503) 555-7891',
    whatsapp: '+15035557891',
  },
];

const testimonials = [
  {
    quote:
      '“Proactively network enterprise relationships after market-driven action items. Assertively engage front-end leadership skills and synergistic imperatives.”',
    name: 'Robert Carrasco',
    role: 'Customer',
    image: '/assets/images/testi1.jpg',
  },
  {
    quote:
      '“Exceptional quality of organic dried herbs and seeds. Consistently on-time delivery across international ports with pristine lab certificates.”',
    name: 'Elizabeth Lee',
    role: 'Customer',
    image: '/assets/images/testi2.jpg',
  },
  {
    quote:
      '“Their custom processing, sieving and hygienic packaging exceed European import benchmarks. A truly reliable botanical partner.”',
    name: 'David Chen',
    role: 'Import Director',
    image: '/assets/images/testi3.jpg',
  },
  {
    quote:
      '“High essential oil content and pure aroma in every batch. We have partnered with them for over 5 years with complete satisfaction.”',
    name: 'Anna Müller',
    role: 'Quality Auditor',
    image: '/assets/images/testi4.jpg',
  },
];

const stats = [
  { num: '12', suffix: '+', label: 'Years Experience', labelAr: 'سنوات من الخبرة' },
  { num: '450', suffix: '+', label: 'Happy Clients', labelAr: 'عميل سعيد' },
  { num: '650', suffix: '+', label: 'Export Batches', labelAr: 'شحنة تصدير منجزة' },
  { num: '95', suffix: '+', label: 'Team Members', labelAr: 'عضو في الفريق' },
];

export default function TeamPage() {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';

  const { teamMembers: apiMembers, fetchTeamMembers } = useApi();
  const [testiIndex, setTestiIndex] = useState(0);

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  // Combine or fallback
  const displayedMembers: TeamMemberItem[] =
    apiMembers && apiMembers.length > 0
      ? apiMembers.map((m: any) => ({
          id: m._id || m.id,
          name: isEn ? (m.name_en || m.name) : (m.name_ar || m.name),
          position: isEn ? (m.position_en || m.position) : (m.position_ar || m.position),
          image: (m.image ? getAssetUrl(m.image) : '/assets/images/team-thumb1.jpg') || '/assets/images/team-thumb1.jpg',
          email: m.email || 'info@kingdomspicesherbs.com',
          phone: m.phone || '+201021500622',
          whatsapp: m.whatsapp || '+201021500622',
        }))
      : defaultTeamMembers;

  const nextTesti = () => {
    setTestiIndex((prev) => (prev + 2 >= testimonials.length ? 0 : prev + 2));
  };
  const prevTesti = () => {
    setTestiIndex((prev) => (prev - 2 < 0 ? Math.max(0, testimonials.length - 2) : prev - 2));
  };

  return (
    <Layout title={isEn ? 'Our Team - Kingdom of Spices & Herbs' : 'فريق العمل - مملكة التوابل والأعشاب'}>
      {/* ── BREADCRUMB ── */}
      <Breadcrumb
        title={isEn ? 'Our Team' : 'فريق العمل'}
        path={[
          { label: isEn ? 'Home' : 'الرئيسية', href: '/' },
          { label: isEn ? 'Our Team' : 'فريق العمل' },
        ]}
      />

      {/* ── TEAM SECTION ── */}
      <section className="py-20 md:py-28 bg-[#FBFAF6] dark:bg-[#0c140e] relative transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F9D2F]/10 text-[#1F9D2F] font-bold text-xs uppercase tracking-widest mb-3">
              <span>👥</span>
              <span>{isEn ? 'Dedicated Specialists' : 'فريقنا المتخصص'}</span>
            </span>
            <h1 className="font-['Outfit'] text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight">
              {isEn ? (
                <>
                  Meet Our Dedicated <br /> Botanical & Export Leaders
                </>
              ) : (
                <>
                  تعرف على فريقنا <br /> الخبراء في الأعشاب والتصدير
                </>
              )}
            </h1>
          </div>

          {/* Team Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedMembers.map((member, idx) => (
              <div
                key={member.id || idx}
                className="single-team-box rounded-3xl overflow-hidden bg-white dark:bg-[#142316] shadow-md hover:shadow-2xl transition-all duration-500 border border-neutral-100 dark:border-white/5 modern-card group"
              >
                <div className="team-thumb h-[450px] relative overflow-hidden bg-neutral-100 dark:bg-black/30">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/images/team-thumb1.jpg';
                    }}
                  />

                  {/* Social links (float from top right) */}
                  <div className="team-social-icon">
                    <ul className="flex flex-col gap-2">
                      {member.email && (
                        <li>
                          <a
                            href={`mailto:${member.email}`}
                            title="Email"
                            className="w-11 h-11 rounded-full bg-white/90 hover:bg-[#1F9D2F] text-[#1F9D2F] hover:text-white flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                          >
                            <FiMail className="text-base" />
                          </a>
                        </li>
                      )}
                      {member.phone && (
                        <li>
                          <a
                            href={`tel:${member.phone}`}
                            title="Call"
                            className="w-11 h-11 rounded-full bg-white/90 hover:bg-[#1F9D2F] text-[#1F9D2F] hover:text-white flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                          >
                            <FiPhone className="text-base" />
                          </a>
                        </li>
                      )}
                      {member.whatsapp && (
                        <li>
                          <a
                            href={`https://wa.me/${member.whatsapp.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="WhatsApp"
                            className="w-11 h-11 rounded-full bg-white/90 hover:bg-[#25D366] text-[#25D366] hover:text-white flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                          >
                            <FaWhatsapp className="text-base" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Hover content (slide from bottom) */}
                  <div className="team-content">
                    <div className="team-title text-left rtl:text-right">
                      <h3 className="font-['Outfit'] text-2xl font-bold text-white mb-1 hover:text-[#6EC078] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-sm text-white/90 font-medium font-['Plus_Jakarta_Sans']">{member.position}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom title bar for static view when not hovered */}
                <div className="p-6 text-center bg-white dark:bg-[#142316] border-t border-neutral-100 dark:border-neutral-800">
                  <h3 className="font-['Outfit'] text-xl font-bold text-neutral-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#1F9D2F] uppercase tracking-wider font-['Plus_Jakarta_Sans']">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL SECTION ── */}
      <section className="py-24 bg-[#141414] text-white relative overflow-hidden">
        {/* Subtle background overlay */}
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('/assets/images/footer_bg.jpg')` }}
        />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#4ade80] font-bold text-xs uppercase tracking-widest mb-3 backdrop-blur-md">
              <span>⭐</span>
              <span>{isEn ? 'Client Testimonials' : 'آراء العملاء'}</span>
            </span>
            <h2 className="font-['Outfit'] text-3xl md:text-5xl font-extrabold text-white">
              {isEn ? 'Feedback For Our Leadership' : 'ماذا يقول عملاؤنا عنا'}
            </h2>
          </div>

          {/* Testimonial slider cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {testimonials.slice(testiIndex, testiIndex + 2).map((testi, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 relative flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Thumb + quote icon badge */}
                <div className="relative shrink-0">
                  <img
                    src={testi.image}
                    alt={testi.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-[#1F9D2F] shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#1F9D2F] rounded-full flex items-center justify-center p-1.5 shadow">
                    <img src="/assets/images/testi-icon.png" alt="Quote" className="w-full h-full object-contain invert brightness-0" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-1 text-amber-400 text-sm mb-3">
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                    <FiStar className="fill-amber-400" />
                  </div>
                  <p className="text-neutral-300 text-base md:text-lg italic leading-relaxed mb-6 font-light font-['Plus_Jakarta_Sans']">
                    {testi.quote}
                  </p>
                  <div>
                    <h4 className="font-['Outfit'] text-lg font-bold text-white mb-0.5">{testi.name}</h4>
                    <p className="text-xs text-[#4ade80] uppercase tracking-wider font-semibold font-['Plus_Jakarta_Sans']">
                      {testi.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slider controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prevTesti}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#1F9D2F] text-white flex items-center justify-center transition-all border border-white/10 shadow-lg"
              aria-label="Previous Testimonial"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <div className="flex gap-2">
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  testiIndex === 0 ? 'w-8 bg-[#22c55e]' : 'w-2 bg-white/20'
                }`}
              />
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  testiIndex !== 0 ? 'w-8 bg-[#22c55e]' : 'w-2 bg-white/20'
                }`}
              />
            </div>
            <button
              onClick={nextTesti}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#1F9D2F] text-white flex items-center justify-center transition-all border border-white/10 shadow-lg"
              aria-label="Next Testimonial"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>
      </section>

      {/* ── COUNTER SECTION ── */}
      <section className="py-20 bg-[#FBFAF6] dark:bg-[#0c140e] border-t border-neutral-200/60 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-8 bg-white dark:bg-[#142316] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 dark:border-white/5 modern-card group"
              >
                <div className="flex items-center justify-center text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1F9D2F] mb-3 font-['Outfit']">
                  <span>{stat.num}</span>
                  <span className="text-[#4ade80] ml-1">{stat.suffix}</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider font-['Plus_Jakarta_Sans']">
                  {isEn ? stat.label : stat.labelAr}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}