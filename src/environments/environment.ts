// Client-side keys only. Do not add API secrets or private keys here.
// reCAPTCHA site key (public) — get from https://www.google.com/recaptcha/admin
export const environment = {
  production: false,
  recaptcha: { siteKey: '6LeeeH4sAAAAAIF5KA47IoAc6kj07-vLGxhfT3ul' },
  firebase: {
    apiKey: "AIzaSyDlVsqfyG7TvnRC_stHJZPCoE89ZklESIw",
    authDomain: "damia-ca7bc.firebaseapp.com",
    projectId: "damia-ca7bc",
    storageBucket: "damia-ca7bc.firebasestorage.app",
    messagingSenderId: "790723569772",
    appId: "1:790723569772:web:145f1f5b9f52f798da1049",
    measurementId: "G-MGRVK8VBC2"
  },
  analytics: {
    apiKey: 'AIzaSyDKxkfszxxEMuZzX7-BFRqU5Xn5pt7h0w4',
    clientId: '790723569772-biqhlhh94shkbabllmkfsdqcrvrl1pnf.apps.googleusercontent.com',
    measurementId: 'G-0CC1GJ4JJ7',
    propertyId: '508442374'
  }
};
