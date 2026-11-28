# Lab AB-250 · Contact Center Configuration and Extensibility

**Skills:** workstreams, context variables, unified routing, capacity profiles, overflow, experience profiles, scripts/macros, the Omnichannel JavaScript API.

## Steps
1. Create a **messaging workstream** (chat) with context variables `Product` (text) and `Tier` (text); add a **pre-chat survey** that sets Product.
2. **Classification ruleset**: Tier = Gold → skill *Premium support* (rating ≥ 3); Product = "Drill" → skill *Power tools*.
3. **Route-to-queue ruleset**: Premium support → queue *Gold*; otherwise → *General*. Confirm the **fallback queue**.
4. Queue *General*: **overflow** when more than 10 items are waiting → offer callback / transfer to *Overflow* queue.
5. **Capacity profile** *Chat 3*: 3 units for chat; block assignment when full.
6. **Experience profile**: session template with tabs (customer, case, knowledge), notification template, a productivity pane with Copilot + **agent script** that runs a **macro** (create case + search knowledge).
7. Add [omnichannel-context.js](omnichannel-context.js) as a web resource panel to show context variables (Omnichannel JS API).
8. Use **routing diagnostics** to explain where a test chat went and why.

*Engineer Verduga*
