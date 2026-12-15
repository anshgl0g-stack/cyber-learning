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
      className={`page-container ${fullHeight ? 'page-container--full' : ''} ${padded ? '' : 'py-0'} ${className}`}
      {...props}
    >
      <div className="page-inner">{children}</div>
    </main>
  );
});

PageContainer.displayName = 'PageContainer';

export default PageContainer;
