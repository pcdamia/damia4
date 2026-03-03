#!/usr/bin/env bash
# Grant the booking Cloud Function's service account permission to read/write Firestore
# (slotLocks, bookings, mail). Run from project root.
# Requires: gcloud installed and authenticated with permission to add IAM bindings.

set -e
PROJECT=damia-ca7bc
SA_EMAIL="booking-sa@${PROJECT}.iam.gserviceaccount.com"

echo "Granting Firestore (Cloud Datastore User) to ${SA_EMAIL}..."
gcloud projects add-iam-policy-binding "$PROJECT" \
  --member="serviceAccount:${SA_EMAIL}" \
  --role="roles/datastore.user"

echo "Done. The booking function can now read/write Firestore."
