const EmailSimulation = ({ email }) => {
  return (
    <div className="email-simulation">
      <div className="email-header">
        <span className="email-header-label">نموذج بريد إلكتروني للتختبر</span>
        <span className="text-sm text-[var(--clr-text-sec)]">للغرض التدريبي فقط</span>
      </div>
      <div className="email-body">
        <div className="email-inner">
          <div className="email-subject-bar">
            <h1>{email.subject}</h1>
          </div>
          <div className="email-meta">
            <div className="email-meta-row direction-ltr">
              <span className="email-meta-label">من:</span>
              <span className="email-meta-value">{email.from}</span>
            </div>
            <div className="email-meta-row direction-ltr">
              <span className="email-meta-label">إلى:</span>
              <span className="email-meta-value">{email.to}</span>
            </div>
            <div className="email-meta-row direction-ltr">
              <span className="email-meta-label">التاريخ:</span>
              <span className="email-meta-value">{email.date}</span>
            </div>
            <div className="email-meta-row direction-ltr">
              <span className="email-meta-label">الموضوع:</span>
              <span className="email-meta-value">{email.subject}</span>
            </div>
          </div>
          <div className="email-content" dangerouslySetInnerHTML={{ __html: email.body }} />
          <div className="email-cta">
            <a href="#" className="email-btn">
              ✅ تأكيد الهوية وإلغاء الإغلاق
            </a>
          </div>
          <div className="email-footer-note">
            إذا لم تقم بهذا الطلب، يرجى تجاهل هذه الرسالة.<br />
            فريق أمان البنك
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSimulation;
