import { forwardRef } from 'react';

const PageContainer = forwardRef((
  {
    children,
    className = '',
    fullHeight = false,
    padded = true,
    ...props
  },
  ref
) => {
  return (
    <main
      ref={ref}
      className={`
        flex-1 w-full
        ${fullHeight ? 'min-h-[calc(100vh-var(--header-height)-var(--footer-height))]' : ''}
        ${padded ? 'py-12 md:py-16 lg:py-20' : 'py-0'}
        ${className}
      `}
      {...props}
    >
      <div className="container">
        {children}
      </div>
    </main>
  );
});

PageContainer.displayName = 'PageContainer';

export default PageContainer;