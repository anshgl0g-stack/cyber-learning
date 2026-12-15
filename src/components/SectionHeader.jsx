const SectionHeader = ({
  title,
  subtitle,
  icon,
  action,
  className = '',
  titleClassName = '',
  subtitleClassName = '',
}) => {
  return (
    <header className={`section-header ${className}`}>
      <div className="section-header-inner">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="section-header-icon" aria-hidden="true">
              {icon}
            </div>
          )}
          <div className="section-header-text">
            <h2 className={`font-bold text-[var(--clr-text)] ${titleClassName}`}>{title}</h2>
            {subtitle && (
              <p className={`mt-2 text-[var(--clr-text-sec)] max-w-2xl ${subtitleClassName}`}>{subtitle}</p>
            )}
          </div>
        </div>
        {action && (
          <div className="flex-shrink-0 mt-4 md:mt-0">
            {action}
          </div>
        )}
      </div>
    </header>
  );
};

export default SectionHeader;
