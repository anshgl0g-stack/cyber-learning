import { additionalLessons } from './additionalLessons.js'

export const learningPath = {
  id: 'cybersecurity-fundamentals',
  title: 'أساسيات الأمن السيبراني',
  description: 'مسار تعليمي شامل يغطي المفاهيم الأساسية للأمن السيبراني، من المبادئ النظرية إلى التطبيقات العملية.',
  icon: '🛡️',
  totalLessons: 3,
  estimatedHours: 6,
  lessons: [
    {
      id: 'intro-cybersecurity',
      level: 1,
      title: 'مقدمة في الأمن السيبراني',
      slug: 'intro-cybersecurity',
      description: 'فهم المفاهيم الأساسية للأمن السيبراني، التهديدات الشائعة، وأهمية الحماية الرقمية.',
      objectives: [
        'تعريف الأمن السيبراني وأهميته',
        'فهم أنواع التهديدات السيبرانية الرئيسية',
        'التعرف على مبادئ CIA Triad',
        'فهم دور الأمن السيبراني في حماية المؤسسات والأفراد'
      ],
      duration: '45 دقيقة',
      order: 1,
      terminology: [
        { en: 'Cybersecurity', ar: 'الأمن السيبراني - حماية الأنظمة والشبكات والبرامج من الهجمات الرقمية' },
        { en: 'Threat', ar: 'التهديد - أي خطر محتمل يمكن أن يستغل ثغرة لإلحاق الضرر' },
        { en: 'Vulnerability', ar: 'الثغرة - ضعف في النظام يمكن استغلاله من قبل التهديدات' },
        { en: 'Risk', ar: 'المخاطر - احتمال استغلال ثغرة بواسطة تهديد وما يترتب على ذلك من تأثير' },
        { en: 'CIA Triad', ar: 'ثالوث CIA - سرية، تكامل، وتوافر (Confidentiality, Integrity, Availability)' }
      ]
    },
    {
      id: 'auth-password-security',
      level: 1,
      title: 'المصادقة وأمان كلمات المرور',
      slug: 'auth-password-security',
      description: 'تعلم أفضل الممارسات لإنشاء كلمات مرور قوية، المصادقة متعددة العوامل، وإدارة الهوية الرقمية.',
      objectives: [
        'فهم أهمية كلمات المرور القوية',
        'تعلم تقنيات إنشاء كلمات مرور آمنة',
        'فهم المصادقة متعددة العوامل (MFA)',
        'التعرف على مخاطر إعادة استخدام كلمات المرور',
        'استخدام مديري كلمات المرور بفعالية'
      ],
      duration: '60 دقيقة',
      order: 2,
      terminology: [
        { en: 'Authentication', ar: 'المصادقة - عملية التحقق من هوية المستخدم' },
        { en: 'Multi-Factor Authentication (MFA)', ar: 'المصادقة متعددة العوامل - استخدام أكثر من طريقة للتحقق من الهوية' },
        { en: 'Password Manager', ar: 'مدير كلمات المرور - أداة لتخزين وإنشاء كلمات مرور قوية بشكل آمن' },
        { en: 'Brute Force Attack', ar: 'هجوم القوة الغاشمة - تجربة جميع التركيبات الممكنة لكلمة المرور' },
        { en: 'Credential Stuffing', ar: 'حشو بيانات الاعتماد - استخدام كلمات مرور مسربة من موقع على مواقع أخرى' }
      ]
    },
    {
      id: 'phishing-detection',
      level: 1,
      title: 'اكتشاف التصيد الإلكتروني',
      slug: 'phishing-detection',
      description: 'تعلم كيفية التعرف على رسائل التصيد الإلكتروني، تقنيات الهندسة الاجتماعية، وكيفية حماية نفسك ومؤسستك.',
      objectives: [
        'فهم ما هو التصيد الإلكتروني وأنواعه',
        'التعرف على علامات التحذير في الرسائل المشبوهة',
        'تحليل عناوين URL والمرفقات المشبوهة',
        'فهم تقنيات الهندسة الاجتماعية المستخدمة',
        'تعلم خطوات الإبلاغ عن محاولات التصيد'
      ],
      duration: '50 دقيقة',
      order: 3,
      terminology: [
        { en: 'Phishing', ar: 'التصيد الإلكتروني - محاولة احتيالية للحصول على معلومات حساسة عبر التظاهر بكيان موثوق' },
        { en: 'Spear Phishing', ar: 'التصيد الموجه - هجوم تصيد مستهدف لفرد أو مؤسسة محددة' },
        { en: 'Social Engineering', ar: 'الهندسة الاجتماعية - التلاعب النفسي لخداع الأشخاص للكشف عن معلومات سرية' },
        { en: 'Spoofing', ar: 'انتحال الهوية - تزوير عنوان المرسل أو الموقع الإلكتروني ليبدو موثوقاً' },
        { en: 'URL Obfuscation', ar: 'إخفاء عنوان URL - تقنيات لإخفاء الوجهة الحقيقية للرابط' }
      ]
    }
  ]
};

learningPath.lessons = [...learningPath.lessons, ...additionalLessons]
  .sort((a, b) => a.level - b.level)
  .map((lesson, index) => ({ ...lesson, order: index + 1 }))

learningPath.totalLessons = learningPath.lessons.length
learningPath.levels = [
  { id: 1, title: 'أساسيات الأمن السيبراني', range: [1, 10] },
  { id: 2, title: 'أمن الأنظمة والحسابات', range: [11, 20] },
  { id: 3, title: 'أمن الشبكات والويب', range: [21, 30] },
  { id: 4, title: 'العمليات الأمنية والاستجابة للحوادث', range: [31, 40] },
  { id: 5, title: 'الدفاع المتقدم والاستعداد المهني', range: [41, 50] },
]