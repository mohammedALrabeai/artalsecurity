import { Menu, X, Languages } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage, useLocalePath, swapLocalePath } from '../context/LanguageContext';
import { QuoteButton } from './QuoteButton';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const localePath = useLocalePath();
  const isHomePage = location.pathname === '/' || location.pathname === '/ar';

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScrollProgress(progress);
      
      // Check if scrolled
      setIsScrolled(window.pageYOffset > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: t('nav.home'), href: '/', type: 'route' },
    { label: t('nav.about'), href: '/about', type: 'route' },
    { label: t('nav.services'), href: '/services', type: 'route' },
    { label: language === 'ar' ? 'مشاريعنا' : 'Projects', href: '/projects', type: 'route' },
    { label: language === 'ar' ? 'المدوّنة' : 'Blog', href: '/blog', type: 'route' },
    { label: t('nav.careers'), href: 'https://jobs.artalsecurity.com/', type: 'external' },
    { label: t('nav.contact'), href: '/contact', type: 'route' },
  ];

  const toggleLanguage = () => {
    const target = language === 'en' ? 'ar' : 'en';
    navigate(swapLocalePath(location.pathname, target));
  };

  const handleNavClick = (item: typeof menuItems[0]) => {
    setIsMenuOpen(false);
    
    if (item.type === 'anchor' && !isHomePage) {
      // If on a different page, go to the locale home then scroll to the anchor
      window.location.href = localePath('/') + item.href;
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-white/90 backdrop-blur-sm shadow-md'
    }`}>
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-[#B78B4E] via-[#CDA86B] to-[#B78B4E] transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to={localePath('/')} className="flex items-center gap-3">
            <img
              src="/images/mark.png"
              alt=""
              width={243}
              height={323}
              className={`h-12 w-auto transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`}
            />
            <div>
              <p className="hidden sm:block text-xl text-gray-900">{t('company.name')}</p>
              <p className="sm:hidden text-lg font-semibold text-gray-900">
                {language === 'ar' ? 'أرتال للحراسات الأمنية' : 'Artal Security'}
              </p>
              <p className="hidden sm:block text-sm text-gray-600">{t('company.tagline')}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {menuItems.map((item) => (
              item.type === 'route' ? (
                <Link
                  key={item.label}
                  to={localePath(item.href)}
                  className="text-gray-700 hover:text-[#B78B4E] transition-all duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B78B4E] group-hover:w-full transition-all duration-300" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item)}
                  className="text-gray-700 hover:text-[#B78B4E] transition-all duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B78B4E] group-hover:w-full transition-all duration-300" />
                </a>
              )
            ))}
            
            {/* Quote Button */}
            <QuoteButton size="sm" />
            
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              <Languages className="w-4 h-4" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
              className="bg-[#B78B4E] text-white p-2 rounded-lg hover:bg-[#96703B] transition-all duration-300"
            >
              <Languages className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              className="text-gray-700"
              aria-label={language === 'en' ? (isMenuOpen ? 'Close menu' : 'Open menu') : (isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة')}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200">
            {menuItems.map((item) => (
              item.type === 'route' ? (
                <Link
                  key={item.label}
                  to={localePath(item.href)}
                  className="block py-2 text-gray-700 hover:text-[#B78B4E] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="block py-2 text-gray-700 hover:text-[#B78B4E] transition-colors"
                  onClick={() => handleNavClick(item)}
                >
                  {item.label}
                </a>
              )
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}