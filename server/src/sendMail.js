// Sends one email through the Brevo API (works on Render's free plan, which blocks SMTP).
// If BREVO_API_KEY / MAIL_FROM are missing (for example on your computer),
// it prints the message in the terminal so you can still test.
export async function sendMail(to, subject, text) {
  const { BREVO_API_KEY, MAIL_FROM, MAIL_FROM_NAME } = process.env;

  if (!BREVO_API_KEY || !MAIL_FROM) {
    console.log(`\n[mail not configured] To: ${to}\nSubject: ${subject}\n${text}\n`);
    return;
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': BREVO_API_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: MAIL_FROM_NAME || 'CATVORA Technology', email: MAIL_FROM },
      to: [{ email: to }],
      subject,
      textContent: text,
    }),
  });

  if (!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
}