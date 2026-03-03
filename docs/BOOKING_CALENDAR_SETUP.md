# Booking calendar setup (Google Calendar + Cloud Functions)

This doc describes how to enable the **real** booking flow: available slots from your Google Calendar and atomic booking with slot locking.

## Overview

- **Frontend (Angular)**: Day picker → fetch slots from backend → pick time → intake form → call `bookSlot` → confirmation.
- **Backend (Firebase Cloud Functions)**:
  - `getAvailability`: Google Calendar FreeBusy → generate 30/60 min slots (8am–8pm ET), return slots.
  - `bookSlot`: Firestore transaction to lock slot → create Google Calendar event → store booking.

## 1. Google Cloud / Workspace

### Option A: Service account + Domain-Wide Delegation (recommended for org calendar)

1. **Google Cloud project**  
   Use the same project as Firebase (or link Firebase to a GCP project).

2. **Create a dedicated service account**  
   APIs & Services → Credentials → Create credentials → Service account.  
   Use something like `booking-sa@YOUR_PROJECT.iam.gserviceaccount.com`.  
   This account will run the booking Cloud Functions (no JSON keys needed).

3. **Domain-Wide Delegation (Workspace)**  
   - Use `gcloud iam service-accounts describe booking-sa@YOUR_PROJECT.iam.gserviceaccount.com --format=\"value(oauth2ClientId)\"` to get the OAuth client ID.  
   - In **Google Workspace Admin**: Security → API Controls → Domain-wide delegation → Add the Client ID and scope:  
     `https://www.googleapis.com/auth/calendar`  
   - This lets the service account **impersonate** a user (e.g. `bookings@yourdomain.com`) so events are created on that user’s calendar.  
   - Many orgs disable JSON key creation (via `constraints/iam.disableServiceAccountKeyCreation`). The current code works **without** any user-managed key.

4. **Calendar**  
   Use a dedicated user (e.g. `bookings@yourdomain.com`) and use that calendar’s ID (usually the primary: `bookings@yourdomain.com`, or create a separate calendar and use its ID).

### Option B: OAuth (user’s calendar)

If you prefer each team member to connect their own calendar via OAuth, you’d need a different flow (OAuth consent, token storage, refresh). The current code is built for Option A (single org calendar).

## 2. Firebase / Cloud Functions config

Set these in Firebase (e.g. `firebase functions:config:set` or the Functions environment panel):

| Name | Description |
|------|-------------|
| `CALENDAR_ID` | Google Calendar ID (e.g. `bookings@yourdomain.com` or the calendar’s ID from Calendar settings). |
| `CALENDAR_IMPERSONATE_EMAIL` | For DWD: the Workspace user to impersonate (e.g. `bookings@yourdomain.com`). Must own / have access to the calendar. |

There is **no JSON key** or `GOOGLE_SERVICE_ACCOUNT_JSON` involved. The Cloud Function uses Application Default Credentials for `bookings-sa@…` and asks Google for a token that impersonates `CALENDAR_IMPERSONATE_EMAIL` via DWD.

## 3. Firestore

- **Collections**: `slotLocks`, `bookings`.  
- **Security**: Lock down client access to these collections (e.g. `allow read, write: if false;`) so only the Admin SDK (Cloud Functions) can read/write.  
- **slotLocks** document ID format: `{calendarId}_{type}_{startUtc}` (with colons/dots replaced) so the transaction can lock a single slot.

## 4. Event types and rules (in code)

- **call**: 30 minutes.  
- **meeting**: 60 minutes.  
- **Working hours**: 8:00–20:00 America/New_York.  
- **Minimum notice**: 2 hours (configurable in `functions/src/slots.ts`).  
- Slots are generated in ET, stored and compared in UTC; FreeBusy is used to exclude busy times.

## 5. Frontend behavior

- If `getAvailability` returns `configured: false`, the app shows the fallback “Request a callback” form (existing Firestore `book_requests` flow).  
- If `configured: true`, it shows the day → slots → intake → confirm flow and calls `bookSlot` for the chosen slot.

## 6. Deploy

```bash
cd functions
npm run build
firebase deploy --only functions
```

Then open `/book` and choose a day; if config is set, you’ll see slots and can complete a booking.

## 7. Optional: confirmation email

The blueprint suggested sending a confirmation email after booking. You can add a Firestore trigger (e.g. on `bookings/{id}` create) that uses your existing `mail` collection + `sendEmail` pattern, or call an email API from inside `bookSlot` after creating the calendar event.
