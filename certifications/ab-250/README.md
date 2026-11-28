# AB-250 · Dynamics 365 Contact Center AI Engineer Associate

> **Exam AB-250: Transforming Contact Center Experiences with AI in Dynamics 365.** Skills outline **as of December 18, 2026**. 120 minutes. Passing score: **700**.

## 1. Who this exam is for

A contact center engineer or functional consultant who designs, implements and supports **AI-powered contact centers** with **Dynamics 365 Contact Center** and service-oriented **autonomous agents**: workstreams and channels, routing, representative experience, Copilot, self-service and voice agents, proactive engagement (outbound), **workforce management**, **quality management**, and analytics. Expected background: CCaaS, voice/digital channels, personas (representative, supervisor, admin), Power Platform, Copilot Studio, Power BI, Teams and Microsoft Foundry.

## 2. Skills at a glance

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb','pie1':'#1b2240','pie2':'#3b3f8f','pie3':'#5b5bd6','pie4':'#8f93e6','pie5':'#b9bdf0','pie6':'#dfe1f8'}}}%%
pie showData
    title AB-250 weight (midpoint %)
    "Implement channels (30–35%)" : 32.5
    "Deploy Contact Center (15–20%)" : 17.5
    "Representative experience (15–20%)" : 17.5
    "Agents and AI capabilities (10–15%)" : 12.5
    "Work distribution (10–15%)" : 12.5
    "Analytics (10–15%)" : 12.5
```

| # | Functional group | Weight | Notes |
|---|---|---|---|
| 1 | Deploy Dynamics 365 Contact Center | 15–20 % | [01-deploy.md](01-deploy.md) |
| 2 | Implement channels | 30–35 % | [02-channels.md](02-channels.md) |
| 3 | Configure agents and AI capabilities | 10–15 % | [03-agents-and-ai.md](03-agents-and-ai.md) |
| 4 | Configure work distribution | 10–15 % | [04-work-distribution.md](04-work-distribution.md) |
| 5 | Configure the representative experience | 15–20 % | [05-representative-experience.md](05-representative-experience.md) |
| 6 | Manage analytics | 10–15 % | [06-analytics.md](06-analytics.md) |

> **Vocabulary:** in current Dynamics 365 terminology, a **representative** is the human (formerly "agent"). An **agent** is the AI (Copilot Studio / autonomous). The exam uses this distinction.

## 3. Contact Center architecture

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    C(["Customer"]) --> CH["Channels<br/>voice · chat · SMS · WhatsApp ·<br/>social · email/records · custom"]
    CH --> WS["Workstream<br/>channel settings · context ·<br/>agent attached"]
    WS --> AG["Copilot Studio agent<br/>(self-service / voice IVR)"]:::accent
    AG -->|escalate| UR["Unified routing<br/>classify → route to queue →<br/>assign"]
    WS --> UR
    UR --> Q["Queues<br/>priority · overflow ·<br/>operating hours"]
    Q --> REP["Representative<br/>Copilot Service workspace +<br/>Copilot"]:::accent
    REP --> SUP["Supervisor<br/>real-time analytics · QA ·<br/>WFM"]
```

## 4. Five-week plan

| Week | Focus |
|---|---|
| 1 | Provisioning, Copilot Service workspace, embedded mode, third-party CCaaS, Agent hub, ALM, users, roles, capacity profiles |
| 2 | Chat/digital channels, widget, SDKs, authentication, translation; voice channel, numbers, IVR integration, recording |
| 3 | Channel features (context variables, masking, presences, timeline, CIF), outbound campaigns, WFM |
| 4 | Copilot assist features, voice agents; queues and unified routing (skills, intent, preferred rep) |
| 5 | Experience profiles, productivity tools, knowledge; supervisor, QA agents, analytics, App Insights |

*Engineer Verduga*
