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
  const paddingClass = {
    none: '',
    sm: 'card--p-sm',
    md: 'card--padded',
    lg: 'card--p-lg',
    xl: 'card--p-lg',
  }[padding];

  return (
    <Component
      ref={ref}
      className={`card ${hover ? 'card--hover' : ''} ${bordered ? 'border' : ''} ${paddingClass} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

Card.displayName = 'Card';

export const CardHeader = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`card-header ${className}`} {...props}>
    {children}
  </div>
));

CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef(({ children, className = '', ...props }, ref) => (
  <h3 ref={ref} className={`card-title ${className}`} {...props}>
    {children}
  </h3>
));

CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef(({ children, className = '', ...props }, ref) => (
  <p ref={ref} className={`card-description ${className}`} {...props}>
    {children}
  </p>
));

CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`card-content ${className}`} {...props}>
    {children}
  </div>
));

CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`card-footer ${className}`} {...props}>
    {children}
  </div>
));

CardFooter.displayName = 'CardFooter';

export default Card;
