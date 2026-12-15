export default {
    id: 'phishing-detection',
    title: 'اكتشاف التصيد الإلكتروني',
    learningPathId: 'cybersecurity-fundamentals',
    order: 3,
    estimatedTime: '50 دقيقة',
    introduction: `
      <p>التصيد الإلكتروني (Phishing) هو التهديد الأكثر شيوعاً الذي يواجه الأفراد والمؤسسات يومياً. على عكس الهجمات التقنية المعقدة التي تستهدف ثغرات في البرمجيات، التصيد يستهدف <strong>النفس البشرية</strong> - الثقة، الخوف، الإلحاح، والرغبة في المساعدة.</p>
      <p>وفقاً لتقارير الأمن السيبراني العالمية، <strong>أكثر من 90% من الهجمات السيبرانية الناجحة تبدأ برسالة تصيد إلكتروني</strong>. إنها "البوابة" التي يدخل منها المهاجمون للسرقة، التجسس، زرع البرمجيات الخبيثة، أو تنفيذ هجمات الفدية.</p>
      <p>في هذا الدرس، سنتعلم كيفية تحليل الرسائل المشبوهة، التعرف على علامات التحذير، فهم تقنيات الهندسة الاجتماعية، والرد الآمن على محاولات التصيد. الهدف: تطوير "غريزة شك صحية" تحميك وتحمي مؤسستك.</p>
    `,
    learningObjectives: [
      'فهم ما هو التصيد الإلكتروني، أنواعه، ولماذا ينجح',
      'التعرف على علامات التحذير الرئيسية (Red Flags) في الرسائل المشبوهة',
      'تحليل عناوين المرسل، الروابط، والمرفقات بأمان',
      'فهم تقنيات الهندسة الاجتماعية الستة التي يستخدمها المهاجمون',
      'تعلم خطوات التحقق المستقل من الرسائل المشبوهة',
      'معرفة كيفية الإبلاغ عن محاولات التصيد وحماية الآخرين'
    ],
    sections: [
      {
        id: 'what-is-phishing',
        title: 'ما هو التصيد الإلكتروني؟',
        content: `
          <p><strong>التصيد الإلكتروني (Phishing)</strong> هو نوع من الهجمات الهندسية الاجتماعية حيث ينتحل المهاجم صفة كيان موثوق (بنك، شركة تقنية، جهة حكومية، خدمة بريد، زميل عمل، مدير) لخداع الضحية للكشف عن معلومات حساسة أو تنفيذ إجراء يخدم المهاجم.</p>
          
          <p>مصطلح "Phishing" مشتق من "Fishing" (الصيد) - حيث يلقي المهاجم "الطعم" (رسالة مزيفة مقنعة) ويأمل أن "تصطاد" ضحية تنقر على الرابط، تفتح المرفق، أو تقدم معلوماتها.</p>
          
          <div class="phishing-stats">
            <h4>📊 أرقام تهمك:</h4>
            <ul>
              <li>أكثر من <strong>3.4 مليار</strong> رسالة تصيد ترسل يومياً عالمياً</li>
              <li><strong>91%</strong> من الهجمات السيبرانية تبدأ ببريد تصيد</li>
              <li>متوسط تكلفة اختراق ناجح بسبب التصيد: <strong>4.9 مليون دولار</strong> للمؤسسات</li>
              <li>الموظف المتوسط يتلقى <strong>14 رسالة تصيد</strong> شهرياً</li>
              <li>التدريب يقلل معدل النقر على روابط التصيد من ~30% إلى <strong>أقل من 5%</strong></li>
            </ul>
          </div>
          
          <h4>ما الذي يريد المهاجمون تحقيقه؟</h4>
          <ul>
            <li><strong>سرقة بيانات الدخول:</strong> أسماء مستخدمين، كلمات مرور، رموز MFA</li>
            <li><strong>سرقة بيانات مالية:</strong> أرقام بطاقات ائتمان، حسابات بنكية، عملات مشفرة</li>
            <li><strong>زرع برمجيات خبيثة:</strong> برامج فدية، برامج تجسس، أبواب خلفية</li>
            <li><strong>احتيال مالي مباشر:</strong> تحويل أموال (Business Email Compromise - BEC)</li>
            <li><strong>جمع معلومات استطلاعية:</strong> بنية الشبكة، أسماء الموظفين، تقنيات مستخدمة</li>
            <li><strong>اختراق الحسابات للاستخدام الثانوي:</strong> إرسال تصيد من حساب مخترق (أكثر مصداقية)</li>
          </ul>
        `
      },
      {
        id: 'phishing-types',
        title: 'أنواع التصيد الإلكتروني - تعرف على العدو',
        content: `
          <p>التصيد ليس نوعاً واحداً. المهاجمون يطورون تقنيات متخصصة لأهداف مختلفة:</p>
          
          <div class="phishing-types-grid">
            <div class="type-card">
              <div class="type-icon">🎯</div>
              <h4>التصيد الموجه (Spear Phishing)</h4>
              <p>هجوم مخصص لفرد أو مؤسسة محددة. المهاجم يبحث عن الضحية (LinkedIn، موقع الشركة، أخبار) ويصمم رسالة شخصية مقنعة جداً.</p>
              <div class="type-detail">
                <strong>مثال:</strong> "مرحباً أحمد، بصفقتك مديراً للمشاريع في شركة XYZ، يرجى مراجعة المرفق الخاص بمواصفات المشروع الجديد." - المرفق يحتوي على برمجية خبيثة.
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">🐋</div>
              <h4>صيد الحيتان (Whaling)</h4>
              <p>نوع من Spear Phishing يستهدف <strong>كبار المسؤولين التنفيذيين</strong> (CEO، CFO، CTO، مديرين عامين). الهدف: صلاحيات عالية، تحويل أموال كبيرة، أسرار تجارية.</p>
              <div class="type-detail">
                <strong>مثال:</strong> بريد مزيف من "المحامي الخارجي" للرئيس التنفيذي يطلب مراجعة عقد استحواذ سري مرفق.
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">📱</div>
              <h4>التصيد عبر الرسائل القصيرة (Smishing)</h4>
              <p>رسائل SMS مزيفة تبدو من بنك، خدمة توصيل، هيئة حكومية، أو شركة اتصالات. تطلب النقر على رابط أو الاتصال برقم.</p>
              <div class="type-detail">
                <strong>مثال:</strong> "شحنتك من أرامكس عالقة في الجمارك. ادفع 15 ريال عبر الرابط: bit.ly/fake-aramex"
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">📞</div>
              <h4>التصيد الصوتي (Vishing)</h4>
              <p>مكالمات هاتفية مزيفة يدعي فيها المهاجم أنه من الدعم الفني، البنك، الهيئة العامة للزكاة والدخل، أو الشرطة. يستخدم الضغط النفسي والخوف.</p>
              <div class="type-detail">
                <strong>مثال:</strong> "نحن من مايكروسوفت، اكتشفنا فيروساً على جهازك. اعطنا وصولاً عن بعد لإصلاحه" -> يسرقون البيانات أو يطلبون فدية.
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">🔍</div>
              <h4>التصيد عبر محركات البحث (SEO Phishing)</h4>
              <p>مواقع مزيفة تظهر في نتائج البحث الأولى لكلمات مفتاحية شائعة: "تسجيل دخول بنك الراجحي"، "تحميل ويندوز 11"، "تفعيل أوفيس".</p>
              <div class="type-detail">
                <strong>مثال:</strong> تبحث عن "تسجيل دخول أبشر" -> تضغط أول نتيجة (إعلان مزيف) -> تدخل بياناتك في موقع مزيف.
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">💼</div>
              <h4>التصيد عبر خدمات سحابية شرعية (Cloud Phishing)</h4>
              <p>استغلال خدمات حقيقية موثوقة (Google Forms، Microsoft Forms، Dropbox، OneDrive، GitHub، Notion) لاستضافة نماذج تصيد أو ملفات خبيثة. الروابط تظهر شرعية (docs.google.com، forms.office.com).</p>
              <div class="type-detail">
                <strong>مثال:</strong> رابط Google Forms حقيقي يطلب "تحديث بيانات الموظف" بما في ذلك كلمة المرور الحالية.
              </div>
            </div>
            
            <div class="type-card">
              <div class="type-icon">📧</div>
              <h4>اختراق بريد العمل (Business Email Compromise - BEC)</h4>
              <p>المهاجم يخترق حساب بريد موظف (أو ينتحل شخصيته) ويطلب تحويل أموال، تغيير بيانات بنكية للموردين، أو كشف معلومات حساسة. لا روابط، لا مرفقات - فقط نص مقنع.</p>
              <div class="type-detail">
                <strong>مثال:</strong> بريد من "المدير المالي" للمحاسب: "عاجل: غير رقم حساب المورد XYZ إلى الحساب الجديد المرفق قبل نهاية اليوم."
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'red-flags',
        title: 'علامات التحذير الرئيسية (Red Flags) - درعك الأول',
        content: `
          <p>إليك أهم المؤشرات التي تدل على أن الرسالة قد تكون محاولة تصيد. <strong>وجود علامة واحدة لا يؤكد التصيد، لكن وجود عدة علامات = خطر عالٍ جداً.</strong></p>
          
          <div class="red-flags-list">
            <div class="flag-card critical">
              <div class="flag-icon">🚨</div>
              <div>
                <h4>الإلحاح والتهديد بالعواقب الوخيمة</h4>
                <p><strong>أمثلة:</strong> "حسابك سيغلق خلال 24 ساعة"، "إجراء فوري مطلوب"، "سنضطر لاتخاذ إجراء قانوني"، "آخر فرصة"، "عاجل جداً".</p>
                <p><strong>لماذا تعمل:</strong> المهاجمون يضغطون لتتخذ قراراً متسرعاً دون تفكير أو تحقق. الخوف من الخسارة يغلب الحذر.</p>
                <div class="flag-tip">💡 <strong>قاعدة:</strong> أي رسالة تطلب إجراء فوري تحت التهديد = مشبوهة حتى يثبت العكس.</div>
              </div>
            </div>
            
            <div class="flag-card critical">
              <div class="flag-icon">📧</div>
              <div>
                <h4>عنوان المرسل المشبوه أو غير المطابق</h4>
                <p><strong>أمثلة:</strong> "security@paypal-services.com" بدلاً من "paypal.com"، "noreply@amazon-security-update.xyz"، "hr@company.com" لكن من نطاق "company-services.net".</p>
                <p><strong>خدع شائعة:</strong> نطاقات فرعية خادعة (paypal.attacker.com)، أخطاء إملائية مقصودة (g00gle.com، amaz0n-support.com)، امتدادات غريبة (.xyz، .top، .tk، .ml للمؤسسات الكبرى).</p>
                <div class="flag-tip">💡 <strong>تحقق:</strong> النطاق الحقيقي هو الجزء الأخير قبل الامتداد (.com، .sa، .org). كل ما قبله نطاقات فرعية يمكن لأي شخص إنشاؤها.</div>
              </div>
            </div>
            
            <div class="flag-card critical">
              <div class="flag-icon">🔗</div>
              <div>
                <h4>روابط لا تطابق النص المعروض</h4>
                <p>النص يقول "www.bank.com" لكن الرابط الفعلي يشير إلى "malicious-site.xyz/steal".</p>
                <p><strong>كيف تتحقق بأمان:</strong> مرر مؤشر الماوس فوق الرابط <strong>دون النقر</strong> - سيظهر الرابط الحقيقي في أسفل المتصفح أو في تلميح. على الهاتف: اضغط مطولاً على الرابط (نسخ الرابط) والصق في ملاحظات لتراه.</p>
                <div class="flag-tip">💡 <strong>لا تنقر أبداً للتحقق.</strong> المرور فوق الرابط آمن 100%.</div>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">📎</div>
              <div>
                <h4>مرفقات غير متوقعة أو خطيرة</h4>
                <p>فواتير، أوامر شراء، مستندات PDF، ملفات .exe، .zip، .scr، .iso، .img غير مطلوبة. ملفات Office (.doc، .xls) يمكن أن تحتوي على ماكرو خبيث.</p>
                <p><strong>أنواع خطيرة:</strong> .exe، .msi، .bat، .cmd، .ps1، .scr، .vbs، .jar، .zip/.rar محمية بكلمة مرور (لتجاوز الفحص).</p>
                <div class="flag-tip">💡 <strong>قاعدة:</strong> لا تفتح مرفقاً غير متوقع. تحقق من المرسل عبر قناة أخرى أولاً.</div>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">✍️</div>
              <div>
                <h4>أخطاء إملائية، نحوية، أو تنسيق رديء</h4>
                <p>الشركات الكبرى تراجع اتصالاتها بعناية. الأخطاء الكثيرة = علامة على عدم الاحترافية. <strong>لكن:</strong> غياب الأخطاء لا يضمن السلامة - الهجمات المتطورة (Spear Phishing) مكتوبة بإتقان.</p>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">🎁</div>
              <div>
                <h4>عروض جيدة جداً لتكون حقيقية</h4>
                <p>"فزت بجائزة آيفون 15"، "استرداد ضريبي 5000 ريال"، "عرض وظيفي براتب 50,000 ريال بدون مقابلة"، "هدية مجانية من أمازون".</p>
                <p><strong>القاعدة الذهبية:</strong> إذا بدا العرض مبالغاً فيه، فهو غالباً احتيال. لا توجد وجبات مجانية على الإنترنت.</p>
              </div>
            </div>
            
            <div class="flag-card critical">
              <div class="flag-icon">🔐</div>
              <div>
                <h4>طلب معلومات حساسة مباشرة</h4>
                <p>البنوك والمؤسسات الشرعية <strong>لا تطلب أبداً</strong> عبر البريد الإلكتروني أو الرسائل: كلمات المرور، أرقام بطاقات كاملة، CVV، رموز التحقق (OTP)، أسئلة الأمان، رقم الهوية الوطنية كاملاً.</p>
                <div class="flag-tip">💡 <strong>قاعدة حديدية:</strong> أي طلب لكلمة مرور أو رمز تحقق عبر رابط في رسالة = تصيد 100%.</div>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">🌐</div>
              <div>
                <h4>النطاقات المشبوهة والجديدة</h4>
                <p>نطاقات مسجلة حديثاً (أقل من 30 يوماً)، نطاقات بأخطاء إملائية (Typosquatting: gmail.com -> gmaill.com)، امتدادات غريبة للمؤسسات الكبرى (.xyz، .top، .cf، .ga، .ml).</p>
                <p><strong>أدوات التحقق:</strong> Whois (تاريخ التسجيل)، VirusTotal (سمعة النطاق)، URLVoid.</p>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">👤</div>
              <div>
                <h4>تحية عامة غير شخصية</h4>
                <p>"عزيزي العميل"، "مرحباً"، "مرحباً يا صديق"، "السيد/السيدة". المؤسسات الحقيقية التي لديك حساب فيها تعرف اسمك.</p>
                <p><strong>استثناء:</strong> Spear Phishing المتطور يستخدم اسمك ومعلوماتك الحقيقية.</p>
              </div>
            </div>
            
            <div class="flag-card">
              <div class="flag-icon">🔄</div>
              <div>
                <h4>طلب تجاوز الإجراءات الأمنية المعتادة</h4>
                <p>"رد على هذا البريد بالكلمة المرور"، "أرسل رمز التحقق الذي وصلك"، "أوقف MFA مؤقتاً"، "استخدم هذا الرابط الخاص لتجاوز الأمان".</p>
                <p>أي طلب لتعطيل أو تجاوز حماية أمنية = تصيد.</p>
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'analyzing-urls',
        title: 'تحليل عناوين URL بأمان - مهارة أساسية',
        content: `
          <p>تعلم قراءة عنوان URL (الرابط) هو واحدة من أهم المهارات لكشف التصيد. المهاجمون يستخدمون خدعاً كثيرة لجعل الروابط تبدو شرعية.</p>
          
          <h4>تشريح عنوان URL:</h4>
          <div class="url-analysis">
            <div class="url-example">
              <code>https://security.paypal.com.login.verify.account.update.malicious-site.xyz/steal/data?user=victim</code>
            </div>
            
            <div class="url-parts">
              <div class="url-part">
                <span class="url-label">البروتوكول:</span>
                <span class="url-value">https://</span>
                <span class="url-note">(لا يضمن السلامة، فقط يعني التشفير)</span>
              </div>
              <div class="url-part">
                <span class="url-label">النطاق الفرعي (Subdomain):</span>
                <span class="url-value danger">security.paypal.com.login.verify.account.update</span>
                <span class="url-note warning">⚠️ هذا كله نطاق فرعي واحد! يمكن للمهاجم إنشاؤه بأي اسم.</span>
              </div>
              <div class="url-part">
                <span class="url-label">النطاق الحقيقي (Root Domain):</span>
                <span class="url-value critical">malicious-site.xyz</span>
                <span class="url-note critical">🔴 <strong>هذا هو الموقع الفعلي الذي تذهب إليه!</strong></span>
              </div>
              <div class="url-part">
                <span class="url-label">المسار (Path):</span>
                <span class="url-value">/steal/data</span>
              </div>
              <div class="url-part">
                <span class="url-label">المعاملات (Query):</span>
                <span class="url-value">?user=victim</span>
              </div>
            </div>
            
            <div class="golden-rule">
              <h4>🏆 القاعدة الذهبية لقراءة النطاقات:</h4>
              <p>النطاق الحقيقي (Root Domain) هو <strong>الجزء الأخير قبل الامتداد (.com، .org، .net، .sa، .gov، إلخ) وقبل أول شرطة مائلة (/)</strong>.</p>
              <p>كل ما يسبق ذلك (مفصول بنقاط) هو <strong>نطاقات فرعية (Subdomains)</strong> يمكن للمهاجم إنشاؤها بأي اسم يريد.</p>
            </div>
          </div>
          
          <h4>خدع النطاقات الشائعة:</h4>
          <div class="domain-tricks">
            <div class="trick-card">
              <h5>النطاق الفرعي الخادع (Subdomain Spoofing)</h5>
              <code>paypal.com.attacker.com</code>
              <p>النطاق الحقيقي: <strong>attacker.com</strong>. "paypal.com" هنا مجرد نطاق فرعي.</p>
            </div>
            <div class="trick-card">
              <h5>الأخطاء الإملائية المقصودة (Typosquatting)</h5>
              <code>g00gle.com, faceb0ok.com, amaazon.com, micorsoft.com</code>
              <p>استبدال حروف بأرقام أو تكرار/حذف حروف.</p>
            </div>
            <div class="trick-card">
              <h5>النطاقات الفرعية الطويلة</h5>
              <code>verify-account-security-login.paypal.com.fake-site.xyz</code>
              <p>إخفاء النطاق الحقيقي في نهاية سلسلة طويلة.</p>
            </div>
            <div class="trick-card">
              <h5>استخدام امتدادات نطاقات غريبة</h5>
              <code>google.security.xyz, microsoft-support.tk, apple-id.ml</code>
              <p>المؤسسات الكبرى لا تستخدم .xyz، .tk، .ml، .cf، .ga لمواقعها الرسمية.</p>
            </div>
            <div class="trick-card">
              <h5>طمس الرابط الحقيقي (URL Obfuscation)</h5>
              <code>https://bank.com@attacker.com/</code>
              <p>كل ما قبل @ يتم تجاهله كمصادقة. النطاق الحقيقي: attacker.com.</p>
            </div>
            <div class="trick-card">
              <h5>مختصرات الروابط (URL Shorteners)</h5>
              <code>bit.ly/xyz, tinyurl.com/abc, t.co/xyz</code>
              <p>تخفي الوجهة الحقيقية. استخدم مواقع توسيع الروابط (unshorten.it) قبل النقر.</p>
            </div>
          </div>
          
          <h4>أدوات مساعدة للتحقق الآمن:</h4>
          <ul>
            <li><strong>VirusTotal.com:</strong> فحص الروابط والملفات بأكثر من 70 محرك مضاد فيروسات</li>
            <li><strong>URLVoid.com:</strong> سمعة النطاق، تاريخ التسجيل، القائمة السوداء</li>
            <li><strong>Whois (ICANN، who.is):</strong> تاريخ تسجيل النطاق، المالك (إذا غير خاص)</li>
            <li><strong>إضافات المتصفح:</strong> uBlock Origin (يمنع النطاقات الخبيثة)، HTTPS Everywhere، إضافات مكافحة التصيد (Netcraft، Bitdefender TrafficLight)</li>
            <li><strong>Google Safe Browsing / Microsoft Defender SmartScreen:</strong> مدمجان في Chrome/Edge - انتبه لتحذيراتهما</li>
          </ul>
          
          <div class="practice-exercise">
            <h4>🎯 تمرين عملي: أي من هذه الروابط شرعي؟</h4>
            <div class="exercise-links">
              <div class="exercise-link safe">
                <code>https://www.alrajhibank.com.sa/ar/pages/default.aspx</code>
                <span class="badge safe-badge">✅ شرعي</span>
              </div>
              <div class="exercise-link dangerous">
                <code>https://alrajhibank.com.sa.verification-security.xyz/login</code>
                <span class="badge danger-badge">🔴 تصيد</span>
              </div>
              <div class="exercise-link dangerous">
                <code>https://security-alrajhi.com/login?redirect=www.alrajhibank.com.sa</code>
                <span class="badge danger-badge">🔴 تصيد</span>
              </div>
              <div class="exercise-link dangerous">
                <code>https://www.alrajhibank.com.sa@phishing-site.com/</code>
                <span class="badge danger-badge">🔴 تصيد</span>
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'social-engineering',
        title: 'تقنيات الهندسة الاجتماعية - فهم التلاعب النفسي',
        content: `
          <p>التصيد الإلكتروني يعتمد على <strong>التلاعب النفسي</strong> أكثر من الاستغلال التقني. فهم هذه التقنيات يساعدك على التعرف عليها ومقاومتها. هذه هي "أسلحة" المهاجمين النفسية:</p>
          
          <div class="se-techniques">
            <div class="technique-card">
              <div class="technique-icon">🎭</div>
              <h4>السلطة (Authority)</h4>
              <p><strong>المبدأ:</strong> نحن نميل للامتثال لطلبات الشخصيات ذات السلطة.</p>
              <p><strong>التنفيذ:</strong> انتحال صفة: مدير، مسؤول أمن، موظف بنك، ضابط شرطة، محامي، هيئة حكومية (الزكاة، الجوازات، المرور).</p>
              <p><strong>مثال:</strong> "أنا العقيد أحمد من شرطة الرياض، هناك قضية طارئة تحتاج تعاونك الفوري..."</p>
              <p><strong>الدفاع:</strong> تحقق من الهوية عبر قناة رسمية مستقلة. لا جهة رسمية تطلب كلمات مرور أو تحويل أموال فوري عبر الهاتف.</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">⏰</div>
              <h4>الإلحاح والندرة (Urgency / Scarcity)</h4>
              <p><strong>المبدأ:</strong> الضغط الزمني يقلل التفكير النقدي. "الفرصة تفوت" يدفع للتصرف السريع.</p>
              <p><strong>التنفيذ:</strong> "العرض ينتهي خلال ساعة"، "آخر 3 مقاعد"، "خلال 24 ساعة سيغلق الحساب"، "تحويل فوري مطلوب قبل إغلاق البنوك".</p>
              <p><strong>مثال:</strong> "عروض الجمعة البيضاء تنتهي في 30 دقيقة! اضغط هنا لتحصل على 90% خصم."</p>
              <p><strong>الدفاع:</strong> خذ نفساً. أي قرار مالي أو أمني يستحق دقائق من التحقق. لا يوجد طوارئ حقيقي يتطلب تجاوز الأمان.</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">🤝</div>
              <h4>الثقة والإلمام (Trust / Familiarity)</h4>
              <p><strong>المبدأ:</strong> نثق فيما يبدو مألوفاً - شعارات، تنسيقات، أسماء زملاء، مراجع داخلية.</p>
              <p><strong>التنفيذ:</strong> نسخ شعار الشركة، تنسيق البريد الرسمي، استخدام اسم موظف حقيقي (من LinkedIn)، الإشارة لمشاريع داخلية، رقم تذكرة دعم مزيف.</p>
              <p><strong>مثال:</strong> بريد يبدو من "فريق تقنية المعلومات" بتنسيق الشركة الرسمي: "مرحباً، كجزء من ترقية النظام، نحتاج تحديث كلمة مرورك..."</p>
              <p><strong>الدفاع:</strong> المظهر الخارجي قابل للتزوير 100%. تحقق من الطلب عبر قناة مستقلة (اتصل بالزميل، ادخل للنظام مباشرة).</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">😨</div>
              <h4>الخوف (Fear / Intimidation)</h4>
              <p><strong>المبدأ:</strong> الخوف يدفع للتصرف السريع وغير العقلاني. "ستخسر كل شيء إذا لم تتصرف الآن".</p>
              <p><strong>التنفيذ:</strong> "تم اكتشاف نشاط مشبوه في حسابك"، "جهازك مصاب بفيروس خطير"، "ستفقد صورك/ملفاتك للأبد"، "سيتم رفع قضية عليك"، "شرطتك ستعتقلك".</p>
              <p><strong>مثال:</strong> مكالمة: "نحن من الهيئة العامة للزكاة والدخل، لديكم مخالفات بملايين، ادفعوا الآن أو سنتخذ إجراءات قانونية."</p>
              <p><strong>الدفاع:</strong> المؤسسات الرسمية لا تهدد عبر الهاتف/البريد الإلكتروني بإجراءات فورية. اطلب رقم مرجع، تحقق رسمياً.</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">💰</div>
              <h4>الجشع والمكافأة (Greed / Reward)</h4>
              <p><strong>المبدأ:</strong> الرغبة في الكسب السريع أو المجاني تغلب على الحذر.</p>
              <p><strong>التنفيذ:</strong> "فزت بـ $10,000"، "مكافأة للعملاء الأوفياء"، "استرداد نقدي 500 ريال"، "استثمار مضمون بعائد 500%"، "إرث من قريب بعيد".</p>
              <p><strong>مثال:</strong> "تهانينا! أنت الفائز اليوم في سحب أرامكو السنوي. لجائزة قيمتها 50,000 ريال، أدخل بياناتك البنكية هنا."</p>
              <p><strong>الدفاع:</strong> إذا لم تشارك في مسابقة، لا يمكن أن تفوز. العوائد الاستثمارية العالية = مخاطر عالية (أو احتيال).</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">🤲</div>
              <h4>التعاطف والرغبة في المساعدة (Empathy / Helpfulness)</h4>
              <p><strong>المبدأ:</strong> الطبيعة البشرية تميل للمساعدة، خاصة للزملاء، الأصدقاء، أو من "في ورطة".</p>
              <p><strong>التنفيذ:</strong> "أنا في ورطة، ساعدني"، "زملائي يحتاجون هذا الملف عاجلاً"، "مديري يطلب هذا الآن وأنا في اجتماع"، "مريض وأحتاج مساعدة مالية".</p>
              <p><strong>مثال (BEC):</strong> بريد من "المدير": "أحتاج منك تحويل 50,000 ريال للمورد الجديد فوراً، سأرسل التفاصيل لاحقاً. أنا في اجتماع لا أستطيع التحدث."</p>
              <p><strong>الدفاع:</strong> التحقق المستقل من الطلبات المالية أو الحساسة - اتصل بالمدير مباشرة، استخدم إجراءات الموافقات الرسمية.</p>
            </div>
            
            <div class="technique-card">
              <div class="technique-icon">🔄</div>
              <h4>الالتزام والاتساق (Commitment / Consistency)</h4>
              <p><strong>المبدأ:</strong> بمجرد أن نلتزم بشيء صغير، نميل للاستمرار في نفس الاتجاه للظهور متسقين.</p>
              <p><strong>التنفيذ:</strong> طلب صغير غير ضار أولاً ("افتح هذا الرابط وأخبرني ماذا ترى")، ثم طلب أكبر ("الآن أدخل كلمة مرورك")، ثم أكبر ("أرسل رمز MFA").</p>
              <p><strong>مثال:</strong> "هل يمكنك مراجعة هذا المستند السريع؟" -> تفتح -> "يبدو أنه يطلب تسجيل الدخول، فقط أدخل بياناتك سريعاً".</p>
              <p><strong>الدفاع:</strong> كل طلب يُقيّم مستقلاً. موافقتك على خطوة لا تلزمك بالخطوة التالية. توقف عند أي طلب حساس.</p>
            </div>
          </div>
          
          <div class="se-framework">
            <h4>🧠 إطار العمل النفسي للتصيد (Am I Being Phished?)</h4>
            <p>عند استقبال أي رسالة غير متوقعة تطلب إجراءً، اسأل نفسك:</p>
            <ol>
              <li><strong>المصدر:</strong> هل أعرف هذا المرسل حقاً؟ هل عنوان البريد/الرقم مطابق للمعروف؟</li>
              <li><strong>المحفز:</strong> هل الرسالة تضغط علي عاطفياً (خوف، طمع، إلحاح، تعاطف)؟</li>
              <li><strong>الطلب:</strong> هل يُطلب مني شيء حساس (كلمة مرور، مال، بيانات، تثبيت برنامج، تعطيل حماية)؟</li>
              <li><strong>التحقق:</strong> هل يمكنني التحقق من هذا الطلب عبر قناة مستقلة 100%؟</li>
              <li><strong>البديل:</strong> ماذا لو تجاهلت هذه الرسالة؟ ما أسوأ سيناريو؟ (عادة: لا شيء سيئ)</li>
            </ol>
          </div>
        `
      },
      {
        id: 'protection-reporting',
        title: 'الحماية، الرد الآمن، والإبلاغ - ماذا تفعل؟',
        content: `
          <h4>🛡️ خطوات الحماية الاستباقية (قبل وصول التصيد):</h4>
          <ol>
            <li><strong>فعّل MFA المقاوم للتصيد</strong> (مفاتيح FIDO2/Passkeys) على جميع الحسابات المهمة. حتى لو سُرّبت بياناتك، لا يستطيع المهاجم الدخول.</li>
            <li><strong>استخدم مدير كلمات مرور</strong> - لن يملأ بيانات الدخول على مواقع مزيفة (يتحقق من النطاق تلقائياً).</li>
            <li><strong>ثبّت إضافات حماية المتصفح</strong> (uBlock Origin، Netcraft، Bitdefender TrafficLight) - تمنع الوصول للنطاقات الخبيثة المعروفة.</li>
            <li><strong>فعّل حماية التصيد في المتصفح</strong> (Chrome: Enhanced Safe Browsing، Edge: Microsoft Defender SmartScreen).</li>
            <li><strong>ابقِ نظامك وتطبيقاتك محدثة</strong> - الثغرات في المتصفح/نظام التشغيل يمكن استغلالها بمجرد زيارة موقع خبيث (Drive-by Download).</li>
            <li><strong>التدريب المستمر</strong> - شارك في برامج محاكاة التصيد في مؤسستك، تدرب على التعرف على الرسائل المشبوهة.</li>
          </ol>
          
          <h4>🔍 عند استقبال رسالة مشبوهة - خطوات التحقق:</h4>
          <div class="verification-steps">
            <div class="step-card">
              <div class="step-number">1</div>
              <h5>توقف و لا تتفاعل</h5>
              <p>لا تنقر أي رابط، لا ترد على الرسالة، لا تفتح المرفق، لا تتصل بأي رقم في الرسالة. خذ نفساً.</p>
            </div>
            <div class="step-card">
              <div class="step-number">2</div>
              <h5>افحص التفاصيل الظاهرة</h5>
              <p>عنوان المرسل (وليس الاسم المعروض)، مرر المؤشر فوق الروابط، لغة الرسالة، تنسيق، توقيع.</p>
            </div>
            <div class="step-card">
              <div class="step-number">3</div>
              <h5>تحقق بشكل مستقل 100%</h5>
              <p><strong>البنك/الخدمة:</strong> اكتب العنوان ידوياً في المتصفح أو استخدم التطبيق الرسمي.<br>
              <strong>زميل/مدير:</strong> اتصل به مباشرة أو تواجهه.<br>
              <strong>جهة حكومية:</strong> اتصل بالرقم الرسمي على موقعهم الإلكتروني (وليس في الرسالة).</p>
            </div>
            <div class="step-card">
              <div class="step-number">4</div>
              <h5>استخدم أدوات الفحص</h5>
              <p>انسخ الرابط (بدون النقر) -> افحصه في VirusTotal، URLVoid. افحص المرفق في VirusTotal قبل الفتح.</p>
            </div>
            <div class="step-card">
              <div class="step-number">5</div>
              <h5>اتخذ قراراً</h5>
              <p>إذا كنت غير متأكد 100% = احذف الرسالة. الأمان أولاً. تكلفة حذف رسالة شرعية بالخطأ = صفر. تكلفة النقر على تصيد = كارثة.</p>
            </div>
          </div>
          
          <h4>🚨 ماذا تفعل إذا وقعت ضحية (نقر، أدخلت بيانات، فتحت مرفق)؟</h4>
          <div class="incident-response">
            <div class="response-step">
              <h5>1. غيّر كلمات المرور فوراً (من جهاز نظيف)</h5>
              <p>ابدأ بالبريد الإلكتروني الأساسي، ثم الحسابات المالية، ثم مدير كلمات المرور، ثم الحسابات الأخرى. استخدم جهازاً تثق به (هاتفك الشخصي إن كان نظيفاً).</p>
            </div>
            <div class="response-step">
              <h5>2. فعّل MFA إذا لم يكن مفعلاً</h5>
              <p>أضف مصادقة ثانوية قوية (تطبيق مصادقة أو مفتاح مادي) على جميع الحسابات التي تدعمها.</p>
            </div>
            <div class="response-step">
              <h5>3. أبلغ فريق الأمن / مزود الخدمة</h5>
              <p>في العمل: أبلغ فريق الأمن فوراً (لديهم إجراءات لاحتواء الضرر). شخصياً: أبلغ دعم الخدمة (Google، Microsoft، البنك، إلخ).</p>
            </div>
            <div class="response-step">
              <h5>4. راقب حساباتك للنشاط المشبوه</h5>
              <p>تحقق من جلسات الدخول النشطة (أخرج منها جميعاً)، راجع قواعد إعادة التوجيه في البريد، راقب حركات البنوك.</p>
            </div>
            <div class="response-step">
              <h5>5. أجرِ فحصاً شاملاً للبرمجيات الخبيثة</h5>
              <p>شغّل فحصاً كاملاً بمضاد فيروسات محدث. إن أمكن، استخدم أداة فحص ثانية (Malwarebytes، Kaspersky Virus Removal Tool).</p>
            </div>
            <div class="response-step">
              <h5>6. إن كان هناك تحويل مالي</h5>
              <p>اتصل بالبنك فوراً لطلب إيقاف/استرجاع التحويل. أبلغ الشرطة/النيابة الإلكترونية (في السعودية: 19090 أو منصة "كلنا أمن").</p>
            </div>
          </div>
          
          <h4>📢 الإبلاغ عن محاولات التصيد - واجب مجتمعي:</h4>
          <ul>
            <li><strong>في العمل:</strong> أبلغ فريق الأمن (عادة يوجد بريد مخصص: security@company.com أو زر "Report Phishing" في Outlook/Gmail).</li>
            <li><strong>مزود البريد الإلكتروني:</strong> استخدم زر "Report Phishing" / "Report Spam" في Gmail، Outlook، Yahoo، Proton - هذا يحسن فلاترهم للجميع.</li>
            <li><strong>الجهة المنتحلة:</strong> البنوك لديها عناوين مخصصة (phishing@bank.com، security@bank.com). الشركات التقنية: phishing@google.com، abuse@microsoft.com، reportphishing@apple.com.</li>
            <li><strong>في السعودية:</strong> أبلغ المركز الوطني للأمن السيبراني (CERT) عبر منصة "بلاغ" أو الرقم 19090.</li>
            <li><strong>منصات عالمية:</strong> Google Safe Browsing (safebrowsing.google.com)، Microsoft (msrc.microsoft.com)، PhishTank (phishtank.com).</li>
          </ul>
          
          <div class="final-wisdom">
            <h4>💡 الحكمة الأخيرة:</h4>
            <p><strong>التصيد ينجح لأنه يستهدف إنسانيتنا - ثقتنا، خوفنا، رغبتنا في المساعدة، كسلنا في التحقق.</strong></p>
            <p>أفضل دفاع ليس أداة تقنية، بل <strong>عقلية متشككة صحية</strong>: "هذه رسالة غير متوقعة تطلب شيئاً حساساً تحت ضغط. سأتحقق بشكل مستقل قبل أي إجراء."</p>
            <p>شارك هذه المعرفة مع عائلتك، والديك، أطفالك، زملائك. كل شخص مدرب = بيئة رقمية أكثر أماناً للجميع.</p>
          </div>
        `
      }
    ],
    keyTakeaways: [
      'التصيد الإلكتروني هو التهديد #1 - أكثر من 90% من الاختراقات تبدأ بتصيد',
      'تحقق دائماً من عنوان المرسل الفعلي (وليس الاسم المعروض) ومرر المؤشر فوق الروابط لرؤية الوجهة الحقيقية',
      'الإلحاح، التهديد، الطلبات الحساسة، العروض المبالغ فيها = علامات تحذير حمراء',
      'لا تدخل بيانات دخول عبر روابط في رسائل البريد/الرسائل - اكتب العنوان يدوياً أو استخدم التطبيق الرسمي',
      'فعّل MFA المقاوم للتصيد (مفاتيح FIDO2/Passkeys) - هو شبكة الأمان الأخيرة',
      'استخدم مدير كلمات مرور - لن يملأ بياناتك على مواقع مزيفة',
      'إذا وقعت ضحية: غيّر كلمات المرور فوراً، فعّل MFA، أبلغ الأمن/الشرطة، راقب الحسابات، فحص الجهاز',
      'أبلغ عن محاولات التصيد (زر Report Phishing، فريق الأمن، CERT السعودية) - تحمي غيرك',
      'الهندسة الاجتماعية تستخدم 6 أسلحة: السلطة، الإلحاح، الثقة، الخوف، الجشع، التعاطف - تعرف عليها لتقاومها',
      'القاعدة الذهبية: أي طلب غير متوقع لشيء حساس تحت ضغط = مشبوه حتى يثبت العكس. تحقق مستقلاً دائماً.'
    ],
    terminology: [
      { en: 'Phishing', ar: 'التصيد الإلكتروني - محاولة احتيالية للحصول على معلومات حساسة عبر التظاهر بكيان موثوق' },
      { en: 'Spear Phishing', ar: 'التصيد الموجه - هجوم تصيد مخصص ومُستهدف لفرد أو مؤسسة محددة' },
      { en: 'Whaling', ar: 'صيد الحيتان - تصيد موجه يستهدف كبار المسؤولين التنفيذيين (CEO, CFO, إلخ)' },
      { en: 'Smishing', ar: 'التصيد عبر SMS - رسائل نصية مزيفة تطلب النقر على رابط أو الاتصال برقم' },
      { en: 'Vishing', ar: 'التصيد الصوتي - مكالمات هاتفية مزيفة تنتحل صفة جهات موثوقة' },
      { en: 'Business Email Compromise (BEC)', ar: 'اختراق بريد العمل - انتحال شخصية موظف لطلب تحويل أموال أو بيانات' },
      { en: 'Social Engineering', ar: 'الهندسة الاجتماعية - التلاعب النفسي لخداع الأشخاص للكشف عن معلومات أو تنفيذ إجراءات' },
      { en: 'Spoofing', ar: 'انتحال الهوية - تزوير عنوان المرسل، رقم الهاتف، أو الموقع الإلكتروني ليبدو موثوقاً' },
      { en: 'Typosquatting', ar: 'الجلوس على الأخطاء الإملائية - تسجيل نطاقات بأخطاء إملائية مقصودة لمواقع مشهورة' },
      { en: 'URL Obfuscation', ar: 'إخفاء عنوان URL - تقنيات لإخفاء الوجهة الحقيقية للرابط (مختصرات، @، نطاقات فرعية طويلة)' },
      { en: 'Drive-by Download', ar: 'التنزيل العابر - تنزيل برمجيات خبيثة تلقائياً بمجرد زيارة موقع مخترق' },
      { en: 'Credential Harvesting', ar: 'حصاد بيانات الاعتماد - جمع أسماء مستخدمين وكلمات مرور عبر نماذج تصيد' },
      { en: 'Pretexting', ar: 'اختلاق سيناريو - خلق قصة مقنعة (ذريعة) لكسب ثقة الضحية' },
      { en: 'Baiting', ar: 'الإغراء - تقديم شيء مرغوب (ملف، رابط، عرض) لإغراء الضحية للنقر' },
      { en: 'Quid Pro Quo', ar: 'مقايضة - تقديم خدمة/مساعدة مقابل معلومات أو وصول' },
      { en: 'Tailgating / Piggybacking', ar: 'الدخول المتسلل - متابعة شخص مصرح له لمنطقة محمية دون تصريح' },
      { en: 'MFA Fatigue', ar: 'إرهاق MFA - إغراق الضحية بطلبات مصادقة حتى توافق عرضياً' },
      { en: 'Phishing-resistant MFA', ar: 'MFA مقاوم للتصيد - لا يمكن خداعه بمواقع مزيفة (FIDO2/WebAuthn/Passkeys)' },
      { en: 'Indicator of Compromise (IoC)', ar: 'مؤشر الاختراق - دليل فني على حدوث اختراق (نطاق، IP، هاش ملف، بريد مرسل)' },
      { en: 'Security Awareness Training', ar: 'التدريب على الوعي الأمني - برامج تعليمية ومحاكاة تصيد لتقليل مخاطر الخطأ البشري' }
    ]
  };
