# Google Analytics 4 Setup Guide

## ✅ What You Have:
- **Measurement ID**: `G-0CC1GJ4JJ7` ✅
- **API Key**: `AIzaSyDKxkfszxxEMuZzX7-BFRqU5Xn5pt7h0w4` ✅
- **OAuth Client ID**: `790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com` ✅
- **Property ID**: `508442374` ✅

## 🎉 ALL CREDENTIALS COMPLETE! 🎉

### ✅ What You Have:
- **Measurement ID**: `G-0CC1GJ4JJ7` ✅
- **API Key**: `AIzaSyDKxkfszxxEMuZzX7-BFRqU5Xn5pt7h0w4` ✅
- **OAuth Client ID**: `790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com` ✅
- **Property ID**: `508442374` ✅

## 🚀 What's Next:

### 1. Google Cloud Console API Key ✅ DONE
~~1. Go to [Google Cloud Console](https://console.cloud.google.com/)~~
~~2. Select your project (or create one)~~
~~3. Go to **APIs & Services** → **Credentials**~~
~~4. Click **Create Credentials** → **API Key**~~
~~5. Copy the API key~~
~~6. **Important**: Restrict the API key to your domain for security~~

### 2. Google Cloud Console OAuth 2.0 Client ID ✅ DONE
~~1. In the same **Credentials** page~~
~~2. Click **Create Credentials** → **OAuth 2.0 Client ID**~~
~~3. Choose **Web application**~~
~~4. Add your domain to **Authorized JavaScript origins**~~
~~5. Copy the Client ID~~

### 3. Enable Google Analytics Data API
1. In Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Google Analytics Data API"
3. Click on it and **Enable**

### 4. Get Your Property ID (for GA4)
1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **Admin** (gear icon)
3. In the **Property** column, click **Property Settings**
4. Look for **Property ID** (it's a number like `123456789`)

## 📝 Update Your Configuration

Once you have all the credentials, update `src/environments/analytics.config.ts`:

```typescript
export const analyticsConfig = {
  apiKey: 'YOUR_ACTUAL_API_KEY_HERE',
  clientId: 'YOUR_ACTUAL_CLIENT_ID_HERE',
  measurementId: 'G-0CC1GJ4JJ7', // ✅ Already set
  propertyId: 'YOUR_PROPERTY_ID_HERE', // Add this
  // ... rest of config
};
```
rules_version = '2';
2
​
3
service cloud.firestore {
4
  match /databases/{database}/documents {
5
​
6
    // This rule allows anyone with your Firestore database reference to view, edit,
7
    // and delete all data in your Firestore database. It is useful for getting
8
    // started, but it is configured to expire after 30 days because it
9
    // leaves your app open to attackers. At that time, all client
10
    // requests to your Firestore database will be denied.
11
    //
12
    // Make sure to write security rules for your app before that time, or else
13
    // all client requests to your Firestore database will be denied until you Update
14
    // your rules
15
    match /{document=**} {
16
      allow read, write: if request.time < timestamp.date(2025, 11, 18);
17
    }
18
  }
19
}

## 🚀 Current Status:
- **Mock Data**: Currently showing realistic sample data
- **Ready for Real Data**: Just needs your Google Cloud credentials
- **GA4 Compatible**: Updated for Google Analytics 4

## 🔒 Security Notes:
- Always restrict your API key to your domain
- Never commit real credentials to version control
- Consider using environment variables for production

## 📊 What You'll See:
Once configured, your admin dashboard will show:
- Real page views from your website
- Actual user sessions
- Bounce rates and session duration
- Top pages by traffic
- Traffic sources

The analytics card will automatically load real data from your Google Analytics account!
