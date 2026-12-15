import { Link } from 'react-router-dom';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/anshgl0g-stack/cyber-learning', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )},
  { label: 'Twitter', href: 'https://twitter.com', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
    </svg>
  )},
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )},
  { label: 'YouTube', href: 'https://youtube.com', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )},
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Cyber Learning - الرئيسية">
              <div className="footer-logo-icon">
                <span>🛡️</span>
              </div>
              <span>Cyber Learning</span>
            </Link>
            <p className="footer-desc">
              منصة تعليمية عربية متخصصة في الأمن السيبراني. نقدم محتوى تفاعلياً عالي الجودة
              لتمكين المتعلمين من مهارات الحماية الرقمية.
            </p>
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-nav" aria-label="روابط المنصة">
            <h4>المنصة</h4>
            <ul>
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/learning-path">مسار التعلم</Link></li>
              <li><Link to="/lab">مختبر السايبر</Link></li>
              <li><Link to="/progress">تقدمي</Link></li>
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="المصادر">
            <h4>المصادر</h4>
            <ul>
              <li><Link to="/glossary">المصطلحات</Link></li>
              <li><Link to="/references">المراجع</Link></li>
              <li><Link to="/faq">الأسئلة الشائعة</Link></li>
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="معلومات عنا">
            <h4>معلومات</h4>
            <ul>
              <li><Link to="/about">من نحن</Link></li>
              <li><Link to="/contribute">المساهمة</Link></li>
              <li><Link to="/contact">التواصل</Link></li>
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="الروابط القانونية">
            <h4>القانونية</h4>
            <ul>
              <li><Link to="/privacy">سياسة الخصوصية</Link></li>
              <li><Link to="/terms">شروط الاستخدام</Link></li>
              <li><Link to="/disclaimer">إخلاء المسؤولية</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Cyber Learning. جميع الحقوق محفوظة.</p>
          <p>منصة تعليمية دفاعية بحتة - لا نقدم أدوات هجومية أو استغلال ثغرات حقيقية</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
