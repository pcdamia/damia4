import { Injectable } from '@angular/core';

export interface EmailData {
  to: string;
  subject: string;
  content: string;
  fromName?: string;
  fromEmail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private readonly API_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
  private readonly SERVICE_ID = 'your_service_id';
  private readonly TEMPLATE_ID = 'your_template_id';
  private readonly PUBLIC_KEY = 'your_public_key';

  async sendEmail(emailData: EmailData): Promise<boolean> {
    try {
      // For now, we'll use a simple approach
      // In production, you would implement actual email sending
      console.log('Email would be sent:', emailData);
      
      // Simulate email sending
      await this.simulateEmailSending(emailData);
      
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  private async simulateEmailSending(emailData: EmailData): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real implementation, you would:
    // 1. Use EmailJS, SendGrid, Mailgun, or AWS SES
    // 2. Make an HTTP request to the email service API
    // 3. Handle the response and errors
    
    console.log('Email sent successfully to:', emailData.to);
  }

  generateReceiptContent(formData: any): string {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();
    
    return `
Dear ${formData.name},

Thank you for contacting Damia Technologies! We have received your inquiry and will get back to you within 24 hours.

INQUIRY DETAILS:
================
Name: ${formData.name}
Title/Position: ${formData.title}
Organization: ${formData.organisation}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Date Submitted: ${currentDate} at ${currentTime}

MESSAGE:
========
${formData.message}

NEXT STEPS:
===========
• Our team will review your inquiry within 24 hours
• We'll contact you at ${formData.email} or ${formData.phone || 'the phone number you provided'}
• If urgent, you can call us directly at +1 929 224 4009

ABOUT DAMIA TECHNOLOGIES:
========================
We're a Brooklyn-based IT company specializing in:
• Smart office/home installations
• Network infrastructure and cable runs
• IT architecture and MSP services
• Educational technology (E-Rate certified)
• Custom software development
• Digital design services
• Workspace administration

CONTACT INFORMATION:
===================
📧 Email: contact@damiatech.com
📞 Phone: +1 929 224 4009
📍 Address: 1205 Atlantic Ave 160299, Brooklyn, NY 11216
🌐 Website: https://damiatech.com

Thank you for considering Damia Technologies for your IT needs!

Best regards,
The Damia Technologies Team

---
This is an automated receipt. Please do not reply to this email.
For immediate assistance, call us at +1 929 224 4009.
    `.trim();
  }
}
