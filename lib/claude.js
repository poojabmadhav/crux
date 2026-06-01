import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export async function extractEmailSummary(subject, emailContent) {
  const prompt = `You are an expert at extracting the essential information from emails.

Email Subject: ${subject}

Email Body:
${emailContent}

Please provide a concise summary in this format:

TL;DR:
[One-line summary of the main point]

Key Details:
[Bulleted list of important information: deadlines, actions required, who needs to do what, amounts/numbers, contact info if relevant]

Next Steps (if any):
[What action the reader should take, if applicable]`;

  const message = await client.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}
