# AB-400 · Power Platform Developer Associate

> **Exam AB-400: Extending Microsoft Power Platform Solutions with Code and AI.** It replaces PL-400 (the change log references the version effective **October 16, 2026**). Passing score: **700**.

## 1. Who this exam is for

A developer who designs, develops, tests and troubleshoots solution components using Power Platform extension points and **generative AI**: custom UX and business logic, integrations, data conversions, process automation, Power Automate expressions, and **agentic AI** as part of solution logic. Expected experience: JavaScript, TypeScript, JSON, Power Fx, C#, Python, HTML, YAML, REST, Azure, **Microsoft Foundry** and **Copilot Studio**, plus the Power Platform CLI, Visual Studio and VS Code.

## 2. Skills at a glance

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb','pie1':'#1b2240','pie2':'#5b5bd6','pie3':'#8f93e6','pie4':'#c9ccf5'}}}%%
pie showData
    title AB-400 weight (midpoint %)
    "Extend Power Platform (35–40%)" : 37.5
    "Extend the user experience (25–30%)" : 27.5
    "Build Power Platform solutions (15–20%)" : 17.5
    "Develop integrations (10–15%)" : 12.5
```

| # | Functional group | Weight | Notes |
|---|---|---|---|
| 1 | Build Microsoft Power Platform solutions | 15–20 % | [01-build-solutions.md](01-build-solutions.md) |
| 2 | Extend the user experience | 25–30 % | [02-extend-user-experience.md](02-extend-user-experience.md) |
| 3 | Extend Microsoft Power Platform | 35–40 % | [03-extend-power-platform.md](03-extend-power-platform.md) |
| 4 | Develop integrations | 10–15 % | [04-develop-integrations.md](04-develop-integrations.md) |

## 3. What is new compared with PL-400

| New / expanded | Where |
|---|---|
| **Power Apps code apps** (build, deploy, CSP, monitoring) | Domain 2 |
| **Generative pages**, MCP app widgets, interactive agents as UX options | Domains 1–2 |
| **MCP servers** in solution design; Foundry agents integrating via Power Platform MCP servers; **Work IQ** | Domains 1, 3 |
| **Copilot Studio workflows** alongside cloud flows | Domains 1, 3 |
| Dataverse SDK for **Python**; Power Platform **managed identity** for plug-ins | Domain 3 |
| Deterministic vs. non-deterministic logic decisions | Domain 1 |

## 4. Six-week study plan

| Week | Focus | Labs ([code/labs/ab-400](../../code/labs/ab-400/)) |
|---|---|---|
| 1 | Architecture decisions, security impact, ALM (layers, env vars, pipelines, Build Tools) | Solution + pipeline |
| 2 | Client scripting (Client API, Web API from JS, commands with Power Fx) | `accountForm.ts` |
| 3 | PCF lifecycle and manifest; code apps (connections, Dataverse, flows, agents, CSP) | `CharCounter` PCF |
| 4 | Plug-ins (pipeline, context, images, custom API, business events, managed identity) | `CreditCheckPlugin` + custom API |
| 5 | Web API / SDK (.NET, Python), limits, retries, bulk ops, Azure Functions, flows | Python SDK script |
| 6 | Events (service endpoints), sync (change tracking, alternate keys, upsert), custom connectors, Foundry agents + MCP | Custom connector + MCP |

## 5. Resources

- Study guide: `learn.microsoft.com/credentials/certifications/resources/study-guides/ab-400`
- Practice assessment: `aka.ms/AB400-PA`
- Developer docs: Dataverse developer guide, model-driven apps developer, PCF, code apps, ALM (Build Tools)

*Engineer Verduga*
