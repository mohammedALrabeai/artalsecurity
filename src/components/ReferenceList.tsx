import { Link } from 'react-router-dom';
import { Building2, ArrowLeft } from 'lucide-react';
import { useLanguage, useLocalePath } from '../context/LanguageContext';
import { Reference, period, contractLabel } from '../data/references';

interface ReferenceListProps {
  items: Reference[];
  title: string;
  /** أقصى عدد يُعرض قبل رابط «كل المشاريع» */
  limit?: number;
}

/** قائمة مشاريع مختصرة (لصفحات القطاعات/المدن/من نحن) + رابط لصفحة /projects */
export function ReferenceList({ items, title, limit = 6 }: ReferenceListProps) {
  const { language } = useLanguage();
  const localePath = useLocalePath();
  const isAr = language === 'ar';
  if (items.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">{title}</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {items.slice(0, limit).map((r) => (
          <div key={r.order} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <Building2 className="w-6 h-6 text-[#B78B4E] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-[#0B1F3A] leading-snug">{isAr ? r.projectAr : r.projectEn}</h3>
                <p className="text-sm text-gray-700 mt-1">{isAr ? r.ownerAr : r.ownerEn}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {contractLabel(r, isAr)} · <span dir="ltr">{period(r, isAr)}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Link
        to={localePath('/projects')}
        className="inline-flex items-center gap-2 mt-5 text-[#B78B4E] font-semibold hover:underline"
      >
        {isAr ? 'عرض جميع مشاريعنا' : 'View all our projects'}
        <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
      </Link>
    </section>
  );
}
