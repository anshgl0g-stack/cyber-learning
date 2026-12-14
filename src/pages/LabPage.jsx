import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/Card';
import Button from '../components/Button';

const LabPage = () => {
  const phishingIndicators = [
    { id: 'sender', label: 'عنوان المرسل مشبوه', description: 'النطاق لا يطابق المؤسسة المعلنة (مثال: security@paypal-services.com بدلاً من paypal.com)', correct: true },
    { id: 'urgency', label: 'إلحاح وتهديد بإغلاق الحساب', description: 'الرسالة تضغط لاتخاذ إجراء فوري تحت التهديد', correct: true },
    { id: 'link', label: 'رابط لا يطابق النص المعروض', description: 'النص يقول "www.bank.com" لكن الرابط الفعلي يشير لموقع آخر', correct: true },
    { id: 'attachment', label: 'مرفق غير متوقع', description: 'فاتورة أو مستند غير مطلوب قد يحتوي على برمجيات خبيثة', correct: true },
    { id: 'grammar', label: 'أخطاء إملائية ونحوية كثيرة', description: 'الشركات الكبرى تراجع اتصالاتها بعناية', correct: true },
    { id: 'offer', label: 'عرض جيد جداً ليكون حقيقياً', description: '"فزت بجائزة"، "استرداد ضريبي كبير" - عروض مبالغ فيها', correct: true },
    { id: 'credentials', label: 'طلب كلمة مرور أو رمز تحقق', description: 'البنوك لا تطلب كلمات مرور أو رموز OTP عبر البريد الإلكتروني', correct: true },
    { id: 'personal', label: 'تحية عامة غير شخصية', description: '"عزيزي العميل" بدلاً من اسمك الحقيقي', correct: true },
    { id: 'https', label: 'استخدام HTTPS في الرابط', description: 'HTTPS يعني تشفير الاتصال فقط، لا يضمن أن الموقع شرعي', correct: false },
    { id: 'logo', label: 'وجود شعار الشركة في الرسالة', description: 'المهاجمون ينسخون الشعارات والتنسيقات بسهولة', correct: false },
    { id: 'name', label: 'ذكر اسمك في الرسالة', description: 'التصيد الموجه (Spear Phishing) يستخدم معلوماتك الحقيقية', correct: false },
    { id: 'domain_age', label: 'النطاق مسجل منذ سنوات', description: 'المهاجمون يمكنهم شراء نطاقات قديمة أو اختراق نطاقات شرعية', correct: false },
  ];

  const sampleEmail = {
    from: '"فريق الأمان في بنك الراجحي" <security@alrajhi-bank-services.xyz>',
    to: 'أنت',
    subject: '⚠️ تحذير أمني عاجل: حسابك سيتم إغلاقه خلال 24 ساعة',
    body: `
      <div style="font-family: Arial, sans-serif; direction: rtl; padding: 20px; background: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="background: #e74c3c; color: white; padding: 20px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">⚠️ تنبيه أمني عاجل</h1>
          </div>
          <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.6; color: #333;">عزيزي العميل،</p>
            <p style="font-size: 16px; line-height: 1.6; color: #333;">تم اكتشاف <strong>نشاط مشبوه</strong> على حسابك البنكي. لحماية أموالك، قمنا بتعليق الحساب مؤقتاً.</p>
            <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; padding: 15px; margin: 20px 0; text-align: center;">
              <p style="margin: 0; color: #856404; font-weight: bold;">⏰ مهلة 24 ساعة فقط لإعادة تفعيل الحساب</p>
            </div>
            <p style="font-size: 16px; line-height: 1.6; color: #333;">يرجى تأكيد هويتك فوراً بالضغط على الزر أدناه:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="http://alrajhi-bank-services.xyz/verify?token=malicious" style="background: #e74c3c; color: white; padding: 15px 40px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">✅ تأكيد الهوية وإلغاء الإغلاق</a>
            </div>
            <p style="font-size: 14px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">إذا لم تقم بهذا الطلب، يرجى تجاهل هذه الرسالة.<br>فريق أمان بنك الراجحي</p>
          </div>
        </div>
      </div>
    `
  };

  const learningNotes = [
    'الرسالة أعلاه مثال تعليمي وهمي بالكامل - لا علاقة لها ببنك الراجحي الحقيقي.',
    'النطاق alrajhi-bank-services.xyz مزيف - البنوك السعودية تستخدم نطاقات .com.sa أو .sa فقط.',
    'الخياران "استخدام HTTPS" و "وجود شعار الشركة" ليست مؤشرات تصيد - المهاجمون يستخدمون HTTPS ويزورون الشعارات بسهولة.',
    'قاعدة ذهبية: لا تدخل بيانات دخول عبر روابط في رسائل البريد. اكتب عنوان البنك يدوياً في المتصفح أو استخدم التطبيق الرسمي.',
  ];

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="🔬"
          title="مختبر التحقيق في رسائل التصيد الإلكتروني"
          subtitle="تدرب على تحليل رسائل البريد الإلكتروني المشبوهة وتحديد مؤشرات التصيد في بيئة آمنة تماماً"
        />

        <div className="space-y-8">
          {/* Email Display */}
          <Card className="overflow-hidden">
            <div className="bg-[var(--color-bg-tertiary)] px-6 py-4 border-b border-[var(--color-border-primary)]">
              <h3 className="font-semibold text-[var(--color-text-primary)]">📧 نموذج رسالة بريد إلكتروني مشبوهة (للتدريب فقط)</h3>
            </div>
            <CardContent className="p-0">
              <div 
                className="email-container p-6"
                dangerouslySetInnerHTML={{ __html: sampleEmail.body }}
              />
            </CardContent>
          </Card>

          {/* Indicators Selection */}
          <Card>
            <CardHeader>
              <CardTitle>حدد مؤشرات التصيد في الرسالة أعلاه</CardTitle>
              <CardDescription>
                اختر جميع المؤشرات الصحيحة الموجودة في الرسالة. بعض الخيارات فخاخ - ليست مؤشرات تصيد حقيقية.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3" role="group" aria-label="مؤشرات التصيد">
                {phishingIndicators.map((indicator, index) => (
                  <label
                    key={indicator.id}
                    className="flex items-start gap-4 p-4 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] hover:border-[var(--color-border-secondary)] cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      className="mt-1 w-5 h-5 rounded border-[var(--color-border-primary)] text-[var(--color-accent-primary)] focus:ring-[var(--color-accent-primary)]"
                      id={`indicator-${indicator.id}`}
                    />
                    <div className="flex-1">
                      <span className="font-medium text-[var(--color-text-primary)] block mb-1">{indicator.label}</span>
                      <span className="text-sm text-[var(--color-text-secondary)]">{indicator.description}</span>
                    </div>
                  </label>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="primary" size="lg" onClick={() => alert('في الإصدار الكامل، سيظهر هنا تقييم فوري مع شرح لكل مؤشر')}>
                  تحقق من إجابتي
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Learning Notes */}
          <Card>
            <CardHeader>
              <CardTitle>💡 ملاحظات تعليمية مهمة</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-[var(--color-text-secondary)]" role="list">
                {learningNotes.map((note, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-primary)]/20 flex items-center justify-center text-[var(--color-accent-primary)] text-sm font-medium">
                      {index + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <div className="text-center">
            <Link to="/learning-path">
              <Button variant="primary" size="lg" rightIcon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              }>
                العودة لمسار التعلم
              </Button>
            </Link>
          </div>
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default LabPage;