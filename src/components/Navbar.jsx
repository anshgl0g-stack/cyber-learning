import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';

const navLinks = [
  { path: '/', label: 'الرئيسية' },
  { path: '/curricula', label: 'المناهج' },
  { path: '/learning-path', label: 'التعلم' },
  { path: '/lab', label: 'المختبرات' },
  { path: '/skill-tree', label: 'المهارات' },
  { path: '/case-files', label: 'القضايا' },
  { path: '/portfolio', label: 'المحفظة' },
  { path: '/progress', label: 'تقدمي' },
];

const secondaryLinks = [
  { path: '/soc', label: 'محاكي SOC' },
  { path: '/terminal', label: 'المحطة الطرفية' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsMobileMenuOpen(false), [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
      role="banner"
    >
      <nav className="navbar-inner container" aria-label="التنقل الرئيسي">
        <Link
          to="/"
          className="navbar-brand"
          aria-label="Cyber Learning - الرئيسية"
        >
          <div className="navbar-brand-icon">
            <span>🛡️</span>
          </div>
          <span className="navbar-brand-text">Cyber Learning</span>
        </Link>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar-link ${isActive(link.path) ? 'navbar-link--active' : ''}`}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-cta">
          <Link to="/curricula">
            <Button variant="ghost" size="sm">
              استكشاف المناهج
            </Button>
          </Link>
          <Link to="/curricula">
            <Button variant="primary" size="sm">
              ابدأ التعلم
            </Button>
          </Link>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="navbar-mobile" id="mobile-menu" role="navigation" aria-label="قائمة التنقل للهاتف">
          <div className="container px-4">
            <div className="navbar-mobile-inner">
              <div className="mb-4">
                <h4 className="text-[var(--clr-text-muted)] text-[var(--fs-xs)] font-medium uppercase tracking-wider mb-3">
                  navigation
                </h4>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`navbar-mobile-link ${isActive(link.path) ? 'navbar-mobile-link--active' : ''}`}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mb-4">
                <h4 className="text-[var(--clr-text-muted)] text-[var(--fs-xs)] font-medium uppercase tracking-wider mb-3">
                  أدوات إضافية
                </h4>
                {secondaryLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`navbar-mobile-link ${isActive(link.path) ? 'navbar-mobile-link--active' : ''}`}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="navbar-mobile-cta">
                <Link to="/curricula">
                  <Button variant="outline" fullWidth>
                    استكشاف المناهج
                  </Button>
                </Link>
                <Link to="/curricula">
                  <Button variant="primary" fullWidth>
                    ابدأ التعلم
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
