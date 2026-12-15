export const cybersecurityFoundations = {
  id: 'cybersecurity-foundations',
  title: 'أساسيات الأمن السيبراني',
  titleEn: 'Cybersecurity Foundations',
  category: 'أساسيات الأمن',
  categoryEn: 'Security Foundations',
  difficulty: 'مبتدئ',
  difficultyEn: 'Beginner',
  icon: '🛡️',
  status: 'available',
  description: 'مسار تعليمي شامل يغطي المفاهيم الأساسية للأمن السيبراني، من المبادئ النظرية إلى التطبيقات العملية.',
  descriptionEn: 'A comprehensive learning path covering cybersecurity fundamentals, from theoretical concepts to practical applications.',
  estimatedHours: 6,
  totalLessons: 3,
  totalModules: 3,
  totalLevels: 1,
  learningObjectives: [
    'فهم المبادئ الأساسية للأمن السيبراني وثالوث CIA',
    'تعلم إنشاء كلمات مرور قوية وتفعيل المصادقة متعددة العوامل',
    'التعرف على رسائل التصيد الإلكتروني وتحليل المؤشرات المشبوهة',
    'تطبيق أفضل الممارسات الأمنية في الحياة الرقمية اليومية'
  ],
  levels: [
    {
      id: 'level-foundations',
      title: 'المستوى الأول: الأساسيات',
      titleEn: 'Level 1: Foundations',
      order: 1,
      description: 'المفاهيم الأساسية التي يقوم عليها مجال الأمن السيبراني بأكمله.',
      modules: [
        {
          id: 'module-intro',
          title: 'مدخل إلى الأمن السيبراني',
          titleEn: 'Introduction to Cybersecurity',
          order: 1,
          description: 'فهم المفاهيم الأساسية للأمن السيبراني، التهديدات الشائعة، وأهمية الحماية الرقمية.',
          lessons: ['intro-cybersecurity'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-auth',
          title: 'إدارة الهوية والمصادقة',
          titleEn: 'Identity & Authentication Management',
          order: 2,
          description: 'تعلم أفضل الممارسات لإنشاء كلمات مرور قوية، المصادقة متعددة العوامل، وإدارة الهوية الرقمية.',
          lessons: ['auth-password-security'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-threats',
          title: 'الوعي بالتهديدات الإلكترونية',
          titleEn: 'Threat Awareness',
          order: 3,
          description: 'تعلم كيفية التعرف على رسائل التصيد الإلكتروني، تقنيات الهندسة الاجتماعية، وكيفية حماية نفسك ومؤسستك.',
          lessons: ['phishing-detection'],
          labs: ['phishing-investigation'],
          assessments: []
        }
      ]
    }
  ]
};
