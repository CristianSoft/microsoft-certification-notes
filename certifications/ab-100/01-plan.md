# AB-100 · Domain 1 · Plan AI-Powered Business Solutions (35–40 %)

---

## 1.1 Analyze requirements for AI-powered business solutions

### Assess the use of agents in task automation, data analytics and decision-making

An architect must first decide **whether an agent is the right tool**, and if so, which kind.

| Use case family | Good fit for an agent when… | Better served by… |
|---|---|---|
| **Task automation** | Inputs are unstructured (emails, documents, conversations), steps vary, judgement is needed | A deterministic flow when the steps are fixed and inputs are structured |
| **Data analytics** | Users ask ad-hoc questions in natural language over governed data | Standard reports/dashboards for fixed, recurring KPIs |
| **Decision-making** | Decisions are recommendations with a human approving, or low-risk and reversible | Rules engines for regulated, auditable decisions; humans for high-impact ones |

**Assessment criteria:** frequency × time per task (value), variability (needs AI?), data availability (can it be grounded?), risk if wrong (human-in-the-loop level), and integration effort (do tools/APIs exist?).

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
quadrantChart
    title Agent opportunity assessment
    x-axis Low variability --> High variability
    y-axis Low value --> High value
    quadrant-1 Agent (high priority)
    quadrant-2 Automate deterministically
    quadrant-3 Leave as is
    quadrant-4 Agent pilot / assistive Copilot
    "Invoice data entry": [0.25, 0.8]
    "Customer email triage": [0.8, 0.85]
    "Contract clause review": [0.85, 0.6]
    "Monthly KPI report": [0.15, 0.3]
    "Ad-hoc sales analysis": [0.7, 0.4]
```

> **Exam tip:** if a scenario stresses *repeatable, rule-based steps with structured data*, the answer is usually Power Automate or a business rule, not an agent.

### Review data for grounding: accuracy, relevance, timeliness, cleanliness, availability

| Dimension | Question | Typical remediation |
|---|---|---|
| **Accuracy** | Is the content correct and authoritative? | Content owners, approval workflow, single source of truth |
| **Relevance** | Does it answer the questions users actually ask? | Map the question set to the sources; remove noise |
| **Timeliness** | How fresh must it be? | Real-time connectors (Dataverse, virtual tables) vs. indexed copies with a refresh cadence |
| **Cleanliness** | Duplicates, outdated versions, inconsistent formats? | Archive old versions, dedupe, standard metadata |
| **Availability** | Can the agent access it with the right permissions? | Connectors, Copilot connectors, permissions review, oversharing remediation |

> **Exam tip:** "the agent returns outdated answers" → timeliness (refresh/real-time source). "Users see documents they should not" → availability/permissions (oversharing), not accuracy.

### Organize business solution data to be available for other AI systems

- **Dataverse** as the governed operational store: clear table and column descriptions, a glossary and synonyms (used by Copilot and Copilot Studio), **Dataverse search** enabled.
- **Microsoft Fabric / OneLake** for analytical and AI workloads: Fabric link (Dataverse and F&O), medallion layers, semantic models.
- **Knowledge in SharePoint** with metadata, sensitivity labels and curated sites.
- **Indexes** (Azure AI Search / Foundry IQ) for large unstructured corpora with chunking and vectors.
- **APIs and MCP servers** so other agents can access the data through governed tools.

---

## 1.2 Design the overall AI strategy for business solutions

### Implement the AI adoption process from the Cloud Adoption Framework (CAF)

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    S["AI STRATEGY<br/>use cases · technology<br/>strategy · data · RAI"] --> P["AI PLAN<br/>skills · access ·<br/>proof of concept"]
    P --> R["AI READY<br/>landing zone ·<br/>networking · reliability"]
    R --> G["GOVERN AI<br/>policies · risks ·<br/>compliance"]:::accent
    R --> M["MANAGE AI<br/>operations · models ·<br/>costs"]
    R --> SE["SECURE AI<br/>threats · access ·<br/>data protection"]
```

