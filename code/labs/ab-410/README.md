# Lab AB-410 · Intelligent Inspection App

**Skills:** data model with prompt columns · model-driven app with a generative page · canvas app with named formulas, UDFs and error handling · AI Hub prompt in apps and flows · business rules and formula columns.

## Steps

1. **Data model** (data workspace): tables `Site`, `Inspection`, `Finding`, matching the ER diagram in [01-foundation.md](../../../certifications/ab-410/01-foundation.md). Add:
   - Formula column `ctso_daysopen = DateDiff(ScheduledOn, Now(), TimeUnit.Days)`.
   - **Prompt column** `ctso_aisummary` on Inspection: "Summarise the inspection notes in 2 sentences, highlighting safety risks."
   - Rollup column `ctso_criticalfindings` = count of findings where severity = Critical.
2. **AI Hub prompt** `Classify Finding` (input: description → JSON output `{severity, category}`).
3. **Model-driven app**: Inspection views/forms, a dashboard, and a **generative page** "Inspection cockpit" created from a prompt.
4. **Canvas app** (mobile): use [inspection-app.pfx](inspection-app.pfx) for `App.Formulas` and the save logic.
5. **Cloud flow**: when a finding with severity Critical is created → **Start and wait for an approval** (Everyone must approve) → update its status.
6. **Business rule** (Entity scope): if Result = Failed, Corrective action is required.

*Engineer Verduga*
