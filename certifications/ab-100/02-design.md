# AB-100 · Domain 2 · Design AI-Powered Business Solutions (30–35 %)

---

## 2.1 Design AI and agents for business solutions

### Design business terms for Copilot in Dynamics 365 customer experience and service apps

Copilot in Sales and Customer Service answers better when it understands **company vocabulary**. Design a **glossary of business terms** (acronyms, product names, internal stage names) and synonyms, so that Copilot and Dataverse-grounded agents map user language to the right tables, columns and values. Keep table and column **descriptions** accurate, because the model reads them.

### Design customizations of Copilot in Dynamics 365 CX and service apps

| Customisation | Example |
|---|---|
| Summary fields | Choose which fields appear in record summaries (opportunity, case, lead) |
| Knowledge sources | Configure which knowledge (articles, SharePoint, websites) Copilot uses for "Ask a question" |
| Email/response drafting | Configure tone and templates; restrict sources |
| Extending with Copilot Studio | Add plugins/tools and topics to Copilot in D365 (extend Copilot with custom actions) |
| Feature enablement | Turn features on/off per app, per environment, per role |

### Design connectors for Copilot in Dynamics 365 Sales

Copilot in Sales can be extended with **connectors/extensions** that bring CRM-adjacent data (e.g. from partner or internal systems) into seller experiences, such as email summaries, meeting preparation and record insights. Design: which data, through which connector (prebuilt partner connector, or a custom connector built with Copilot Studio), authentication, and DLP compliance.

### Design agents for integration with Dynamics 365 Contact Center channels

- **Voice**: a Copilot Studio agent as the IVR (generative or classic orchestration), DTMF fallback, latency-optimised instructions, transfer with context to a representative.
- **Digital** (chat, SMS, WhatsApp, social): the agent is attached to the workstream; escalation through a transfer node with context variables.
- **Handoff design**: pass intent, customer ID, language, sentiment and summary so unified routing can choose the right queue and the representative sees context.

### Design task agents, autonomous agents, and prompt-and-response agents

| Type | Trigger | Behaviour | Design focus |
|---|---|---|---|
| **Prompt-and-response** | User question | Retrieve + answer | Knowledge quality, citations |
| **Task agent** | User request | Executes defined actions with tools | Tool design, confirmations, permissions |
| **Autonomous agent** | Event / schedule (e.g. new email, Dataverse row) | Plans and acts without a user prompt | Scope limits, human-in-the-loop, audit, identity |

### Propose Microsoft Foundry Tools for a given requirement

| Requirement | Foundry Tool (Azure AI service) |
|---|---|
| Extract fields from invoices/forms | Document Intelligence |
| Detect harmful content / prompt attacks | Content Safety (incl. Prompt Shields) |
| Speech-to-text / text-to-speech / voice agents | Speech |
| Translate content and conversations | Translator |
| Sentiment, PII detection, summarisation, custom classification | Language |
| Image analysis / OCR | Vision |
| Enterprise search with vectors | Azure AI Search (Foundry IQ for knowledge bases) |

### Propose code-first generative pages and the use of an agent feed for apps

- **Generative pages**: model-driven app pages created from natural language (and refinable as React code) for experiences that forms and views cannot deliver, such as dashboards, wizards and custom layouts.
- **Agent feed**: a surface in apps where agents post their work (completed tasks, items needing review) so users can supervise autonomous agents in context (human-in-the-loop).

### Design topics for Copilot Studio, including fallback

- **System topics**: Conversation Start, Escalate, Fallback, Multiple Topics Matched, End of Conversation, On Error, Sign-in.
- **Fallback** handles unrecognised input: try knowledge (generative answers), rephrase, then escalate after N attempts.
- With **generative orchestration**, topics need good **descriptions** and inputs/outputs; trigger phrases matter less.

### Design data processing for AI models and grounding

Pipeline: **ingest → clean → chunk → enrich (metadata, labels) → embed → index → retrieve (hybrid + semantic ranker) → ground → cite**. Design chunk size and overlap, metadata filters (security trimming, language, product), refresh cadence, and PII handling.

### Design a business process to include AI components in a Power Apps canvas app

Examples: AI Builder models (receipt processing, object detection), **prompts** called from Power Fx, a **Copilot control** for the app's data, and an **agent embedded** in the app. Design the user's checkpoint: AI proposes, the user confirms, and the app saves.

### Apply the Power Platform Well-Architected Framework to intelligent application workloads

Pillars: **reliability, security, operational excellence, performance efficiency, experience optimisation**. AI-specific: non-determinism (validate outputs), grounding security, evaluation pipelines, token/credit budgets, transparency to users.

### Determine when to use standard NLP, CLU, or generative AI orchestration in Copilot Studio

| Option | Use when |
|---|---|
| **Standard NLU (classic trigger phrases)** | A small number of well-defined intents; predictable, low cost |
| **Conversational Language Understanding (CLU) integration** | You already have an Azure CLU model, need custom entities and many languages, or require precise intent classification under your control |
| **Generative orchestration** | Many topics, tools and knowledge sources; multi-intent utterances; natural conversations; agentic tool use |

### Design agents and agent flows with Copilot Studio

**Agent flows** are deterministic automations (built on Power Automate) that agents call as tools, or that run on triggers. Use them for multi-step operations with error handling, approvals (human-in-the-loop) and connectors. The agent decides *when*; the flow guarantees *how*.

### Design prompt actions in Copilot Studio

A **prompt** (prompt tool) is a reusable LLM call with **inputs**, **instructions**, optional **knowledge/grounding data** (e.g. Dataverse) and **structured output** (text or JSON). Use it for classification, extraction, summarisation and rewriting inside agent logic. Choose the model, and test with sample inputs.

