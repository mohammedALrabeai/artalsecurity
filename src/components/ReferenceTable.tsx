import { useLanguage } from '../context/LanguageContext';
import { Reference, period, isDirect } from '../data/references';

/** جدول سجل المشاريع — مشترك بين /projects و /epc-contractors */
export function ReferenceTable({ items }: { items: Reference[] }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-[#0B1F3A] text-white">
          <tr>
            <th className="p-4 text-start font-semibold">#</th>
            <th className="p-4 text-start font-semibold">{isAr ? 'المشروع' : 'Project'}</th>
            <th className="p-4 text-start font-semibold">{isAr ? 'الجهة المالكة' : 'Owner'}</th>
            <th className="p-4 text-start font-semibold">{isAr ? 'المقاول الرئيسي' : 'Main contractor'}</th>
            <th className="p-4 text-start font-semibold">{isAr ? 'الفترة' : 'Period'}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((r, i) => (
            <tr key={r.order} className="border-b border-gray-200">
              <td className="p-4 text-gray-500">{i + 1}</td>
              <td className="p-4 font-semibold text-[#0B1F3A]">{isAr ? r.projectAr : r.projectEn}</td>
              <td className="p-4 text-gray-700">{isAr ? r.ownerAr : r.ownerEn}</td>
              <td className="p-4 text-gray-700">
                {isDirect(r) ? (
                  <span className="text-[#B78B4E] font-semibold">{isAr ? 'أرتال (مباشر)' : 'Artal (direct)'}</span>
                ) : isAr ? (
                  r.contractorAr
                ) : (
                  r.contractorEn
                )}
              </td>
              <td className="p-4 text-gray-700 whitespace-nowrap" dir="ltr">
                {period(r, isAr)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
