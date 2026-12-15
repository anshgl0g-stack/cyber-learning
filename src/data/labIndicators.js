export const labIndicators = [
  {
    id: 'sender',
    label: 'عنوان المرسل مشبوه',
    description: 'النطاق لا يطابق المؤسسة المعلنة (مثال: security@paypal-services.com بدلاً من paypal.com)',
    correct: true,
    explanation: 'المهاجمون يستخدمون نطاقات تشبه النطاقات الحقيقية ولكن مع اختلافات طفيفة (subdomains، typosquatting، أو نطاقات مختلفة تماماً). تحقق دائماً من النطاق الفعلي (الجزء الأخير قبل .com/.sa) وليس الاسم المعروض.',
    category: 'sender'
  },
  {
    id: 'urgency',
    label: 'إلحاح وتهديد بإغلاق الحساب',
    description: 'الرسالة تضغط لاتخاذ إجراء فوري تحت التهديد',
    correct: true,
    explanation: 'خلق شعور بالإلحاح والخوف هو تكتيك هندسة اجتماعية كلاسيكي. المؤسسات الشرعية لا تهدد بإغلاق فوري خلال ساعات عبر البريد الإلكتروني. خذ وقتك للتحقق.',
    category: 'psychological'
  },
  {
    id: 'link',
    label: 'رابط لا يطابق النص المعروض',
    description: 'النص يقول "www.bank.com" لكن الرابط الفعلي يشير لموقع آخر',
    correct: true,
    explanation: 'مرر المؤشر فوق أي رابط (دون النقر) لترى الوجهة الحقيقية في أسفل المتصفح. النص المعروض يمكن أن يكون أي شيء، بينما الرابط الفعلي يكشف الموقع الحقيقي.',
    category: 'technical'
  },
  {
    id: 'attachment',
    label: 'مرفق غير متوقع',
    description: 'فاتورة أو مستند غير مطلوب قد يحتوي على برمجيات خبيثة',
    correct: true,
    explanation: 'المرفقات غير المتوقعة (خاصة .exe، .zip، .scr، .pdf مع macros) هي ناقلة شائعة للبرمجيات الخبيثة. لا تفتح مرفقاً لم تطلبه.',
    category: 'technical'
  },
  {
    id: 'grammar',
    label: 'أخطاء إملائية ونحوية كثيرة',
    description: 'الشركات الكبرى تراجع اتصالاتها بعناية',
    correct: true,
    explanation: 'بينما الهجمات المتطورة (Spear Phishing) قد تكون مكتوبة بإتقان، الأخطاء الكثيرة تشير لهجوم عشوائي منخفض الجهد. لكن غياب الأخطاء لا يضمن السلامة.',
    category: 'content'
  },
  {
    id: 'offer',
    label: 'عرض جيد جداً ليكون حقيقياً',
    description: '"فزت بجائزة"، "استرداد ضريبي كبير" - عروض مبالغ فيها',
    correct: true,
    explanation: 'استغلال الطمع والرغبة في المكاسب السريعة. إذا بدا العرض مبالغاً فيه (جائزة كبيرة، استرداد غير متوقع، وظيفة برواتب خيالية)، فهو غالباً احتيال.',
    category: 'psychological'
  },
  {
    id: 'credentials',
    label: 'طلب كلمة مرور أو رمز تحقق',
    description: 'البنوك لا تطلب كلمات مرور أو رموز OTP عبر البريد الإلكتروني',
    correct: true,
    explanation: 'قاعدة حديدية: لا جهة شرعية تطلب كلمة المرور، رمز التحقق (OTP)، CVV، أو رقم البطاقة الكامل عبر البريد أو الرسائل. هذه البيانات لا تُشارك أبداً.',
    category: 'security'
  },
  {
    id: 'personal',
    label: 'تحية عامة غير شخصية',
    description: '"عزيزي العميل" بدلاً من اسمك الحقيقي',
    correct: true,
    explanation: 'المؤسسات التي لديك حساب فيها تعرف اسمك. التحية العامة ("عزيزي العميل"، "مرحباً") تشير لرسالة جماعية عشوائية. لكن التصيد الموجه قد يستخدم اسمك الحقيقي.',
    category: 'content'
  },
  {
    id: 'https',
    label: 'استخدام HTTPS في الرابط',
    description: 'HTTPS يعني تشفير الاتصال فقط، لا يضمن أن الموقع شرعي',
    correct: false,
    explanation: 'HTTPS (القفل الأخضر) يعني فقط أن الاتصال مشفر بينك وبين الموقع. لا يضمن أن الموقع شرعي أو تابع للمؤسسة المعلنة. المهاجمون يحصلون على شهادات SSL بسهولة لمواقعهم المزيفة.',
    category: 'technical',
    trapType: 'misconception'
  },
  {
    id: 'logo',
    label: 'وجود شعار الشركة في الرسالة',
    description: 'المهاجمون ينسخون الشعارات والتنسيقات بسهولة',
    correct: false,
    explanation: 'الشعار والتنسيق البصري قابلان للنسخ 100% بمجرد حفظ الصورة أو فحص الكود المصدري. المظهر الرسمي لا يثبت الأصالة أبداً.',
    category: 'content',
    trapType: 'misconception'
  },
  {
    id: 'name',
    label: 'ذكر اسمك في الرسالة',
    description: 'التصيد الموجه (Spear Phishing) يستخدم معلوماتك الحقيقية',
    correct: false,
    explanation: 'التصيد الموجه (Spear Phishing) يجمع معلوماتك من LinkedIn، مواقع الشركة، أو تسريبات سابقة، ويستخدمها لكسب ثقتك. ذكر الاسم لا يضمن شرعية الرسالة.',
    category: 'psychological',
    trapType: 'advanced'
  },
  {
    id: 'domain_age',
    label: 'النطاق مسجل منذ سنوات',
    description: 'المهاجمون يمكنهم شراء نطاقات قديمة أو اختراق نطاقات شرعية',
    correct: false,
    explanation: 'عمر النطاق ليس مؤشراً موثوقاً. المهاجمون يشترون نطاقات منتهية الصلاحية ذات سمعة جيدة، أو يخترقون نطاقات شرعية، أو يستخدمون خدمات استضافة موثوقة لمواقعهم المزيفة.',
    category: 'technical',
    trapType: 'misconception'
  }
];

