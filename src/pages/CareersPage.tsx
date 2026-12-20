import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

export const JOBS_URL = 'https://jobs.artalsecurity.com/';

/**
 * /careers و /ar/careers — التوظيف انتقل بالكامل إلى بوابة التوظيف المستقلة.
 * التحويل الأساسي 301 من public/_redirects (Cloudflare) و .htaccess؛ هذه الصفحة
 * احتياط فقط: noindex + meta refresh + تحويل JS + رابط ظاهر.
 * (كان هنا نموذج تقديم «وهمي» لا يرسل البيانات لأي مكان — أُزيل.)
 */
export function CareersPage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  useEffect(() => {
    window.location.replace(JOBS_URL);
  }, []);

  return (
    <>
      <SEO
        title={isAr ? 'وظائف أرتال للحراسات الأمنية — بوابة التوظيف' : 'Artal Security Careers — Recruitment Portal'}
        description={
          isAr
            ? 'التقديم على وظائف حراس الأمن في أرتال يتم عبر بوابة التوظيف jobs.artalsecurity.com.'
            : 'Apply for Artal security jobs on our recruitment portal jobs.artalsecurity.com.'
        }
        path="/careers"
        noindex
      />
      <Head>
        <meta httpEquiv="refresh" content={`0; url=${JOBS_URL}`} />
      </Head>
      <main className="min-h-screen flex items-center justify-center pt-28 pb-20 px-6 text-center">
        <div>
          <Briefcase className="w-12 h-12 text-[#B78B4E] mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {isAr ? 'انتقل التوظيف إلى بوابة التوظيف' : 'Careers have moved to our recruitment portal'}
          </h1>
          <a href={JOBS_URL} className="text-[#B78B4E] font-semibold underline">
            jobs.artalsecurity.com
          </a>
        </div>
      </main>
    </>
  );
}
