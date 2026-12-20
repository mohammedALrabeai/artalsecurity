import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Building2, Phone, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/SEO';
import { QuoteButton } from '../components/QuoteButton';
import { ReferenceTable } from '../components/ReferenceTable';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { SECTORS } from '../data/sectors';
import { REFERENCES, owners, period, isDirect, referencesForSector, FIRST_YEAR } from '../data/references';

const SITE = 'https://artalsecurity.com';

/**
 * /projects و /ar/projects — سجل مراجع مشاريع الحراسة (من content/references.json):
 * الجهات المالكة، المقاول الرئيسي، والفترة. أقوى دليل ثقة للعميل (B2B).
 */
export function ProjectsPage() {
  const { language } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const path = '/projects';
  const url = isAr ? `${SITE}/ar${path}` : `${SITE}${path}`;
  const ownerList = owners();
  const directCount = REFERENCES.filter(isDirect).length;

  const title = isAr
    ? 'مشاريعنا وعملاؤنا — أرامكو وسبكيم ومعادن ونيوم | أرتال'
    : 'Security Projects for Aramco, SIPCHEM, Ma\'aden & NEOM | Artal';
  const description = isAr
    ? `${REFERENCES.length} مشروع حراسة أمنية منذ ${FIRST_YEAR} لجهات مثل أرامكو وسبكيم والتصنيع ومعادن ونيوم والكهرباء، مباشرة أو عبر المقاولين الرئيسيين.`
    : `${REFERENCES.length} security guarding projects since ${FIRST_YEAR} for Saudi Aramco, SIPCHEM, TASNEE, Ma'aden, NEOM and SEC — direct or via EPC main contractors.`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url,
      inLanguage: language,
      about: { '@id': `${SITE}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: REFERENCES.length,
        itemListElement: REFERENCES.map((r, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${isAr ? r.projectAr : r.projectEn} — ${isAr ? r.ownerAr : r.ownerEn} (${period(r, isAr)})`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? `${SITE}/ar` : `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'مشاريعنا' : 'Projects', item: url },
      ],
    },
  ];

  const stats = [
    { value: String(REFERENCES.length), label: isAr ? 'مشروع حراسة' : 'Security projects' },
    { value: String(ownerList.length), label: isAr ? 'جهة مالكة' : 'Project owners' },
    { value: String(FIRST_YEAR), label: isAr ? 'منذ عام' : 'Since' },
    { value: String(directCount), label: isAr ? 'عقود مباشرة مع المالك' : 'Direct owner contracts' },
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
            <span>{isAr ? 'مشاريعنا' : 'Projects'}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-9 h-9 text-[#B78B4E]" />
            <span className="text-[#B78B4E] font-semibold">
              {isAr ? 'ترخيص الهيئة العليا للأمن الصناعي رقم 361' : 'High Commission for Industrial Security (HCIS) — License No. 361'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
            {isAr ? 'مشاريعنا وعملاؤنا' : 'Our Projects & Clients'}
          </h1>
          <p className="text-gray-200 text-lg max-w-3xl leading-relaxed">
            {isAr
              ? `منذ ${FIRST_YEAR} نفّذت أرتال الموحدة خدمات الحراسة الأمنية في مصانع البتروكيماويات ومعامل الغاز وحقول النفط ومحطات الطاقة والمياه والمشاريع الكبرى والفنادق — لصالح جهات مثل أرامكو السعودية وسبكيم والتصنيع ومعادن ونيوم، إما بعقد مباشر مع المالك أو عبر المقاول الرئيسي للمشروع.`
              : `Since ${FIRST_YEAR}, Artal Unified has provided security guarding at petrochemical plants, gas plants, oil fields, power and water plants, giga-projects and hotels — for owners such as Saudi Aramco, SIPCHEM, TASNEE, Ma'aden and NEOM, either directly with the owner or through the project's main contractor.`}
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

      <main className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#0B1F3A] text-white rounded-xl p-6 text-center">
              <div className="text-3xl font-extrabold text-[#B78B4E] mb-1">{s.value}</div>
              <div className="text-sm text-gray-300">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Owners */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'الجهات المالكة للمشاريع التي أمّنّاها' : 'Owners of the projects we have secured'}
          </h2>
          <div className="flex flex-wrap gap-3">
            {ownerList.map((o) => (
              <span
                key={o.en}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2.5 text-gray-700 shadow-sm"
              >
                <Building2 className="w-4 h-4 text-[#B78B4E]" />
                {isAr ? o.ar : o.en}
                <span className="text-sm text-gray-500">({o.count})</span>
              </span>
            ))}
          </div>
        </section>

        {/* Full record */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-2">
            {isAr ? 'سجل المشاريع' : 'Project record'}
          </h2>
          <p className="text-gray-600 mb-6">
            {isAr
              ? 'المشروع، والجهة المالكة، وطريقة التعاقد (مباشر أو عبر المقاول الرئيسي)، وفترة تقديم الخدمة.'
              : 'Project, owner, contract route (direct or via the main contractor) and service period.'}
          </p>
          <ReferenceTable items={REFERENCES} />
          <p className="text-sm text-gray-500 mt-3">
            {isAr
              ? 'المصدر: سجل مراجع مشاريع الحراسة لدى مجموعة أرتال. «مستمر» تعني أن الخدمة كانت قائمة وقت آخر تحديث للسجل.'
              : "Source: Artal Group's security project reference record. “Ongoing” means the service was active at the record's last update."}
          </p>
        </section>

        {/* By sector */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'المشاريع حسب القطاع' : 'Projects by sector'}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {SECTORS.map((s) => {
              const n = referencesForSector(s.slug).length;
              if (n === 0) return null;
              return (
                <Link
                  key={s.slug}
                  to={localePath(`/sectors/${s.slug}`)}
                  className="flex items-center justify-between bg-white border border-gray-200 hover:border-[#B78B4E] rounded-xl p-5 shadow-sm transition-colors"
                >
                  <span className="font-semibold text-[#0B1F3A]">{s[language].name}</span>
                  <span className="inline-flex items-center gap-2 text-[#B78B4E] font-semibold">
                    {isAr ? `${n} مشروعاً` : `${n} projects`}
                    <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-3">
            {isAr ? 'أنتم مقاول رئيسي (EPC)؟' : 'Are you an EPC main contractor?'}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {isAr
              ? 'معظم مشاريعنا نُفّذت مقاولاً من الباطن عبر مقاولين رئيسيين في مشاريع أرامكو ومعادن ونيوم. تعرّفوا على طريقة عملنا معكم.'
              : "Most of our projects were delivered as a subcontractor to main contractors on Aramco, Ma'aden and NEOM projects. See how we work with you."}
          </p>
          <Link to={localePath('/epc-contractors')} className="inline-flex items-center gap-2 text-[#B78B4E] font-semibold hover:underline">
            {isAr ? 'الحراسة الأمنية لمقاولي المشاريع' : 'Security for EPC contractors'}
            <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
          </Link>
        </section>

        {/* CTA */}
        <section className="bg-[#0B1F3A] text-white rounded-2xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {isAr ? 'منشأتك أو مشروعك هو التالي' : 'Your facility or project is next'}
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            {isAr
              ? 'سواء كنت مالك المشروع أو مقاوله الرئيسي، اطلب عرض سعر وسيزور فريقنا الموقع ويقدّم خطة الحراسة المناسبة.'
              : "Whether you are the project owner or its main contractor, request a quote and our team will survey the site and propose the right guarding plan."}
          </p>
          <div className="flex justify-center">
            <QuoteButton />
          </div>
        </section>
      </main>
    </>
  );
}
