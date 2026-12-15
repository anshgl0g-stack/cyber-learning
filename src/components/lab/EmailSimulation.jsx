const EmailSimulation = ({ email }) => {
  return (
    <div className="email-simulation">
      <div className="email-header bg-[var(--color-bg-tertiary)] px-6 py-4 border-b border-[var(--color-border-primary)]">
        <h3 className="font-semibold text-[var(--color-text-primary)]">📧 نموذج رسالة بريد إلكتروني مشبوهة (للتدريب فقط)</h3>
      </div>
      <div className="email-body p-6" style={{ direction: 'rtl' }}>
        <div style={{
          fontFamily: "'IBM Plex Sans Arabic', Arial, sans-serif",
          maxWidth: '600px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ background: '#e74c3c', color: 'white', padding: '20px', textAlign: 'center' }}>
            <h1 style={{ margin: 0, fontSize: '24px' }}>{email.subject}</h1>
          </div>
          <div style={{ padding: '30px' }}>
            <div style={{ borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>
              <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}><strong>من:</strong> {email.from}</p>
              <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}><strong>إلى:</strong> {email.to}</p>
              <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}><strong>التاريخ:</strong> {email.date}</p>
              <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}><strong>الموضوع:</strong> {email.subject}</p>
            </div>
            <div dangerouslySetInnerHTML={{ __html: email.body.replace(/^[\s\S]*?<div style="padding: 30px;">/, '').replace(/<p style="font-size: 14px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">[\s\S]*$/, '') }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSimulation;