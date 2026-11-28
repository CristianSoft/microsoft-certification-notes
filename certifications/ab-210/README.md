# AB-210 · Dynamics 365 Sales AI Consultant Associate

> **Exam AB-210: Accelerating Sales Pipelines with AI in Dynamics 365.** Skills outline **as of December 18, 2026**. 120 minutes. Passing score: **700**.

## 1. Who this exam is for

A consultant who designs and configures **AI-enhanced sales solutions** with Dynamics 365 Sales, Copilot and **sales agents** across lead-to-cash: conversational intelligence, predictive insights, guided automation and secure data access. Recommended background: intermediate Power Platform configuration, model-driven apps, cloud flows, and sales processes.

## 2. Skills at a glance

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb','pie1':'#1b2240','pie2':'#5b5bd6','pie3':'#8f93e6','pie4':'#b9bdf0','pie5':'#dfe1f8'}}}%%
pie showData
    title AB-210 weight (midpoint %)
    "Optimize AI-driven sales (25–30%)" : 27.5
    "Configure core features for AI (15–20%)" : 17.5
    "Qualify & prioritize leads with AI (15–20%)" : 17.5
    "Develop deals with opportunity research (15–20%)" : 17.5
    "Extend and enhance Sales (15–20%)" : 17.5
```

| # | Functional group | Weight | Notes |
|---|---|---|---|
| 1 | Configure Dynamics 365 Sales core features for AI | 15–20 % | [01-configure-core.md](01-configure-core.md) |
| 2 | Optimize AI-driven sales | 25–30 % | [02-optimize-ai-driven-sales.md](02-optimize-ai-driven-sales.md) |
| 3 | Qualify and prioritize leads by using AI | 15–20 % | [03-qualify-leads.md](03-qualify-leads.md) |
| 4 | Develop deals by using intelligent opportunity research | 15–20 % | [04-develop-deals.md](04-develop-deals.md) |
| 5 | Extend and enhance Sales | 15–20 % | [05-extend-sales.md](05-extend-sales.md) |

> **Change log (Dec 18, 2026):** "Automate deal closing by using the Sales Close Agent" was **removed**; *Optimize AI-driven sales* and *Extend and enhance* gained weight; *Develop deals* decreased.

## 3. The AI-first sales flow

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    L["Lead"] --> SQA["Sales Qualification Agent<br/>research · engage · hand off"]:::accent
    SQA --> PS["Predictive lead scoring"]
    PS --> O["Opportunity"]
    O --> SDA["Sales Development Agent<br/>outreach"]
    O --> SOA["Sales Opportunity Agent<br/>deal insights"]:::accent
    O --> SRA["Sales Research Agent<br/>research canvas"]
    O --> F["Forecast · goals"]
    SA["Sales accelerator ·<br/>work assignment"] -.-> L & O
    CI["Conversation intelligence ·<br/>Copilot summaries"] -.-> O
```

## 4. Four-week plan

| Week | Focus |
|---|---|
| 1 | Sales setup (prerequisites, mailboxes, BPFs, timeline, import, security, M365 integration), product catalogue |
| 2 | AI strategy, Dataverse sales model, reporting, plans, agent prerequisites, capacity/credits; Sales accelerator, work assignment, conversation intelligence, scoring, relationship intelligence, Copilot, forecasts, goals |
| 3 | Lead experience, scoring tuning, the Sales Qualification Agent (modes, configuration, monitoring); Sales Development, Opportunity and Research agents |
| 4 | Mobile, Teams calling, SMS; Power Automate, embedded Power Apps, Power BI; practice |

*Engineer Verduga*
