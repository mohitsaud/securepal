import { Resend } from 'resend';

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY environment variable is not set.');
    return null;
  }
  return new Resend(apiKey);
}

function getFromAddress(): string {
  return process.env.RESEND_FROM_EMAIL || 'SecurePal <noreply@securepal.com.au>';
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character] ?? character,
  );
}

interface EmailContent {
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
}

async function sendInternalAndClientEmails(
  internalEmail: EmailContent,
  clientEmail: EmailContent,
  failureMessage: string,
): Promise<{ success: boolean; error?: string }> {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, error: 'Email service is not configured' };
  }

  const from = getFromAddress();

  const [internalResult, clientResult] = await Promise.all([
    resend.emails.send({ from, ...internalEmail }),
    resend.emails.send({ from, ...clientEmail }),
  ]);

  if (internalResult.error || clientResult.error) {
    console.error('Resend Error:', internalResult.error || clientResult.error);
    return { success: false, error: failureMessage };
  }

  return { success: true };
}

export async function sendEmail(formData: {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  employeeCount?: string;
  deviceCount?: string;
  microsoft365?: string;
  mfaStatus?: string;
  backupStatus?: string;
  securityProtection?: string;
  serviceInterest?: string;
  currentSupport?: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  const {
    fullName,
    email,
    phone,
    company = '',
    employeeCount = '',
    deviceCount = '',
    microsoft365 = '',
    mfaStatus = '',
    backupStatus = '',
    securityProtection = '',
    serviceInterest = '',
    currentSupport = '',
    message,
  } = formData;

  return sendInternalAndClientEmails(
    {
      to: ['info@securepal.com.au'],
      replyTo: email,
      subject: 'New SecurePal business enquiry',
      html: `
        <h2>New SecurePal business enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Business:</strong> ${escapeHtml(company || 'Not provided')}</p>
        <p><strong>Team size:</strong> ${escapeHtml(employeeCount || 'Not provided')}</p>
        <p><strong>Business devices:</strong> ${escapeHtml(deviceCount || 'Not provided')}</p>
        <p><strong>Microsoft 365:</strong> ${escapeHtml(microsoft365 || 'Not provided')}</p>
        <p><strong>MFA status:</strong> ${escapeHtml(mfaStatus || 'Not provided')}</p>
        <p><strong>Backup arrangements:</strong> ${escapeHtml(backupStatus || 'Not provided')}</p>
        <p><strong>Cybersecurity protection:</strong> ${escapeHtml(securityProtection || 'Not provided')}</p>
        <p><strong>Area of interest:</strong> ${escapeHtml(serviceInterest || 'Not provided')}</p>
        <p><strong>Current IT support:</strong> ${escapeHtml(currentSupport || 'Not provided')}</p>
        <p><strong>What they want to improve:</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
      `,
    },
    {
      to: [email],
      replyTo: 'info@securepal.com.au',
      subject: 'We received your enquiry - SecurePal',
      html: `
        <h2>Thank you for contacting SecurePal</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>We have received your enquiry and our team will review your details and get back to you within 1 business day.</p>
        <p><strong>Summary of your enquiry:</strong></p>
        ${company ? `<p><strong>Business:</strong> ${escapeHtml(company)}</p>` : ''}
        ${serviceInterest ? `<p><strong>Area of interest:</strong> ${escapeHtml(serviceInterest)}</p>` : ''}
        <p><strong>Message:</strong><br>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
        <p>If your matter is urgent, please call us on (02) 9051 0054.</p>
        <p>Best regards,<br>The SecurePal Team</p>
      `,
    },
    'Failed to send email',
  );
}

export async function sendBookingEmail(formData: {
  name: string;
  organization: string;
  phone: string;
  email: string;
  bookingDate: string;
  bookingTime: string;
}): Promise<{ success: boolean; error?: string }> {
  const { name, organization, phone, email, bookingDate, bookingTime } = formData;

  return sendInternalAndClientEmails(
    {
      to: ['info@securepal.com.au'],
      replyTo: email,
      subject: `New Service Booking from ${name}`,
      html: `
        <h2>New Service Booking Details:</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Organization:</strong> ${escapeHtml(organization || 'Not provided')}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Preferred Date:</strong> ${escapeHtml(bookingDate)}</p>
        <p><strong>Preferred Time:</strong> ${escapeHtml(bookingTime)}</p>
      `,
    },
    {
      to: [email],
      replyTo: 'info@securepal.com.au',
      subject: 'Your Service Booking Confirmation - SecurePal',
      html: `
        <h2>Thank you for booking with SecurePal!</h2>
        <p>Dear ${escapeHtml(name)},</p>
        <p>We have received your service booking request. Here are your booking details:</p>
        <p><strong>Date:</strong> ${escapeHtml(bookingDate)}</p>
        <p><strong>Time:</strong> ${escapeHtml(bookingTime)}</p>
        <p>Our team will review your request and contact you within 24 hours to confirm your booking and discuss your requirements in detail.</p>
        <p>If you have any questions, please don't hesitate to contact us at (02) 9051 0054.</p>
        <p>Best regards,<br>The SecurePal Team</p>
      `,
    },
    'Failed to send email',
  );
}

export async function sendQuoteRequest(formData: {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  securityNeeds: string;
}): Promise<{ success: boolean; error?: string }> {
  const { fullName, email, phone, company, securityNeeds } = formData;

  return sendInternalAndClientEmails(
    {
      to: ['support@securepal.com.au'],
      replyTo: email,
      subject: `New Quote Request from ${fullName}`,
      html: `
        <h2>New Quote Request Details:</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || 'N/A')}</p>
        <p><strong>Service Needs:</strong></p>
        <p>${escapeHtml(securityNeeds).replace(/\r?\n/g, '<br>')}</p>
      `,
    },
    {
      to: [email],
      replyTo: 'support@securepal.com.au',
      subject: 'Your Quote Request - SecurePal',
      html: `
        <h2>Thank you for requesting a quote from SecurePal</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>We have received your custom quote request and our team is reviewing your requirements. We will be in touch shortly.</p>
        ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
        <p><strong>Service Needs:</strong><br>${escapeHtml(securityNeeds).replace(/\r?\n/g, '<br>')}</p>
        <p>If you have any immediate questions, please call us on (02) 9051 0054.</p>
        <p>Best regards,<br>The SecurePal Team</p>
      `,
    },
    'Failed to send quote request email',
  );
}

export async function sendServiceBookingEmail(formData: {
  name: string;
  organization?: string;
  phone: string;
  email: string;
  bookingDate: string;
  bookingTimeFormatted: string;
}): Promise<{ success: boolean; error?: string }> {
  const { name, organization = '', phone, email, bookingDate, bookingTimeFormatted } = formData;

  return sendInternalAndClientEmails(
    {
      to: ['support@securepal.com.au'],
      replyTo: email,
      subject: `New Service Booking from ${name}`,
      html: `
        <h2>New Service Booking Details:</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Organization:</strong> ${escapeHtml(organization || 'Not provided')}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Preferred Date:</strong> ${escapeHtml(bookingDate)}</p>
        <p><strong>Preferred Time:</strong> ${escapeHtml(bookingTimeFormatted)}</p>
      `,
    },
    {
      to: [email],
      replyTo: 'support@securepal.com.au',
      subject: 'Your Service Booking Confirmation - SecurePal',
      html: `
        <h2>Thank you for booking with SecurePal!</h2>
        <p>Dear ${escapeHtml(name)},</p>
        <p>We have received your service booking request. Here are your booking details:</p>
        <p><strong>Date:</strong> ${escapeHtml(bookingDate)}</p>
        <p><strong>Time:</strong> ${escapeHtml(bookingTimeFormatted)}</p>
        <p>Our team will review your request and contact you within 24 hours to confirm your booking and discuss your requirements in detail.</p>
        <p>If you have any questions, please don't hesitate to contact us at (02) 9051 0054.</p>
        <p>Best regards,<br>The SecurePal Team</p>
      `,
    },
    'Failed to send email',
  );
}
