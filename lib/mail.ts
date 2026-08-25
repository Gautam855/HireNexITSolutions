import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
const smtpPort = Number(process.env.SMTP_PORT) || 465;
const smtpSecure = process.env.SMTP_SECURE !== "false";
const smtpUser = process.env.SMTP_USER || "info@hirenexitsolutions.com";
const smtpPass = process.env.SMTP_PASS || "HireNexItSolutions@855719";

const fromName = process.env.MAIL_FROM_NAME || "HireNex IT Solutions";
const fromAddress = process.env.MAIL_FROM_ADDRESS || "info@hirenexitsolutions.com";
const adminRecipient = process.env.MAIL_ADMIN_RECIPIENT || "info@hirenexitsolutions.com";

export const mailTransporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpSecure,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}

export async function sendContactFormEmail(data: ContactSubmission) {
  const formattedDate = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

  // 1. Email notification to Admin (info@hirenexitsolutions.com)
  const adminMailOptions = {
    from: `"${fromName}" <${fromAddress}>`,
    to: adminRecipient,
    replyTo: data.email,
    subject: `🔔 New Contact Inquiry: ${data.name} (${data.service || "General Inquiry"})`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
            .header { background: linear-gradient(135deg, #0b192c 0%, #1e3a8a 100%); color: #ffffff; padding: 28px 24px; text-align: center; }
            .header h1 { margin: 0; font-size: 20px; font-weight: 700; }
            .header p { margin: 6px 0 0; font-size: 13px; color: #93c5fd; }
            .content { padding: 24px; }
            .badge { display: inline-block; padding: 4px 10px; background: #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 12px; border-radius: 6px; margin-bottom: 16px; }
            .field-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            .field-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
            .field-label { font-weight: 600; color: #64748b; width: 130px; }
            .field-value { color: #0f172a; }
            .message-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-top: 12px; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap; }
            .footer { padding: 16px 24px; background: #f8fafc; border-top: 1px solid #f1f5f9; text-align: center; font-size: 12px; color: #94a3b8; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>HireNex IT Solutions</h1>
              <p>New Website Contact Form Submission</p>
            </div>
            <div class="content">
              <span class="badge">Received at ${formattedDate} (IST)</span>
              
              <table class="field-table">
                <tr>
                  <td class="field-label">Name:</td>
                  <td class="field-value"><strong>${data.name}</strong></td>
                </tr>
                <tr>
                  <td class="field-label">Email:</td>
                  <td class="field-value"><a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email}</a></td>
                </tr>
                <tr>
                  <td class="field-label">Phone:</td>
                  <td class="field-value">${data.phone ? `<a href="tel:${data.phone}" style="color: #2563eb; text-decoration: none;">${data.phone}</a>` : "Not provided"}</td>
                </tr>
                <tr>
                  <td class="field-label">Service:</td>
                  <td class="field-value"><strong>${data.service || "General Inquiry"}</strong></td>
                </tr>
              </table>

              <div style="font-weight: 600; font-size: 14px; color: #475569; margin-top: 16px;">Customer Message:</div>
              <div class="message-box">${data.message}</div>
            </div>
            <div class="footer">
              This message was sent from the contact form on HireNex IT Solutions website.
            </div>
          </div>
        </body>
      </html>
    `,
  };

  // 2. Email confirmation to the User
  const userMailOptions = {
    from: `"${fromName}" <${fromAddress}>`,
    to: data.email,
    subject: `Thank you for contacting HireNex IT Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
            .header { background: linear-gradient(135deg, #0b192c 0%, #1e3a8a 100%); color: #ffffff; padding: 28px 24px; text-align: center; }
            .header h1 { margin: 0; font-size: 22px; font-weight: 700; }
            .header p { margin: 6px 0 0; font-size: 13px; color: #93c5fd; }
            .content { padding: 28px 24px; }
            .content p { font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px; }
            .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0; font-size: 13px; }
            .footer { padding: 16px 24px; background: #f8fafc; border-top: 1px solid #f1f5f9; text-align: center; font-size: 12px; color: #94a3b8; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>HireNex IT Solutions</h1>
              <p>Career & Training Excellence</p>
            </div>
            <div class="content">
              <p>Hi <strong>${data.name}</strong>,</p>
              <p>Thank you for reaching out to <strong>HireNex IT Solutions</strong>. We have received your inquiry regarding <strong>${data.service || "our services"}</strong>.</p>
              <p>One of our senior career advisors will review your details and get back to you within <strong>24 hours</strong>.</p>
              
              <div class="card">
                <strong>Summary of your submission:</strong><br/>
                <span style="color: #64748b;">Service:</span> ${data.service || "General Inquiry"}<br/>
                <span style="color: #64748b;">Phone:</span> ${data.phone || "Not provided"}<br/>
                <span style="color: #64748b;">Message:</span> "${data.message}"
              </div>

              <p>In the meantime, if you have any urgent questions, feel free to contact us directly via email at <a href="mailto:${fromAddress}" style="color: #2563eb;">${fromAddress}</a> or WhatsApp at <a href="https://wa.me/918982234590" style="color: #2563eb;">+91 8982234590</a>.</p>

              <p>Best regards,<br/><strong>Team HireNex IT Solutions</strong></p>
            </div>
            <div class="footer">
              © ${new Date().getFullYear()} HireNex IT Solutions. All rights reserved.<br/>
              971 US Highway 202N, Ste R, Branchburg, New Jersey 08876
            </div>
          </div>
        </body>
      </html>
    `,
  };

  // Send admin notification
  const adminResult = await mailTransporter.sendMail(adminMailOptions);

  // Send confirmation to user (non-blocking if it fails)
  try {
    await mailTransporter.sendMail(userMailOptions);
  } catch (userMailError) {
    console.error("Failed to send user confirmation email:", userMailError);
  }

  return adminResult;
}

export async function sendNewsletterSubscriptionEmail(subscriberEmail: string) {
  const formattedDate = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

  // 1. Notify Admin
  const adminMailOptions = {
    from: `"${fromName}" <${fromAddress}>`,
    to: adminRecipient,
    subject: `📬 New Newsletter Subscriber: ${subscriberEmail}`,
    html: `
      <div style="font-family: sans-serif; padding: 20px; background: #f8fafc; color: #1e293b;">
        <h2 style="color: #1e3a8a;">New Newsletter Subscriber</h2>
        <p>A user has subscribed to the HireNex IT Solutions newsletter.</p>
        <p><strong>Email:</strong> <a href="mailto:${subscriberEmail}">${subscriberEmail}</a></p>
        <p style="font-size: 12px; color: #64748b;">Subscribed at: ${formattedDate} (IST)</p>
      </div>
    `,
  };

  // 2. Send Welcome to Subscriber
  const welcomeMailOptions = {
    from: `"${fromName}" <${fromAddress}>`,
    to: subscriberEmail,
    subject: `Welcome to HireNex IT Solutions Newsletter!`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; color: #1e293b;">
        <h2 style="color: #1e3a8a; margin-top: 0;">Welcome to HireNex IT Solutions!</h2>
        <p>Thank you for subscribing to our newsletter. You will now receive regular updates on:</p>
        <ul>
          <li>Latest IT training courses and cohort announcements</li>
          <li>Job placement assistance and hiring trends</li>
          <li>Tech career tips, resume guides, and interview strategies</li>
        </ul>
        <p>If you'd like to explore our programs right now, visit <a href="https://hirenexitsolutions.com" style="color: #2563eb;">hirenexitsolutions.com</a>.</p>
        <p>Best regards,<br/><strong>HireNex IT Solutions Team</strong></p>
      </div>
    `,
  };

  const adminResult = await mailTransporter.sendMail(adminMailOptions);
  try {
    await mailTransporter.sendMail(welcomeMailOptions);
  } catch (err) {
    console.error("Failed to send welcome email to subscriber:", err);
  }

  return adminResult;
}
