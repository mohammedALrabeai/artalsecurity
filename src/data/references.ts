// ─────────────────────────────────────────────────────────────────────────────
//  سجل مراجع مشاريع الحراسة — يُحمّل من content/references.json (يُدار من /admin).
//  يغذّي صفحة /projects وقسم «عملاؤنا» في الرئيسية وقوائم المشاريع في صفحات
//  القطاعات والمدن. contractor فارغ = تعاقد مباشر مع المالك.
// ─────────────────────────────────────────────────────────────────────────────
import data from '../../content/references.json';

export interface Reference {
  order: number;
  projectEn: string;
  projectAr: string;
  ownerEn: string;
  ownerAr: string;
  contractorEn: string;
  contractorAr: string;
  start: number;
  /** سنة الانتهاء، أو "present" للمشاريع المستمرة وقت آخر تحديث للسجل */
  end: string;
  sectors: string[];
  city?: string;
}

export const REFERENCES: Reference[] = [...(data as { items: Reference[] }).items].sort(
  (a, b) => a.order - b.order,
);

export const isDirect = (r: Reference) => !r.contractorEn.trim();

export function period(r: Reference, isAr: boolean): string {
  if (r.end === 'present') return isAr ? `${r.start} – مستمر` : `${r.start} – ongoing`;
  if (r.end === String(r.start)) return String(r.start);
  return `${r.start} – ${r.end}`;
}

export function contractLabel(r: Reference, isAr: boolean): string {
  if (isDirect(r)) return isAr ? 'تعاقد مباشر مع المالك' : 'Direct contract with the owner';
  return isAr ? `عبر المقاول الرئيسي: ${r.contractorAr}` : `Via main contractor: ${r.contractorEn}`;
}

/** الجهات المالكة مرتّبة حسب عدد المشاريع (الأكثر أولاً) */
export function owners(): { en: string; ar: string; count: number }[] {
  const map = new Map<string, { en: string; ar: string; count: number }>();
  for (const r of REFERENCES) {
    const o = map.get(r.ownerEn) ?? { en: r.ownerEn, ar: r.ownerAr, count: 0 };
    o.count += 1;
    map.set(r.ownerEn, o);
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export const referencesForSector = (slug: string) => REFERENCES.filter((r) => r.sectors.includes(slug));
export const referencesForCity = (slug: string) => REFERENCES.filter((r) => r.city === slug);

export const FIRST_YEAR = Math.min(...REFERENCES.map((r) => r.start));

/** المقاولون الرئيسيون الذين عملنا معهم من الباطن، مرتّبين حسب عدد المشاريع */
export function contractors(): { en: string; ar: string; count: number }[] {
  const map = new Map<string, { en: string; ar: string; count: number }>();
  for (const r of REFERENCES) {
    if (isDirect(r)) continue;
    const c = map.get(r.contractorEn) ?? { en: r.contractorEn, ar: r.contractorAr, count: 0 };
    c.count += 1;
    map.set(r.contractorEn, c);
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}
