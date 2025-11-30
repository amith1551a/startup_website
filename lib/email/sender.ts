import { EmailTemplate } from "./templates";

/**
 * Send an email using the configured email service
 * TODO: Integrate with Resend or SendGrid
 */
export async function sendEmail(
  to: string,
  template: EmailTemplate
): Promise<{ success: boolean; error?: string }> {
  // Check if email service is configured
  const emailApiKey = process.env.RESEND_API_KEY || process.env.SENDGRID_API_KEY;

  if (!emailApiKey) {
    // In development, log the email instead of sending
    console.log("=== EMAIL (Development Mode) ===");
    console.log("To:", to);
    console.log("Subject:", template.subject);
    console.log("Text:", template.text);
    console.log("================================");
    return { success: true };
  }

  // TODO: Implement actual email sending with Resend or SendGrid
  // Example with Resend:
  /*
  import { Resend } from 'resend';
  const resend = new Resend(process.env.RESEND_API_KEY);
  
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || 'noreply@businessplatform.com',
      to,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Failed to send email' };
  }
  */

  // For now, just log in development
  console.log("=== EMAIL ===");
  console.log("To:", to);
  console.log("Subject:", template.subject);
  console.log("================================");
  
  return { success: true };
}

