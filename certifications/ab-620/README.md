# AB-620 · AI Agent Builder Associate

> **Exam AB-620: Designing and Building Integrated AI Solutions in Copilot Studio.** Skills outline **as of December 18, 2026**, published by Microsoft in November 2026 as part of the exam's move to the new Copilot harness. Passing score: **700**.

## 1. Who this exam is for

A **professional developer or advanced builder** who builds, extends and integrates custom agents for enterprise solutions. Expected familiarity: Power Fx, Dataverse, Power Platform environments, Microsoft 365 Copilot, Microsoft Foundry, adaptive cards; intermediate generative-AI knowledge (models, orchestration, RAG, **MCP**, **A2A**); prompt engineering; REST APIs.

As a developer you integrate agents with **Foundry, MCP servers, custom connectors, APIs, Microsoft Fabric**, automate with **computer use**, and create **multi-agent** solutions, agents with **enterprise knowledge** (ServiceNow, SAP…), advanced topics/tools and API-driven actions.

## 2. Skills at a glance

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb','pie1':'#1b2240','pie2':'#5b5bd6','pie3':'#b9bdf0'}}}%%
pie showData
    title AB-620 weight (midpoint %)
    "Plan and configure agent solutions (50–55%)" : 52.5
    "Integrate and extend agents (20–25%)" : 22.5
    "Test and manage agents (25–30%)" : 27.5
```

| # | Functional group | Weight | Notes |
|---|---|---|---|
| 1 | Plan and configure agent solutions | 50–55 % | [01-plan-and-configure.md](01-plan-and-configure.md) |
| 2 | Integrate and extend agents in Copilot Studio | 20–25 % | [02-integrate-and-extend.md](02-integrate-and-extend.md) |
| 3 | Test and manage agents | 25–30 % | [03-test-and-manage.md](03-test-and-manage.md) |

> **Outline change:** the earlier outline weighted *Integrate and extend* at 40–45 %. The December 2026 version shifts the weight to planning, **workflows**, **skills**, identity/behaviour configuration and evaluation. Check which version applies on your exam date.

## 3. Skills checklist

**Plan an agent solution:** integration with enterprise systems · identity strategy · channels and deployment · responsible AI strategy · security and governance · reusable components · internal vs. external audiences
**Create and configure workflows:** create a workflow · human-in-the-loop workflow · actions and connectors · monitor runs · input/output parameters · error handling
**Create and manage skills:** create a skill · upload a skill · reference tools and connected agents from skill instructions
**Configure identity, instructions and behaviour:** reference skills/tools/connected agents in instructions · safety and access settings · memory for user-specific context · select and configure AI models
**Extend agents with tools and enterprise data:** Copilot connectors · MCP servers as tools · connectors as tools · workflows as tools · Foundry IQ · Fabric IQ
**Multi-agent collaboration:** design multi-agent solutions · integrate an existing Copilot Studio agent
**Evaluate agent performance:** test set · evaluation method · review results · evaluate AI model candidates
**ALM:** create a solution · add agents to a solution · environment variables · implement and extend Power Platform Pipelines

## 4. Four-week study plan

| Week | Focus | Lab |
|---|---|---|
| 1 | Planning: identity, channels, RAI, governance, reusable components; instructions and behaviour | Build an authenticated agent for Teams + web |
| 2 | Workflows (incl. human-in-the-loop, error handling) and skills | [code/labs/ab-620](../../code/labs/ab-620/) workflow + skill |
| 3 | Tools: MCP, connectors, workflows as tools, Copilot connectors, Foundry IQ, Fabric IQ; multi-agent | MCP tool + connected agent |
| 4 | Evaluation (test sets, methods, model candidates) and ALM (solutions, env variables, pipelines) | Evaluation test set + pipeline |

## 5. Resources

- Study guide: `learn.microsoft.com/credentials/certifications/resources/study-guides/ab-620`
- Practice assessment: `aka.ms/AB620-PA`
- Copilot Studio documentation: `learn.microsoft.com/microsoft-copilot-studio`

| File | Content |
|---|---|
| [01-plan-and-configure.md](01-plan-and-configure.md) | Domain 1 |
| [02-integrate-and-extend.md](02-integrate-and-extend.md) | Domain 2 |
| [03-test-and-manage.md](03-test-and-manage.md) | Domain 3 |
| [cheat-sheet.md](cheat-sheet.md) | Review |
| [practice-questions.md](practice-questions.md) | Practice |

*Engineer Verduga*
