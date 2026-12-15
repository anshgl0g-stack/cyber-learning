export const learningPath = {
  id: 'cybersecurity-fundamentals',
  title: 'أساسيات الأمن السيبراني',
  description: 'مسار تعليمي شامل يغطي المفاهيم الأساسية للأمن السيبراني، من المبادئ النظرية إلى التطبيقات العملية.',
  icon: '🛡️',
  totalLessons: 50,
  estimatedHours: 35,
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
          labs: ['lab-digital-assets'],
          assessments: []
        },
        {
          id: 'module-1-2',
          title: 'التوعية بالتهديدات',
          titleEn: 'Threat Awareness',
          order: 2,
          description: 'التعرف على البرمجيات الخبيثة، الهندسة الاجتماعية، التصيد الإلكتروني، وكيفية تقييم المخاطر الأساسية.',
          lessons: ['lesson-malware-types', 'lesson-social-engineering', 'phishing-detection', 'lesson-suspicious-websites', 'lesson-risk-assessment'],
          labs: ['lab-phishing-investigation', 'lab-malware-classification'],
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
      description: 'تعلم مبادئ الترميز الآمن، أخطاء البرامج الشائعة، إدارة الإ secrets، أمن الحوسبة السحابية، والأخلاقيات والمسارات المهنية.',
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
  ],
  lessons: [
    {
      id: 'intro-cybersecurity',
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
      level: 'level-1',
      module: 'module-1-1',
      lessonInModule: 1,
      terminology: [
        { en: 'Cybersecurity', ar: 'الأمن السيبراني - حماية الأنظمة والشبكات والبرامج من الهجمات الرقمية' },
        { en: 'Threat', ar: 'التهديد - أي خطر محتمل يمكن أن يستغل ثغرة لإلحاق الضرر' },
        { en: 'Vulnerability', ar: 'الثغرة - ضعف في النظام يمكن استغلاله من قبل التهديدات' },
        { en: 'Risk', ar: 'المخاطر - احتمال استغلال ثغرة بواسطة تهديد وما يترتب على ذلك من تأثير' },
        { en: 'CIA Triad', ar: 'ثالوث CIA - سرية، تكامل، وتوافر (Confidentiality, Integrity, Availability)' }
      ]
    },
    {
      id: 'lesson-cia-triad',
      title: 'ثالوث CIA: السرية، التكامل، والتوافر',
      titleEn: 'The CIA Triad: Confidentiality, Integrity, Availability',
      slug: 'lesson-cia-triad',
      description: 'تعلم المبادئ الثلاثة الأساسية للأمن السيبراني وكيفية تطبيقها لحماية البيانات والأنظمة.',
      objectives: [
        'فهم مبدأ السرية (Confidentiality) وأهميته',
        'فهم مبدأ التكامل (Integrity) وكيفية الحفاظ عليه',
        'فهم مبدأ التوافر (Availability) وأهميته للأنظمة',
        'تطبيق مبادئ CIA في سيناريوهات عملية',
        'التعرف على التوازن بين المبادئ الثلاثة'
      ],
      duration: '40 دقيقة',
      order: 2,
      level: 'level-1',
      module: 'module-1-1',
      lessonInModule: 2,
      terminology: [
        { en: 'Confidentiality', ar: 'السرية - ضمان عدم الوصول للمعلومات إلا من المصرح لهم' },
        { en: 'Integrity', ar: 'التكامل - ضمان دقة البيانات ومنع تعديلها غير المصرح به' },
        { en: 'Availability', ar: 'التوافر - ضمان إمكانية الوصول للأنظمة والبيانات عند الحاجة' },
        { en: 'Encryption', ar: 'التشفير - تحويل البيانات لشكل غير مقروء بدون مفتاح' },
        { en: 'Access Control', ar: 'التحكم في الوصول - سياسات تحدد من يمكنه الوصول لأي مورد' }
      ]
    },
    {
      id: 'lesson-digital-assets-risks',
      title: 'فهم الأصول الرقمية ومخاطر الأمن',
      titleEn: 'Understanding Digital Assets and Security Risks',
      slug: 'lesson-digital-assets-risks',
      description: 'تحديد الأصول الرقمية التي تحتاج حماية، وفهم المخاطر والتهديدات التي تواجهها.',
      objectives: [
        'تحديد الأنواع المختلفة للأصول الرقمية',
        'فهم مفهوم المخاطر الأمنية وعناصرها',
        'التعرف على الثغرات والتهديدات المرتبطة بالأصول',
        'تقييم تأثير الاختراق على الأصول الرقمية',
        'تطبيق خطوات أساسية لحماية الأصول الرقمية'
      ],
      duration: '40 دقيقة',
      order: 3,
      level: 'level-1',
      module: 'module-1-1',
      lessonInModule: 3,
      terminology: [
        { en: 'Digital Asset', ar: 'الأصل الرقمي - أي بيانات أو أنظمة رقمية ذات قيمة تحتاج حماية' },
        { en: 'Asset Inventory', ar: 'جرد الأصول - قائمة بالأصول الرقمية التي تحتاج حماية' },
        { en: 'Risk', ar: 'المخاطرة - احتمال وقوع حادث أمني وتأثيره' },
        { en: 'Threat', ar: 'التهديد - أي حدث قد يستغل ثغرة لسبب ضرر' },
        { en: 'Vulnerability', ar: 'الثغرة - ضعف في النظام يمكن استغلاله' }
      ]
    },
    {
      id: 'lesson-common-threats',
      title: 'التهديدات السيبرانية الشائعة وفئات الهجمات',
      titleEn: 'Common Cyber Threats and Attack Categories',
      slug: 'lesson-common-threats',
      description: 'استعراض أبرز أنواع التهديدات السيبرانية وفئات الهجمات الشائعة.',
      objectives: [
        'فهم تصنيفات التهديدات السيبرانية الرئيسية',
        'التعرف على البرمجيات الخبيثة بأنواعها',
        'فهم هجمات حجب الخدمة (DoS/DDoS)',
        'التعرف على هجمات الرجل في المنتصف (MitM)',
        'التعرف على حقن الثغرات الشائعة مثل حقن SQL'
      ],
      duration: '45 دقيقة',
      order: 4,
      level: 'level-1',
      module: 'module-1-1',
      lessonInModule: 4,
      terminology: [
        { en: 'Malware', ar: 'البرمجيات الخبيثة - برامج مصممة لإلحاق الضرر أو سرقة البيانات' },
        { en: 'DDoS', ar: 'حجب الخدمة الموزع - إغراق النظام بطلبات لجعله غير متاح' },
        { en: 'Man-in-the-Middle', ar: 'الهجوم من الوسط - اعتراض الاتصالات بين طرفين' },
        { en: 'SQL Injection', ar: 'حقن SQL - استغلال ثغرات تطبيقات الويب لتنفيذ أوامر قاعدة بيانات' },
        { en: 'Ransomware', ar: 'برامج الفدية - تشفر الملفات وتطلب فدية لفك التشفير' }
      ]
    },
    {
      id: 'lesson-security-mindset',
      title: 'عقلية الأمن والسلامة الرقمية اليومية',
      titleEn: 'Security Mindset and Everyday Digital Safety',
      slug: 'lesson-security-mindset',
      description: 'تطوير عقلية أمنية وتطبيق ممارسات السلامة الرقمية في الحياة اليومية.',
      objectives: [
        'فهم مفهوم عقلية الأمن وأهميتها',
        'تطبيق ممارسات آمنة عند استخدام الإنترنت والبريد الإلكتروني',
        'التعرف على محاولات الاحتيال الشائعة في الحياة اليومية',
        'تأمين الأجهزة الشخصية والحسابات الرقمية',
        'تطوير عادات رقمية صحية ومستدامة'
      ],
      duration: '40 دقيقة',
      order: 5,
      level: 'level-1',
      module: 'module-1-1',
      lessonInModule: 5,
      terminology: [
        { en: 'Security Mindset', ar: 'عقلية الأمن - نهج استباقي للتفكير في المخاطر الأمنية' },
        { en: 'Digital Hygiene', ar: 'النظافة الرقمية - ممارسات يومية للحفاظ على الأمان الرقمي' },
        { en: 'Phishing', ar: 'التصيد الإلكتروني - محاولة احتيالية للحصول على معلومات حساسة' },
        { en: 'Social Engineering', ar: 'الهندسة الاجتماعية - التلاعب النفسي لخداع الأشخاص' },
        { en: 'Two-Factor Authentication', ar: 'المصادقة الثنائية - طبقة أمان إضافية لحماية الحسابات' }
      ]
    },
    {
      id: 'lesson-malware-types',
      title: 'البرمجيات الخبيثة: الأنواع الشائعة والمخاطر',
      titleEn: 'Malware: Understanding Common Types and Risks',
      slug: 'lesson-malware-types',
      description: 'تعلم أنواع البرمجيات الخبيثة الشائعة وكيفية حمايتك منها.',
      objectives: [
        'فهم ما هي البرمجيات الخبيثة وأهدافها',
        'التعرف على أنواع الفيروسات والديدان وأحصنة طروادة',
        'فهم برامج الفدية وبرامج التجسس',
        'التعرف على أعراض الإصابة بالبرمجيات الخبيثة',
        'تطبيق خطوات الوقاية من البرمجيات الخبيثة'
      ],
      duration: '45 دقيقة',
      order: 6,
      level: 'level-1',
      module: 'module-1-2',
      lessonInModule: 1,
      terminology: [
        { en: 'Virus', ar: 'الفيروس - برنامج خبيث يلتصق بملفات وينتشر عند تنفيذها' },
        { en: 'Worm', ar: 'الديدان - برمجية خبيثة تتكاثر وتنتشر عبر الشبكات' },
        { en: 'Trojan', ar: 'حصان طروادة - برنامج يتظاهر بأنه مفيد بينما يخفي وظائف خبيثة' },
        { en: 'Spyware', ar: 'برامج التجسس - تراقب نشاط المستخدم سراً' },
        { en: 'Antivirus', ar: 'مكافحة الفيروسات - برنامج للكشف عن البرمجيات الخبيثة وإزالتها' }
      ]
    },
    {
      id: 'lesson-social-engineering',
      title: 'أساسيات الهندسة الاجتماعية',
      titleEn: 'Social Engineering Fundamentals',
      slug: 'lesson-social-engineering',
      description: 'فهم تقنيات التلاعب النفسي المستخدمة لخداع الأشخاص والكشف عن معلومات سرية.',
      objectives: [
        'فهم مفهوم الهندسة الاجتماعية وأهدافها',
        'التعرف على تقنيات الخداع النفسية الشائعة',
        'فهم كيف يستغل المهاجمون العواطف والثقة',
        'التعرف على علامات محاولات الهندسة الاجتماعية',
        'تطبيق خطوات الحماية من الهجمات الاجتماعية'
      ],
      duration: '40 دقيقة',
      order: 7,
      level: 'level-1',
      module: 'module-1-2',
      lessonInModule: 2,
      terminology: [
        { en: 'Social Engineering', ar: 'الهندسة الاجتماعية - التلاعب النفسي لخداع الأشخاص للكشف عن معلومات سرية' },
        { en: 'Pretexting', ar: 'التمويه - خلق سيناريو كاذب لخداع الهدف' },
        { en: 'Baiting', ar: 'الطعم - تقديم شيء جذاب لخداع الضحية' },
        { en: 'Tailgating', ar: 'التتبع - دخول شخص غير مصرح له detrás من شخص مصرح' },
        { en: 'Authority', ar: 'السلطة - التظاهر بأنك شخص ذو سلطة للحصول على معلومات' }
      ]
    },
    {
      id: 'phishing-detection',
      title: 'اكتشاف التصيد الإلكتروني والوقاية منه',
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
      order: 8,
      level: 'level-1',
      module: 'module-1-2',
      lessonInModule: 3,
      terminology: [
        { en: 'Phishing', ar: 'التصيد الإلكتروني - محاولة احتيالية للحصول على معلومات حساسة عبر التظاهر بكيان موثوق' },
        { en: 'Spear Phishing', ar: 'التصيد الموجه - هجوم تصيد مستهدف لفرد أو مؤسسة محددة' },
        { en: 'Social Engineering', ar: 'الهندسة الاجتماعية - التلاعب النفسي لخداع الأشخاص للكشف عن معلومات سرية' },
        { en: 'Spoofing', ar: 'انتحال الهوية - تزوير عنوان المرسل أو الموقع الإلكتروني ليبدو موثوقاً' },
        { en: 'URL Obfuscation', ar: 'إخفاء عنوان URL - تقنيات لإخفاء الوجهة الحقيقية للرابط' }
      ]
    },
    {
      id: 'lesson-suspicious-websites',
      title: 'التعرف على المواقع والرسائل المشبوهة',
      titleEn: 'Recognizing Suspicious Websites and Messages',
      slug: 'lesson-suspicious-websites',
      description: 'تعلم كيفية التمييز بين المواقع الآمنة والمشبوهة، وتحديد الرسائل الاحتيالية.',
      objectives: [
        'فهم كيف تعمل المواقع المزيفة والخداعية',
        'التعرف على علامات الموقع الآمن (HTTPS، القفل، النطاق)',
        'تحليل عناوين URLs للكشف عن الخداع',
        'التعرف على الرسائل الاحتيالية عبر البريد والرسائل النصية',
        'تطبيق خطوات التحقق قبل إدخال أي بيانات شخصية'
      ],
      duration: '40 دقيقة',
      order: 9,
      level: 'level-1',
      module: 'module-1-2',
      lessonInModule: 4,
      terminology: [
        { en: 'Phishing Website', ar: 'موقع تصيد - موقع مزيف يخدع المستخدمين لسرقة بياناتهم' },
        { en: 'Domain Spoofing', ar: 'انتحال النطاق - تزوير اسم النطاق ليبدو موثوقاً' },
        { en: 'URL', ar: 'عنوان URL - عنوان الصفحة على الإنترنت' },
        { en: 'Padlock Icon', ar: 'رمز القفل - مؤشر على أن الاتصال مشفر (HTTPS)' },
        { en: 'Smishing', ar: 'التصيد عبر الرسائل النصية - محاولات احتيالية عبر SMS' }
      ]
    },
    {
      id: 'lesson-risk-assessment',
      title: 'تقييم المخاطر الأساسية والتوعية بالتهديدات',
      titleEn: 'Basic Risk Assessment and Threat Awareness',
      slug: 'lesson-risk-assessment',
      description: 'تعلم أساسيات تقييم المخاطر الأمنية وكيفية تحديد التهديدات وتقييم تأثيرها.',
      objectives: [
        'فهم مفهوم تقييم المخاطر الأمنية',
        'تعلم كيفية تحديد الأصول والتهديدات والثغرات',
        'فهم كيفية حساب مستوى المخاطرة',
        'تعلم كيفية ترتيب أولويات المخاطر',
        'تطبيق خطوات أساسية لتقليل المخاطر'
      ],
      duration: '45 دقيقة',
      order: 10,
      level: 'level-1',
      module: 'module-1-2',
      lessonInModule: 5,
      terminology: [
        { en: 'Risk Assessment', ar: 'تقييم المخاطر - عملية تحديد وتقييم المخاطر الأمنية' },
        { en: 'Threat', ar: 'التهديد - أي حدث قد يستغل ثغرة لسبب ضرر' },
        { en: 'Vulnerability', ar: 'الثغرة - ضعف في النظام يمكن استغلاله' },
        { en: 'Impact', ar: 'التأثير - العواقب المترتبة على وقوع حادث أمني' },
        { en: 'Likelihood', ar: 'الاحتمال - chance وقوع الحادث الأمني' }
      ]
    },
    {
      id: 'lesson-auth-vs-authz',
      title: 'المصادقة مقابل التفويض',
      titleEn: 'Authentication vs. Authorization',
      slug: 'lesson-auth-vs-authz',
      description: 'فهم الفرق الأساسي بين المصادقة (التحقق من الهوية) والتفويض (منح الصلاحيات).',
      objectives: [
        'فهم مفهوم المصادقة وأهميتها',
        'فهم مفهوم التفويض وكيف يختلف عن المصادقة',
        'التعرف على أمثلة عملية للمصادقة والتفويض',
        'فهم تدفق المصادقة ثم التفويض في الأنظمة',
        'تطبيق المفاهيم في سيناريوهات واقعية'
      ],
      duration: '40 دقيقة',
      order: 11,
      level: 'level-2',
      module: 'module-2-1',
      lessonInModule: 1,
      terminology: [
        { en: 'Authentication', ar: 'المصادقة - عملية التحقق من هوية المستخدم' },
        { en: 'Authorization', ar: 'التفويض - عملية منح أو منع الوصول للموارد بعد التحقق من الهوية' },
        { en: 'AuthN', ar: 'اختصار المصادقة (Authentication)' },
        { en: 'AuthZ', ar: 'اختصار التفويض (Authorization)' },
        { en: 'Identity Provider', ar: 'مزود الهوية - نظام يدير هويات المستخدمين ومصادقتهم' }
      ]
    },
    {
      id: 'auth-password-security',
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
      order: 12,
      level: 'level-2',
      module: 'module-2-1',
      lessonInModule: 2,
      terminology: [
        { en: 'Authentication', ar: 'المصادقة - عملية التحقق من هوية المستخدم' },
        { en: 'Multi-Factor Authentication (MFA)', ar: 'المصادقة متعددة العوامل - استخدام أكثر من طريقة للتحقق من الهوية' },
        { en: 'Password Manager', ar: 'مدير كلمات المرور - أداة لتخزين وإنشاء كلمات مرور قوية بشكل آمن' },
        { en: 'Brute Force Attack', ar: 'هجوم القوة الغاشمة - تجربة جميع التركيبات الممكنة لكلمة المرور' },
        { en: 'Credential Stuffing', ar: 'حشو بيانات الاعتماد - استخدام كلمات مرور مسربة من موقع على مواقع أخرى' }
      ]
    },
    {
      id: 'lesson-mfa',
      title: 'المصادقة متعددة العوامل',
      titleEn: 'Multi-Factor Authentication',
      slug: 'lesson-mfa',
      description: 'تعلم كيف تضيف طبقات حماية إضافية لكلمة المرور لتأمين الحسابات.',
      objectives: [
        'فهم مفهوم المصادقة متعددة العوامل وأهميتها',
        'التعرف على أنواع عوامل المصادقة الثلاثة',
        'فهم مزايا وعيوب كل نوع من أنواع MFA',
        'تعلم كيفية تفعيل MFA على الحسابات الشائعة',
        'تطبيق أفضل الممارسات لاستخدام MFA'
      ],
      duration: '45 دقيقة',
      order: 13,
      level: 'level-2',
      module: 'module-2-1',
      lessonInModule: 3,
      terminology: [
        { en: 'Multi-Factor Authentication', ar: 'المصادقة متعددة العوامل - استخدام أكثر من طريقة للتحقق من الهوية' },
        { en: 'Knowledge Factor', ar: 'عامل المعرفة - ما تعرفه (كلمة مرور، رقم سري)' },
        { en: 'Possession Factor', ar: 'عامل الملكية - ما تملكه (هاتف، مفتاح أمني)' },
        { en: 'Inherence Factor', ar: 'عامل الشخصية - ما أنت عليه (بصمة، وجه)' },
        { en: 'OTP', ar: 'كلمة مرور لمرة واحدة - رمز مؤقت يتغير مع كل تسجيل دخول' }
      ]
    },
    {
      id: 'lesson-account-recovery',
      title: 'استعادة الحسابات وحماية الهوية',
      titleEn: 'Account Recovery and Identity Protection',
      slug: 'lesson-account-recovery',
      description: 'تعلم كيفية استعادة الحسابات المسروقة وحماية الهوية الرقمية من السرقة.',
      objectives: [
        'فهم كيف يتم سرقة الهويات الرقمية',
        'تعلم خطوات استعادة الحساب المسروق',
        'فهم كيف تحمي معلوماتك الشخصية من السرقة',
        'التعرف على علامات سرقة الهوية',
        'تطبيق خطوات الوقاية من سرقة الهوية'
      ],
      duration: '40 دقيقة',
      order: 14,
      level: 'level-2',
      module: 'module-2-1',
      lessonInModule: 4,
      terminology: [
        { en: 'Identity Theft', ar: 'سرقة الهوية - سرقة المعلومات الشخصية للاحتيال' },
        { en: 'Account Recovery', ar: 'استعادة الحساب - عملية استعادة الوصول للحساب المسروق' },
        { en: 'Backup Codes', ar: 'رموز الاسترداد - رموز احتياطية للدخول عند فقدان الوصول' },
        { en: 'Security Questions', ar: 'أسئلة أمنية - أسئلة للتحقق من الهوية عند الاستعادة' },
        { en: 'Data Breach', ar: 'انتهاك البيانات - تسريب بيانات المستخدمين من نظام' }
      ]
    },
    {
      id: 'lesson-session-management',
      title: 'إدارة الجلسات والتسجيل الآمن',
      titleEn: 'Session Management and Secure Sign-In',
      slug: 'lesson-session-management',
      description: 'تعلم كيف تعمل جلسات المستخدمين وكيفية تسجيل الدخول والخروج بأمان.',
      objectives: [
        'فهم مفهوم جلسات المستخدمين وكيفية عملها',
        'فهم مخاطر الجلسات غير الآمنة',
        'تعلم كيفية تسجيل الخروج بشكل صحيح',
        'فهم كيف تحمي جلساتك من الاختراق',
        'تطبيق ممارسات آمنة للدخول والخروج من الحسابات'
      ],
      duration: '35 دقيقة',
      order: 15,
      level: 'level-2',
      module: 'module-2-1',
      lessonInModule: 5,
      terminology: [
        { en: 'Session', ar: 'الجلسة - فترة زمنية يبقى فيها المستخدم مسجل الدخول' },
        { en: 'Session Cookie', ar: 'ملف تعريف ارتباط الجلسة - ملف يخزن معلومات الجلسة' },
        { en: 'Session Hijacking', ar: 'اختطاف الجلسة - سرقة جلسة مستخدم للوصول لحسابه' },
        { en: 'Sign Out', ar: 'تسجيل الخروج - إنهاء الجلسة وإلغاء الوصول للمستخدم' },
        { en: 'Single Sign-On', ar: 'تسجيل الدخول الموحد - دخول واحد لعدة أنظمة' }
      ]
    },
    {
      id: 'lesson-os-security',
      title: 'أساسيات أمن أنظمة التشغيل',
      titleEn: 'Operating System Security Fundamentals',
      slug: 'lesson-os-security',
      description: 'تعلم أساسيات securing أنظمة التشغيل Windows، macOS، ولينكس.',
      objectives: [
        'فهم دور نظام التشغيل في الأمن السيبراني',
        'تعلم إعدادات الأمان الأساسية لأنظمة التشغيل',
        'فهم حسابات المستخدمين والصلاحيات',
        'تعلم كيفية تأمين نظام التشغيل الخاص بك',
        'تطبيق ممارسات آمنة لاستخدام نظام التشغيل'
      ],
      duration: '45 دقيقة',
      order: 16,
      level: 'level-2',
      module: 'module-2-2',
      lessonInModule: 1,
      terminology: [
        { en: 'Operating System', ar: 'نظام التشغيل - البرنامج الذي يدير موارد الكمبيوتر' },
        { en: 'User Account', ar: 'حساب المستخدم - هوية تسمح بالوصول للنظام' },
        { en: 'Administrator', ar: 'المشرف - مستخدم لديه صلاحيات كاملة للنظام' },
        { en: 'User Account Control', ar: 'التحكم في حساب المستخدم - ميزة أمان في ويندوز' },
        { en: 'Firewall', ar: 'جدار الحماية - نظام يتحكم في حركة الشبكة الداخلة والخارجة' }
      ]
    },
    {
      id: 'lesson-updates-patches',
      title: 'التحديثات، التصحيحات، ووعي الثغرات',
      titleEn: 'Updates, Patches and Vulnerability Awareness',
      slug: 'lesson-updates-patches',
      description: 'تعلم أهمية تثبيت التحديثات والتصحيحات الأمنية لأنظمة التشغيل والتطبيقات.',
      objectives: [
        'فهم أهمية التحديثات الأمنية',
        'تعلم كيفية تثبيت التحديثات بشكل آمن',
        'فهم ما هي التصحيحات الأمنية ولماذا تهم',
        'التعرف على مخاطر استخدام برمجيات قديمة',
        'تطبيق جدول منتظم للتحديثات'
      ],
      duration: '40 دقيقة',
      order: 17,
      level: 'level-2',
      module: 'module-2-2',
      lessonInModule: 2,
      terminology: [
        { en: 'Security Patch', ar: 'التصحيح الأمني - ت إصلاح لثغرة أمنية في البرمجيات' },
        { en: 'Software Update', ar: 'تحديث البرمجيات - إصدار جديد من البرنامج مع تحسينات' },
        { en: 'Zero-Day', ar: 'ثغرة يوم الصفر - ثغرة غير معروفة وليس لها تصحيح متاح' },
        { en: 'Automatic Updates', ar: 'التحديثات التلقائية - تثبيت التحديثات بدون تدخل المستخدم' },
        { en: 'End of Life', ar: 'نهاية الدعم - توقف المطور عن دعم البرنامج' }
      ]
    },
    {
      id: 'lesson-app-permissions',
      title: 'أذونات التطبيقات والخصوصية',
      titleEn: 'Application Permissions and Privacy',
      slug: 'lesson-app-permissions',
      description: 'تعلم如何ية إدارة أذونات التطبيقات وحماية خصوصيتك على الأجهزة.',
      objectives: [
        'فهم ما هي أذونات التطبيقات ولماذا تطلب',
        'تعلم كيفية مراجعة وإدارة أذونات التطبيقات',
        'فهم الأذونات الحساسة التي يجب الحذر منها',
        'تعلم كيفية حماية خصوصيتك على الهاتف والكمبيوتر',
        'تطبيق ممارسات آمنة عند تثبيت واستخدام التطبيقات'
      ],
      duration: '35 دقيقة',
      order: 18,
      level: 'level-2',
      module: 'module-2-2',
      lessonInModule: 3,
      terminology: [
        { en: 'App Permission', ar: 'إذن التطبيق - طلب التطبيق للوصول لميزة أو بيانات في الجهاز' },
        { en: 'Location Access', ar: 'الوصول للموقع - إذن يسمح للتطبيق بمعرفة موقعك' },
        { en: 'Contacts Access', ar: 'الوصول للجهات contacts - إذن يسمح للتطبيق بقراءة جهات اتصالك' },
        { en: 'Microphone Access', ar: 'الوصول للميكروفون - إذن يسمح للتطبيق بالاستماع للصوت' },
        { en: 'Privacy Settings', ar: 'إعدادات الخصوصية - خيارات تتحكم في مشاركة بياناتك' }
      ]
    },
    {
      id: 'lesson-secure-file-handling',
      title: 'التعامل الآمن مع الملفات وحماية البيانات',
      titleEn: 'Secure File Handling and Data Protection',
      slug: 'lesson-secure-file-handling',
      description: 'تعلم كيفية التعامل الآمن مع الملفات وحماية البيانات الحساسة.',
      objectives: [
        'فهم كيف يمكن للملفات أن تحمل تهديدات أمنية',
        'تعلم كيفية فتح الملفات الواردة بشكل آمن',
        'فهم كيف تحمي الملفات الحساسة بكلمة مرور',
        'تعلم كيفية حذف الملفات بشكل آمن',
        'تطبيق ممارسات آمنة لإدارة الملفات والبيانات'
      ],
      duration: '40 دقيقة',
      order: 19,
      level: 'level-2',
      module: 'module-2-2',
      lessonInModule: 4,
      terminology: [
        { en: 'File Encryption', ar: 'تشفير الملفات - حماية الملفات بكلمة مرور أو مفتاح' },
        { en: 'Malicious File', ar: 'ملف خبيث - ملف يحتوي على كود ضار يمكن أن يضر النظام' },
        { en: 'Secure Delete', ar: 'الحذف الآمن - حذف الملفات بشكل لا يمكن استعادتها' },
        { en: 'File Metadata', ar: 'بيانات وصفية للملف - معلومات عن الملف مثل المؤلف والتاريخ' },
        { en: 'Data Classification', ar: 'تصنيف البيانات - تقسيم البيانات حسب درجة حساسيتها' }
      ]
    },
    {
      id: 'lesson-backups-recovery',
      title: 'النسخ الاحتياطي والتعافي والمرونة الرقمية',
      titleEn: 'Backups, Recovery and Digital Resilience',
      slug: 'lesson-backups-recovery',
      description: 'تعلم أهمية النسخ الاحتياطي وكيفية التعافي من فقدان البيانات.',
      objectives: [
        'فهم أهمية النسخ الاحتياطي للبيانات',
        'تعلم قاعدة 3-2-1 للنسخ الاحتياطي',
        'فهم كيفية التعافي من فقدان البيانات أو برامج الفدية',
        'تعلم كيفية إعداد النسخ الاحتياطي التلقائي',
        'تطبيق خطة نسخ احتياطي شخصية'
      ],
      duration: '45 دقيقة',
      order: 20,
      level: 'level-2',
      module: 'module-2-2',
      lessonInModule: 5,
      terminology: [
        { en: 'Backup', ar: 'النسخ الاحتياطي - نسخة من البيانات للاستعادة في حالة الفقدان' },
        { en: '3-2-1 Rule', ar: 'قاعدة 3-2-1 - ثلاث نسخ على وسيلتين واحدة خارج الموقع' },
        { en: 'Cloud Backup', ar: 'النسخ الاحتياطي السحابي - حفظ النسخ في خدمات سحابية' },
        { en: 'Data Recovery', ar: 'استعادة البيانات - استعادة البيانات المفقودة أو التالفة' },
        { en: 'Ransomware', ar: 'برامج الفدية - تشفر الملفات وتطلب فدية لفك التشفير' }
      ]
    },
    {
      id: 'lesson-how-networks-work',
      title: 'كيف تعمل شبكات الكمبيوتر',
      titleEn: 'How Computer Networks Work',
      slug: 'lesson-how-networks-work',
      description: 'تعلم أساسيات كيف تعمل شبكات الكمبيوتر ومكوناتها الأساسية.',
      objectives: [
        'فهم ما هي شبكة الكمبيوتر ومكوناتها',
        'فهم أنواع الشبكات (LAN، WAN، إلخ)',
        'تعلم كيف يتم نقل البيانات عبر الشبكة',
        'فهم دور أجهزة الشبكة (الموجهات، المفاتيحات)',
        'تطبيق مفاهيم أساسية للأمان الشبكي'
      ],
      duration: '45 دقيقة',
      order: 21,
      level: 'level-3',
      module: 'module-3-1',
      lessonInModule: 1,
      terminology: [
        { en: 'Network', ar: 'الشبكة - مجموعة من الأجهزة المتصلة لمشاركة البيانات' },
        { en: 'LAN', ar: 'شبكة المنطقة المحلية - شبكة تغطي منطقة جغرافية صغيرة' },
        { en: 'WAN', ar: 'شبكة المنطقة الواسعة - شبكة تغطي منطقة جغرافية كبيرة' },
        { en: 'Router', ar: 'الموجه - جهاز يوجه حركة البيانات بين الشبكات' },
        { en: 'Switch', ar: 'المفتاح - جهاز يربط أجهزة في نفس الشبكة' }
      ]
    },
    {
      id: 'lesson-ip-ports-protocols',
      title: 'عناوين IP، المنافذ والبروتوكولات',
      titleEn: 'IP Addresses, Ports and Protocols',
      slug: 'lesson-ip-ports-protocols',
      description: 'تعلم عن عناوين IP، المنافذ، والبروتوكولات المستخدمة في الشبكات.',
      objectives: [
        'فهم ما هو عنوان IP وأنواعه',
        'تعلم عن عناوين IPv4 وIPv6',
        'فهم ما هي المنافذ/network ports وكيفية عملها',
        'تعلم عن البروتوكولات الشائعة (TCP، UDP، HTTP)',
        'فهم كيف تعمل عناوين IP والمنافذ معاً'
      ],
      duration: '45 دقيقة',
      order: 22,
      level: 'level-3',
      module: 'module-3-1',
      lessonInModule: 2,
      terminology: [
        { en: 'IP Address', ar: 'عنوان IP - معرف فريد لكل جهاز على الشبكة' },
        { en: 'IPv4', ar: 'IPv4 - الإصدار الرابع من عناوين IP (مثال: 192.168.1.1)' },
        { en: 'IPv6', ar: 'IPv6 - الإصدار السادس من عناوين IP الأحدث' },
        { en: 'Port', ar: 'المنفذ - رقم يحدد الخدمة أو التطبيق على الجهاز' },
        { en: 'Protocol', ar: 'البروتوكول - مجموعة من القواعد للاتصال بين الأجهزة' }
      ]
    },
    {
      id: 'lesson-dns-domain-names',
      title: 'DNS وكيف تعمل أسماء النطاقات',
      titleEn: 'DNS and How Domain Names Work',
      slug: 'lesson-dns-domain-names',
      description: 'تعلم كيف يعمل نظام أسماء النطاقات (DNS) وكيف يتم تحويل الأسماء إلى عناوين IP.',
      objectives: [
        'فهم ما هو DNS وكيفية عمله',
        'فهم كيف يتم تحويل اسم النطاق إلى عنوان IP',
        'تعلم عن سجلات DNS الشائعة (A، CNAME، MX)',
        'فهم دور خوادم DNS في التصفح',
        'التعرف على مخاطر DNS وكيفية الحماية منها'
      ],
      duration: '40 دقيقة',
      order: 23,
      level: 'level-3',
      module: 'module-3-1',
      lessonInModule: 3,
      terminology: [
        { en: 'DNS', ar: 'نظام أسماء النطاقات - يحول أسماء النطاقات إلى عناوين IP' },
        { en: 'Domain Name', ar: 'اسم النطاق - عنوان موقع الويب القابل للقراءة (مثل example.com)' },
        { en: 'DNS Record', ar: 'سجل DNS - إدخال في نظام DNS يربط اسم النطاق بعنوان IP' },
        { en: 'DNS Server', ar: 'خادم DNS - خادم يدير نظام أسماء النطاقات' },
        { en: 'DNS Spoofing', ar: 'انتحال DNS - تزوير سجلات DNS لتوجيه المستخدمين لمواقع مزيفة' }
      ]
    },
    {
      id: 'lesson-http-https',
      title: 'أساسيات HTTP وHTTPS',
      titleEn: 'HTTP and HTTPS Fundamentals',
      slug: 'lesson-http-https',
      description: 'تعلم كيف يعمل بروتوكول HTTP والفرق بين HTTP وHTTPS.',
      objectives: [
        'فهم ما هو HTTP وكيفية عمله',
        'فهم الفرق بين HTTP وHTTPS',
        'تعلم كيف تعمل شهادات SSL/TLS',
        'فهم رمز القفل في شريط عنوان المتصفح',
        'تطبيق ممارسات آمنة عند التصفح'
      ],
      duration: '40 دقيقة',
      order: 24,
      level: 'level-3',
      module: 'module-3-1',
      lessonInModule: 4,
      terminology: [
        { en: 'HTTP', ar: 'بروتوكول نقل النصوص الفائق - بروتوكول لنقل صفحات الويب' },
        { en: 'HTTPS', ar: 'بروتوكول نقل النصوص الفائق الآمن - إصدار آمن من HTTP مع التشفير' },
        { en: 'SSL/TLS', ar: 'بروتوكولات تأمين الاتصالات - تشفر الاتصال بين المتصفح والخادم' },
        { en: 'Certificate', ar: 'الشهادة الرقمية - وثيقة تثبت هوية موقع الويب' },
        { en: 'Padlock', ar: 'رمز القفل - مؤشر في المتصفح يدل على أن الاتصال مشفر' }
      ]
    },
    {
      id: 'lesson-wifi-security',
      title: 'أمان الواي فاي وممارسات الشبكة الآمنة',
      titleEn: 'Wi-Fi Security and Safe Network Practices',
      slug: 'lesson-wifi-security',
      description: 'تعلم كيفية تأمين شبكة الواي فاي الخاصة بك والاستخدام الآمن للشبكات العامة.',
      objectives: [
        'فهم مخاطر شبكات الواي فاي غير الآمنة',
        'تعلم كيفية تأمين شبكة الواي فاي المنزلية',
        'فهم الفرق بين WEP، WPA، WPA2، WPA3',
        'تعلم كيفية استخدام شبكات الواي فاي العامة بشكل آمن',
        'تطبيق ممارسات آمنة لاستخدام الشبكات اللاسلكية'
      ],
      duration: '40 دقيقة',
      order: 25,
      level: 'level-3',
      module: 'module-3-1',
      lessonInModule: 5,
      terminology: [
        { en: 'Wi-Fi', ar: 'الواي فاي - تقنية شبكة لاسلكية للاتصال بالإنترنت' },
        { en: 'WPA2', ar: 'واحة الوصول المحمي الثاني - معيار أمان لشبكات الواي فاي' },
        { en: 'WPA3', ar: 'واحة الوصول المحمي الثالث - أحدث معيار أمان لشبكات الواي فاي' },
        { en: 'Public Wi-Fi', ar: 'الواي فاي العام - شبكة لاسلكية متاحة للعامة' },
        { en: 'VPN', ar: 'شبكة خاصة افتراضية - تشفر حركة الإنترنت وتخفي موقعك' }
      ]
    },
    {
      id: 'lesson-how-websites-work',
      title: 'كيف تعمل مواقع وتطبيقات الويب',
      titleEn: 'How Websites and Web Applications Work',
      slug: 'lesson-how-websites-work',
      description: 'تعلم أساسيات كيف تعمل مواقع وتطبيقات الويب ومكوناتها.',
      objectives: [
        'فهم كيف تعمل مواقع الويب من جانب العميل والخادم',
        'تعلم عن HTML، CSS، وجافا سكريبت',
        'فهم دور المتصفح في عرض صفحات الويب',
        'تعلم كيف يتم إرسال واستقبال البيانات على الويب',
        'فهم أساسيات أمان تطبيقات الويب'
      ],
      duration: '40 دقيقة',
      order: 26,
      level: 'level-3',
      module: 'module-3-2',
      lessonInModule: 1,
      terminology: [
        { en: 'Web Browser', ar: 'متصفح الويب - تطبيق لعرض صفحات الويب' },
        { en: 'Web Server', ar: 'خادم الويب - خادم يستضيف مواقع الويب ويقدمها للمستخدمين' },
        { en: 'HTML', ar: 'لغة ترميز النص الفائق - لغة لبناء صفحات الويب' },
        { en: 'Client-Server', ar: 'العميل والخادم - نموذج حيث يطلب العميل خدمات من الخادم' },
        { en: 'API', ar: 'واجهة برمجة التطبيقات - واجهة للتواصل بين تطبيقات البرامج' }
      ]
    },
    {
      id: 'lesson-cookies-sessions',
      title: 'ملفات تعريف الارتباط، الجلسات، وأمان المتصفح',
      titleEn: 'Cookies, Sessions and Browser Security',
      slug: 'lesson-cookies-sessions',
      description: 'تعلم عن ملفات تعريف الارتباط (Cookies)، الجلسات، وكيفية تأمين متصفحك.',
      objectives: [
        'فهم ما هي ملفات تعريف الارتباط وكيفية عملها',
        'فهم كيف تعمل جلسات المتصفح',
        'تعلم كيف تدير ملفات تعريف الارتباط في متصفحك',
        'فهم مخاطر تتبع التتبع عبر الإنترنت',
        'تطبيق ممارسات آمنة لاستخدام المتصفح'
      ],
      duration: '35 دقيقة',
      order: 27,
      level: 'level-3',
      module: 'module-3-2',
      lessonInModule: 2,
      terminology: [
        { en: 'Cookie', ar: 'ملف تعريف ارتباط - ملف صغير يخزن معلومات عن زيارتك لموقع' },
        { en: 'Session Cookie', ar: 'ملف تعريف ارتباط الجلسة - ملف مؤقت يحذف عند إغلاق المتصفح' },
        { en: 'Third-Party Cookie', ar: 'ملف تعريف ارتباط لطرف ثالث - ملف من موقع آخر يتتبعك' },
        { en: 'Browser History', ar: 'سجل المتصفح - سجل بصفحات الويب التي زرتها' },
        { en: 'Incognito Mode', ar: 'وضع التصفح المتخفي - وضع لا يسجل سجل التصفح' }
      ]
    },
    {
      id: 'lesson-web-security-risks',
      title: 'مخاطر الويب الشائعة: مقدمة',
      titleEn: 'Common Web Security Risks: An Introduction',
      slug: 'lesson-web-security-risks',
      description: 'مقدمة عن أبرز مخاطر الأمن في تطبيقات الويب وكيفية الحماية منها.',
      objectives: [
        'فهم مخاطر الويب الشائعة (OWASP Top 10 مبسط)',
        'فهم خطر حقن SQL وكيفية منعه',
        'فهم خطر البرمجة عبر المواقع (XSS) وكيفية منعه',
        'التعرف على مخاطر المصادقة الضعيفة',
        'تطبيق خطوات أساسية لحماية تطبيقات الويب'
      ],
      duration: '45 دقيقة',
      order: 28,
      level: 'level-3',
      module: 'module-3-2',
      lessonInModule: 3,
      terminology: [
        { en: 'Cross-Site Scripting', ar: 'البرمجة عبر المواقع (XSS) - حقن كود خبيث في صفحات الويب' },
        { en: 'Injection', ar: 'الحقن - إدخال كود ضار في مدخلات التطبيق' },
        { en: 'Broken Authentication', ar: 'مصادقة معطلة - ثغرات في عملية التحقق من الهوية' },
        { en: 'Sensitive Data Exposure', ar: 'تعرض البيانات الحساسة - revealing بيانات حساسة دون حماية' },
        { en: 'OWASP', ar: 'معهد أمن تطبيقات الويب المفتوح - منظمة توفر إرشادات أمن الويب' }
      ]
    },
    {
      id: 'lesson-input-validation',
      title: 'التحقق من المدخلات ومعالجة البيانات الآمنة',
      titleEn: 'Input Validation and Secure Data Handling',
      slug: 'lesson-input-validation',
      description: 'تعلم أهمية التحقق من المدخلات وكيفية معالجة البيانات بشكل آمن.',
      objectives: [
        'فهم ما هو التحقق من المدخلات ولماذا يهم',
        'تعلم كيف يتم التحقق من المدخلات من جانب الخادم والعميل',
        'فهم مخاطر المدخلات غير الموثوقة',
        'تعلم كيفية تنظيف وتصفية المدخلات',
        'تطبيق خطوات للتحقق من المدخلات بشكل آمن'
      ],
      duration: '40 دقيقة',
      order: 29,
      level: 'level-3',
      module: 'module-3-2',
      lessonInModule: 4,
      terminology: [
        { en: 'Input Validation', ar: 'التحقق من المدخلات - التحقق من صحة البيانات المدخلة' },
        { en: 'Sanitization', ar: 'التعقيم - إزالة أو ترميز الأحرف الخطرة من المدخلات' },
        { en: 'Whitelist', ar: 'القائمة البيضاء - قائمة بالمدخلات المسموح بها فقط' },
        { en: 'Blacklist', ar: 'القائمة السوداء - قائمة بالمدخلات المحظورة' },
        { en: 'Server-Side Validation', ar: 'التحقق من جانب الخادم - التحقق من المدخلات على الخادم' }
      ]
    },
    {
      id: 'lesson-secure-web-design',
      title: 'فهم تصميم تطبيقات الويب الآمنة',
      titleEn: 'Understanding Secure Web Application Design',
      slug: 'lesson-secure-web-design',
      description: 'تعلم مبادئ تصميم تطبيقات الويب الآمنة والممارسات الأساسية.',
      objectives: [
        'فهم مبادئ تصميم التطبيقات الآمنة',
        'تعلم عن مبدأ أقل امتياز (Least Privilege)',
        'فهم كيف يتم حماية البيانات في التصميم',
        'تعلم عن طبقات الدفاع في تطبيقات الويب',
        'تطبيق مبادئ التصميم الآمن في المشاريع'
      ],
      duration: '40 دقيقة',
      order: 30,
      level: 'level-3',
      module: 'module-3-2',
      lessonInModule: 5,
      terminology: [
        { en: 'Least Privilege', ar: 'أقل امتياز - منح المستخدمين الحد الأدنى من الصلاحيات المطلوبة' },
        { en: 'Defense in Depth', ar: 'الدفاع في العمق - طبقات متعددة من الحماية' },
        { en: 'Secure by Design', ar: 'آمن بالتصميم - دمج الأمان في عملية التطوير من البداية' },
        { en: 'Threat Modeling', ar: 'نمذجة التهديدات - عملية لتحديد التهديدات المحتملة في التصميم' },
        { en: 'Secure Architecture', ar: 'الهندسة الآمنة - تصميم النظام مع مراعاة الأمان' }
      ]
    },
    {
      id: 'lesson-soc-intro',
      title: 'مقدمة لمراكز العمليات الأمنية (SOC)',
      titleEn: 'Introduction to Security Operations Centers (SOC)',
      slug: 'lesson-soc-intro',
      description: 'تعلم ما هي مراكز العمليات الأمنية وما هو دور محلل الأمن فيها.',
      objectives: [
        'فهم ما هو مركز العمليات الأمنية (SOC)',
        'تعلم عن أدوار ومسؤوليات محللي الأمن في SOC',
        'فهم كيف تعمل مراقبة الأمان على مدار الساعة',
        'التعرف على الأدوات المستخدمة في SOC',
        'فهم دورة حياة التنبيه الأمني في SOC'
      ],
      duration: '40 دقيقة',
      order: 31,
      level: 'level-4',
      module: 'module-4-1',
      lessonInModule: 1,
      terminology: [
        { en: 'SOC', ar: 'مركز العمليات الأمنية - فريق يراقب ويتعامل مع الأحداث الأمنية' },
        { en: 'Security Analyst', ar: 'محلل أمن - شخص يحلل الأحداث الأمنية والتهديدات' },
        { en: 'SIEM', ar: 'إدارة المعلومات والأحداث الأمنية - نظام يجمع ويعرض سجلات الأمان' },
        { en: 'Alert', ar: 'تنبيه أمني - إشعار عن حدث أمني محتمل' },
        { en: 'Incident', ar: 'حادث أمني - حدث ينتهك سياسات الأمن أو يهدد النظام' }
      ]
    },
    {
      id: 'lesson-system-logs',
      title: 'فهم سجلات النظام',
      titleEn: 'Understanding System Logs',
      slug: 'lesson-system-logs',
      description: 'تعلم كيف تعمل سجلات النظام وكيفية استخدامها في الكشف عن التهديدات.',
      objectives: [
        'فهم ما هي سجلات النظام وما تحتويه',
        'تعلم كيف تقرأ وتحليل سجلات النظام',
        'فهم أنواع السجلات المختلفة (نظام، تطبيق، أمن)',
        'تعلم كيف تستخدم السجلات في التحقيق الأمني',
        'تطبيق خطوات أساسية لتحليل السجلات'
      ],
      duration: '40 دقيقة',
      order: 32,
      level: 'level-4',
      module: 'module-4-1',
      lessonInModule: 2,
      terminology: [
        { en: 'Log File', ar: 'ملف السجل - ملف يسجل الأحداث التي تحدث في النظام' },
        { en: 'Event Log', ar: 'سجل الأحداث - سجل للأحداث الأمنية والنظامية' },
        { en: 'Log Analysis', ar: 'تحليل السجلات - عملية فحص السجلات للبحث عن مؤشرات تهديد' },
        { en: 'Timestamp', ar: 'الطابع الزمني - الوقت والتاريخ الذي حدث فيه الحدث' },
        { en: 'Log Source', ar: 'مصدر السجل - النظام أو التطبيق الذي ينتج السجل' }
      ]
    },
    {
      id: 'lesson-alert-classification',
      title: 'تصنيف التنبيهات الأمنية والأحداث',
      titleEn: 'Security Alerts and Event Classification',
      slug: 'lesson-alert-classification',
      description: 'تعلم كيفية تصنيف التنبيهات الأمنية حسب خطورتها وأهميتها.',
      objectives: [
        'فهم ما هي التنبيهات الأمنية وكيفية إنشائها',
        'تعلم تصنيف التنبيهات حسب الخطورة (حرج، عالي، متوسط، منخفض)',
        'فهم كيف يتم تحديد أولويات التنبيهات',
        'تعلم كيف تميز بين التنبيهات الحقيقية والخاطئة',
        'تطبيق خطوات لتصنيف التنبيهات الأمنية'
      ],
      duration: '40 دقيقة',
      order: 33,
      level: 'level-4',
      module: 'module-4-1',
      lessonInModule: 3,
      terminology: [
        { en: 'Alert Severity', ar: 'خطورة التنبيه - مقياس لتأثير التنبيه الأمني' },
        { en: 'Critical', ar: 'حرج - تنبيه يتطلب إجراء فوري' },
        { en: 'High', ar: 'عالي - تنبيه مهم يحتاج استجابة سريعة' },
        { en: 'Medium', ar: 'متوسط - تنبيه بمستوى أهمية متوسط' },
        { en: 'Low', ar: 'منخفض - تنبيه بأهمية منخفضة' }
      ]
    },
    {
      id: 'lesson-suspicious-activity',
      title: 'الكشف عن النشاط المشبوه',
      titleEn: 'Recognizing Suspicious Activity',
      slug: 'lesson-suspicious-activity',
      description: 'تعلم كيفية التعرف على النشاط المشبوه في الأنظمة والشبكات.',
      objectives: [
        'فهم ما يعتبر نشاطاً مشبوهاً في الأنظمة',
        'تعلم التعرف على علامات الاختراق المحتملة',
        'فهم كيف تظهر الهجمات في سجلات النظام',
        'تعلم كيفية توثيق النشاط المشبوه',
        'تطبيق خطوات للكشف عن النشاط المشبوه والإبلاغ عنه'
      ],
      duration: '40 دقيقة',
      order: 34,
      level: 'level-4',
      module: 'module-4-1',
      lessonInModule: 4,
      terminology: [
        { en: 'Suspicious Activity', ar: 'نشاط مشبوه - سلوك غير عادي قد يشير لتهديد أمني' },
        { en: 'Anomaly', ar: 'شذوذ - انحراف عن السلوك الطبيعي للنظام' },
        { en: 'Indicator of Compromise', ar: 'مؤشر على الاختراق - دليل على أن النظام قد تم اختراقه' },
        { en: 'Brute Force', ar: 'القوة الغاشمة - محاولة تخمين كلمة المرور بتجربة جميع التركيبات' },
        { en: 'Lateral Movement', ar: 'الحركة الجانبية - انتقال المهاجم بين أنظمة الشبكة' }
      ]
    },
    {
      id: 'lesson-false-positives',
      title: 'الإيجابيات الكاذبة وفرز التنبيهات الأساسية',
      titleEn: 'False Positives and Basic Alert Triage',
      slug: 'lesson-false-positives',
      description: 'تعلم كيف تميز بين التنبيهات الحقيقية والإيجابيات الكاذبة.',
      objectives: [
        'فهم ما هي الإيجابية الكاذبة في التنبيهات الأمنية',
        'تعلم كيف تميز بين التنبيه الحقيقي والكاذب',
        'فهم أسباب حدوث الإيجابيات الكاذبة',
        'تعلم خطوات فرز التنبيهات الأساسية (Triage)',
        'تطبيق خطوات للتعامل مع التنبيهات بشكل فعال'
      ],
      duration: '35 دقيقة',
      order: 35,
      level: 'level-4',
      module: 'module-4-1',
      lessonInModule: 5,
      terminology: [
        { en: 'False Positive', ar: 'إيجابية كاذبة - تنبيه أمني عن حدث ليس تهديداً حقيقياً' },
        { en: 'False Negative', ar: 'سلبية كاذبة - فشل النظام في اكتشاف تهديد حقيقي' },
        { en: 'Triage', ar: 'فرز التنبيهات - عملية تحديد أولوية التنبيهات الأمنية' },
        { en: 'Noise', ar: 'ضوضاء - تنبيهات غير مفيدة تشوش على المحللين' },
        { en: 'Baseline', ar: 'خط الأساس - السلوك الطبيعي المتعارف عليه للنظام' }
      ]
    },
    {
      id: 'lesson-incident-response-fundamentals',
      title: 'أساسيات استجابة الحوادث',
      titleEn: 'Incident Response Fundamentals',
      slug: 'lesson-incident-response-fundamentals',
      description: 'تعلم أساسيات استجابة الحوادث الأمنية وعملية الاستجابة.',
      objectives: [
        'فهم ما هو استجابة الحوادث الأمنية',
        'تعلم مراحل استجابة الحوادث الست',
        'فهم خطة استجابة الحوادث وأجزائها',
        'تعلم دور الفريق المستجيب للحوادث',
        'تطبيق خطوات أساسية في استجابة الحوادث'
      ],
      duration: '45 دقيقة',
      order: 36,
      level: 'level-4',
      module: 'module-4-2',
      lessonInModule: 1,
      terminology: [
        { en: 'Incident Response', ar: 'استجابة الحوادث - عملية التعامل مع الحوادث الأمنية' },
        { en: 'Incident Handler', ar: 'مستجيب الحوادث - شخص يدير عملية الاستجابة للحوادث' },
        { en: 'Containment', ar: 'الاحتواء - منع انتشار الحادث الأمني' },
        { en: 'Eradication', ar: 'القضاء على السبب - إزالة مصدر الحادث الأمني' },
        { en: 'Recovery', ar: 'التعافي - إعادة النظام للعمل بشكل طبيعي' }
      ]
    },
    {
      id: 'lesson-investigating-alert',
      title: 'التحقيق في التنبيه الأمني',
      titleEn: 'Investigating a Security Alert',
      slug: 'lesson-investigating-alert',
      description: 'تعلم كيفية التحقيق في التنبيهات الأمنية وجمع المعلومات.',
      objectives: [
        'فهم كيف يتم التحقيق في التنبيه الأمني',
        'تعلم كيف تجمع الأدلة المتعلقة بالتنبيه',
        'فهم كيف تحلل الأدلة وتستنتج النتائج',
        'تعلم كيفية توثيق عملية التحقيق',
        'تطبيق خطوات للتحقيق في تنبيه أمني خيالي'
      ],
      duration: '45 دقيقة',
      order: 37,
      level: 'level-4',
      module: 'module-4-2',
      lessonInModule: 2,
      terminology: [
        { en: 'Investigation', ar: 'التحقيق - عملية جمع وتحليل الأدلة حول الحادث' },
        { en: 'Evidence', ar: 'الأدلة - المعلومات التي تدعم نتائج التحقيق' },
        { en: 'Chain of Custody', ar: 'سلسلة الحيازة - توثيق من تعامل مع الأدلة ومتى' },
        { en: 'Timeline', ar: 'الخط الزمني - ترتيب الأحداث حسب حدوثها' },
        { en: 'Finding', ar: 'الاكتشاف - نتيجة مهمة من عملية التحقيق' }
      ]
    },
    {
      id: 'lesson-evidence-collection',
      title: 'جمع الأدلة والتوثيق',
      titleEn: 'Evidence Collection and Documentation',
      slug: 'lesson-evidence-collection',
      description: 'تعلم كيفية جمع الأدلة الرقمية وتوثيقها بشكل صحيح.',
      objectives: [
        'فهم ما هي الأدلة الرقمية وأنواعها',
        'تعلم كيفية جمع الأدلة دون تغييرها',
        'فهم كيفية توثيق عملية جمع الأدلة',
        'تعلم كيفية الحفاظ على سلامة الأدلة',
        'تطبيق خطوات لجمع الأدلة بشكل صحيح'
      ],
      duration: '40 دقيقة',
      order: 38,
      level: 'level-4',
      module: 'module-4-2',
      lessonInModule: 3,
      terminology: [
        { en: 'Digital Evidence', ar: 'الأدلة الرقمية - بيانات مخزنة أو منقولة رقمياً تستخدم في التحقيق' },
        { en: 'Volatile Data', ar: 'بيانات متطايرة - بيانات تفقد عند إيقاف النظام (مثل الذاكرة)' },
        { en: 'Non-Volatile Data', ar: 'بيانات غير متطايرة - بيانات تبقى بعد إيقاف النظام (مثل القرص الصلب)' },
        { en: 'Hash', ar: 'التجزئة - بصمة رقمية فريدة للتحقق من سلامة الملف' },
        { en: 'Write Blocker', ar: 'منع الكتابة - أداة prevent تعديل الأدلة أثناء الجمع' }
      ]
    },
    {
      id: 'lesson-containment-recovery',
      title: 'الاحتواء، التعافي، والدروس المستفادة',
      titleEn: 'Containment, Recovery and Lessons Learned',
      slug: 'lesson-containment-recovery',
      description: 'تعلم كيفية احتواء الحادث الأمني والتعافي منه واستخلاص الدروس.',
      objectives: [
        'فهم خطوات احتواء الحادث الأمني',
        'تعلم كيفية التعافي من الحادث وإعادة النظام للعمل',
        'فهم كيفية استخلاص الدروس من الحادث',
        'تعلم كيف تحسن الأمن بعد الحادث',
        'تطبيق خطوات للاحتواء والتعافي والتعلم من الحادث'
      ],
      duration: '40 دقيقة',
      order: 39,
      level: 'level-4',
      module: 'module-4-2',
      lessonInModule: 4,
      terminology: [
        { en: 'Containment', ar: 'الاحتواء - منع انتشار الحادث الأمني وتقليل تأثيره' },
        { en: 'Recovery', ar: 'التعافي - إعادة النظام للعمل بشكل طبيعي وآمن' },
        { en: 'Lessons Learned', ar: 'الدروس المستفادة - العبر المستخلصة من الحادث لتحسين الأمن' },
        { en: 'Post-Incident Review', ar: 'مراجعة ما بعد الحادث - تحليل الحادث بعد انتهائه' },
        { en: 'Remediation', ar: 'التصحيح - إصلاح الثغرات التي أدت للحادث' }
      ]
    },
    {
      id: 'lesson-security-policies',
      title: 'سياسات الأمن وإبلاغ الحوادث',
      titleEn: 'Security Policies and Incident Reporting',
      slug: 'lesson-security-policies',
      description: 'تعلم عن سياسات الأمن وكيفية الإبلاغ عن الحوادث الأمنية.',
      objectives: [
        'فهم ما هي سياسات الأمن وأهميتها',
        'تعلم كيفية إنشاء وتطبيق سياسات الأمن',
        'فهم كيف يتم الإبلاغ عن الحوادث الأمنية',
        'تعلم عن قنوات الإبلاغ والمسؤوليات',
        'تطبيق خطوات للإبلاغ عن حادث أمني'
      ],
      duration: '35 دقيقة',
      order: 40,
      level: 'level-4',
      module: 'module-4-2',
      lessonInModule: 5,
      terminology: [
        { en: 'Security Policy', ar: 'سياسة الأمن - وثيقة تحدد قواعد وممارسات الأمن في المنظمة' },
        { en: 'Incident Report', ar: 'تقرير الحادث - وثيقة توثق الحادث الأمني وتفاصيله' },
        { en: 'Escalation', ar: 'التصعيد - نقل الحادث لمستوى أعلى من الإدارة' },
        { en: 'Compliance', ar: 'الامتثال - الالتزام بالقوانين والمعايير الأمنية' },
        { en: 'Audit', ar: 'التدقيق - فحص دوري لممارسات الأمن والامتثال' }
      ]
    },
    {
      id: 'lesson-secure-coding',
      title: 'مبادئ الترميز الآمن',
      titleEn: 'Secure Coding Principles',
      slug: 'lesson-secure-coding',
      description: 'تعلم مبادئ كتابة الأكواد بشكل آمن لتجنب الثغرات البرمجية.',
      objectives: [
        'فهم ما هو الترميز الآمن وأهميته',
        'تعلم مبادئ الترميز الآمن الأساسية',
        'فهم كيف يتم إدخال الثغرات في الكود',
        'تعلم如何ية كتابة كود آمن من البداية',
        'تطبيق مبادئ الترميز الآمن في المشاريع'
      ],
      duration: '45 دقيقة',
      order: 41,
      level: 'level-5',
      module: 'module-5-1',
      lessonInModule: 1,
      terminology: [
        { en: 'Secure Coding', ar: 'الترميز الآمن - كتابة كود programming مع مراعاة الأمان' },
        { en: 'Input Validation', ar: 'التحقق من المدخلات - التحقق من صحة البيانات المدخلة' },
        { en: 'Output Encoding', ar: 'ترميز المخرجات - تحويل البيانات المخرجة لمنع الهجمات' },
        { en: 'Hardcoded Secret', ar: 'السر المضمن في الكود - كلمة مرور أو مفتاح مكتوب مباشرة في الكود' },
        { en: 'Code Review', ar: 'مراجعة الكود - فحص الكود من قبل مطورين آخرين للعثور على الثغرات' }
      ]
    },
    {
      id: 'lesson-software-security-mistakes',
      title: 'أخطاء البرامج الأمنية الشائعة',
      titleEn: 'Common Software Security Mistakes',
      slug: 'lesson-software-security-mistakes',
      description: 'تعلم عن الأخطاء الأمنية الشائعة في تطوير البرامج وكيفية تجنبها.',
      objectives: [
        'فهم الأخطاء الأمنية الشائعة في تطوير البرامج',
        'تعلم كيف تؤدي هذه الأخطاء للثغرات',
        'فهم كيف تتجنب الأخطاء الشائعة',
        'تعلم كيف تختبر الكود بحثاً عن الثغرات',
        'تطبيق ممارسات لتطوير برامج آمنة'
      ],
      duration: '45 دقيقة',
      order: 42,
      level: 'level-5',
      module: 'module-5-1',
      lessonInModule: 2,
      terminology: [
        { en: 'Buffer Overflow', ar: 'فائض المخزن المؤقت - كتابة بيانات أكثر من سعة المخزن' },
        { en: 'Use After Free', ar: 'الاستخدام بعد التحرر - استخدام ذاكرة بعد تحريرها' },
        { en: 'Integer Overflow', ar: 'فائض العدد الصحيح - نتيجة عملية حسابية تتجاوز الحد الأقصى' },
        { en: 'Race Condition', ar: 'حالة السباق - ثغرة تحدث عندما يعتمد التوقيت على ترتيب الأحداث' },
        { en: 'Insecure Dependency', ar: 'تبع غير آمن - استخدام مكتبات خارجية تحتوي على ثغرات' }
      ]
    },
    {
      id: 'lesson-version-control-secrets',
      title: 'إدارة الإصدارات وإدارة الأسرار',
      titleEn: 'Version Control and Secret Management',
      slug: 'lesson-version-control-secrets',
      description: 'تعلم كيفية استخدام أنظمة التحكم في الإصدار وإدارة الأسرار بأمان.',
      objectives: [
        'فهم ما هي أنظمة التحكم في الإصدار (Git)',
        'تعلم كيفية إدارة الأسرار (كلمات المرور، المفاتيح) بشكل آمن',
        'فهم خطر حفظ الأسرار في مستودعات الكود',
        'تعلم كيف تستخدم متغيرات البيئة للأسرار',
        'تطبيق ممارسات آمنة لإدارة الأسرار في المشاريع'
      ],
      duration: '40 دقيقة',
      order: 43,
      level: 'level-5',
      module: 'module-5-1',
      lessonInModule: 3,
      terminology: [
        { en: 'Version Control', ar: 'إدارة الإصدارات - نظام تتبع تغييرات الكود مع مرور الوقت' },
        { en: 'Git', ar: 'نظام إدارة إصدارات مفتوح المصدر شائع' },
        { en: 'Secret', ar: 'السر - معلومات حساسة مثل كلمات المرور والمفاتيح ورموز API' },
        { en: 'Environment Variable', ar: 'متغير بيئة - قيمة تُ设定 في بيئة التشغيل للوصول للأسرار' },
        { en: '.gitignore', ar: 'ملف يحدد الملفات والمجلدات التي يجب تجاهلها من Git' }
      ]
    },
    {
      id: 'lesson-cloud-security',
      title: 'أساسيات أمن الحوسبة السحابية',
      titleEn: 'Cloud Computing Security Fundamentals',
      slug: 'lesson-cloud-security',
      description: 'تعلم أساسيات securing البيئات السحابية والممارسات الأساسية.',
      objectives: [
        'فهم ما هي الحوسبة السحابية ونماذجها',
        'فهم نموذج المسؤولية المشتركة في السحابة',
        'تعلم كيفية تأمين الموارد السحابية',
        'فهم كيفية التحكم في الوصول للموارد السحابية',
        'تطبيق ممارسات آمنة لاستخدام الخدمات السحابية'
      ],
      duration: '45 دقيقة',
      order: 44,
      level: 'level-5',
      module: 'module-5-1',
      lessonInModule: 4,
      terminology: [
        { en: 'Cloud Computing', ar: 'الحوسبة السحابية - تقديم خدمات الحوسبة عبر الإنترنت' },
        { en: 'Shared Responsibility', ar: 'المسؤولية المشتركة - تقسيم مسؤوليات الأمن بين مزود السحابة والعميل' },
        { en: 'IAM', ar: 'إدارة الهوية والوصول - نظام للتحكم في من يمكنه الوصول للموارد السحابية' },
        { en: 'S3 Bucket', ar: 'حاوية تخزين سحابي - حاوية لتخزين الملفات في السحابة' },
        { en: 'Cloud Misconfiguration', ar: 'خطأ في إعدادات السحابة - إعداد خاطئ يعرض الموارد للخطر' }
      ]
    },
    {
      id: 'lesson-data-privacy-cloud',
      title: 'خصوصية البيانات وإدارة الوصول في السحابة',
      titleEn: 'Data Privacy and Cloud Access Management',
      slug: 'lesson-data-privacy-cloud',
      description: 'تعلم كيف تحمي خصوصية البيانات وتدير الوصول في البيئات السحابية.',
      objectives: [
        'فهم ما هي خصوصية البيانات وأهميتها',
        'تعلم كيف يتم تصنيف البيانات حسب الحساسية',
        'فهم كيف يتم التحكم في الوصول للبيانات في السحابة',
        'تعلم كيف تحمي البيانات الحساسة في السحابة',
        'تطبيق ممارسات لإدارة الخصوصية والوصول للبيانات'
      ],
      duration: '40 دقيقة',
      order: 45,
      level: 'level-5',
      module: 'module-5-1',
      lessonInModule: 5,
      terminology: [
        { en: 'Data Privacy', ar: 'خصوصية البيانات - حماية المعلومات الشخصية من الوصول غير المصرح' },
        { en: 'Data Classification', ar: 'تصنيف البيانات - تقسيم البيانات حسب درجة حساسيتها' },
        { en: 'Access Control', ar: 'التحكم في الوصول - سياسات تحدد من يمكنه الوصول للبيانات' },
        { en: 'Encryption at Rest', ar: 'التشفير عند التخزين - تشفير البيانات المخزنة' },
        { en: 'Encryption in Transit', ar: 'التشفير أثناء النقل - تشفير البيانات أثناء إرسالها' }
      ]
    },
    {
      id: 'lesson-cybersecurity-ethics',
      title: 'أخلاقيات الأمن السيبراني والحدود القانونية',
      titleEn: 'Cybersecurity Ethics and Legal Boundaries',
      slug: 'lesson-cybersecurity-ethics',
      description: 'تعلم عن الأخلاقيات في الأمن السيبراني والحدود القانونية للممارسين.',
      objectives: [
        'فهم ما هي أخلاقيات الأمن السيبراني',
        'تعلم عن الحدود القانونية لممارسي الأمن',
        'فهم الفرق بين الاختبار الأخلاقي والهجوم غير القانوني',
        'تعلم كيف تعمل ضمن الإطار القانوني والأخلاقي',
        'تطبيق المبادئ الأخلاقية في العمل الأمني'
      ],
      duration: '40 دقيقة',
      order: 46,
      level: 'level-5',
      module: 'module-5-2',
      lessonInModule: 1,
      terminology: [
        { en: 'Ethical Hacking', ar: 'الاختراق الأخلاقي - اختبار الأنظمة بموافقة لتحديد الثغرات' },
        { en: 'White Hat', ar: 'القبعات البيضاء - مخترقين أخلاقيين يعملون بشكل قانوني' },
        { en: 'Black Hat', ar: 'القبعات السوداء - مخترقين غير قانونيين يضربون الأنظمة' },
        { en: 'Legal Boundary', ar: 'الحدود القانونية - limites ما هو مسموح به قانوناً في الاختبار الأمني' },
        { en: 'Responsible Disclosure', ar: 'الكشف المسؤول - الإبلاغ عن الثغرات بشكل مسؤول للمطور' }
      ]
    },
    {
      id: 'lesson-responsible-disclosure',
      title: 'الكشف المسؤول عن الثغرات والإبلاغ عنها',
      titleEn: 'Responsible Disclosure and Vulnerability Reporting',
      slug: 'lesson-responsible-disclosure',
      description: 'تعلم كيفية الإبلاغ عن الثغرات الأمنية بشكل مسؤول وأخلاقي.',
      objectives: [
        'فهم ما هو الكشف المسؤول عن الثغرات',
        'تعلم خطوات الإبلاغ عن ثغرة أمنية',
        'فهم كيف تتواصل مع المؤسسات حول الثغرات',
        'تعلم عن برامج المكافآت عن الثغرات (Bug Bounty)',
        'تطبيق خطوات للكشف المسؤول عن الثغرات'
      ],
      duration: '40 دقيقة',
      order: 47,
      level: 'level-5',
      module: 'module-5-2',
      lessonInModule: 2,
      terminology: [
        { en: 'Vulnerability', ar: 'الثغرة - ضعف في النظام يمكن استغلاله' },
        { en: 'Disclosure', ar: 'الكشف - الإبلاغ عن الثغرة للطرف المعني' },
        { en: 'Bug Bounty', ar: 'برنامج مكافآت الثغرات - برنامج يكافئ من يكتشف ويبلغ عن الثغرات' },
        { en: 'Coordinated Disclosure', ar: 'الكشف المنسق - عملية coordinated بين الباحث والمؤسسة' },
        { en: 'CVE', ar: 'قائمة الثغرات والتعرضات الشائعة - معرّف موحد للثغرات الأمنية' }
      ]
    },
    {
      id: 'lesson-defensive-lab',
      title: 'بناء مختبر دفاعي آمن',
      titleEn: 'Building a Defensive Security Lab Safely',
      slug: 'lesson-defensive-lab',
      description: 'تعلم كيف تبني مختبراً دفاعياً آمناً لتعلم وممارسة الأمن السيبراني.',
      objectives: [
        'فهم ما هو المختبر الدفاعي وأهميته',
        'تعلم كيفية إعداد بيئة آمنة للتعلم والممارسة',
        'فهم كيف تفصل المختبر عن الشبكات الحقيقية',
        'تعلم ما هي الأدوات الآمنة للمختبر الدفاعي',
        'تطبيق خطوات لبناء مختبر دفاعي شخصي آمن'
      ],
      duration: '45 دقيقة',
      order: 48,
      level: 'level-5',
      module: 'module-5-2',
      lessonInModule: 3,
      terminology: [
        { en: 'Security Lab', ar: 'مختبر أمني - بيئة آمنة لتعلم وممارسة الأمن السيبراني' },
        { en: 'Virtual Machine', ar: 'الآلة الافتراضية - نظام تشغيل يعمل dentro من نظام آخر' },
        { en: 'Isolated Network', ar: 'شبكة معزولة - شبكة منفصلة عن الإنترنت والشبكات الحقيقية' },
        { en: 'Sandbox', ar: 'بيئة معزولة - بيئة آمنة لاختبار البرامج المشبوهة' },
        { en: 'Defensive Tools', ar: 'أدوات دفاعية - أدوات تستخدم للدفاع والكشف وليس الهجوم' }
      ]
    },
    {
      id: 'lesson-cybersecurity-careers',
      title: 'مسارات الأمن السيبراني والمهن',
      titleEn: 'Cybersecurity Roles and Career Paths',
      slug: 'lesson-cybersecurity-careers',
      description: 'تعلم عن الأدوار والمسارات المهنية المختلفة في مجال الأمن السيبراني.',
      objectives: [
        'فهم الأدوار المختلفة في مجال الأمن السيبراني',
        'تعلم عن المسارات المهنية الممكنة في المجال',
        'فهم المهارات المطلوبة لكل دور',
        'تعلم كيف تبدأ مسارك المهني في الأمن السيبراني',
        'تطبيق خطوات للتخطيط لمسارك المهني'
      ],
      duration: '40 دقيقة',
      order: 49,
      level: 'level-5',
      module: 'module-5-2',
      lessonInModule: 4,
      terminology: [
        { en: 'Security Analyst', ar: 'محلل أمن - يحلل الأحداث الأمنية والتهديدات' },
        { en: 'Penetration Tester', ar: 'مختبر اختراق - يختبر الأنظمة للثغرات بموافقة' },
        { en: 'Security Engineer', ar: 'مهندس أمن - يصمم وينفذ أنظمة الأمان' },
        { en: 'CISO', ar: 'المدير التنفيذي للأمن المعلومات - مسؤول عن أمن المنظمة بأكملها' },
        { en: 'Incident Responder', ar: 'مستجيب الحوادث - يتعامل مع الحوادث الأمنية عندما تحدث' }
      ]
    },
    {
      id: 'lesson-final-review',
      title: 'مراجعة المعرفة النهائية والتقييم العملي',
      titleEn: 'Final Knowledge Review and Practical Security Assessment',
      slug: 'lesson-final-review',
      description: 'مراجعة شاملة لجميع المفاهيم التي تعلمتها في المسار وتقييم عملي نهائي.',
      objectives: [
        'مراجعة المفاهيم الأساسية التي تعلمتها في جميع المستويات',
        'تقييم فهمك للمفاهيم الأمنية الأساسية',
        'تطبيق ما تعلمته في سيناريو عملي',
        'تحديد المجالات التي تحتاج لمزيد من التعلم',
        'التخطيط لمستقبلك في مجال الأمن السيبراني'
      ],
      duration: '60 دقيقة',
      order: 50,
      level: 'level-5',
      module: 'module-5-2',
      lessonInModule: 5,
      terminology: [
        { en: 'Review', ar: 'مراجعة - إعادة النظر في ما تم تعلمه' },
        { en: 'Assessment', ar: 'تقييم - قياس مستوى المعرفة والمهارات' },
        { en: 'Certification', ar: 'شهادة - وثيقة تثبت كفاءة الشخص في مجال ما' },
        { en: 'Continuous Learning', ar: 'التعلم المستمر - عملية التعلم مدى الحياة في المجال المتغير' },
        { en: 'Career Path', ar: 'مسار مهني - الخطة المهنية التي يتبعها الشخص في حياته العملية' }
      ]
    }
  ]
};
