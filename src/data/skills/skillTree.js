export const skillTree = {
  id: 'cybersecurity-foundations',
  title: 'شجرة المهارات - أساسيات الأمن السيبراني',
  titleEn: 'Skill Tree - Cybersecurity Foundations',
  description: 'خريطة مرئية لمهارات الأمن السيبراني وعلاقاتها بالمتطلبات المسبقة. أكمل المهارات لفتح المهارات المتقدمة.',
  descriptionEn: 'A visual map of cybersecurity skills and their prerequisites. Complete skills to unlock advanced ones.',
  icon: '🌳',
  branches: [
    {
      id: 'branch-fundamentals',
      title: 'أساسيات الأمن',
      titleEn: 'Security Fundamentals',
      icon: '🔒',
      skills: [
        {
          id: 'skill-intro-cybersecurity',
          title: 'مقدمة في الأمن السيبراني',
          titleEn: 'Introduction to Cybersecurity',
          description: 'فهم المفاهيم الأساسية للأمن السيبراني، التهديدات الشائعة، وأهمية الحماية الرقمية.',
          category: 'fundamentals',
          level: 1,
          prerequisite: [],
          lessonId: 'intro-cybersecurity',
          icon: '🛡️'
        },
        {
          id: 'skill-cia-triad',
          title: 'ثالوث CIA',
          titleEn: 'CIA Triad',
          description: 'مبادئ السرية، التكامل، والتوافر كأساس لأي نظام أمني.',
          category: 'fundamentals',
          level: 2,
          prerequisite: ['skill-intro-cybersecurity'],
          icon: '🔐'
        },
        {
          id: 'skill-common-threats',
          title: 'التهديدات الشائعة',
          titleEn: 'Common Threats',
          description: 'فهم أنواع التهديدات السيبرانية بما في ذلك البرمجيات الخبيثة وحجب الخدمة.',
          category: 'fundamentals',
          level: 2,
          prerequisite: ['skill-intro-cybersecurity'],
          icon: '⚠️'
        }
      ]
    },
    {
      id: 'branch-identity',
      title: 'الهوية والمصادقة',
      titleEn: 'Identity & Authentication',
      icon: '🔑',
      skills: [
        {
          id: 'skill-authentication',
          title: 'المصادقة',
          titleEn: 'Authentication',
          description: 'عملية التحقق من هوية المستخدم وأهميتها في حماية الحسابات.',
          category: 'identity',
          level: 1,
          prerequisite: [],
          lessonId: 'auth-password-security',
          icon: '👤'
        },
        {
          id: 'skill-authorization',
          title: 'التفويض',
          titleEn: 'Authorization',
          description: 'منح صلاحيات الوصول للمستخدمين بعد التحقق من هويتهم.',
          category: 'identity',
          level: 2,
          prerequisite: ['skill-authentication'],
          icon: '🚪'
        },
        {
          id: 'skill-password-security',
          title: 'أمان كلمات المرور',
          titleEn: 'Password Security',
          description: 'إنشاء كلمات مرور قوية وفريدة واستخدام مديري كلمات المرور.',
          category: 'identity',
          level: 2,
          prerequisite: ['skill-authentication'],
          lessonId: 'auth-password-security',
          icon: '🔐'
        },
        {
          id: 'skill-mfa',
          title: 'المصادقة متعددة العوامل',
          titleEn: 'Multi-Factor Authentication',
          description: 'إضافة طبقات حماية إضافية oltre كلمة المرور لتأمين الحسابات.',
          category: 'identity',
          level: 3,
          prerequisite: ['skill-password-security'],
          icon: '📱'
        }
      ]
    },
    {
      id: 'branch-threats',
      title: 'الوعي بالتهديدات',
      titleEn: 'Threat Awareness',
      icon: '🎣',
      skills: [
        {
          id: 'skill-phishing',
          title: 'التصيد الإلكتروني',
          titleEn: 'Phishing',
          description: 'التعرف على رسائل التصيد الإلكتروني ومؤشراتها المشبوهة.',
          category: 'threats',
          level: 1,
          prerequisite: [],
          lessonId: 'phishing-detection',
          icon: '🎣'
        },
        {
          id: 'skill-social-engineering',
          title: 'الهندسة الاجتماعية',
          titleEn: 'Social Engineering',
          description: 'فهم تقنيات التلاعب النفسي المستخدمة لخداع المستخدمين.',
          category: 'threats',
          level: 2,
          prerequisite: ['skill-phishing'],
          icon: '🎭'
        },
        {
          id: 'skill-email-security',
          title: 'أمان البريد الإلكتروني',
          titleEn: 'Email Security',
          description: 'تحقيق عملي في رسائل البريد الإلكتروني المشبوهة عبر المختبر التفاعلي.',
          category: 'threats',
          level: 2,
          prerequisite: ['skill-phishing'],
          labId: 'phishing-investigation',
          icon: '📧'
        }
      ]
    }
  ]
};

export const getSkillById = (id) => {
  for (const branch of skillTree.branches) {
    const skill = branch.skills.find((s) => s.id === id);
    if (skill) return skill;
  }
  return null;
};

export const getAllSkills = () => {
  return skillTree.branches.flatMap((b) => b.skills);
};
