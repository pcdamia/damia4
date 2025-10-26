# Firebase Cloud Functions Setup Guide

## Why Firebase Cloud Functions?
- **More Secure**: Email credentials stay on the server, not in frontend code
- **More Reliable**: Server-side email sending is more dependable
- **Better Performance**: No frontend email processing
- **Professional**: Automated email triggers for better user experience

## Setup Steps

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Login to Firebase
```bash
firebase login
```

### 3. Initialize Functions in Your Project
```bash
firebase init functions
```
- Choose your existing Firebase project
- Select JavaScript (or TypeScript if you prefer)
- Install dependencies when prompted

### 4. Install Required Dependencies
```bash
cd functions
npm install nodemailer
```

### 5. Update Your Cloud Function
Replace the contents of `functions/index.js` with the code from `firebase-functions-example.js` in this project.

### 6. Configure Email Service
Update the email configuration in your function:

```javascript
const emailConfig = {
  service: 'gmail', // or your email service
  auth: {
    user: 'your-email@gmail.com', // Your email
    pass: 'your-app-password' // Your app password (not regular password)
  }
};
```

**For Gmail:**
1. Enable 2-factor authentication
2. Generate an "App Password" (not your regular password)
3. Use the app password in the config

### 7. Deploy the Function
```bash
firebase deploy --only functions
```

### 8. Test the Setup
1. Submit a contact form on your website
2. Check your email for the receipt
3. Check your admin email for the notification
4. Check Firebase Console → Functions for logs

## How It Works

1. **User submits form** → Data saved to Firestore `contacts` collection
2. **Cloud Function triggers** → Automatically runs when new document is created
3. **Emails sent** → Both customer receipt and admin notification
4. **User sees success message** → "You should receive an email confirmation shortly"

## Benefits

✅ **Secure**: Email credentials never exposed to frontend
✅ **Reliable**: Server-side email sending
✅ **Professional**: Automated email receipts
✅ **Scalable**: Handles high volume automatically
✅ **Monitored**: Firebase Console shows function logs

## Troubleshooting

### Common Issues:
1. **Function not triggering** → Check Firestore rules allow writes
2. **Email not sending** → Verify email service credentials
3. **Function errors** → Check Firebase Console → Functions → Logs

### Debug Steps:
1. Check Firebase Console → Functions → Logs
2. Verify Firestore rules allow document creation
3. Test email credentials separately
4. Check function deployment status

## Alternative Email Services

If you prefer other email services:

**SendGrid:**
```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey('your-sendgrid-api-key');
```

**Mailgun:**
```javascript
const mailgun = require('mailgun-js')({
  apiKey: 'your-mailgun-api-key',
  domain: 'your-domain.com'
});
```

**AWS SES:**
```javascript
const AWS = require('aws-sdk');
const ses = new AWS.SES({
  region: 'us-east-1',
  accessKeyId: 'your-access-key',
  secretAccessKey: 'your-secret-key'
});
```

## Security Best Practices

1. **Never commit credentials** to version control
2. **Use environment variables** for sensitive data
3. **Set up proper Firestore rules** to protect data
4. **Monitor function logs** for any issues
5. **Test thoroughly** before going live

## Cost Considerations

- **Firebase Functions**: Free tier includes 2M invocations/month
- **Email Service**: Most providers offer free tiers
- **Total Cost**: Usually $0 for small to medium websites
