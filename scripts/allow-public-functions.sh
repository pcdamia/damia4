#!/usr/bin/env bash
# Allow unauthenticated (public) invocation of getAvailability and bookSlot
# so the Angular app can call them from the browser. Run from project root.
# Requires: gcloud installed and authenticated, project damia-ca7bc.
# Uses Cloud Functions (2nd gen) invoker binding; no need to look up Cloud Run service names.

set -e
PROJECT=damia-ca7bc
REGION=us-central1

for fn in getAvailability bookSlot; do
  echo "Granting public invoker for $fn..."
  gcloud functions add-invoker-policy-binding "$fn" \
    --project="$PROJECT" \
    --region="$REGION" \
    --member="allUsers"
done

echo "Done. OPTIONS/GET/POST from the browser should no longer get 403."
