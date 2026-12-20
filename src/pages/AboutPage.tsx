import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, MapPin, Clock, Users, Award, Eye, Target, ArrowLeft, Phone } from 'lucide-react';
import { SEO } from '../components/SEO';
import { QuoteButton } from '../components/QuoteButton';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { SECTORS } from '../data/sectors';
import { SERVICES } from '../data/services';
import { STATS } from '../data/settings';
import { REFERENCES, isDirect } from '../data/references';
import { ReferenceList } from '../components/ReferenceList';
import { SafetyQualitySection } from '../components/SafetyQualitySection';
import { SecurityDepartmentSection } from '../components/SecurityDepartmentSection';

const SITE = 'https://artalsecurity.com';

/**
 * /about و /ar/about — صفحة «من نحن» المستقلة: هوية الشركة والترخيص والرؤية
 * والخبرات ومنهجية العمل. تقوّي الكيان (E-E-A-T) وتجيب عن أسئلة العميل قبل التعاقد.
 * النصوص من مفاتيح الترجمة القائمة (نفس محتوى أقسام الرئيسية) دون ادّعاءات جديدة.
 */
export function AboutPage() {
  const { language, t } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const path = '/about';
  const url = isAr ? `${SITE}/ar${path}` : `${SITE}${path}`;

  const title = isAr
    ? 'من نحن — أرتال الموحدة للحراسات الأمنية (ترخيص 361)'
    : 'About Artal Unified Security Services | HCIS License 361';
  const description = isAr
    ? 'شركة أرتال الموحدة للحراسات الأمنية: مرخّصة من الهيئة العليا للأمن الصناعي (361)، مقرها الجبيل، وتؤمّن المنشآت الصناعية والتجارية والحكومية في المملكة.'
    : 'Artal Unified Security Services Co.: HCIS-licensed (No. 361), headquartered in Jubail, securing industrial, commercial and government facilities across Saudi Arabia.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: title,
      description,
      url,
      inLanguage: language,
      about: { '@id': `${SITE}/#organization` },
      mainEntity: { '@id': `${SITE}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? `${SITE}/ar` : `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'من نحن' : 'About us', item: url },
      ],
    },
  ];

  const expertise = ['factories', 'oil', 'residential', 'construction', 'remote', 'warehouses', 'commercial'];
  const strategies = [1, 2, 3, 4, 5];
  const goals = [1, 2, 3, 4, 5];

  return (
    <>
      <SEO title={title} description={description} path={path} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="bg-[#0B1F3A] text-white pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm text-gray-300 mb-6">
            <Link to={localePath('/')} className="hover:text-[#B78B4E]">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="mx-2">/</span>
            <span>{isAr ? 'من نحن' : 'About us'}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-9 h-9 text-[#B78B4E]" />
            <span className="text-[#B78B4E] font-semibold">
              {isAr ? 'ترخيص الهيئة العليا للأمن الصناعي رقم 361' : 'High Commission for Industrial Security (HCIS) — License No. 361'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
            {isAr ? 'عن أرتال الموحدة للحراسات الأمنية' : 'About Artal Unified Security Services'}
          </h1>
          <p className="text-gray-200 text-lg max-w-3xl leading-relaxed">
            {isAr
              ? 'شركة سعودية للحراسات الأمنية المدنية الخاصة، مقرها الجبيل في المنطقة الشرقية، تقدّم حراسة المنشآت وإدارة العمليات الأمنية للمصانع والمجمعات التجارية والسكنية والمشاريع الإنشائية والجهات الحكومية في جميع مناطق المملكة، بكوادر وطنية مدرّبة وغرفة عمليات تعمل على مدار الساعة.'
              : 'A Saudi private civil security company headquartered in Jubail, Eastern Province, providing facility guarding and security operations management for factories, commercial and residential compounds, construction projects and government entities across the Kingdom — with trained national personnel and a 24/7 operations room.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuoteButton />
            <a
              href="tel:+966133449993"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-[#B78B4E] hover:text-[#B78B4E] text-white rounded-lg px-6 py-3 transition-colors"
            >
              <Phone className="w-5 h-5" />
              {isAr ? 'اتصل بنا الآن' : 'Call us now'}
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-[#B78B4E]/10 border-b border-[#B78B4E]/30">
        <div className="max-w-5xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm text-[#0B1F3A]">
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-6 h-6 text-[#B78B4E]" />
            <span className="font-semibold">{isAr ? 'ترخيص رقم 361' : 'License No. 361'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MapPin className="w-6 h-6 text-[#B78B4E]" />
            <span className="font-semibold">{isAr ? 'المقر: الجبيل' : 'HQ: Jubail'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Clock className="w-6 h-6 text-[#B78B4E]" />
            <span className="font-semibold">{isAr ? 'عمليات 24/7' : '24/7 operations'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Users className="w-6 h-6 text-[#B78B4E]" />
            <span className="font-semibold">{isAr ? 'كوادر وطنية مدرّبة' : 'Trained national personnel'}</span>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        {/* Who we are */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">{isAr ? 'من نحن' : 'Who we are'}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{t('about.description1')}</p>
          <p className="text-gray-700 leading-relaxed">{t('about.description2')}</p>
        </section>

        {/* Company identity / license */}
        <section className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6 flex items-center gap-3">
            <Award className="w-7 h-7 text-[#B78B4E]" />
            {isAr ? 'هوية الشركة والترخيص' : 'Company identity & license'}
          </h2>
          <dl className="grid sm:grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-gray-500 mb-1">{isAr ? 'الاسم الرسمي' : 'Legal name'}</dt>
              <dd className="font-semibold text-[#0B1F3A]">
                {isAr ? 'شركة أرتال الموحدة للحراسات الأمنية المدنية الخاصة' : 'Artal Unified Security Services Co.'}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 mb-1">{isAr ? 'الترخيص' : 'License'}</dt>
              <dd className="font-semibold text-[#0B1F3A]">
                {isAr
                  ? 'وزارة الداخلية — الهيئة العليا للأمن الصناعي، ترخيص رقم 361'
                  : 'Ministry of Interior — High Commission for Industrial Security (HCIS), License No. 361'}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 mb-1">{isAr ? 'المقر الرئيسي' : 'Head office'}</dt>
              <dd className="font-semibold text-[#0B1F3A]">
                {isAr ? 'الجبيل، المنطقة الشرقية — ص.ب 1218، الرمز 31951' : 'Jubail, Eastern Province — P.O. Box 1218, 31951'}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 mb-1">{isAr ? 'نطاق الخدمة' : 'Coverage'}</dt>
              <dd className="font-semibold text-[#0B1F3A]">
                {isAr ? 'جميع مناطق المملكة العربية السعودية' : 'All regions of Saudi Arabia'}
              </dd>
            </div>
          </dl>
        </section>

        {/* Stats */}
        {STATS.length > 0 && (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.labelEn} className="bg-[#0B1F3A] text-white rounded-xl p-6 text-center">
                <div className="text-3xl font-extrabold text-[#B78B4E] mb-1" dir="ltr">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-sm text-gray-300">{isAr ? s.labelAr : s.labelEn}</div>
              </div>
            ))}
          </section>
        )}

        {/* Vision & mission */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-3 flex items-center gap-2">
              <Eye className="w-6 h-6 text-[#B78B4E]" />
              {t('vision.title')}
            </h2>
            <p className="text-gray-600 leading-relaxed">{t('vision.description')}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-3 flex items-center gap-2">
              <Target className="w-6 h-6 text-[#B78B4E]" />
              {t('mission.title')}
            </h2>
            <p className="text-gray-600 leading-relaxed">{t('mission.description')}</p>
          </div>
        </section>

        <ReferenceList
          items={REFERENCES.filter(isDirect)}
          title={isAr ? 'مشاريع تعاقدنا عليها مباشرة مع المالك' : 'Projects contracted directly with the owner'}
        />

        {/* Expertise */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-2">{isAr ? 'خبراتنا الميدانية' : 'Our field experience'}</h2>
          <p className="text-gray-600 mb-6">{t('experience.description')}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((k) => (
              <div key={k} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#0B1F3A] mb-1">{t(`exp.${k}`)}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t(`exp.${k}.desc`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-2">{isAr ? 'كيف نبني الخطة الأمنية لمنشأتك' : 'How we build your security plan'}</h2>
          <p className="text-gray-600 mb-6">{t('strategies.description')}</p>
          <ol className="space-y-3">
            {strategies.map((n) => (
              <li key={n} className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-[#B78B4E] rounded-lg flex items-center justify-center text-white font-bold shrink-0">
                  {n}
                </div>
                <div>
                  <h3 className="font-semibold text-[#0B1F3A] mb-1">{t(`strategy${n}.title`)}</h3>
                  <p className="text-gray-600 leading-relaxed">{t(`strategy${n}.desc`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Goals */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">{t('goals.title')}</h2>
          <ul className="space-y-3">
            {goals.map((n) => (
              <li key={n} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#B78B4E] shrink-0 mt-0.5" />
                <span className="text-gray-700 leading-relaxed">
                  <strong className="text-[#0B1F3A]">{t(`goal${n}.title`)}: </strong>
                  {t(`goal${n}.desc`)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sectors & services */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">{isAr ? 'القطاعات التي نخدمها' : 'Sectors we serve'}</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {SECTORS.map((s) => (
              <Link
                key={s.slug}
                to={localePath(`/sectors/${s.slug}`)}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-[#B78B4E] hover:text-[#B78B4E] rounded-full px-5 py-2.5 transition-colors text-gray-700"
              >
                <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                {s[language].name}
              </Link>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">{isAr ? 'خدماتنا' : 'Our services'}</h2>
          <div className="flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={localePath(`/services/${s.slug}`)}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-[#B78B4E] hover:text-[#B78B4E] rounded-full px-5 py-2.5 transition-colors text-gray-700"
              >
                <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                {s[language].name}
              </Link>
            ))}
          </div>
        </section>

      </main>

      {/* Values, safety culture and training (moved here from the home page) */}
      <SafetyQualitySection />
      <SecurityDepartmentSection />

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* CTA */}
        <section className="bg-[#0B1F3A] text-white rounded-2xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {isAr ? 'لنتحدث عن تأمين منشأتك' : "Let's talk about securing your facility"}
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            {isAr
              ? 'اطلب عرض سعر وسيزور فريقنا موقعك ويقدّم لك الحل الأمني المناسب.'
              : 'Request a quote and our team will survey your site and propose the right security solution.'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <QuoteButton />
            <Link to={localePath('/contact')} className="text-[#B78B4E] font-semibold hover:underline">
              {isAr ? 'كل وسائل التواصل' : 'All contact options'}
            </Link>
          </div>
          <p className="text-gray-300 text-sm mt-8">
            {isAr ? 'للوظائف والتقديم: ' : 'Jobs & applications: '}
            <a href="https://jobs.artalsecurity.com/" className="text-[#B78B4E] hover:underline">
              jobs.artalsecurity.com
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
