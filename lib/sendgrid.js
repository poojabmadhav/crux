import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendSummaryEmail(toEmail, originalSubject, summary) {
  const msg = {
    to: toEmail,
    from: process.env.SENDGRID_FROM_EMAIL || 'crux@itssolved.ai',
    subject: `Clarified: ${originalSubject}`,
    text: summary,
    html: `<pre style="font-family: Arial, sans-serif; white-space: pre-wrap; word-wrap: break-word;">${escapeHtml(summary)}</pre>`,
  };

  try {
    await sgMail.send(msg);
    console.log(`Summary sent to ${toEmail}`);
  } catch (error) {
    console.error('SendGrid error:', error);
    throw new Error(`Failed to send summary email: ${error.message}`);
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
