import { Link } from 'react-router-dom';
import { Building2, ArrowLeft } from 'lucide-react';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';
import { REFERENCES, owners, period, contractLabel, FIRST_YEAR } from '../data/references';

/** مشاريع مختارة للعرض في الرئيسية (بالترتيب في content/references.json) */
const FEATURED = [1, 11, 21, 28, 27, 20];

/** قسم «عملاؤنا ومشاريعنا» في الرئيسية — من سجل المراجع، مع رابط لصفحة /projects */
export function ClientsSection() {
  const { language } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';
  if (REFERENCES.length === 0) return null;

  const featured = FEATURED.map((o) => REFERENCES.find((r) => r.order === o)).filter(Boolean) as typeof REFERENCES;
  const ownerList = owners();

  return (
    <section id="clients" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="text-center mb-12">
            <div className="inline-block bg-[#B78B4E]/10 text-[#B78B4E] px-4 py-2 rounded-full mb-4">
              {isAr ? 'عملاؤنا ومشاريعنا' : 'Clients & Projects'}
            </div>
            <h2 className="text-4xl text-gray-900 mb-4">
              {isAr ? `${REFERENCES.length} مشروع حراسة لجهات كبرى منذ ${FIRST_YEAR}` : `${REFERENCES.length} security projects for major owners since ${FIRST_YEAR}`}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {isAr
                ? 'أمّنّا مصانع البتروكيماويات ومعامل الغاز وحقول النفط والمشاريع الكبرى — مباشرة مع المالك أو عبر المقاول الرئيسي.'
                : 'We have secured petrochemical plants, gas plants, oil fields and giga-projects — directly with the owner or via the main contractor.'}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={150}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {ownerList.map((o) => (
              <span
                key={o.en}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2.5 text-gray-700 shadow-sm"
              >
                <Building2 className="w-4 h-4 text-[#B78B4E]" />
                {isAr ? o.ar : o.en}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((r, i) => (
            <ScrollReveal key={r.order} direction="up" delay={(i + 1) * 80}>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-full">
                <p className="text-sm text-[#B78B4E] font-semibold mb-2" dir="ltr">{period(r, isAr)}</p>
                <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2 leading-snug">{isAr ? r.projectAr : r.projectEn}</h3>
                <p className="text-gray-700">{isAr ? r.ownerAr : r.ownerEn}</p>
                <p className="text-sm text-gray-500 mt-2">{contractLabel(r, isAr)}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to={localePath('/projects')}
            className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white rounded-xl px-6 py-3 hover:bg-[#B78B4E] transition-colors"
          >
            {isAr ? `عرض سجل المشاريع كاملاً (${REFERENCES.length})` : `View the full project record (${REFERENCES.length})`}
            <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
