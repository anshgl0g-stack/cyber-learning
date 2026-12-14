import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import Card from '../components/Card';
import Button from '../components/Button';

const NotFoundPage = () => {
  return (
    <>
      <Navbar />
      <PageContainer fullHeight className="flex items-center justify-center">
        <Card className="max-w-md w-full text-center p-10">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">الصفحة غير موجودة</h1>
          <p className="text-[var(--color-text-secondary)] mb-6">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button variant="primary" rightIcon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              }>
                العودة للرئيسية
              </Button>
            </Link>
            <Link to="/learning-path">
              <Button variant="outline">
                مسار التعلم
              </Button>
            </Link>
          </div>
        </Card>
      </PageContainer>
      <Footer />
    </>
  );
};

export default NotFoundPage;