import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin, Clock, MessageCircle, ClipboardList, Search, FileText } from 'lucide-react';
import { SEO } from '../components/SEO';
import { QuoteForm } from '../components/QuoteForm';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { SETTINGS } from '../data/settings';

const SITE = 'https://artalsecurity.com';

/**
 * /contact و /ar/contact — صفحة «اطلب عرض سعر» المستقلة: نموذج كامل (نفس نموذج
 * النافذة المنبثقة) + بيانات التواصل. صفحة هدف واضحة للعملاء ولقياس التحويلات.
 */
export function ContactPage() {
  const { language } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const path = '/contact';
  const url = isAr ? `${SITE}/ar${path}` : `${SITE}${path}`;
  const { phones, emails, mapUrl } = SETTINGS.contact;

  const title = isAr
    ? 'اطلب عرض سعر لخدمات الحراسة الأمنية | أرتال الموحدة'
    : 'Request a Security Guarding Quote | Artal Unified Security';
  const description = isAr
    ? 'اطلب عرض سعر لحراسة منشأتك من أرتال الموحدة للحراسات الأمنية (ترخيص 361): حراس أمن مدرّبون للمصانع والمجمعات والمشاريع والجهات الحكومية في كل مناطق المملكة. نرد خلال 24 ساعة.'
    : 'Request a quote from Artal Unified Security Services (License No. 361): trained security guards for factories, compounds, projects and government facilities across Saudi Arabia. We reply within 24 hours.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: title,
      description,
      url,
      inLanguage: language,
      about: { '@id': `${SITE}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? `${SITE}/ar` : `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'اطلب عرض سعر' : 'Request a quote', item: url },
      ],
    },
  ];

  const steps = [
    {
      icon: ClipboardList,
      title: isAr ? 'نستلم طلبك' : 'We receive your request',
      desc: isAr
        ? 'يتواصل معك فريق المبيعات خلال 24 ساعة لفهم طبيعة المنشأة والمدينة وساعات التغطية المطلوبة.'
        : 'Our sales team contacts you within 24 hours to understand the facility, city and required coverage hours.',
    },
    {
      icon: Search,
      title: isAr ? 'مسح ميداني للموقع' : 'On-site survey',
      desc: isAr
        ? 'نزور الموقع لتحديد البوابات والمنافذ ومخارج الطوارئ وتقييم المخاطر وعدد الأفراد المطلوب.'
        : 'We visit the site to map gates, entrances and emergency exits, assess risks and size the guard force.',
    },
    {
      icon: FileText,
      title: isAr ? 'عرض فني ومالي' : 'Technical & commercial offer',
      desc: isAr
        ? 'نقدّم خطة أمنية وعرض سعر واضحاً يناسب منشأتك، مع إمكانية البدء السريع بعد التعاقد.'
        : 'We submit a security plan and a clear quotation tailored to your facility, with fast mobilisation after signing.',
    },
  ];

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
            <span>{isAr ? 'اطلب عرض سعر' : 'Request a quote'}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-9 h-9 text-[#B78B4E]" />
            <span className="text-[#B78B4E] font-semibold">
              {isAr ? 'ترخيص الهيئة العليا للأمن الصناعي رقم 361' : 'High Authority for Industrial Security — License No. 361'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
            {isAr ? 'اطلب عرض سعر لخدمات الحراسة الأمنية' : 'Request a Quote for Security Guarding Services'}
          </h1>
          <p className="text-gray-200 text-lg max-w-3xl leading-relaxed">
            {isAr
              ? 'أخبرنا عن منشأتك — نوعها ومدينتها وعدد الحراس أو ساعات التغطية التي تحتاجها — وسيعود إليك فريقنا خلال 24 ساعة بخطة أمنية وعرض سعر مخصّص. نخدم المصانع والمجمعات التجارية والسكنية والمشاريع الإنشائية والجهات الحكومية في جميع مناطق المملكة.'
              : 'Tell us about your facility — its type, city and the number of guards or coverage hours you need — and our team will get back to you within 24 hours with a tailored security plan and quotation. We serve factories, commercial and residential compounds, construction projects and government facilities across Saudi Arabia.'}
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <section className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-[#0B1F3A] px-6 md:px-8 pt-8">
              {isAr ? 'نموذج طلب عرض السعر' : 'Quote request form'}
            </h2>
            <QuoteForm />
          </section>

          {/* Direct contact */}
          <aside className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              {isAr ? 'أو تواصل معنا مباشرة' : 'Or contact us directly'}
            </h2>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3 font-semibold text-[#0B1F3A]">
                <Phone className="w-5 h-5 text-[#B78B4E]" />
                {isAr ? 'الهاتف' : 'Phone'}
              </div>
              {phones.map((phone) => (
                <a key={phone} href={`tel:+966${phone.substring(1)}`} className="block text-gray-700 hover:text-[#B78B4E] transition-colors mb-1" dir="ltr">
                  {phone}
                </a>
              ))}
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3 font-semibold text-[#0B1F3A]">
                <MessageCircle className="w-5 h-5 text-[#B78B4E]" />
                {isAr ? 'واتساب' : 'WhatsApp'}
              </div>
              <a href="https://wa.me/966133449993" target="_blank" rel="noopener noreferrer" className="block text-gray-700 hover:text-[#B78B4E] transition-colors" dir="ltr">
                +966 13 344 9993
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3 font-semibold text-[#0B1F3A]">
                <Mail className="w-5 h-5 text-[#B78B4E]" />
                {isAr ? 'البريد الإلكتروني' : 'Email'}
              </div>
              {emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className="block text-gray-700 hover:text-[#B78B4E] transition-colors mb-1 break-all">
                  {email}
                </a>
              ))}
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3 font-semibold text-[#0B1F3A]">
                <MapPin className="w-5 h-5 text-[#B78B4E]" />
                {isAr ? 'المقر الرئيسي' : 'Head office'}
              </div>
              <p className="text-gray-700 mb-2">{isAr ? SETTINGS.contact.addressAr : SETTINGS.contact.addressEn}</p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="text-[#B78B4E] hover:text-[#96703B] transition-colors">
                {isAr ? 'عرض على الخريطة' : 'View on map'}
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2 font-semibold text-[#0B1F3A]">
                <Clock className="w-5 h-5 text-[#B78B4E]" />
                {isAr ? 'العمليات' : 'Operations'}
              </div>
              <p className="text-gray-700">{isAr ? 'غرفة عمليات على مدار الساعة، 7 أيام في الأسبوع' : '24/7 operations room, 7 days a week'}</p>
            </div>
          </aside>
        </div>

        {/* What happens next */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'ماذا يحدث بعد إرسال الطلب؟' : 'What happens after you submit?'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#B78B4E] rounded-lg flex items-center justify-center text-white font-bold">
                    {i + 1}
                  </div>
                  <s.icon className="w-6 h-6 text-[#B78B4E]" />
                </div>
                <h3 className="font-semibold text-[#0B1F3A] mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 text-center">
          <p className="text-gray-600">
            {isAr ? 'تبحث عن وظيفة في الحراسات الأمنية؟ ' : 'Looking for a security job? '}
            <a href="https://jobs.artalsecurity.com/" className="text-[#B78B4E] font-semibold hover:underline">
              {isAr ? 'قدّم عبر بوابة التوظيف' : 'Apply on our careers portal'}
            </a>
          </p>
        </section>
      </main>
    </>
  );
}
