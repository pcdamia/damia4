# Quote notifier

Emails the team and the requester when a visitor submits a quote from the marketplace.
Runs on your own server, so it needs no Cloud Functions, no Firebase email extension and no billing.

How it fits together:

1. The visitor submits a quote. The browser writes a `marketplace_quotes` document to Firestore
   (free on the Spark plan). App Check with reCAPTCHA v3 keeps bots out.
2. Every few minutes this script reads quotes with `status == "new"`, emails the team, emails the
   requester a receipt (at most one per address per day), then marks the quote `notified`.
   If sending fails, the quote stays `new` and is retried on the next run.

It only makes outbound connections (Firestore and SMTP), so nothing needs to be exposed.

## Set up (once)

```sh
cd tools/quote-notifier
npm install
cp .env.example .env     # then fill it in
node notify.mjs --sample # prints the emails for a made-up quote; no credentials needed
```

You need two things in `.env`:

- A Firebase **service-account key**: Firebase console > Project settings > Service accounts >
  Generate new private key. Keep the file outside the repo and point `GOOGLE_APPLICATION_CREDENTIALS` at it.
- The **app password** of the Google account that sends your booking emails (`SMTP_PASS`).

## Run it every 5 minutes

Cron on the server:

```cron
*/5 * * * * cd /home/you/damia5/tools/quote-notifier && /usr/bin/node notify.mjs >> notifier.log 2>&1
```

or an n8n workflow: Schedule Trigger (5 min) -> Execute Command `cd /path/to/tools/quote-notifier && node notify.mjs`.

## Tests

```sh
npm test
```
