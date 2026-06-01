import { extractEmailSummary } from '../lib/claude.js';
import { sendSummaryEmail } from '../lib/sendgrid.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { from, subject, text, html } = req.body;

    if (!from) {
      return res.status(400).json({ error: 'Missing sender email' });
    }

    // Extract the email content (prefer text, fallback to html)
    const emailContent = text || (html ? htmlToText(html) : '');

    if (!emailContent.trim()) {
      return res.status(400).json({ error: 'No email content' });
    }

    // Get summary from Claude
    const summary = await extractEmailSummary(subject, emailContent);

    // Send summary back to sender
    await sendSummaryEmail(from, subject, summary);

    return res.status(200).json({ success: true, message: 'Email processed' });
  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(500).json({ error: error.message });
  }
}

function htmlToText(html) {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}
