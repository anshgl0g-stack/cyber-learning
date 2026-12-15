import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';

const navLinks = [
  { path: '/', label: 'الرئيسية' },
  { path: '/learning-path', label: 'مسار التعلم' },
  { path: '/lab', label: 'مختبر السايبر' },
  { path: '/progress', label: 'تقدمي' },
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
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar-link ${isActive ? 'navbar-link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="navbar-cta">
          <Link to="/learning-path">
            <Button variant="ghost" size="sm">
              استكشاف الدروس
            </Button>
          </Link>
          <Link to="/learning-path">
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
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`navbar-mobile-link ${isActive ? 'navbar-mobile-link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="navbar-mobile-cta">
                <Link to="/learning-path">
                  <Button variant="outline" fullWidth>
                    استكشاف الدروس
                  </Button>
                </Link>
                <Link to="/learning-path">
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
