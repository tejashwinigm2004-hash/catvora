// Sends email through the Brevo API (works on Render's free plan, which blocks SMTP).
// Needs these environment variables:
//   BREVO_API_KEY  - API key from the CATVORA Brevo account
//   MAIL_FROM      - sender address verified in Brevo
//   NOTIFY_TO      - where new requests are sent to your team
//   MAIL_FROM_NAME - optional, defaults to "CATVORA Technology"

const send = async ({ to, subject, text }) => {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: process.env.MAIL_FROM_NAME || 'CATVORA Technology', email: process.env.MAIL_FROM },
      to: [{ email: to }],
      subject,
      textContent: text,
    }),
  });
  if (!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
};

export async function notify(subject, text, replyTo) {
  if (!process.env.BREVO_API_KEY || !process.env.MAIL_FROM) return;
  try {
    await send({ to: process.env.NOTIFY_TO, subject, text });
    if (replyTo) await send({
      to: replyTo,
      subject: 'We received your request | CATVORA Technology',
      text: 'Thanks for reaching out. Our team will contact you shortly.\n\nCATVORA Technology',
    });
  } catch (e) { console.error('Mail failed:', e.message); } // never fail the request because of email
}
// Sends the password reset link. Locally (no Brevo vars) it prints the link in the terminal.
// Throws on failure so the route can log the real error.
export async function sendResetEmail(to, link) {
  const subject = 'Reset your password | CATVORA Technology';
  const text =
    `You requested a password reset.\n\n` +
    `Open this link to set a new password (valid for 15 minutes):\n${link}\n\n` +
    `If you didn't request this, ignore this email.\n\nCATVORA Technology`;

  if (!process.env.BREVO_API_KEY || !process.env.MAIL_FROM) {
    console.log(`\n[mail not configured] To: ${to}\nSubject: ${subject}\n${text}\n`);
    return;
  }
  await send({ to, subject, text });
}