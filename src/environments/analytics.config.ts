export const analyticsConfig = {
  // Google Analytics Configuration
  // You need to set up these credentials in Google Cloud Console
  
  // 1. Go to Google Cloud Console (https://console.cloud.google.com/)
  // 2. Create a new project or select existing one
  // 3. Enable Google Analytics Reporting API
  // 4. Create credentials (API Key and OAuth 2.0 Client ID)
  // 5. Replace the values below with your actual credentials
  
  apiKey: 'AIzaSyDKxkfszxxEMuZzX7-BFRqU5Xn5pt7h0w4', // Your actual API key
  clientId: '790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com', // Your actual OAuth Client ID
  
  // For Universal Analytics (UA) - use View ID (number like 123456789)
  // For Google Analytics 4 (GA4) - use Measurement ID (starts with G-)
  viewId: 'YOUR_GOOGLE_ANALYTICS_VIEW_ID', // UA: View ID from Admin > View Settings
  measurementId: 'G-0CC1GJ4JJ7', // GA4: Your actual Measurement ID
  propertyId: '508442374', // GA4: Your actual Property ID
  
  // Optional: Service Account (for server-side authentication)
  serviceAccountEmail: 'YOUR_SERVICE_ACCOUNT_EMAIL',
  privateKey: 'YOUR_PRIVATE_KEY',
  
  // Analytics settings
  defaultDateRange: '7daysAgo',
  metrics: [
    'ga:pageviews',
    'ga:sessions', 
    'ga:users',
    'ga:bounceRate',
    'ga:avgSessionDuration'
  ],
  
  dimensions: [
    'ga:pagePath',
    'ga:source',
    'ga:medium'
  ]
};

// Instructions for setup:
// 1. Go to https://console.cloud.google.com/
// 2. Create a new project or select existing
// 3. Enable "Google Analytics Reporting API"
// 4. Go to "Credentials" and create:
//    - API Key (for public access)
//    - OAuth 2.0 Client ID (for user authentication)
// 5. Find your Analytics ID:
//    - For Universal Analytics: Go to Google Analytics > Admin > View Settings > View ID (number)
//    - For GA4: Go to Google Analytics > Admin > Data Streams > Measurement ID (starts with G-)
// 6. Replace the placeholder values above with your actual credentials
// 7. Make sure to restrict your API key to only your domain for security