---

## 2.2 Design extensibility of AI solutions

### Design AI solutions by using custom models in Microsoft Foundry

Deploy models from the **Foundry model catalog** (Azure OpenAI, open models, partner models), **fine-tune** where supported, and expose them through a deployment endpoint. Copilot Studio can use Foundry models (bring your own model) for prompts and agents. Consider quotas, regions, content filters and evaluation.

### Design agents in Microsoft 365 Copilot

**Declarative agents** (instructions + knowledge + actions) built with the agent builder in M365 Copilot, Copilot Studio, or the Microsoft 365 Agents Toolkit. **Custom engine agents** bring their own orchestration (Agents SDK, Foundry) but surface in M365 Copilot and Teams.

### Design agent extensibility in Copilot Studio

Tools: **connectors** (prebuilt and custom), **agent flows**, **prompts**, **REST APIs** (OpenAPI), **MCP servers**, **computer use**, and **other agents** (child, connected, Foundry, A2A). Knowledge: SharePoint, Dataverse, websites, files, Copilot connectors, Azure AI Search, Fabric data agents.

### Design agent extensibility with Model Context Protocol (MCP) in Copilot Studio

MCP servers expose **tools** (and resources) that Copilot Studio discovers automatically; tool descriptions and schemas come from the server. Design: one server per domain, curated business-level tools, OAuth authentication, hosting behind APIM, versioning, and DLP (MCP connectors are governed like connectors).

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
sequenceDiagram
    participant A as Copilot Studio agent
    participant M as MCP server
    participant S as Business system
    A->>M: initialize + tools/list
    M-->>A: tools (name, description, input schema)
    Note over A: orchestrator picks a tool from its description
    A->>M: tools/call get_order_status {orderNumber}
    M->>S: API call (validated)
    S-->>M: data
    M-->>A: result (text + structured content)
```

### Design agents to automate tasks in apps and websites by using Computer Use in Copilot Studio

Computer use lets an agent operate a **website or desktop application through its UI** (clicks, typing, reading the screen) when no API exists. Design: hosted or your own machines, credentials stored securely, allowed sites and apps, human review of actions, robust instructions, and monitoring. Prefer APIs and connectors when they exist; computer use is slower and more brittle.

### Design agent behaviours in Copilot Studio, including reasoning and voice mode

- **Reasoning**: enable reasoning models for complex, multi-step problems (with a latency/cost trade-off).
- **Voice**: voice-enabled agents for telephony (IVR) and real-time speech, with shorter responses, barge-in, DTMF, speech recognition tuning and SSML.

### Optimize solution design by using agents in Microsoft 365, including Teams and SharePoint

- **SharePoint agents**: scoped to sites and documents, quick to create, permission-trimmed.
- **Teams**: agents in chats, channels and meetings (Facilitator, Project Manager); bots published from Copilot Studio.
- Choose the surface where users already work, so adoption follows.

---

## 2.3 Orchestrate configuration for prebuilt agents and apps

### Orchestrate AI features in Dynamics 365 apps for finance and supply chain

Examples: **Copilot in Finance** (collections coordinator, account reconciliation agent, supplier communications agent), **Copilot in Supply Chain** (purchase order change management, demand planning insights), **expense agent**, **generative help in forms**. Orchestration means enabling features in **Feature management**, configuring the Power Platform integration (Dataverse link required), and setting roles and security.

### Orchestrate AI features in Dynamics 365 apps for customer experience and service

Sales: record summaries, email drafting, lead/opportunity scoring, Sales agents. Customer Service / Contact Center: case and conversation summaries, Ask a question, knowledge authoring, the Case Management agent, the Customer Intent agent, the Quality Evaluation agent. Customer Insights: natural-language segments and journey generation.

### Propose Microsoft 365 agents for business scenarios

Match scenarios to Microsoft 365 agents: **Researcher** (multi-source research), **Analyst** (data analysis), **Facilitator** (meetings), **Project Manager** (plans in Teams/Planner), **Sales/Service agents in M365 Copilot**, **SharePoint agents** (document Q&A).

### Orchestrate the configuration of Microsoft 365 Copilot for Sales and Microsoft 365 Copilot for Service

These bring CRM context (Dynamics 365 or Salesforce; for Service also ServiceNow, Zendesk and others) into **Outlook and Teams**: email summaries with CRM data, meeting preparation, saving activities to the CRM, and reply drafting. Configuration: the admin settings app (in Teams), CRM connection, field mapping, feature toggles, and licensing.

### Propose Microsoft Power Platform AI features, including AI hub

**AI hub** in Power Apps/Power Automate centralises **prompts** (create, test, share) and **AI models** (prebuilt: document processing, text recognition, sentiment, category classification; custom). Also: Copilot in Power Apps, Power Automate and Power Pages; prompt columns; generative pages.

### Design interoperability of the finance and operations agent chats to use additional knowledge sources

Copilot chat in F&O apps can be extended through **Copilot Studio** (the F&O Copilot agent) by adding knowledge sources (SharePoint policies, websites, files) and topics/actions (X++ AI plugins / client actions), so that chat answers include company procedures alongside ERP data.

### Recommend the process of adding knowledge sources to in-app help and guidance for D365 Finance or SCM

Generative help uses Microsoft Learn documentation by default. Organisations can **add their own knowledge** (internal procedures) through the Copilot Studio-based help agent: identify content, publish it to supported sources (SharePoint/files), add the sources to the agent, test, and publish. Keep the content owned and reviewed.

*Engineer Verduga*
