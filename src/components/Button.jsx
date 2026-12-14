import { forwardRef } from 'react';

const Button = forwardRef((
  {
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    className = '',
    type = 'button',
    ...props
  },
  ref
) => {
  const baseStyles = `
    inline-flex items-center justify-center font-medium rounded-lg
    transition-all duration-200 ease-out
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    select-none
  `;

  const variants = {
    primary: `
      bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)]
      hover:bg-[var(--color-accent-primary-hover)]
      active:scale-[0.98]
      focus-visible:ring-[var(--color-accent-primary)]
      shadow-md hover:shadow-lg
    `,
    secondary: `
      bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)]
      border border-[var(--color-border-primary)]
      hover:bg-[var(--color-bg-card-hover)]
      hover:border-[var(--color-border-secondary)]
      active:scale-[0.98]
      focus-visible:ring-[var(--color-border-focus)]
    `,
    outline: `
      bg-transparent text-[var(--color-accent-primary)]
      border-2 border-[var(--color-accent-primary)]
      hover:bg-[var(--color-accent-primary-light)]
      active:scale-[0.98]
      focus-visible:ring-[var(--color-accent-primary)]
    `,
    ghost: `
      bg-transparent text-[var(--color-text-secondary)]
      hover:bg-[var(--color-bg-tertiary)]
      hover:text-[var(--color-text-primary)]
      active:scale-[0.98]
      focus-visible:ring-[var(--color-border-focus)]
    `,
    danger: `
      bg-[var(--color-accent-danger)] text-white
      hover:bg-[var(--color-accent-danger)]/90
      active:scale-[0.98]
      focus-visible:ring-[var(--color-accent-danger)]
      shadow-md hover:shadow-lg
    `,
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-7 py-3.5 text-lg gap-2.5',
    xl: 'px-10 py-4 text-xl gap-3',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>جاري التحميل...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
        </>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;