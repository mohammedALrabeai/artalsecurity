import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="hidden md:block fixed bottom-8 right-8 z-50 group bg-[#B78B4E] text-white p-4 rounded-full shadow-2xl hover:shadow-[#B78B4E]/50 transition-all duration-300 hover:scale-110 hover:rotate-12"
          aria-label="Back to top"
        >
          <ArrowUp className="w-6 h-6 group-hover:animate-bounce" />
          
          {/* Ripple Effect */}
          <div className="absolute inset-0 rounded-full bg-[#B78B4E] animate-ping opacity-20" />
        </button>
      )}
    </>
  );
}
