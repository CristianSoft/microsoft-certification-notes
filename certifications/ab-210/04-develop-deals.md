# AB-210 · Domain 4 · Develop Deals by Using Intelligent Opportunity Research (15–20 %)

---

## 4.1 Optimize opportunity management

### Coordinate sales outreach and prospect management with the Sales Development Agent

The **Sales Development Agent** runs **outbound prospecting** at scale: it identifies target contacts (based on criteria and lists), researches them, sends personalised outreach and follow-ups, handles replies, and books meetings or hands off to sellers. Coordinate it with sequences and work assignment so humans and the agent do not double-contact the same prospect, and define opt-out and compliance rules.

### Add Opportunity Products and configure pricing

Add **existing products** (from the price list) or **write-in products**; quantities, unit of measure, manual discounts, tax; **system-calculated** vs. user-provided revenue on the opportunity (`Revenue: System calculated / User provided`); recalculate pricing; product bundles; then generate a **quote** from the opportunity.

### Configure the opportunity pipeline view

The **pipeline view** (deal manager workspace): a grid/chart of opportunities with **inline editing**, configurable columns, a **side panel** with details and Copilot summary, **filters** and **charts** (funnel by stage), and fields for forecast category and estimated close date.

### Set up and configure the Sales Opportunity Agent

The **Sales Opportunity Agent** monitors open opportunities and surfaces **insights and risks** (e.g. no recent activity, stakeholder gaps, close-date slippage, competitor mentions in conversations), recommends **next best actions**, and keeps records up to date. Configure: which opportunities (filters/segments), signals to watch, knowledge sources, notification channels (Teams/email/in-app), and permissions.

---

## 4.2 Gather intelligence on sales deals by using the Sales Research Agent

### Evaluate use cases for the Sales Research Agent

Ad-hoc, natural-language **business questions** for sales leaders and sellers: "Why is Q3 pipeline down in the West?", "Which deals over $100k are at risk?", "How is win rate trending by product?". It combines CRM data (and other sources) and returns **narratives, tables and charts**, with explanations of its reasoning.

### Configure the Sales Research Agent

Enable it in Sales settings; select **data sources** (Dynamics 365 Sales tables and optionally other connected data), configure the **semantic layer** (business definitions such as "pipeline", "win rate", fiscal calendar), set **access** (security roles; it respects data permissions), and validate outputs with sample questions.

### Analyze sales performance by using the research canvas

The **research canvas** is the workspace where the agent presents analysis: questions and follow-ups, generated **charts and tables**, narrative insights, and the **steps/queries** it used (transparency). Users refine the analysis, compare periods and segments, and share or save results.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
sequenceDiagram
    actor M as Sales manager
    participant R as Sales Research Agent
    participant D as Dataverse (Sales data)
    M->>R: "Why did EMEA win rate drop this quarter?"
    R->>R: plan analysis (win rate by segment, stage, competitor)
    R->>D: queries (respecting security)
    D-->>R: results
    R-->>M: research canvas: narrative + charts + drivers
    M->>R: "Show the deals lost to Contoso Rival"
    R-->>M: table + common loss reasons
```

*Engineer Verduga*
