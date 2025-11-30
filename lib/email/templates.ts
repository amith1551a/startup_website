export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export function welcomeEmailTemplate(name: string): EmailTemplate {
  return {
    subject: "Welcome to Business Platform!",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Welcome to Business Platform!</h1>
            <p>Hi ${name},</p>
            <p>Thank you for joining Business Platform! We're excited to help you launch your US business.</p>
            <p>You can now:</p>
            <ul>
              <li>Form your US company</li>
              <li>Apply for visas</li>
              <li>Set up IT infrastructure</li>
              <li>Track your progress in real-time</li>
            </ul>
            <p>
              <a href="${process.env.NEXTAUTH_URL}/dashboard" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Go to Dashboard
              </a>
            </p>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Welcome to Business Platform!

Hi ${name},

Thank you for joining Business Platform! We're excited to help you launch your US business.

You can now:
- Form your US company
- Apply for visas
- Set up IT infrastructure
- Track your progress in real-time

Visit your dashboard: ${process.env.NEXTAUTH_URL}/dashboard

If you have any questions, feel free to reach out to our support team.

Best regards,
The Business Platform Team
    `,
  };
}

export function passwordResetEmailTemplate(name: string, resetUrl: string): EmailTemplate {
  return {
    subject: "Reset Your Password",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Reset Your Password</h1>
            <p>Hi ${name},</p>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            <p>
              <a href="${resetUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
              </a>
            </p>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request a password reset, you can safely ignore this email.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Reset Your Password

Hi ${name},

We received a request to reset your password. Click the link below to create a new password:

${resetUrl}

This link will expire in 1 hour.

If you didn't request a password reset, you can safely ignore this email.

Best regards,
The Business Platform Team
    `,
  };
}

export function emailVerificationTemplate(name: string, verificationUrl: string): EmailTemplate {
  return {
    subject: "Verify Your Email Address",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Verify Your Email</h1>
            <p>Hi ${name},</p>
            <p>Please verify your email address by clicking the button below:</p>
            <p>
              <a href="${verificationUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email
              </a>
            </p>
            <p>This link will expire in 24 hours.</p>
            <p>If you didn't create an account, you can safely ignore this email.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Verify Your Email

Hi ${name},

Please verify your email address by clicking the link below:

${verificationUrl}

This link will expire in 24 hours.

If you didn't create an account, you can safely ignore this email.

Best regards,
The Business Platform Team
    `,
  };
}

export function applicationStatusUpdateTemplate(
  name: string,
  applicationType: string,
  status: string,
  detailsUrl: string
): EmailTemplate {
  const statusMessages: Record<string, string> = {
    PENDING: "is pending review",
    IN_PROGRESS: "is now in progress",
    ACTIVE: "has been approved and is now active",
    APPROVED: "has been approved",
    DENIED: "has been denied",
    DISSOLVED: "has been dissolved",
    UNDER_REVIEW: "is under review",
  };

  const statusMessage = statusMessages[status] || "has been updated";

  return {
    subject: `Your ${applicationType} Application Status Update`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Application Status Update</h1>
            <p>Hi ${name},</p>
            <p>Your ${applicationType} application ${statusMessage}.</p>
            <p><strong>Status:</strong> ${status}</p>
            <p>
              <a href="${detailsUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                View Details
              </a>
            </p>
            <p>If you have any questions, please contact our support team.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Application Status Update

Hi ${name},

Your ${applicationType} application ${statusMessage}.

Status: ${status}

View details: ${detailsUrl}

If you have any questions, please contact our support team.

Best regards,
The Business Platform Team
    `,
  };
}

export function documentUploadRequestTemplate(
  name: string,
  documentType: string,
  deadline: string,
  uploadUrl: string
): EmailTemplate {
  return {
    subject: `Document Upload Required: ${documentType}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Document Upload Required</h1>
            <p>Hi ${name},</p>
            <p>We need you to upload the following document to continue processing your application:</p>
            <p><strong>Document Type:</strong> ${documentType}</p>
            <p><strong>Deadline:</strong> ${deadline}</p>
            <p>
              <a href="${uploadUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Upload Document
              </a>
            </p>
            <p>Please upload this document as soon as possible to avoid delays in processing.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Document Upload Required

Hi ${name},

We need you to upload the following document to continue processing your application:

Document Type: ${documentType}
Deadline: ${deadline}

Upload document: ${uploadUrl}

Please upload this document as soon as possible to avoid delays in processing.

Best regards,
The Business Platform Team
    `,
  };
}

export function deadlineReminderTemplate(
  name: string,
  deadlineType: string,
  deadline: string,
  detailsUrl: string
): EmailTemplate {
  return {
    subject: `Reminder: ${deadlineType} Deadline Approaching`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #f59e0b;">Deadline Reminder</h1>
            <p>Hi ${name},</p>
            <p>This is a reminder that you have an upcoming deadline:</p>
            <p><strong>Type:</strong> ${deadlineType}</p>
            <p><strong>Deadline:</strong> ${deadline}</p>
            <p>
              <a href="${detailsUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                View Details
              </a>
            </p>
            <p>Please take action before the deadline to avoid any delays.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Deadline Reminder

Hi ${name},

This is a reminder that you have an upcoming deadline:

Type: ${deadlineType}
Deadline: ${deadline}

View details: ${detailsUrl}

Please take action before the deadline to avoid any delays.

Best regards,
The Business Platform Team
    `,
  };
}

export function paymentReceiptTemplate(
  name: string,
  amount: number,
  invoiceNumber: string,
  invoiceUrl: string
): EmailTemplate {
  return {
    subject: `Payment Receipt - Invoice ${invoiceNumber}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #10b981;">Payment Receipt</h1>
            <p>Hi ${name},</p>
            <p>Thank you for your payment! Here are your receipt details:</p>
            <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Amount:</strong> $${amount.toFixed(2)}</p>
              <p><strong>Invoice Number:</strong> ${invoiceNumber}</p>
              <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            <p>
              <a href="${invoiceUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Download Invoice
              </a>
            </p>
            <p>This receipt has been saved to your account. You can view it anytime in your billing section.</p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Payment Receipt

Hi ${name},

Thank you for your payment! Here are your receipt details:

Amount: $${amount.toFixed(2)}
Invoice Number: ${invoiceNumber}
Date: ${new Date().toLocaleDateString()}

Download invoice: ${invoiceUrl}

This receipt has been saved to your account. You can view it anytime in your billing section.

Best regards,
The Business Platform Team
    `,
  };
}

export function supportTicketUpdateTemplate(
  name: string,
  ticketTitle: string,
  status: string,
  message: string,
  ticketUrl: string
): EmailTemplate {
  return {
    subject: `Support Ticket Update: ${ticketTitle}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">Support Ticket Update</h1>
            <p>Hi ${name},</p>
            <p>Your support ticket has been updated:</p>
            <p><strong>Ticket:</strong> ${ticketTitle}</p>
            <p><strong>Status:</strong> ${status}</p>
            ${message ? `<p><strong>Message:</strong> ${message}</p>` : ""}
            <p>
              <a href="${ticketUrl}" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                View Ticket
              </a>
            </p>
            <p>Best regards,<br>The Business Platform Team</p>
          </div>
        </body>
      </html>
    `,
    text: `
Support Ticket Update

Hi ${name},

Your support ticket has been updated:

Ticket: ${ticketTitle}
Status: ${status}
${message ? `Message: ${message}` : ""}

View ticket: ${ticketUrl}

Best regards,
The Business Platform Team
    `,
  };
}

