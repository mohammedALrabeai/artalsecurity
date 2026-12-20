import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Hero } from '../components/Hero';
import { TrustBadges } from '../components/TrustBadges';
import { AboutSection } from '../components/AboutSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { OperationsControlSection } from '../components/OperationsControlSection';
import { ServicesSection } from '../components/ServicesSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ClientsSection } from '../components/ClientsSection';
import { CertificatesSection } from '../components/CertificatesSection';
import { MaintenanceSection } from '../components/MaintenanceSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FAQSection } from '../components/FAQSection';

export function HomePage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <>
      <SEO
        title={
          isAr
            ? 'شركة حراسات أمنية في السعودية — مرخّصة (361) | أرتال الموحدة'
            : 'Security Guarding Company in Saudi Arabia | Artal Security'
        }
        description={
          isAr
            ? 'أرتال الموحدة شركة حراسات أمنية مرخّصة (361) تؤمّن المصانع والمنشآت التجارية والمشاريع والجهات الحكومية في كل مناطق المملكة على مدار الساعة. اطلب عرض سعر.'
            : 'HCIS-licensed (No. 361) security guarding company securing industrial plants, oil & gas, construction and government sites across Saudi Arabia, 24/7.'
        }
        keywords={
          isAr
            ? 'شركة حراسات أمنية, شركة أمن وحراسة, حراسات أمنية صناعية, حراسة منشآت, شركة حراسات في السعودية, أرتال للحراسات الأمنية'
            : 'security company Saudi Arabia, security guarding, industrial security, facility security, manned guarding Riyadh'
        }
        path="/"
      />
      {/* Buyer-first order: what we do → who trusts us → where → why us. Company story
          (vision, goals, strategies, training, values) lives on /about. */}
      <Hero />
      <TrustBadges />
      <ServicesSection />
      <ClientsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <OperationsControlSection />
      <MaintenanceSection />
      <CertificatesSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
