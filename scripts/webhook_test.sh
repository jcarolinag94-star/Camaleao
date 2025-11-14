#!/bin/bash
# webhook_test.sh - simulate Stripe webhook locally using stripe CLI or curl with sample payload
# Usage: ./webhook_test.sh
# Note: This is a conceptual test. For real webhook testing, use Stripe CLI: `stripe listen --forward-to localhost:4000/api/webhooks/stripe-webhook`

SAMPLE='{"type":"invoice.payment_succeeded","data":{"object":{"id":"in_123","customer":"cus_test_123","customer_email":"test@example.com","period_end":1710000000}}}'

curl -X POST http://localhost:4000/api/webhooks/stripe-webhook -H "Content-Type: application/json" -H "Stripe-Signature: test-signature" -d "$SAMPLE"
