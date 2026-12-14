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
    <header className={`mb-10 md:mb-14 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-start gap-3">
          {icon && (
            <div
              className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-accent-primary-light)] flex items-center justify-center text-[var(--color-accent-primary)]"
              aria-hidden="true"
            >
              {icon}
            </div>
          )}
          <div>
            <h2 className={`font-bold text-[var(--color-text-primary)] ${titleClassName}`}>
              {title}
            </h2>
            {subtitle && (
              <p className={`mt-2 text-[var(--color-text-secondary)] max-w-2xl ${subtitleClassName}`}>
                {subtitle}
              </p>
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