export const caseCatalog = [
  {
    id: 'case-001',
    title: 'الرسالة المشبوهة',
    titleEn: 'The Suspicious Email',
    caseId: 'CASE-001',
    category: 'التحقيق في التصيد الإلكتروني',
    categoryEn: 'Phishing Investigation',
    difficulty: 'مبتدئ',
    difficultyEn: 'Beginner',
    status: 'available',
    icon: '📧',
    estimatedDuration: '30 دقيقة',
    requiredSkills: ['skill-phishing'],
    skillsGained: ['skill-phishing', 'skill-email-security'],
    description: 'منظمة خيالية تتلقى رسالة بريد إلكتروني مشبوهة تبلغ عن مشكلة أمنية في الحساب. يجب على المتدرب التحقيق في الأدلة المتاحة وتحديد ما إذا كانت الرسالة موثوقة.',
    descriptionEn: 'A fictional organization receives a suspicious email reporting an account security issue. The trainee must investigate available evidence and determine if the email is trustworthy.',
    story: `تلقت شركة "ألفا للتقنيات" رسالة بريد إلكتروني behauptت بأن حساب أحد موظفيها سيتعرض للإغلاق خلال 24 ساعة بسبب نشاط مشبوه. تحتوي الرسالة على رابط للتحقق من الهوية ورمز طلب فوري. عليك التحقيق في هذه الرسالة وتحديد ما إذا كانت محاولة تصيد إلكتروني أم رسالة شرعية.`,
    objectives: [
      'فحص معلومات المرسل والتحقق من النطاق الفعلي',
      'مراجعة خصائص الرسالة والنبرة المستخدمة',
      'تحديد المؤشرات المشبوهة في المحتوى',
      'مراجعة الأدلة المتاحة وتوثيق النتائج',
      'تقديم结论 التحقيق النهائي'
    ],
    evidence: [
      {
        id: 'email',
        title: 'الرسالة الإلكترونية',
        type: 'email',
        description: 'نسخة من الرسالة المشبوهة الواردة للموظف'
      },
      {
        id: 'sender-analysis',
        title: 'تحليل المرسل',
        type: 'technical',
        description: 'تفاصيل نطاق المرسل وعنوان البريد'
      },
      {
        id: 'link-inspection',
        title: 'فحص الروابط',
        type: 'technical',
        description: 'الوجهات الفعلية للروابط المرفقة في الرسالة'
      }
    ],
    labId: 'phishing-investigation',
    relatedLesson: 'phishing-detection'
  },
  {
    id: 'case-002',
    title: 'تسجيل الدخول المشبوه',
    titleEn: 'Suspicious Login Activity',
    caseId: 'CASE-002',
    category: 'مراقبة الحسابات',
    categoryEn: 'Account Monitoring',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    status: 'planned',
    icon: '🔐',
    estimatedDuration: '45 دقيقة',
    requiredSkills: ['skill-authentication', 'skill-mfa'],
    skillsGained: ['skill-mfa'],
    description: 'تسجيل دخول غير معتاد من موقع جغرافي مختلف يستدعي التحقيق.',
    descriptionEn: 'An unusual login from a different geographic location requires investigation.',
    story: '',
    objectives: [],
    evidence: [],
    relatedLesson: null
  },
  {
    id: 'case-003',
    title: 'تنبيه أمني من البريد الإلكتروني',
    titleEn: 'Suspicious Email Security Alert',
    caseId: 'CASE-003',
    category: 'تنبيهات الأمان',
    categoryEn: 'Security Alerts',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    status: 'planned',
    icon: '🚨',
    estimatedDuration: '40 دقيقة',
    requiredSkills: ['skill-phishing', 'skill-email-security'],
    skillsGained: [],
    description: 'تنبيه أمني تلقائي يكشف عن رسالة بريد إلكتروني مشبوهة داخل الشبكة.',
    descriptionEn: 'An automated security alert detects a suspicious email within the network.',
    story: '',
    objectives: [],
    evidence: [],
    relatedLesson: null
  }
];

export const getCaseById = (id) => caseCatalog.find(c => c.id === id);
export const getAvailableCases = () => caseCatalog.filter(c => c.status === 'available');
export const getPlannedCases = () => caseCatalog.filter(c => c.status === 'planned');
