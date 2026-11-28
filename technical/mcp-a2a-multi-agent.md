# MCP, A2A and Multi-Agent Systems

## 1. Two protocols, two purposes

| | **MCP (Model Context Protocol)** | **A2A (Agent2Agent)** |
|---|---|---|
| Connects | An agent → **tools, resources, prompts** | An agent → **another agent** |
| The remote side | Executes a function and returns data | **Reasons** and acts autonomously, returns results or artifacts |
| Analogy | A USB-C port for tools | A colleague you delegate a task to |
| Discovery | `tools/list`, `resources/list` | **Agent card** (capabilities, skills, endpoint, auth) |
| Transport | stdio (local), **Streamable HTTP** (remote) | HTTP(S) + JSON-RPC, streaming (SSE), push notifications |
| Microsoft support | Copilot Studio, Foundry, Microsoft 365 Copilot (Cowork, declarative agents), GitHub Copilot, Dataverse MCP server, Dynamics 365 ERP MCP server | Copilot Studio, Foundry Agent Service, Microsoft Agent Framework |

## 2. MCP anatomy

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    H["Host<br/>(Copilot Studio, Foundry,<br/>VS Code…)"] --> CL["MCP client"]
    CL <-->|"JSON-RPC 2.0"| SV["MCP server"]:::accent
    SV --> T["Tools<br/>(actions)"]
    SV --> RS["Resources<br/>(data)"]
    SV --> PR["Prompts<br/>(templates)"]
```

**Lifecycle:** `initialize` (capability negotiation) → `tools/list` → `tools/call` (with arguments validated against the JSON schema) → results (text and/or structured content).

**Good tool design:** one business intention per tool; precise descriptions (they drive selection); strict input schemas; idempotency for writes; meaningful errors; annotations (read-only/destructive hints).

**Security:** OAuth 2.1 for remote servers, least-privilege scopes, an API gateway (APIM) for quotas and logging, a review of third-party servers (tool poisoning risks), and DLP in Power Platform.

## 3. Multi-agent patterns

| Pattern | Description | Microsoft example |
|---|---|---|
| **Orchestrator–specialists** | A router agent delegates to specialists | Copilot Studio parent + child/connected agents |
| **Sequential pipeline** | Agents hand work along a chain | Research → draft → review agents |
| **Group chat / collaboration** | Agents discuss toward a result | Agent Framework group chat |
| **Human-in-the-loop** | An agent pauses for human input | Workflows with request for information |
| **Event-driven autonomous agents** | Agents triggered by business events | Sales Qualification Agent on new leads |

## 4. Design checklist

- [ ] Each agent's responsibility fits in one sentence; no overlaps.
- [ ] Routing descriptions are tested with a routing test set.
- [ ] Context passed explicitly between agents (IDs, locale, auth).
- [ ] Identity per hop: user-delegated vs. agent identity.
- [ ] Observability: correlation across agents (trace IDs).
- [ ] Failure handling: timeouts, fallbacks, escalation to a human.
- [ ] Cost: avoid unnecessary agent hops (each hop costs tokens or credits).

*Engineer Verduga*
