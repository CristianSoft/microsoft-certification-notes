---
name: Warranty claim
description: Use when a customer reports a defective product and wants a repair or replacement under warranty.
author: Engineer Verduga
---

# Warranty claim

## Steps
1. Ask for the product **serial number** if it was not given (format SN-####).
2. Call **/check_warranty** with the serial number.
3. If the product is **in warranty**:
   - Summarise the product, the purchase date and the warranty end date.
   - Ask the customer to describe the issue in one or two sentences.
   - Confirm the details with the customer, then call **/create_warranty_claim**.
   - Return the claim ID and explain the next steps (a courier label arrives by email within 24 hours).
4. If the product is **out of warranty**: explain politely and offer a paid repair quote. If the customer wants a refund for a recent order, delegate to the **/Returns agent**.
5. If the serial number is not found after two attempts, escalate to a representative.

## Rules
- Never create a claim without explicit confirmation.
- Do not promise replacement; the repair centre decides.
- Respond in the customer's language.
