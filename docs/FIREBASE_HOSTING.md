# Firebase Hosting (Damia Technologies)

The Angular app is configured to deploy to **Firebase Hosting** on project `damia-ca7bc`.

## One-time setup

1. **Install dependencies** (includes Firebase CLI via devDependency):
   ```bash
   npm install
   ```

2. **Log in to Firebase** (if not already):
   ```bash
   npx firebase login
   ```

3. **Confirm project** – `.firebaserc` is set to `damia-ca7bc`. To use a different project:
   ```bash
   npx firebase use <project-id>
   ```

## Deploy

- **Build and deploy everything** (hosting, firestore rules, etc.):
  ```bash
  npm run deploy
  ```

- **Build and deploy only hosting** (faster for front-end-only updates):
  ```bash
  npm run deploy:hosting
  ```

Both commands run `ng build` first, then deploy. The hosting site will be at:

- **Live URL:** `https://damia-ca7bc.web.app` (or your project’s default URL)
- **Preview URL:** `https://damia-ca7bc.firebaseapp.com`

You can also see the URL in the [Firebase Console](https://console.firebase.google.com) → Hosting.

## Config summary

- **Build output:** `dist/damia4/browser` (Angular 18 application builder default).
- **Rewrites:** All routes (`**`) are served by `index.html` for the Angular SPA.
- **Assets:** The `public/` folder (favicon, manifest, etc.) is copied into the build output by Angular.

## Custom domain

To use a custom domain (e.g. damiatech.com):

1. Firebase Console → Hosting → “Add custom domain”.
2. Follow the steps to verify ownership and add the DNS records (A/CNAME) they provide.
