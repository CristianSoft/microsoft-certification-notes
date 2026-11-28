# AB-210 · Domain 3 · Qualify and Prioritize Leads by Using AI (15–20 %)

---

## 3.1 Generate and nurture leads

### Configure the lead and opportunity experience

Lead form layout (quick create, main), the **qualify** process (create account/contact/opportunity on qualify, duplicate detection on qualify), lead sources, the **lead-to-opportunity BPF**, disqualification reasons, the **Copilot** pane on leads, and the integration with **Customer Insights – Journeys** (marketing leads, lead scoring models from marketing).

### Fine-tune the predictive scoring model

- Check that the **data requirements** are met (enough qualified and disqualified leads in the training window).
- **Select attributes** (include/exclude fields to avoid bias and noise).
- **Retrain** periodically (auto-retrain option) and compare model accuracy (AUC-style performance shown in the model details).
- Adjust **grade thresholds** (A/B/C/D).
- Use **per-segment models** (e.g. per business unit or product line) when behaviour differs.
- Review the **top influencing factors** shown on scored records for explainability.

---

## 3.2 Automate lead qualification by using the Sales Qualification Agent

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TD
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    L["New / assigned leads"] --> R["Research<br/>company · contact · fit vs.<br/>ideal customer profile"]
    R --> M{"Mode"}
    M -->|"Research-only"| H["Summary + fit score →<br/>seller decides"]:::accent
    M -->|"Research and engage"| E["Personalised outreach email ·<br/>answers replies · gathers intent"]
    E --> Q{"Qualified?"}
    Q -->|yes| HO["Hand off to seller<br/>(with context)"]:::accent
    Q -->|no / no response| NU["Nurture / disqualify"]
```

### Evaluate use cases for Research-only mode vs. Research and engage mode

| Mode | What the agent does | Use when |
|---|---|---|
| **Research-only** | Researches each lead (web, CRM data, ICP fit), writes a summary and a recommendation; **no customer contact** | Sellers must own all outreach; regulated industries; early adoption; high-value enterprise leads |
| **Research and engage** | Also **emails leads autonomously**, answers questions, nurtures them, and **hands off** qualified leads to sellers | High-volume inbound leads, SMB/transactional sales, limited seller capacity |

### Configure the Sales Qualification Agent

- **Lead selection**: which leads (segments/filters, e.g. created in the last N days, source = web, not yet contacted).
- **Ideal customer profile (ICP)**: firmographics (industry, size, region) and buyer persona.
- **Knowledge**: product information, websites and documents the agent uses to answer questions.
- **Engagement settings** (engage mode): sending mailbox, email templates/tone, follow-up cadence, number of attempts, signature, working hours, opt-out handling.
- **Hand-off criteria**: what makes a lead sales-ready (budget, authority, need, timeline / intent signals) and to whom (owner/assignment rules).
- **Guardrails**: topics to avoid, approval of first emails, compliance text.

### Interpret the actions of the Sales Qualification Agent

The agent records its work on the lead: a **research summary**, **fit assessment**, **emails sent and replies** (timeline activities), **status** (researching, engaging, qualified, handed off, disqualified) and **reasoning/explanations** for decisions. Sellers review it in the **agent's work view**/lead form and can override.

### Monitor the Sales Qualification Agent

Dashboards/analytics: leads processed, engagement rate, reply rate, qualified/hand-off counts, conversion of handed-off leads, credits consumed, errors (e.g. mailbox issues). Act by tuning ICP, templates and hand-off thresholds.

*Engineer Verduga*
