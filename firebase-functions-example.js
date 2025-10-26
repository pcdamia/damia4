// Firebase Cloud Function Example for Contact Form Email
// This file shows how to set up a Firebase trigger to send emails
// when a new contact form submission is added to Firestore

const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

// Initialize Firebase Admin
admin.initializeApp();

// Email configuration (replace with your email service)
const emailConfig = {
  service: 'gmail', // or your email service
  auth: {
    user: 'your-email@gmail.com', // Your email
    pass: 'your-app-password' // Your app password (not regular password)
  }
};

// Create email transporter
const transporter = nodemailer.createTransporter(emailConfig);

// Cloud Function that triggers when a new contact is added
exports.sendContactEmail = functions.firestore
  .document('contacts/{contactId}')
  .onCreate(async (snap, context) => {
    try {
      const contactData = snap.data();
      const contactId = context.params.contactId;

      // Generate email content
      const emailContent = generateEmailContent(contactData);
      
      // Email to the customer (receipt)
      const customerEmail = {
        from: 'contact@damiatech.com',
        to: contactData.email,
        subject: `Receipt: Your inquiry to Damia Technologies - ${new Date().toLocaleDateString()}`,
        html: emailContent,
        text: emailContent.replace(/<[^>]*>/g, '') // Strip HTML for text version
      };

      // Email to you (notification)
      const adminEmail = {
        from: 'contact@damiatech.com',
        to: 'contact@damiatech.com',
        subject: `New Contact Form Submission from ${contactData.name}`,
        html: generateAdminEmailContent(contactData),
        text: generateAdminEmailContent(contactData).replace(/<[^>]*>/g, '')
      };

      // Send both emails
      await transporter.sendMail(customerEmail);
      await transporter.sendMail(adminEmail);

      console.log(`Emails sent successfully for contact ${contactId}`);
      return null;
    } catch (error) {
      console.error('Error sending emails:', error);
      throw error;
    }
  });

// Generate customer email content
function generateEmailContent(contactData) {
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Damia Technologies - Contact Receipt</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: #2d3142; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .footer { background: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; }
        .highlight { background: #ef8354; color: white; padding: 2px 5px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Damia Technologies</h1>
        <p>Contact Form Receipt</p>
      </div>
      
      <div class="content">
        <p>Dear <strong>${contactData.name}</strong>,</p>
        
        <p>Thank you for contacting Damia Technologies! We have received your inquiry and will get back to you within 24 hours.</p>
        
        <h3>Inquiry Details:</h3>
        <ul>
          <li><strong>Name:</strong> ${contactData.name}</li>
          <li><strong>Title/Position:</strong> ${contactData.title}</li>
          <li><strong>Organization:</strong> ${contactData.organisation}</li>
          <li><strong>Email:</strong> ${contactData.email}</li>
          <li><strong>Phone:</strong> ${contactData.phone || 'Not provided'}</li>
          <li><strong>Date Submitted:</strong> ${currentDate} at ${currentTime}</li>
        </ul>
        
        <h3>Your Message:</h3>
        <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #ef8354;">${contactData.message}</p>
        
        <h3>Next Steps:</h3>
        <ul>
          <li>Our team will review your inquiry within 24 hours</li>
          <li>We'll contact you at ${contactData.email} or ${contactData.phone || 'the phone number you provided'}</li>
          <li>If urgent, you can call us directly at <span class="highlight">+1 929 224 4009</span></li>
        </ul>
        
        <h3>About Damia Technologies:</h3>
        <p>We're a Brooklyn-based IT company specializing in:</p>
        <ul>
          <li>Smart office/home installations</li>
          <li>Network infrastructure and cable runs</li>
          <li>IT architecture and MSP services</li>
          <li>Educational technology (E-Rate certified)</li>
          <li>Custom software development</li>
          <li>Digital design services</li>
          <li>Workspace administration</li>
        </ul>
      </div>
      
      <div class="footer">
        <p><strong>Contact Information:</strong></p>
        <p>📧 Email: contact@damiatech.com | 📞 Phone: +1 929 224 4009</p>
        <p>📍 Address: 1205 Atlantic Ave 160299, Brooklyn, NY 11216</p>
        <p>🌐 Website: https://damiatech.com</p>
        <p><em>This is an automated receipt. Please do not reply to this email.</em></p>
      </div>
    </body>
    </html>
  `;
}

// Generate admin email content
function generateAdminEmailContent(contactData) {
  return `
    <h2>New Contact Form Submission</h2>
    <p><strong>From:</strong> ${contactData.name} (${contactData.email})</p>
    <p><strong>Organization:</strong> ${contactData.organisation}</p>
    <p><strong>Title:</strong> ${contactData.title}</p>
    <p><strong>Phone:</strong> ${contactData.phone || 'Not provided'}</p>
    <p><strong>Message:</strong></p>
    <p style="background: #f9f9f9; padding: 15px;">${contactData.message}</p>
    <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
  `;
}

// To deploy this function:
// 1. Install Firebase CLI: npm install -g firebase-tools
// 2. Login: firebase login
// 3. Initialize: firebase init functions
// 4. Install dependencies: npm install firebase-functions nodemailer
// 5. Deploy: firebase deploy --only functions
