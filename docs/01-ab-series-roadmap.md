# 01 · The AB-Series Roadmap

## 1. Why the AB series exists

Microsoft reorganised its Business Applications credentials around **AI and agents**. The *AB* (AI Business Solutions) series replaces or complements the PL and MB exams with role-based certifications in which Copilot, Copilot Studio agents, Microsoft Foundry and agent governance are core content, not add-ons.

| New exam | Replaces / relates to | What changed |
|---|---|---|
| AB-400 | PL-400 (Power Platform Developer) | Code apps, generative pages, MCP servers, Foundry agents, Copilot Studio workflows added |
| AB-410 | PL-200 / PL-100 style builder skills | AI Hub prompts, prompt columns, generative pages, agent creation from apps |
| AB-620 | (new) | Dedicated Copilot Studio integration/extension developer exam |
| AB-210 | MB-210 (Sales) | Sales agents (Qualification, Research, Opportunity), Copilot, capacity and credits |
| AB-250 | MB-230/MB-240 contact center skills | Contact Center, voice agents, autonomous service agents, WFM, quality management |
| AB-650 | MS-102 (Microsoft 365 Administrator) | Copilot, Agent 365, Entra Agent ID, DSPM for AI |
| AB-100 | PL-600 (Solution Architect) for AI-centric designs | Agentic, multi-agent, multi-platform architecture |

## 2. Domain overlap matrix

Topics that appear in several exams. Study them once in `technical/`, then apply them per exam.

| Topic | AB-100 | AB-620 | AB-400 | AB-410 | AB-210 | AB-250 | AB-650 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Copilot Studio agents, topics, tools | ●●● | ●●● | ●● | ● | ● | ●● | ● |
| MCP / A2A / multi-agent | ●●● | ●●● | ●● | | | | ● |
| Microsoft Foundry | ●●● | ●● | ●● | | | ● | |
| Dataverse modelling and security | ●● | ● | ●●● | ●●● | ●● | ●● | |
| ALM (solutions, env variables, pipelines) | ●●● | ●● | ●●● | ●● | | ●● | |
| Responsible AI, security, governance | ●●● | ●● | ● | ● | ● | ●● | ●●● |
| Dynamics 365 AI features | ●●● | | | | ●●● | ●●● | |
| Microsoft 365 Copilot administration | ● | | | | | | ●●● |
| Power Automate / workflows | ●● | ●● | ●●● | ●●● | ●● | ● | |

## 3. Suggested sequence

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    classDef expert fill:#1b2240,stroke:#1b2240,color:#ffffff
    A["AB-410<br/>foundation:<br/>Dataverse · apps · flows · prompts"] --> B["AB-620<br/>agents in depth"]:::accent
    A --> C["AB-400<br/>pro-code extension"]
    A --> D["AB-210 / AB-250<br/>D365 AI apps"]
    B --> E["AB-100<br/>architect (expert)"]:::expert
    C --> E
    D --> E
    F["AB-650<br/>M365 + AI admin"] -.->|governance context| E
```

## 4. My personal plan

| Quarter | Exam | Focus |
|---|---|---|
| Q1 | AB-410 | Rebuild fundamentals with the new AI features |
| Q1 | AB-620 | Copilot Studio integration depth |
| Q2 | AB-400 | Pro-code: plug-ins, PCF, code apps, MCP, Foundry |
| Q2 | AB-250 or AB-210 | D365 AI application depth |
| Q3 | AB-100 | Architecture synthesis |
| Q3 | AB-650 | Governance and administration perspective |

*Engineer Verduga*
