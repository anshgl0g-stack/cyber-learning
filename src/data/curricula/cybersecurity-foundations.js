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
  estimatedHours: 35,
  totalLessons: 50,
  totalModules: 10,
  totalLevels: 5,
  learningObjectives: [
    'فهم المبادئ الأساسية للأمن السيبراني وثالوث CIA',
    'تعلم إنشاء كلمات مرور قوية وتفعيل المصادقة متعددة العوامل',
    'التعرف على رسائل التصيد الإلكتروني وتحليل المؤشرات المشبوهة',
    'فهم أساسيات الشبكات وأمان تطبيقات الويب',
    'تعلم أسس الأمن الدفاعي واستجابة الحوادث',
    'فهم مبادئ التطوير الآمن وأمن السحابة والأخلاقيات المهنية'
  ],
  levels: [
    {
      id: 'level-1',
      title: 'المستوى الأول: أسس الأمن السيبراني',
      titleEn: 'Level 1: Cybersecurity Foundations',
      order: 1,
      description: 'المفاهيم الأساسية التي يقوم عليها مجال الأمن السيبراني بأكمله.',
      modules: [
        {
          id: 'module-1-1',
          title: 'مقدمة في الأمن السيبراني',
          titleEn: 'Introduction to Cybersecurity',
          order: 1,
          description: 'فهم المفاهيم الأساسية للأمن السيبراني، التهديدات الشائعة، وأهمية الحماية الرقمية.',
          lessons: ['intro-cybersecurity', 'lesson-cia-triad', 'lesson-digital-assets-risks', 'lesson-common-threats', 'lesson-security-mindset'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-1-2',
          title: 'التوعية بالتهديدات',
          titleEn: 'Threat Awareness',
          order: 2,
          description: 'التعرف على البرمجيات الخبيثة، الهندسة الاجتماعية، التصيد الإلكتروني، وكيفية تقييم المخاطر الأساسية.',
          lessons: ['lesson-malware-types', 'lesson-social-engineering', 'phishing-detection', 'lesson-suspicious-websites', 'lesson-risk-assessment'],
          labs: [],
          assessments: []
        }
      ]
    },
    {
      id: 'level-2',
      title: 'المستوى الثاني: الهوية والحسابات وأمان الأجهزة',
      titleEn: 'Level 2: Identity, Accounts and Device Security',
      order: 2,
      description: 'تعلم المصادقة، كلمات المرور، المصادقة متعددة العوامل، وأمان الأجهزة الشخصية.',
      modules: [
        {
          id: 'module-2-1',
          title: 'المصادقة وإدارة الهوية',
          titleEn: 'Authentication and Identity',
          order: 1,
          description: 'فهم الفرق بين المصادقة والتفويض، وأمان كلمات المرور، والمصادقة متعددة العوامل.',
          lessons: ['lesson-auth-vs-authz', 'auth-password-security', 'lesson-mfa', 'lesson-account-recovery', 'lesson-session-management'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-2-2',
          title: 'أمان الأجهزة الشخصية',
          titleEn: 'Personal Device Security',
          order: 2,
          description: 'أمان أنظمة التشغيل، التحديثات والتصحيحات، أذونات التطبيقات، والتعامل الآمن مع الملفات والنسخ الاحتياطي.',
          lessons: ['lesson-os-security', 'lesson-updates-patches', 'lesson-app-permissions', 'lesson-secure-file-handling', 'lesson-backups-recovery'],
          labs: [],
          assessments: []
        }
      ]
    },
    {
      id: 'level-3',
      title: 'المستوى الثالث: الشبكات وأساسيات الويب',
      titleEn: 'Level 3: Networks and Web Fundamentals',
      order: 3,
      description: 'تعلم كيف تعمل الشبكات، عناوين IP، DNS، HTTP/HTTPS، أمان الواي فاي، وتطبيقات الويب.',
      modules: [
        {
          id: 'module-3-1',
          title: 'أساسيات الشبكات',
          titleEn: 'Networking Foundations',
          order: 1,
          description: 'كيف تعمل شبكات الكمبيوتر، عناوين IP والمنافذ والبروتوكولات، DNS، وHTTP/HTTPS.',
          lessons: ['lesson-how-networks-work', 'lesson-ip-ports-protocols', 'lesson-dns-domain-names', 'lesson-http-https', 'lesson-wifi-security'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-3-2',
          title: 'الويب وأمان التطبيقات',
          titleEn: 'Web and Application Security',
          order: 2,
          description: 'كيف تعمل مواقع وتطبيقات الويب، ملفات تعريف الارتباط والجلسات، مخاطر الويب الشائعة، والتحقق من المدخلات.',
          lessons: ['lesson-how-websites-work', 'lesson-cookies-sessions', 'lesson-web-security-risks', 'lesson-input-validation', 'lesson-secure-web-design'],
          labs: [],
          assessments: []
        }
      ]
    },
    {
      id: 'level-4',
      title: 'المستوى الرابع: الأمن الدفاعي والاستجابة للحوادث',
      titleEn: 'Level 4: Defensive Security and Incident Response',
      order: 4,
      description: 'تعلم مراكز العمليات الأمنية، سجلات النظام، التنبيهات الأمنية، والكشف عن النشاط المشبوه والاستجابة للحوادث.',
      modules: [
        {
          id: 'module-4-1',
          title: 'المراقبة الأمنية',
          titleEn: 'Security Monitoring',
          order: 1,
          description: 'مقدمة لمراكز العمليات الأمنية (SOC)، سجلات النظام، التنبيهات الأمنية وتصنيف الأحداث.',
          lessons: ['lesson-soc-intro', 'lesson-system-logs', 'lesson-alert-classification', 'lesson-suspicious-activity', 'lesson-false-positives'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-4-2',
          title: 'استجابة الحوادث',
          titleEn: 'Incident Response',
          order: 2,
          description: 'أساسيات استجابة الحوادث، التحقيق في التنبيه الأمني، جمع الأدلة، الاحتواء والتعافي، وسياسات الأمن والإبلاغ.',
          lessons: ['lesson-incident-response-fundamentals', 'lesson-investigating-alert', 'lesson-evidence-collection', 'lesson-containment-recovery', 'lesson-security-policies'],
          labs: ['phishing-investigation'],
          assessments: []
        }
      ]
    },
    {
      id: 'level-5',
      title: 'المستوى الخامس: التطوير الآمن والسحابة والأساسيات المهنية',
      titleEn: 'Level 5: Secure Development, Cloud and Professional Foundations',
      order: 5,
      description: 'تعلم مبادئ الترميز الآمن، أخطاء البرامج الشائعة، إدارة الإصدارات والأسرار، وأمن الحوسبة السحابية، والأخلاقيات والمسارات المهنية.',
      modules: [
        {
          id: 'module-5-1',
          title: 'التطوير الآمن وأمن السحابة',
          titleEn: 'Secure Development and Cloud Security',
          order: 1,
          description: 'مبادئ الترميز الآمن، أخطاء البرامج الشائعة، إدارة الإصدارات والأسرار، وأمن الحوسبة السحابية وخصوصية البيانات.',
          lessons: ['lesson-secure-coding', 'lesson-software-security-mistakes', 'lesson-version-control-secrets', 'lesson-cloud-security', 'lesson-data-privacy-cloud'],
          labs: [],
          assessments: []
        },
        {
          id: 'module-5-2',
          title: 'الأخلاقيات والأساسيات المهنية',
          titleEn: 'Ethics and Practical Career Foundations',
          order: 2,
          description: 'أخلاقيات الأمن السيبراني والحدود القانونية، الكشف المسؤول عن الثغرات، بناء مختبر دفاعي آمن، والمسارات المهنية.',
          lessons: ['lesson-cybersecurity-ethics', 'lesson-responsible-disclosure', 'lesson-defensive-lab', 'lesson-cybersecurity-careers', 'lesson-final-review'],
          labs: [],
          assessments: []
        }
      ]
    }
  ]
};
