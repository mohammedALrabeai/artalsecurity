import { useState } from 'react';
import { FileText, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { QuoteModal } from './QuoteModal';

const WHATSAPP = 'https://wa.me/966133449993';
const PHONE = 'tel:+966133449993';

function track(event: string) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event, source: 'mobile_bar' });
}

/**
 * Slim action bar pinned to the bottom of the screen on phones only.
 * Replaces the floating quote card that used to cover ~40% of the viewport.
 * Desktop keeps the header's quote button and the floating contact menu.
 */
export function MobileActionBar() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 shadow-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="flex items-stretch gap-2 px-3 py-2">
          <button
            type="button"
            onClick={() => { track('quote_open'); setOpen(true); }}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#B78B4E] text-white rounded-lg py-3 font-semibold"
          >
            <FileText className="w-5 h-5" aria-hidden="true" />
            {isAr ? 'اطلب عرض سعر' : 'Request a Quote'}
          </button>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click')}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B1F3A] text-white rounded-lg py-3 font-semibold"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            {isAr ? 'واتساب' : 'WhatsApp'}
          </a>
          <a
            href={PHONE}
            onClick={() => track('call_click')}
            aria-label={isAr ? 'اتصل بنا' : 'Call us'}
            className="inline-flex items-center justify-center w-12 border border-gray-300 text-[#0B1F3A] rounded-lg"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
