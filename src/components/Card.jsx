import { forwardRef } from 'react';

const Card = forwardRef((
  {
    children,
    className = '',
    hover = false,
    bordered = true,
    padding = 'md',
    as: Component = 'div',
    ...props
  },
  ref
) => {
  const baseStyles = `
    bg-[var(--color-bg-card)]
    rounded-xl
    transition-all duration-300 ease-out
  `;

  const borderStyles = bordered
    ? 'border border-[var(--color-border-primary)]'
    : '';

  const hoverStyles = hover
    ? 'hover:bg-[var(--color-bg-card-hover)] hover:border-[var(--color-border-secondary)] hover:shadow-xl hover:-translate-y-1'
    : '';

  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  return (
    <Component
      ref={ref}
      className={`${baseStyles} ${borderStyles} ${hoverStyles} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

Card.displayName = 'Card';

export const CardHeader = forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`mb-4 pb-4 border-b border-[var(--color-border-primary)] ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef(({ children, className = '', ...props }, ref) => (
  <h3
    ref={ref}
    className={`text-xl font-semibold text-[var(--color-text-primary)] ${className}`}
    {...props}
  >
    {children}
  </h3>
));

CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef(({ children, className = '', ...props }, ref) => (
  <p
    ref={ref}
    className={`text-[var(--color-text-secondary)] mt-1 ${className}`}
    {...props}
  >
    {children}
  </p>
));

CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={className}
    {...props}
  >
    {children}
  </div>
));

CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`mt-4 pt-4 border-t border-[var(--color-border-primary)] flex items-center gap-3 ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardFooter.displayName = 'CardFooter';

export default Card;