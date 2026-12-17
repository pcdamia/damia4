import { FirebaseApp } from 'firebase/app';
import { ReCaptchaV3Provider, initializeAppCheck } from 'firebase/app-check';
import { environment } from '../../environments/environment';

/**
 * Attaches a reCAPTCHA v3 token to every Firestore request. Once enforcement is switched on in the
 * Firebase console, Firestore rejects writes that lack a valid token, which keeps bots out of the
 * public forms without any server code.
 */
export function startAppCheck(app: FirebaseApp): void {
  const siteKey = (environment as { recaptcha?: { siteKey?: string } }).recaptcha?.siteKey;
  if (!siteKey) return;
  if (!environment.production) {
    (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }
  try {
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true });
  } catch (error) {
    console.warn('App Check did not start:', error);
  }
}
