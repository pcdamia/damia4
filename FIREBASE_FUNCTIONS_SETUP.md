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

## Booking service account and Firestore

The booking functions (`getAvailability`, `bookSlot`) run as a dedicated service account  
`booking-sa@<project>.iam.gserviceaccount.com` so they can use Domain-Wide Delegation for Google Calendar. That same account must be allowed to read/write Firestore (e.g. `slotLocks`, `bookings`, `mail`).

**One-time setup:** grant the booking SA the Cloud Datastore User role:

```bash
./scripts/grant-booking-sa-firestore.sh
```

Or manually:

```bash
gcloud projects add-iam-policy-binding damia-ca7bc \
  --member="serviceAccount:booking-sa@damia-ca7bc.iam.gserviceaccount.com" \
  --role="roles/datastore.user"
```

## Troubleshooting

### `400` with `{"error":{"message":"Bad Request","status":"INVALID_ARGUMENT"}}`
This response comes from Firebase’s **callable** layer, not from your function code. It usually means the deployed functions are still the **old callable (onCall)** version while the app is calling them as **HTTP (onRequest)**.

**Fix:** Redeploy so the HTTP versions are live:
```bash
cd functions && npm run build && firebase deploy --only functions
```
After deploy, confirm in the [Firebase Console](https://console.firebase.google.com) → Functions that `getAvailability` and `bookSlot` are listed and that the app uses the same region (e.g. `us-central1`).

### `PERMISSION_DENIED` or "Missing or insufficient permissions" in bookSlot

The function runs as `booking-sa@<project>.iam.gserviceaccount.com`. That service account needs Firestore access. Run:

```bash
./scripts/grant-booking-sa-firestore.sh
```

See **Booking service account and Firestore** above.

### Calendar "Not Found" when creating the event (bookSlot: calendar create failed)

The Google Calendar API returns **Not Found** when the calendar ID in **CALENDAR_ID** either doesn’t exist or the impersonated user (**CALENDAR_IMPERSONATE_EMAIL**) doesn’t have write access to it.

- **Use a calendar the impersonated user can write to**  
  The account in `CALENDAR_IMPERSONATE_EMAIL` must own the calendar or have “Make changes to events” (or equivalent). Resource/room IDs like `c_...@group.calendar.google.com` often aren’t writable by a normal user; the API then returns Not Found.

- **Easiest: use the primary calendar**  
  In Cloud Console → Functions → bookSlot (and getAvailability) → Environment variables, set:
  - **CALENDAR_ID** = `primary`  
  `primary` is the primary calendar of the user in `CALENDAR_IMPERSONATE_EMAIL` and is always writable by that user.

- **Or use another writable calendar ID**  
  In Google Calendar (as that user): Calendar settings → the calendar → “Integrate calendar” → copy the **Calendar ID** (often `...@group.calendar.google.com`). Use that exact value for **CALENDAR_ID**. Ensure the impersonated user is the owner or has “Make changes to events.”

After changing env vars, redeploy or wait for the next deployment so the function picks them up.

### "Service accounts cannot invite attendees without Domain-Wide Delegation of Authority"

The Calendar API blocks adding **attendees** (sending invites) when the request is made as a service account without proper Domain-Wide Delegation. The booking function currently **creates the event without attendees** so bookings succeed; the confirmation email still contains the time and details.

To send automatic Google Calendar invites to the customer you would need to:

1. Use a **JWT** client with the booking service account’s **private key** and set `subject` to `CALENDAR_IMPERSONATE_EMAIL` (not `GoogleAuth` + ADC with `clientOptions.subject`, which does not perform impersonation).
2. Store the key in Secret Manager (or a secure env) and load it in the function.
3. Ensure in Google Workspace Admin the OAuth client has the Calendar scope and the service account has domain-wide delegation.

Until that is set up, events are created on the calendar and the customer receives the confirmation email only.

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
