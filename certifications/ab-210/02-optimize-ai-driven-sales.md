# AB-210 · Domain 2 · Optimize AI-Driven Sales (25–30 %)

---

## 2.1 Design an AI-first sales strategy

### Augment seller workflows by using Copilot and agents

| Seller moment | AI capability |
|---|---|
| Starting the day | Sales accelerator work list, Copilot "what's new", Microsoft 365 Copilot for Sales in Outlook/Teams |
| Researching | Sales Research Agent, record summaries, account news |
| Prospecting | Sales Qualification Agent, Sales Development Agent |
| Meeting | Teams meeting prep and recap (Copilot), conversation intelligence |
| Emailing | Copilot email drafting with CRM context |
| Managing deals | Sales Opportunity Agent insights, predictive opportunity scoring |
| Forecasting | Premium forecasting with predictions |

### Design the sales data model in Dataverse

Standard tables: **lead, account, contact, opportunity, opportunity product, quote, order, invoice, competitor, product, price list**. Extend them with columns rather than new tables; keep descriptions accurate for Copilot; use alternate keys for integration; design for security (BUs/teams) and for AI (clean, complete data improves scoring and agents).

### Evaluate options for reporting and visualization

Charts and dashboards (system/personal), **Sales insights dashboards**, **Power BI** (embedded reports, Fabric link for scale), **forecasting** views, Copilot natural-language Q&A over data, and the **Sales Research Agent's research canvas** for ad-hoc analysis.

### Differentiate features in Sales plans

| Plan | Highlights |
|---|---|
| **Sales Professional** | Core SFA: leads, opportunities, quotes, basic forecasting, Copilot basics |
| **Sales Enterprise** | Full customisation, advanced forecasting, sales accelerator basics, conversation intelligence (limited), more Copilot |
| **Sales Premium** | Premium AI: predictive scoring, premium forecasting, full conversation intelligence, relationship analytics |

Agent capabilities consume **capacity/credits** in addition to user plans (see 2.2). Always check the current licensing guide, because plan features change.

---

## 2.2 Prepare to deploy agents

### Configure prerequisites for deploying agents

- Sales app on a supported version; **Copilot** enabled in Sales settings.
- **Copilot Studio** availability in the environment (agents are built on it).
- **Data movement across geographies** allowed where required.
- **Mailbox/server-side sync** for agents that send emails.
- Security roles for agent administration and for users who hand off to agents.
- Knowledge sources (product info, websites) and **ideal customer profile** data.

### Configure capacity, billing and credits

Sales agents consume **Copilot Credits** (pay-as-you-go via an Azure subscription billing policy, or prepaid capacity packs). Configure a **billing plan/policy** in PPAC linked to the environment, set **budgets and alerts**, and monitor consumption in PPAC (capacity → Copilot Credits / licensing reports).

---

## 2.3 Configure AI-powered intelligence and insights features

| Skill | Key configuration |
|---|---|
| **Sales accelerator** | Sequences (steps: email, call, task, wait, conditions), **work list** (prioritised by score/due date), segments to auto-connect records to sequences, assignment of sequences |
| **Work assignment** | Assignment rules to route leads/opportunities to sellers by **segments**, round robin / load balancing, seller attributes (skills, territory), capacity and availability |
| **Conversation intelligence** | Teams calling/recording integration, data storage (Microsoft-provided or own Azure storage), keywords, competitors, languages, retention; outputs: transcript, sentiment, highlights, action items, call summary |
| **Predictive scoring** | Predictive **lead** and **opportunity** scoring models: prerequisites (minimum number of qualified/disqualified or won/lost records within a time window), select fields, train, publish; per-model thresholds (grades A–D) |
| **Relationship intelligence** | Who-knows-whom, relationship health, relationship analytics (activity-based KPIs), connections |
| **Copilot features, incl. record summarization** | Enable Copilot in Sales settings; configure **summary fields** for lead/opportunity/account; "what's new", email drafting, meeting prep; Copilot side pane |
| **Forecasts** | Forecast configuration: hierarchy (user/territory), forecast period, columns (won, committed, best case, pipeline), **rollup** and **predictions** (premium), snapshots, deal flow, underlying records |
| **Goals and goal metrics** | Goal metrics (amount/count, actual, in-progress, stretch targets), rollup queries, goal periods, parent-child goals |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    SEG["Segment<br/>(e.g. leads US-West, score A)"] --> SEQ["Sequence<br/>email → wait 2d → call"]
    SEG --> AR["Assignment rule<br/>round robin · capacity"]:::accent
    AR --> SELLER["Seller"]
    SEQ --> WL["Work list<br/>(sales accelerator)"]:::accent
    SELLER --> WL
```

*Engineer Verduga*
