import dotenv from "dotenv";
dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL;
const CONTACT_RECIPIENT_EMAIL = "nurgora786@gmail.com";

export async function sendContactEmail({ name, email, subject, message }) {
  if (!BREVO_API_KEY) {
    return { success: false, error: "not_configured", message: "Brevo API key not configured on server." };
  }
  if (!BREVO_SENDER_EMAIL) {
    return { success: false, error: "not_configured", message: "Brevo sender email not configured on server." };
  }

  const payload = {
    sender: { email: BREVO_SENDER_EMAIL, name: "Branded Bangru Clothing" },
    to: [{ email: CONTACT_RECIPIENT_EMAIL }],
    replyTo: { email, name },
    subject: `[Contact] ${subject}: ${name}`,
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #20211F;">New Contact Form Submission</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Subject:</td><td style="padding: 8px;">${escapeHtml(subject)}</td></tr>
        </table>
        <div style="margin-top: 16px;">
          <strong>Message:</strong>
          <div style="white-space: pre-wrap; margin-top: 8px; padding: 12px; background: #f5f5f5; border-radius: 4px;">${escapeHtml(message)}</div>
        </div>
      </div>
    `,
    textContent: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
  };

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Brevo API error:", data);
      return { success: false, error: "send_failed", message: data.message || "Failed to send email via Brevo." };
    }

    return { success: true, messageId: data.messageId };
  } catch (err) {
    console.error("Brevo request failed:", err);
    return { success: false, error: "send_failed", message: "Network error while sending email." };
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}