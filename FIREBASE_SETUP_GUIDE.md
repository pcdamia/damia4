# Firebase Setup Guide

## 🔧 Fix Firebase Authentication & Firestore Issues

### 1. Google OAuth Configuration

**Problem:** `"Not a valid origin for the client: http://localhost"`

**Solution:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** → **Credentials**
3. Find your OAuth 2.0 Client ID: `790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com`
4. Click **Edit**
5. Add these to **Authorized JavaScript origins**:
   ```
   http://localhost:4200
   http://localhost:3000
   http://127.0.0.1:4200
   http://127.0.0.1:3000
   http://localhost
   http://127.0.0.1
   ```
6. Add these to **Authorized redirect URIs**:
   ```
   http://localhost:4200
   http://localhost:3000
   http://127.0.0.1:4200
   http://127.0.0.1:3000
   http://localhost
   http://127.0.0.1
   ```
7. **IMPORTANT:** Make sure to include the exact port number you're using
8. Click **Save**
9. **Wait 5-10 minutes** for changes to propagate

### 2. Firestore Security Rules

**Problem:** 403 errors when accessing Firestore

**Solution:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `damia-ca7bc`
3. Go to **Firestore Database** → **Rules**
4. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public form submissions (contact forms)
    match /contacts/{document} {
      allow create: if true; // Anyone can submit contact forms
      allow read, update, delete: if request.auth != null; // Only authenticated users can read/update/delete
    }
    
    // Admin-only collections (require authentication)
    match /companies/{document} {
      allow read, write: if request.auth != null;
    }
    
    match /quotes/{document} {
      allow read, write: if request.auth != null;
    }
    
    match /invoices/{document} {
      allow read, write: if request.auth != null;
    }
    
    match /inventory/{document} {
      allow read, write: if request.auth != null;
    }
    
    match /orders/{document} {
      allow read, write: if request.auth != null;
    }
    
    match /company_needs/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Block access to all other collections
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

5. Click **Publish**

### 3. Firebase Authentication Setup

**Enable Authentication:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `damia-ca7bc`
3. Go to **Authentication** → **Sign-in method**
4. Enable **Google** provider
5. Add your OAuth Client ID: `790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com`
6. Add your OAuth Client Secret (get from Google Cloud Console)

### 4. Firebase Project Settings

**Check Project Configuration:**
1. Go to **Project Settings** → **General**
2. Verify your project ID: `damia-ca7bc`
3. Go to **Project Settings** → **Service Accounts**
4. Make sure the service account has proper permissions

### 5. Environment Variables (Optional)

Create a `.env` file in your project root:
```env
FIREBASE_API_KEY=AIzaSyDlVsqfyG7TvnRC_stHJZPCoE89ZklESIw
FIREBASE_AUTH_DOMAIN=damia-ca7bc.firebaseapp.com
FIREBASE_PROJECT_ID=damia-ca7bc
FIREBASE_STORAGE_BUCKET=damia-ca7bc.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=790723569772
FIREBASE_APP_ID=1:790723569772:web:145f1f5b9f52f798da1049
FIREBASE_MEASUREMENT_ID=G-MGRVK8VBC2
```

### 6. Content Security Policy Fixes

**If you're getting CSP errors:**
1. The CSP has been updated in `index.html` to allow Firebase authentication
2. If still having issues, you can temporarily disable CSP for development by commenting out the CSP meta tag in `index.html`
3. For production, ensure your domain is added to Firebase authorized domains

**Temporary CSP Bypass for Development:**
```html
<!-- Comment out this line to disable CSP during development -->
<!-- <meta http-equiv="Content-Security-Policy" content="..." /> -->
```

### 7. Authentication Troubleshooting

**Common Authentication Issues:**

**Issue:** `auth/popup-closed-by-user`
**Solution:** 
- This is normal if user closes the popup
- The error is handled gracefully in the code
- User can try signing in again

**Issue:** `Cross-Origin-Opener-Policy` errors
**Solution:**
- These are browser security warnings, not blocking errors
- The authentication should still work despite these warnings
- Consider them informational only

**Issue:** `Refused to frame` errors
**Solution:**
- Updated CSP to include `https://damia-ca7bc.firebaseapp.com`
- Make sure your Firebase project domain is in the CSP

### 8. Quick Fix for Development

**If you're still having OAuth issues, temporarily disable CSP:**

1. In `src/index.html`, the CSP is already commented out for development
2. This allows Firebase authentication to work without CSP restrictions
3. **Remember to uncomment the CSP for production!**

### 9. Test Authentication

After making these changes:
1. **Restart your development server:** `ng serve`
2. **Clear browser cache:** Ctrl+Shift+R (or Cmd+Shift+R on Mac)
3. Go to `/admin` and try to sign in with Google
4. Check the browser console for any remaining errors
5. Test creating a contact form submission
6. Test accessing the finance page at `/admin/finance`

### 10. Finance Page Troubleshooting

**If the finance page isn't loading:**
1. Make sure you're signed in to the admin dashboard first
2. The finance page requires authentication
3. Try navigating to `/admin/finance` directly
4. Check the browser console for any routing errors

### 11. Admin Page Redirect Loop Fix

**Issue:** Getting redirected to empty home page when navigating to `/admin`

**Solution:**
- The admin page (`/admin`) is the login page and should NOT have AuthGuard
- Only protected routes like `/admin/finance` should have AuthGuard
- The admin component handles authentication internally
- Users can access `/admin` to sign in, then navigate to protected routes

### 7. Common Issues & Solutions

**Issue:** Still getting OAuth errors
**Solution:** 
- Clear browser cache and cookies
- Make sure you're using the exact OAuth Client ID from Google Cloud Console
- Verify the authorized origins include your exact localhost URL

**Issue:** Firestore still returns 403
**Solution:**
- Wait a few minutes for rules to propagate
- Check that the user is properly authenticated
- Verify the collection names match your code

**Issue:** CSP errors persist
**Solution:**
- The CSP meta tag has been added to `index.html`
- If still having issues, you can temporarily remove the CSP tag for development

### 8. Production Deployment

When deploying to production:
1. Add your production domain to OAuth authorized origins
2. Update Firestore rules if needed for production
3. Update CSP policy for production domain
4. Test authentication flow in production environment

## ✅ Verification Checklist

- [ ] OAuth origins added to Google Cloud Console
- [ ] Firestore rules updated and published
- [ ] Google authentication enabled in Firebase
- [ ] CSP policy added to index.html
- [ ] Development server restarted
- [ ] Authentication flow tested
- [ ] Firestore access tested
- [ ] No console errors

## 🚨 If Issues Persist

1. Check Firebase Console for any error messages
2. Verify your Firebase project configuration
3. Ensure all API keys and IDs are correct
4. Check browser network tab for specific error details
5. Try in an incognito browser window
6. Clear all browser data and try again
