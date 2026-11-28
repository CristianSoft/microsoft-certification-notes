# AB-620 · Domain 2 · Integrate and Extend Agents in Copilot Studio (20–25 %)

---

## 2.1 Extend agents by using tools and enterprise data

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    AG["Copilot Studio agent"]:::accent
    AG -->|knowledge| CC["Copilot connectors<br/>(Graph-indexed content)"]
    AG -->|knowledge| FIQ["Foundry IQ<br/>(knowledge bases / AI Search)"]
    AG -->|knowledge / data agent| FAB["Fabric IQ<br/>(semantic models, lakehouse)"]
    AG -->|tool| MCP["MCP servers"]
    AG -->|tool| CON["Connectors<br/>(prebuilt / custom)"]
    AG -->|tool| WF["Workflows"]
```

### Connect to Copilot connectors

**Copilot connectors** (formerly Microsoft Graph connectors) index external content (ServiceNow KB, Confluence, Salesforce, file shares, websites, custom via API) into Microsoft Graph with **ACLs**. In Copilot Studio, add them as **knowledge**, and the agent retrieves permission-trimmed results. Admins configure the connectors in the Microsoft 365 admin center.

> **Exam tip:** "external content must be permission-trimmed and reusable by Microsoft 365 Copilot and agents" → Copilot connector.

### Configure MCP servers as tools

1. **Tools → Add a tool → Model Context Protocol** (or through a custom connector that wraps an MCP server with the MCP streamable transport).
2. Provide the **server URL** and authentication (none, API key, OAuth 2.0).
3. Copilot Studio **discovers the tools** (names, descriptions, input schemas) and keeps them in sync when the server changes.
4. Enable or disable individual tools; generative orchestration chooses them.

Governance: MCP connections are subject to DLP; host servers behind APIM; least-privilege authentication.

### Configure connectors as tools

Add a connector action as a tool: choose the action, configure the **connection** (user vs. maker credentials), set the **inputs** (dynamically filled by AI or fixed values), write a good **description**, and decide whether to require **user confirmation** before execution.

### Configure workflows as tools

Expose a workflow (agent flow) to the agent with clear input/output descriptions. Use it when the action needs **multiple steps, conditions, approvals or error handling**, which a single connector action cannot provide.

### Connect to Foundry IQ

**Foundry IQ** provides **knowledge bases** built on Azure AI Search (agentic retrieval across multiple sources, chunking, vectorisation, semantic ranking) that agents use as a grounding source. Connect a Foundry IQ knowledge base to the Copilot Studio agent as knowledge for large, curated corpora with advanced retrieval.

### Connect to Fabric IQ

**Fabric IQ** brings Microsoft Fabric's **semantic layer** (ontology, semantic models, lakehouse/warehouse data, Fabric data agents) to agents, so they can answer analytical questions with business meaning ("revenue by region last quarter"). Connect it to the agent (Fabric data agent / Fabric IQ connection), respecting Fabric workspace permissions.

---

## 2.2 Configure multi-agent collaboration in Copilot Studio

### Design multi-agent solutions in Copilot Studio

| Pattern | Use |
|---|---|
| **Child agents** (inline, within one agent) | Split a large agent into focused sub-agents that share the same lifecycle and solution |
| **Connected agents** (separate Copilot Studio agents) | Reuse independently owned and published agents |
| **Foundry agents** | Specialised code-first agents (custom models, complex reasoning) |
| **A2A** | Delegate to agents on other platforms that support Agent2Agent |
| **Microsoft 365 / Fabric data agents** | Delegate analytical questions |

Design rules: precise descriptions (they drive routing), no overlapping responsibilities, explicit input context, a consistent authentication story, and tests for routing.

### Integrate an existing Copilot Studio agent

In the parent agent: **Agents → Add an agent → Copilot Studio agent** (it must be published, in the same environment, and allowed to be connected). The connected agent's description determines when the orchestrator calls it. You can pass conversation history/context, and the result returns to the parent.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
sequenceDiagram
    actor U as User
    participant P as Parent agent (IT helpdesk)
    participant C as Connected agent (HR agent)
    U->>P: "How many vacation days do I have and can you reset my VPN token?"
    P->>P: plan: two intents
    P->>C: vacation balance (user context)
    C-->>P: 12 days
    P->>P: VPN reset tool (MCP)
    P-->>U: "You have 12 days. Your VPN token was reset."
```

*Engineer Verduga*
