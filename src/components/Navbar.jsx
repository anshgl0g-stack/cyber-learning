import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';

const navLinks = [
  { path: '/', label: 'الرئيسية', icon: '🏠' },
  { path: '/learning-path', label: 'مسار التعلم', icon: '🛡️' },
  { path: '/lab', label: 'مختبر السايبر', icon: '🔬' },
  { path: '/progress', label: 'تقدمي', icon: '📊' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`
        fixed top-0 right-0 left-0 z-[var(--z-sticky)]
        h-[var(--header-height)]
        bg-[var(--color-bg-primary)]/90 backdrop-blur-lg
        border-b border-[var(--color-border-primary)]
        transition-all duration-300 ease-out
        ${isScrolled ? 'shadow-lg bg-[var(--color-bg-primary)]/95' : ''}
      `}
      role="banner"
    >
      <nav className="container h-full" aria-label="التنقل الرئيسي">
        <div className="flex h-full items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[var(--color-text-primary)] font-bold text-xl flex-shrink-0"
            aria-label="Cyber Learning - الرئيسية"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] flex items-center justify-center">
              <span className="text-[var(--color-text-inverse)] text-lg">🛡️</span>
            </div>
            <span className="hidden sm:block">Cyber Learning</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-200 ease-out
                    ${isActive
                      ? 'bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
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

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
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
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden absolute top-full right-0 left-0 bg-[var(--color-bg-primary)] border-b border-[var(--color-border-primary)] py-4 animate-slide-in-right"
            role="navigation"
            aria-label="قائمة التنقل للهاتف"
          >
            <div className="container px-4">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`
                        flex items-center gap-3 px-4 py-3.5 rounded-lg text-base font-medium
                        transition-all duration-200
                        ${isActive
                          ? 'bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                        }
                      `}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span aria-hidden="true" className="text-xl">{link.icon}</span>
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
                <div className="pt-4 border-t border-[var(--color-border-primary)] flex flex-col gap-3">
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
      </nav>
    </header>
  );
};

export default Navbar;