export const sampleEmail = {
  from: '"فريق الأمان في بنك الراجحي" <security@alrajhi-bank-services.xyz>',
  to: 'أنت',
  date: '2024-01-15 14:32',
  subject: '⚠️ تحذير أمني عاجل: حسابك سيتم إغلاقه خلال 24 ساعة',
  body: `
    <div style="font-family: 'IBM Plex Sans Arabic', Arial, sans-serif; direction: rtl; padding: 20px; background: #f5f5f5;">
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <div style="background: #e74c3c; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">⚠️ تنبيه أمني عاجل</h1>
        </div>
        <div style="padding: 30px;">
          <div style="border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 20px;">
            <p style="margin: 5px 0; color: #666; font-size: 14px;"><strong>من:</strong> "فريق الأمان في بنك الراجحي" &lt;security@alrajhi-bank-services.xyz&gt;</p>
            <p style="margin: 5px 0; color: #666; font-size: 14px;"><strong>إلى:</strong> أنت</p>
            <p style="margin: 5px 0; color: #666; font-size: 14px;"><strong>التاريخ:</strong> 2024-01-15 14:32</p>
            <p style="margin: 5px 0; color: #666; font-size: 14px;"><strong>الموضوع:</strong> ⚠️ تحذير أمني عاجل: حسابك سيتم إغلاقه خلال 24 ساعة</p>
          </div>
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

export const getIndicatorById = (id) => labIndicators.find(ind => ind.id === id);

export const getCorrectCount = () => labIndicators.filter(ind => ind.correct).length; // 8
export const getTrapCount = () => labIndicators.filter(ind => !ind.correct).length; // 4
export const getTotalCount = () => labIndicators.length; // 12