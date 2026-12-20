import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, HardHat, Phone, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/SEO';
import { QuoteButton } from '../components/QuoteButton';
import { ReferenceTable } from '../components/ReferenceTable';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { REFERENCES, isDirect, contractors } from '../data/references';

const SITE = 'https://artalsecurity.com';

/**
 * /epc-contractors و /ar/epc-contractors — صفحة موجّهة لمقاولي المشاريع (EPC) الذين
 * يتعاقدون مع أرتال من الباطن لحراسة مواقع أرامكو ومعادن ونيوم وغيرها. أغلب سجل
 * المراجع عبر مقاولين رئيسيين (Daelim، Saipem، China Harbour...)، ومشترياتهم بالإنجليزية.
 * لا ادعاءات اعتماد غير موثّقة: الترخيص 361 من الهيئة العليا للأمن الصناعي + السجل الفعلي.
 */
export function ContractorsPage() {
  const { language } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const path = '/epc-contractors';
  const url = isAr ? `${SITE}/ar${path}` : `${SITE}${path}`;
  const viaContractor = REFERENCES.filter((r) => !isDirect(r));
  const contractorList = contractors();
  const ownersViaContractors = new Set(viaContractor.map((r) => r.ownerEn)).size;
  const firstYear = Math.min(...viaContractor.map((r) => r.start));

  const title = isAr
    ? 'حراسة أمنية لمقاولي المشاريع الكبرى (EPC) | أرتال'
    : 'Security Subcontractor for EPC Contractors in KSA | Artal';
  const description = isAr
    ? `مقاول حراسة أمنية من الباطن لمقاولي EPC في مشاريع أرامكو ومعادن ونيوم: ${viaContractor.length} مشروعاً عبر مقاولين رئيسيين، ترخيص الهيئة العليا للأمن الصناعي 361.`
    : `HCIS-licensed (No. 361) security subcontractor for EPC contractors on Aramco, Ma'aden and NEOM projects — ${viaContractor.length} projects delivered via main contractors.`;

  const faqs = isAr
    ? [
        {
          q: 'هل أرتال مرخّصة لحراسة المواقع الصناعية ومواقع الطاقة؟',
          a: 'نعم. أرتال الموحدة مرخّصة من وزارة الداخلية — الهيئة العليا للأمن الصناعي بترخيص رقم 361، وهي الجهة المنظّمة لأمن المنشآت الصناعية ومنشآت الطاقة في المملكة.',
        },
        {
          q: 'هل تعملون مقاولاً من الباطن لمقاولي EPC؟',
          a: `نعم، وهذا معظم سجلّنا: ${viaContractor.length} من أصل ${REFERENCES.length} مشروعاً في سجل مراجعنا نُفّذت عبر المقاول الرئيسي للمشروع، مع ${contractorList.length} مقاولاً رئيسياً منهم ${contractorList.slice(0, 4).map((c) => c.ar).join(' و')}.`,
        },
        {
          q: 'هل يمكنكم تغطية مرحلة الإنشاء ثم مرحلة التشغيل؟',
          a: 'نعم. في مشروع الأمونيا 3 لشركة معادن تولّينا حراسة مرحلة الإنشاء (2019–2022) عبر المقاولين الرئيسيين، ثم استمرّت أرتال في تشغيل الحراسة الأمنية للمصنع بعد التسليم منذ 2022.',
        },
        {
          q: 'هل تلتزمون بمتطلبات المالك الأمنية في المواقع؟',
          a: 'نعمل ضمن متطلبات الجهة المالكة وإجراءاتها، ومنها فحص الأفراد وإجراءات الدخول إلى المواقع المعمول بها في مشاريع أرامكو وغيرها، ونرفع تقارير دورية وتقارير حوادث للمقاول والمالك.',
        },
        {
          q: 'في أي مناطق تعملون؟',
          a: 'مقرّنا الجبيل في المنطقة الشرقية، ونفّذنا مشاريع في المنطقة الشرقية والرياض وجدة ومشاريع نيوم والبحر الأحمر، ونغطّي جميع مناطق المملكة بما فيها المواقع النائية والصحراوية.',
        },
      ]
    : [
        {
          q: 'Is Artal licensed to guard industrial and energy sites?',
          a: 'Yes. Artal Unified is licensed by the Ministry of Interior — High Commission for Industrial Security (HCIS) under License No. 361. HCIS is the regulator for security at industrial and energy facilities in Saudi Arabia.',
        },
        {
          q: 'Do you work as a security subcontractor to EPC contractors?',
          a: `Yes — it is most of our record: ${viaContractor.length} of the ${REFERENCES.length} projects in our reference list were delivered through the project's main contractor, across ${contractorList.length} main contractors including ${contractorList.slice(0, 4).map((c) => c.en).join(', ')}.`,
        },
        {
          q: 'Can you cover the construction phase and then plant operations?',
          a: "Yes. On Ma'aden's Ammonia 3 project we provided construction-phase security (2019–2022) via the main contractors, then continued with plant security operations after handover from 2022.",
        },
        {
          q: "Do you work within the owner's site security requirements?",
          a: "We operate within the owner's security requirements and procedures — including personnel screening and site-access procedures applied on Aramco and other owner sites — and provide regular and incident reports to both the contractor and the owner.",
        },
        {
          q: 'Which regions do you cover?',
          a: 'We are headquartered in Jubail, Eastern Province, and have delivered projects in the Eastern Province, Riyadh, Jeddah, NEOM and the Red Sea, covering all regions of the Kingdom including remote and desert sites.',
        },
      ];

  const scope = isAr
    ? [
        'حراسة بوابات الموقع والمحيط وساحات التخزين (Laydown) والمعدّات والمواد',
        'التحكم في دخول العمالة والمركبات وتصاريح البوابات وفق إجراءات المالك',
        'دوريات راجلة ومتحركة، بما فيها المواقع النائية والصحراوية',
        'غرفة عمليات على مدار الساعة وتقارير يومية وتقارير حوادث موثّقة',
        'الانتقال من حراسة مرحلة الإنشاء إلى تشغيل الحراسة بعد التسليم',
      ]
    : [
        'Gate, perimeter, laydown-yard, equipment and material security',
        "Worker and vehicle access control and gate passes per the owner's procedures",
        'Foot and mobile patrols, including remote and desert sites',
        '24/7 operations room with daily reports and documented incident reports',
        'Transition from construction-phase security to post-handover plant security',
      ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: isAr ? 'حراسة أمنية من الباطن لمقاولي المشاريع' : 'Security subcontracting for EPC contractors',
      name: title,
      description,
      areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
      audience: { '@type': 'BusinessAudience', name: isAr ? 'مقاولو المشاريع الكبرى (EPC)' : 'EPC and main contractors' },
      provider: { '@id': `${SITE}/#organization` },
      url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? `${SITE}/ar` : `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'لمقاولي المشاريع' : 'For EPC contractors', item: url },
      ],
    },
  ];

  const stats = [
    { value: String(viaContractor.length), label: isAr ? 'مشروعاً عبر مقاول رئيسي' : 'Projects via main contractors' },
    { value: String(contractorList.length), label: isAr ? 'مقاولاً رئيسياً' : 'Main contractors' },
    { value: String(ownersViaContractors), label: isAr ? 'جهة مالكة' : 'Project owners' },
    { value: String(firstYear), label: isAr ? 'منذ عام' : 'Since' },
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
            <span>{isAr ? 'لمقاولي المشاريع' : 'For EPC contractors'}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-9 h-9 text-[#B78B4E]" />
            <span className="text-[#B78B4E] font-semibold">
              {isAr ? 'ترخيص الهيئة العليا للأمن الصناعي رقم 361' : 'HCIS License No. 361 — Ministry of Interior'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
            {isAr ? 'حراسة أمنية لمقاولي المشاريع الكبرى (EPC)' : 'Security Subcontractor for EPC Contractors in Saudi Arabia'}
          </h1>
          <p className="text-gray-200 text-lg max-w-3xl leading-relaxed">
            {isAr
              ? `تنفّذون مشروعاً لأرامكو أو معادن أو نيوم أو الكهرباء وتحتاجون مقاول حراسة مرخّصاً يعرف متطلبات المالك؟ منذ ${firstYear} عملت أرتال الموحدة مقاولاً من الباطن لحراسة ${viaContractor.length} مشروعاً مع ${contractorList.length} مقاولاً رئيسياً — من مرحلة الإنشاء حتى تشغيل المصنع.`
              : `Delivering a project for Aramco, Ma'aden, NEOM or SEC and need a licensed guarding partner who knows the owner's requirements? Since ${firstYear}, Artal Unified has secured ${viaContractor.length} projects as a subcontractor to ${contractorList.length} main contractors — from construction phase through plant operations.`}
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

        {/* Contractors worked with */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'مقاولون رئيسيون عملنا معهم' : 'Main contractors we have worked with'}
          </h2>
          <div className="flex flex-wrap gap-3">
            {contractorList.map((c) => (
              <span
                key={c.en}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2.5 text-gray-700 shadow-sm"
              >
                <HardHat className="w-4 h-4 text-[#B78B4E]" />
                {isAr ? c.ar : c.en}
                <span className="text-sm text-gray-500">({c.count})</span>
              </span>
            ))}
          </div>
        </section>

        {/* Scope */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'ما نغطّيه في مواقع المشاريع' : 'What we cover on project sites'}
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {scope.map((s) => (
              <li key={s} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <CheckCircle2 className="w-6 h-6 text-[#B78B4E] shrink-0 mt-0.5" />
                <span className="text-gray-700 leading-relaxed">{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Construction → operations */}
        <section className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">
            {isAr ? 'من مرحلة الإنشاء إلى التشغيل' : 'From construction to operations'}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {isAr
              ? 'في مشروع الأمونيا 3 لشركة معادن، تولّت أرتال حراسة مرحلة الإنشاء (2019–2022) عبر المقاولين الرئيسيين Daelim وGAC، ثم استمرّت في تشغيل الحراسة الأمنية للمصنع بعد التسليم عبر Jacobs Zate منذ 2022. استمرارية الفريق نفسه تختصر على المالك والمقاول فترة التعرّف على الموقع ومخاطره.'
              : "On Ma'aden's Ammonia 3 project, Artal provided construction-phase security (2019–2022) through main contractors Daelim and GAC, then continued with plant security operations after handover through Jacobs Zate from 2022. Keeping the same team saves the owner and contractor the learning curve on the site and its risks."}
          </p>
        </section>

        {/* Licensing & compliance */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'الترخيص والامتثال' : 'Licensing & compliance'}
          </h2>
          <ul className="space-y-3">
            {(isAr
              ? [
                  'مرخّصة من وزارة الداخلية — الهيئة العليا للأمن الصناعي، ترخيص رقم 361.',
                  'كوادر أمنية وطنية مدرّبة، بما يدعم متطلبات التوطين في عقودكم.',
                  'العمل ضمن متطلبات المالك الأمنية، بما فيها فحص الأفراد وإجراءات دخول المواقع.',
                  'تقارير يومية وتقارير حوادث موثّقة للمقاول والمالك.',
                ]
              : [
                  'Licensed by the Ministry of Interior — High Commission for Industrial Security (HCIS), License No. 361.',
                  'Trained Saudi national security personnel, supporting the Saudization requirements in your contract.',
                  "Operating within the owner's security requirements, including personnel screening and site-access procedures.",
                  'Daily reports and documented incident reports to the contractor and the owner.',
                ]
            ).map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#B78B4E] shrink-0 mt-0.5" />
                <span className="text-gray-700 leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Record */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-2">
            {isAr ? 'مشاريع نفّذناها عبر المقاولين الرئيسيين' : 'Projects delivered via main contractors'}
          </h2>
          <p className="text-gray-600 mb-6">
            {isAr ? 'من سجل مراجع مشاريع الحراسة لدى مجموعة أرتال.' : "From Artal Group's security project reference record."}
          </p>
          <ReferenceTable items={viaContractor} />
          <Link
            to={localePath('/projects')}
            className="inline-flex items-center gap-2 mt-5 text-[#B78B4E] font-semibold hover:underline"
          >
            {isAr ? 'سجل المشاريع الكامل' : 'Full project record'}
            <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
          </Link>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            {isAr ? 'الأسئلة الشائعة' : 'Frequently asked questions'}
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-200 rounded-xl p-5">
                <summary className="font-semibold cursor-pointer text-[#0B1F3A]">{f.q}</summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0B1F3A] text-white rounded-2xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {isAr ? 'تجهّزون لمشروع جديد؟' : 'Mobilising for a new project?'}
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            {isAr
              ? 'أرسلوا نطاق المشروع وموقعه ومدته، وسنعود إليكم بخطة حراسة وعرض فني ومالي.'
              : "Send us the project scope, location and duration, and we'll come back with a guarding plan and a technical and commercial offer."}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <QuoteButton />
            <Link to={localePath('/contact')} className="text-[#B78B4E] font-semibold hover:underline">
              {isAr ? 'كل وسائل التواصل' : 'All contact options'}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
