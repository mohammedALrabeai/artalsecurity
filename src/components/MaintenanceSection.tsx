import { Camera, Shield, Wrench, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function MaintenanceSection() {
  const { t, language } = useLanguage();

  const services = [
    {
      title: t('maint1.title'),
      description: t('maint1.desc'),
    },
    {
      title: t('maint2.title'),
      description: t('maint2.desc'),
    },
    {
      title: t('maint3.title'),
      description: t('maint3.desc'),
    },
    {
      title: t('maint4.title'),
      description: t('maint4.desc'),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#B78B4E]/10 text-[#B78B4E] px-4 py-2 rounded-full mb-4">
            {t('maintenance.badge')}
          </div>
          <h2 className="text-4xl text-gray-900 mb-4">{t('maintenance.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('maintenance.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-start gap-4 mb-8">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-[#B78B4E] rounded-xl flex items-center justify-center">
                  <Wrench className="w-7 h-7 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl text-gray-900 mb-3">{t('maintenance.intro.title')}</h3>
                <p className="text-gray-600 text-lg">
                  {t('maintenance.intro.desc')}
                </p>
              </div>
            </div>

            {/* Services List */}
            <div className="space-y-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#B78B4E]/10 rounded-lg flex items-center justify-center">
                    <Camera className="w-5 h-5 text-[#B78B4E]" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-[#B78B4E]/10 text-[#96703B] px-4 py-2 rounded-lg">
                <Package className="w-5 h-5" />
                <span>{t('maint.supply')}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#B78B4E]/10 text-[#96703B] px-4 py-2 rounded-lg">
                <Wrench className="w-5 h-5" />
                <span>{t('maint.installation')}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#B78B4E]/10 text-[#96703B] px-4 py-2 rounded-lg">
                <Shield className="w-5 h-5" />
                <span>{t('maint.maintenance')}</span>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Photo 1 */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/images/artal_security18-800.webp"
                alt={language === 'ar' ? 'حارس أرتال يدير جهاز تفتيش الحقائب بالأشعة عند مدخل منشأة' : 'Artal guard operating an X-ray baggage scanner at a facility entrance'}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Photo 2 */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/images/artal_security9-800.webp"
                alt={language === 'ar' ? 'حارس أرتال يفتّش مركبة عند بوابة موقع صناعي' : 'Artal guard inspecting a vehicle at an industrial site gate'}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Photo 3 */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/images/artal_security3-800.webp"
                alt={language === 'ar' ? 'نقطة تفتيش مركبات تديرها أرتال عند مدخل موقع' : 'Artal-run vehicle checkpoint at a site entrance'}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Photo 4 */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/images/artal_security6-800.webp"
                alt={language === 'ar' ? 'حارس أرتال يتحقق من تصريح مركبة ليلاً' : 'Artal guard checking a vehicle permit at night'}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