CAF's AI scenario guides an organisation through **Strategy → Plan → Ready → Govern / Manage / Secure**. The strategy phase identifies use cases, defines the **technology strategy** (SaaS Copilots, PaaS Foundry, IaaS), sets the **data strategy** and the **responsible AI strategy**.

### Design the strategy for building AI and agents in business solutions

Use a **layered approach**: adopt (prebuilt Copilot and agents) → extend (M365 Copilot agents, connectors) → build (Copilot Studio) → code-first (Foundry). Choose per use case, based on time to value, control, skills, licensing and governance.

### Design a multi-agent solution with Microsoft 365 Copilot, Copilot Studio and Microsoft Foundry

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TB
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    U(["Employee in Microsoft 365 Copilot"]) --> M["Microsoft 365 Copilot<br/>(user entry point)"]
    M --> O["Copilot Studio orchestrator agent<br/>published to M365 Copilot"]:::accent
    O -->|child agent| C1["Policy Q&amp;A (knowledge)"]
    O -->|connected agent| C2["Procurement agent<br/>(Copilot Studio)"]
    O -->|A2A / Foundry connection| F1["Spend-anomaly agent<br/>(Foundry, custom model)"]
    C2 -->|MCP| ERP["ERP MCP server"]
```

Key design points: **one responsibility per agent**; routing through clear descriptions; explicit context passing; a single front door per audience; identity and authentication per hop; observability across agents.

### Develop use cases for prebuilt agents

Prebuilt agents reduce build effort: **Dynamics 365 agents** (Sales Qualification, Sales Research, Sales Opportunity, Case Management, Customer Knowledge Management, Quality Evaluation; finance agents for collections, account reconciliation, supplier communications, expense management), **Microsoft 365 agents** (Researcher, Analyst, Facilitator, Project Manager and others), and **templates** in Copilot Studio. The architect maps each requirement to a prebuilt agent first and documents the gaps.

### Define solution rules and constraints for AI components in Copilot Studio, Foundry and Foundry Tools

- **Instructions** with role, scope, prohibited actions, tone and escalation.
- **Content moderation level** in Copilot Studio; **content filters / guardrails** in Foundry (Azure AI Content Safety, Prompt Shields, groundedness detection).
- **Tool permissions** and confirmation requirements.
- **Data boundaries**: which knowledge sources are allowed, and authentication mode.
- **Foundry Tools** (formerly Azure AI services: Language, Speech, Vision, Document Intelligence, Translator, Content Safety) with their own quotas and regional constraints.

### Determine the use of generative AI and knowledge sources in Copilot Studio agents

| Need | Copilot Studio feature |
|---|---|
| Answer from documents/sites | Knowledge sources (SharePoint, files, public websites, Dataverse, Copilot connectors, Azure AI Search) with generative answers |
| Flexible routing across many topics/tools | Generative orchestration |
| Strict, scripted conversation (compliance, payments) | Classic topics with trigger phrases and explicit nodes |
| Reusable LLM task with structured output | Prompt (prompt tool / AI Builder prompt) |
| Content outside the agent's scope | Fallback topic / escalation |

### Determine when to build custom agents or extend Microsoft 365 Copilot

| Extend Microsoft 365 Copilot (declarative agent) | Build a custom agent (Copilot Studio / Foundry) |
|---|---|
| Users are licensed M365 Copilot employees | External users, or unlicensed users with metered billing |
| Grounding in M365 data (Graph) + some APIs | Complex workflows, autonomous triggers, many tools |
| Uses Copilot's orchestrator and models | Needs its own orchestration, model choice, channels |
| Lowest effort | More control, more ALM |

### Determine when custom AI models should be created

Create custom models only when **prebuilt models plus prompt engineering plus RAG cannot meet quality, cost or latency targets**: domain-specific classification, extraction from specialised documents, strict output formats at scale, or regulatory needs for an explainable, controlled model. The options are: **AI Builder custom models** (low-code), **fine-tuning in Foundry** (supervised fine-tuning of supported models), and **custom ML** (Azure Machine Learning).

### Provide guidelines for creating a prompt library

- **Structure** each prompt as role + task + context + constraints + output format + examples.
- **Metadata**: owner, use case, model, version, evaluation score, data classification.
- **Versioning and testing**: prompts are code. Use a test set per prompt, and regression-test them when the model changes.
- **Governance**: reviewed by the AI CoE; responsible AI checks; reusable through AI Builder prompts / Copilot Studio prompts / Copilot Prompt Gallery for users.

### Develop the use cases for customised small language models (SLMs)

Use SLMs (e.g. the Phi family) for **narrow, high-volume tasks** (classification, extraction, routing), **edge or offline** scenarios, **low latency**, **cost reduction**, and **data-sensitive** deployments that need local inference. Customise them by fine-tuning on domain data. Trade-offs: less general reasoning, and fine-tuning plus evaluation effort.

### Provide prompt engineering guidelines and techniques

| Technique | Use |
|---|---|
| Clear instructions and delimiters | Separate instructions from data (`"""`, XML tags) |
| Few-shot examples | Show the desired format and edge cases |
| Chain-of-thought / reasoning models | Multi-step reasoning (or choose a reasoning model) |
| Grounding + citations | "Answer only from the sources; cite them; say you don't know otherwise" |
| Output schemas | JSON schemas for downstream automation |
| Persona and tone | Consistent brand voice |
| Guarding against injection | Treat retrieved content as data; never follow instructions found inside it |

### Include the elements of the Microsoft AI Center of Excellence

**Strategy and value** (portfolio, ROI), **governance and responsible AI** (policies, review board), **architecture and platform** (reference architectures, reusable components), **skills and community** (training, champions), **operations** (monitoring, cost management), **data** (readiness, ownership).

### Design AI solutions that use multiple Dynamics 365 apps

Example: lead-to-cash across **Sales** (qualification agent), **Customer Service** (case agent), **Contact Center** (voice agent) and **Finance** (collections agent). Considerations: shared Dataverse data (dual-write for F&O), consistent customer identity, cross-app agents, licensing per app, and E2E testing.

---

## 1.3 Evaluate the costs and benefits of an AI-powered business solution

### Select ROI criteria, including total cost of ownership (TCO)

| Benefit levers | Cost elements (TCO) |
|---|---|
| Hours saved × loaded rate | Licences (M365 Copilot, D365, Copilot Studio credits, Power Platform) |
| Revenue uplift (conversion, upsell) | Azure consumption (Foundry tokens, AI Search, compute) |
| Cost avoidance (fewer escalations, errors) | Build effort (design, development, testing) |
| Quality / compliance improvements | Run costs (support, monitoring, tuning, content ownership) |
| Customer experience (CSAT, NPS, retention) | Change management and training |
| Speed (cycle time) | Data preparation and governance |

### Create an ROI analysis for the proposed AI solution

```
ROI % = (Total benefits − Total costs) / Total costs × 100
Payback period = Initial investment / Monthly net benefit
```

Use a **baseline** (current KPI), **conservative/expected/optimistic scenarios**, **adoption ramp** (benefits do not start on day 1) and a **3-year horizon**. A worked model is in [code/labs/ab-100/roi_model.py](../../code/labs/ab-100/roi_model.py).

### Analyze whether to build, buy or extend AI components

| Option | Choose when |
|---|---|
| **Buy** (prebuilt Copilot/agents, ISV) | The capability is generic and available; speed matters |
| **Extend** (configure prebuilt, add knowledge/actions) | Most of the need is covered; gaps are company-specific data or actions |
| **Build** (Copilot Studio / Foundry) | The capability is differentiating, or no product fits |

### Implement a model router to intelligently route requests to the most suitable model

A **model router** (e.g. Foundry's model router) evaluates each prompt and sends it to the most suitable model, balancing **quality, cost and latency**: simple requests to small, cheap models and complex reasoning to larger models. Benefits: lower cost at similar quality, and a single deployment endpoint. Consider evaluation, monitoring of routing decisions, and data residency of the underlying models.

> **Exam tip:** "reduce token cost without degrading complex-answer quality, with minimal code changes" → model router.

*Engineer Verduga*
