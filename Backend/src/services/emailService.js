const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Email templates
const emailTemplates = {
  otpVerification: (otp, userName) => ({
    subject: 'Email Verification - KnotNetworks',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Verification</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .otp-box { background: #fff; border: 2px solid #667eea; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
          .otp-code { font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 5px; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Email Verification</h1>
            <p>KnotNetworks Security</p>
          </div>
          <div class="content">
            <h2>Hello ${userName},</h2>
            <p>Thank you for registering with KnotNetworks. To complete your registration, please use the verification code below:</p>
            
            <div class="otp-box">
              <div class="otp-code">${otp}</div>
              <p><strong>This code will expire in 10 minutes</strong></p>
            </div>
            
            <p>If you didn't request this verification, please ignore this email.</p>
            
            <p>Best regards,<br>The KnotNetworks Team</p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>&copy; 2025 KnotNetworks. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  loginOTP: (otp, userName) => ({
    subject: 'Two-Factor Authentication - KnotNetworks',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Two-Factor Authentication</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .otp-box { background: #fff; border: 2px solid #667eea; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
          .otp-code { font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 5px; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Two-Factor Authentication</h1>
            <p>KnotNetworks Security</p>
          </div>
          <div class="content">
            <h2>Hello ${userName},</h2>
            <p>We received a login request for your KnotNetworks account. To complete the login, please use the verification code below:</p>
            
            <div class="otp-box">
              <div class="otp-code">${otp}</div>
              <p><strong>This code will expire in 5 minutes</strong></p>
            </div>
            
            <p>If you didn't attempt to log in, please contact our support team immediately.</p>
            
            <p>Best regards,<br>The KnotNetworks Team</p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>&copy; 2025 KnotNetworks. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  welcomeEmail: (userName) => ({
    subject: 'Welcome to KnotNetworks!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to KnotNetworks</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Welcome to KnotNetworks!</h1>
            <p>Your account has been successfully created</p>
          </div>
          <div class="content">
            <h2>Hello ${userName},</h2>
            <p>Welcome to KnotNetworks! Your account has been successfully created and verified.</p>
            
            <p>You can now:</p>
            <ul>
              <li>Access your dashboard</li>
              <li>Complete your KYC verification</li>
              <li>Manage your phone numbers</li>
              <li>View analytics and reports</li>
            </ul>
            
            <a href="${process.env.FRONTEND_URL}/dashboard" class="button">Access Dashboard</a>
            
            <p>If you have any questions, feel free to contact our support team.</p>
            
            <p>Best regards,<br>The KnotNetworks Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 KnotNetworks. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  passwordReset: (resetToken, userName) => ({
    subject: 'Password Reset Request - KnotNetworks',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔑 Password Reset</h1>
            <p>KnotNetworks Security</p>
          </div>
          <div class="content">
            <h2>Hello ${userName},</h2>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            
            <a href="${process.env.FRONTEND_URL}/reset-password?token=${resetToken}" class="button">Reset Password</a>
            
            <p><strong>This link will expire in 1 hour.</strong></p>
            
            <p>If you didn't request a password reset, please ignore this email.</p>
            
            <p>Best regards,<br>The KnotNetworks Team</p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>&copy; 2025 KnotNetworks. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  })
};

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send email
const sendEmail = async (to, template, data = {}) => {
  try {
    const transporter = createTransporter();
    const emailContent = emailTemplates[template](data.otp || data.resetToken || '', data.userName || 'User');

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Send OTP email
const sendOTPEmail = async (email, otp, userName) => {
  return await sendEmail(email, 'otpVerification', { otp, userName });
};

// Send login OTP email
const sendLoginOTPEmail = async (email, otp, userName) => {
  return await sendEmail(email, 'loginOTP', { otp, userName });
};

// Send welcome email
const sendWelcomeEmail = async (email, userName) => {
  return await sendEmail(email, 'welcomeEmail', { userName });
};

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken, userName) => {
  return await sendEmail(email, 'passwordReset', { resetToken, userName });
};

// Send super admin login OTP email
const sendSuperAdminLoginOTPEmail = async (email, otp, firstName) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Super Admin Login - Two-Factor Authentication',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7c3aed;">Super Admin Access</h2>
          <p>Hello ${firstName},</p>
          <p>You have requested to access the super admin dashboard. Please use the following OTP to complete your login:</p>
          <div style="background-color: #f3f4f6; padding: 20px; text-align: center; margin: 20px 0;">
            <h1 style="color: #7c3aed; font-size: 32px; letter-spacing: 8px; margin: 0;">${otp}</h1>
          </div>
          <p><strong>This OTP will expire in 5 minutes.</strong></p>
          <p>If you didn't request this login, please contact the system administrator immediately.</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px;">
            This is an automated message from KnotNetworks Super Admin System.
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Send KYC notification email
const sendKYCNotificationEmail = async (kycData) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: 'deepanshu75378@gmail.com',
      subject: `New KYC Submission - ${kycData.customer_legal_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
          <h2 style="color: #1f2937;">New KYC Submission Received</h2>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Submission Details</h3>
            <p><strong>Submission ID:</strong> ${kycData.submissionId}</p>
            <p><strong>Submitted At:</strong> ${kycData.submittedAt}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Business Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>DBA Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.dba_name}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Business Type:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.business_type}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Legal Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.customer_legal_name}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>State/Country:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.state_country}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Year of Incorporation:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.year_of_incorporation}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Federal Tax Number:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.federal_tax_number}</td></tr>
            </table>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Contact Information</h3>
            <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; margin: 10px 0;">
              <h4 style="margin-top: 0; color: #4b5563;">Compliance Contact</h4>
              <p><strong>Name:</strong> ${kycData.compliance_contact_name}</p>
              <p><strong>Email:</strong> ${kycData.compliance_contact_email}</p>
              <p><strong>Phone:</strong> ${kycData.compliance_contact_phone}</p>
            </div>
            <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; margin: 10px 0;">
              <h4 style="margin-top: 0; color: #4b5563;">Operations Contact</h4>
              <p><strong>Name:</strong> ${kycData.operations_contact_name}</p>
              <p><strong>Email:</strong> ${kycData.operations_contact_email}</p>
              <p><strong>Phone:</strong> ${kycData.operations_contact_phone}</p>
            </div>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Service Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Services Provided:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.services_provided}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Business Served:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.business_served}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Telemarketing:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.telemarketing}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Auto-dialed Traffic:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${kycData.auto_dialed}</td></tr>
            </table>
          </div>

          ${kycData.additional_details ? `
          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Additional Details</h3>
            <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px;">
              <p style="margin: 0;">${kycData.additional_details}</p>
            </div>
          </div>
          ` : ''}

          <div style="margin: 30px 0; padding: 20px; background-color: #dbeafe; border-radius: 8px;">
            <p style="margin: 0; color: #1e40af;">
              <strong>Action Required:</strong> Please review this KYC submission and update the status in the admin dashboard.
            </p>
          </div>

          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px;">
            This is an automated notification from KnotNetworks KYC System.
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Send contact notification email
const sendContactNotificationEmail = async (contactData) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: 'deepanshu75378@gmail.com', // Admin email
      subject: `New Contact Form Submission - ${contactData.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
          <h2 style="color: #1f2937;">New Contact Form Submission Received</h2>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Submission Details</h3>
            <p><strong>Submission ID:</strong> ${contactData.submissionId}</p>
            <p><strong>Submitted At:</strong> ${contactData.submittedAt}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Contact Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${contactData.user_name}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${contactData.user_email}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${contactData.user_phone}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Subject:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${contactData.subject}</td></tr>
            </table>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Message</h3>
            <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px;">
              <p style="margin: 0; white-space: pre-wrap;">${contactData.message}</p>
            </div>
          </div>

          <div style="margin: 30px 0; padding: 20px; background-color: #dbeafe; border-radius: 8px;">
            <p style="margin: 0; color: #1e40af;">
              <strong>Action Required:</strong> Please review this contact submission and respond to the customer.
            </p>
          </div>

          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px;">
            This is an automated notification from KnotNetworks Contact System.
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Send MSA notification email to admin
const sendMSANotificationEmail = async (msaData) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: 'deepanshu75378@gmail.com', // Admin email
      subject: `New MSA Submission - ${msaData.customer_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
          <h2 style="color: #1f2937;">New MSA Submission Received</h2>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Submission Details</h3>
            <p><strong>Submission ID:</strong> ${msaData.submissionId}</p>
            <p><strong>Submitted At:</strong> ${msaData.submittedAt}</p>
            <p><strong>User ID:</strong> ${msaData.userId || 'Anonymous'}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Customer Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Customer Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.customer_name}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Registered At:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.registered_at}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company Type:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.company_type}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.email}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.phone_number}</td></tr>
            </table>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Address Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Address 1:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.address_1}</td></tr>
              ${msaData.address_2 ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Address 2:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.address_2}</td></tr>` : ''}
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>City:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.city}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>State:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.state}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>ZIP:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.zip}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Country:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.country}</td></tr>
            </table>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Witness Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Customer Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.witness_customer_name}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Representative:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.witness_by}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Title:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.witness_title}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Date Signed:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${msaData.witness_date}</td></tr>
            </table>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Signature Information</h3>
            <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px;">
              <p><strong>Signatures Available:</strong></p>
              <ul>
                ${msaData.signatureFilenames?.drawn ? `<li>Drawn Signature: <code>${msaData.signatureFilenames.drawn}</code></li>` : ''}
                ${msaData.signatureFilenames?.uploaded ? `<li>Uploaded Signature: <code>${msaData.signatureFilenames.uploaded}</code></li>` : ''}
                ${msaData.signatureFilenames?.active ? `<li>Active Signature: <code>${msaData.signatureFilenames.active}</code></li>` : ''}
              </ul>
              <p><strong>Access Signatures:</strong> <a href="${process.env.FRONTEND_URL}/admin/msa/${msaData.submissionId}">View in Admin Dashboard</a></p>
            </div>
          </div>

          <div style="margin: 30px 0; padding: 20px; background-color: #dbeafe; border-radius: 8px;">
            <p style="margin: 0; color: #1e40af;">
              <strong>Action Required:</strong> Please review this MSA submission and update the status in the admin dashboard.
            </p>
          </div>

          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px;">
            This is an automated notification from KnotNetworks MSA System.
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Send MSA confirmation email to user
const sendMSAConfirmationEmail = async (msaData) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: msaData.email,
      subject: 'MSA Submission Confirmation - KnotNetworks',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>MSA Submission Confirmation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .success-box { background: #d4edda; border: 1px solid #c3e6cb; color: #155724; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .info-box { background: #e2e3e5; border: 1px solid #d6d8db; color: #383d41; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
            .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📋 MSA Submission Confirmed</h1>
              <p>KnotNetworks Master Services Agreement</p>
            </div>
            <div class="content">
              <h2>Hello ${msaData.customer_name},</h2>
              
              <div class="success-box">
                <h3 style="margin-top: 0;">✅ Submission Successful</h3>
                <p>Your Master Services Agreement has been successfully submitted and is now under review.</p>
              </div>
              
              <div class="info-box">
                <h3 style="margin-top: 0;"> Submission Details</h3>
                <p><strong>Submission ID:</strong> ${msaData.submissionId}</p>
                <p><strong>Company:</strong> ${msaData.customer_name}</p>
                <p><strong>Company Type:</strong> ${msaData.company_type}</p>
                <p><strong>Submitted At:</strong> ${msaData.submittedAt}</p>
              </div>
              
              <h3>What happens next?</h3>
              <ul>
                <li>Our legal team will review your MSA submission</li>
                <li>We will verify all provided information</li>
                <li>You will receive an email notification within 2-3 business days</li>
                <li>Once approved, your wholesale services will be activated</li>
              </ul>
              
              <h3>Need to make changes?</h3>
              <p>If you need to make any changes to your submission, please contact our support team immediately with your submission ID.</p>
              
              <a href="${process.env.FRONTEND_URL}/contact" class="button">Contact Support</a>
              
              <p>Thank you for choosing KnotNetworks for your wholesale communication needs.</p>
              
              <p>Best regards,<br>The KnotNetworks Team</p>
            </div>
            <div class="footer">
              <p>This is an automated confirmation message. Please do not reply to this email.</p>
              <p>&copy; 2024 KnotNetworks. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

module.exports = {
  generateOTP,
  sendEmail,
  sendOTPEmail,
  sendLoginOTPEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendSuperAdminLoginOTPEmail,
  sendKYCNotificationEmail,
  sendContactNotificationEmail,
  sendMSANotificationEmail,
  sendMSAConfirmationEmail
};
