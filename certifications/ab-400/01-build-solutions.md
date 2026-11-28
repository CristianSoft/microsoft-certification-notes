# AB-400 · Domain 1 · Build Microsoft Power Platform Solutions (15–20 %)

---

## 1.1 Design the technical architecture

### Analyze the technical architecture to identify solution components and their implementation approach

Break each requirement into **components** (tables, apps, pages, logic, integrations, agents) and pick an implementation approach for each: configure → low-code → pro-code. Document it in a component matrix (component, type, approach, reason, owner).

### Design authentication and authorization for solution components

| Component | AuthN | AuthZ |
|---|---|---|
| Model-driven / canvas / code apps | Entra ID (user) | Dataverse security roles, sharing |
| Plug-ins | Run as calling user or a specific user; **managed identity** to call Azure | Dataverse privileges |
| Custom connectors | OAuth 2.0 (Entra), API key, basic | API-side scopes |
| Azure Functions calling Dataverse | Managed identity / app registration → **application user** | Application user's security role |
| Agents | User SSO or agent/maker credentials | Least-privilege connections |

### Determine whether requirements can be met with out-of-the-box functionality

Always check first: business rules, calculated/formula/rollup columns, Power Automate, model-driven app features, Copilot features. Exam answers often prefer **"minimise custom code"**.

### Determine where to implement business logic

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TD
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    Q1{"Must it run for every<br/>channel (API, import, flow, agent)?"} -->|yes| Q2{"Synchronous / must<br/>block the save?"}
    Q2 -->|yes| PLG["Plug-in (pre-validation /<br/>pre-operation)"]:::accent
    Q2 -->|no| Q3{"Long-running or<br/>external?"}
    Q3 -->|yes| AZ["Azure Functions /<br/>async plug-in + Service Bus"]
    Q3 -->|no| FLOW["Cloud flow / async plug-in"]
    Q1 -->|no, UX only| Q4{"Simple show/hide,<br/>required, defaults?"}
    Q4 -->|yes| BR["Business rule"]:::accent
    Q4 -->|no| JS["Client script /<br/>Power Fx command"]
```

| Location | Strengths | Limits |
|---|---|---|
| **Cloud services (Azure Functions)** | Long-running, heavy compute, external integration | More infrastructure |
| **Client-side (JavaScript, Power Fx)** | Immediate UX feedback | Bypassed by APIs/imports |
| **Business rules** | No code, client and server (table scope) | Limited logic |
| **Plug-ins** | Always enforced, transactional | 2-minute timeout, sandbox |
| **Automation (flows/workflows)** | Low-code, connectors, approvals | Async, API limits, licensing |

### Determine when to use standard, virtual or elastic tables, or connectors

| Choose | When |
|---|---|
| **Standard** | Relational business data, full features |
| **Virtual** | Data must stay in the source (SQL, SharePoint, F&O); real-time read/write without copying |
| **Elastic** | Massive volume/throughput, flexible schema (JSON), TTL; limited relationships and features |
| **Connector (no table)** | The app only displays or acts on external data without Dataverse features |

### Assess the impact of Power Platform security features on solution components

**Managed Environments** (sharing limits, solution checker enforcement), **data policies (DLP)** (connector groups can block your custom connector or HTTP), **security roles**, **teams**, **business units**, **row sharing**. For example, if a flow uses a custom connector in the Non-business group together with Dataverse in Business, DLP blocks the flow.

### Determine when to use deterministic or non-deterministic methods to implement business logic

- **Deterministic** (plug-ins, Power Fx, flows): calculations, validations, posting, compliance rules. The same input always gives the same output.
- **Non-deterministic** (LLM prompts, agents): classification, summarisation, extraction, natural-language interaction. Outputs vary; validate them and keep a human in the loop for impactful actions.

### Determine when to use code apps, generative pages, PCF, web resources, interactive agents and MCP app widgets for the UX

| Option | Use when |
|---|---|
| **Code app** | A full custom SPA (React/Vue/TS) with Power Platform connectors and governance |
| **Generative page** | A custom page inside a model-driven app, generated from natural language and refined in code |
| **PCF code component** | A reusable control bound to a field/dataset in model-driven or canvas apps |
| **Web resource** | Legacy HTML/JS in model-driven forms (prefer PCF for new work) |
| **Interactive agent** | Conversational UX embedded in an app |
| **MCP app widget** | A UI widget rendered by an agent client from an MCP server's tool response (interactive results inside Copilot/agent experiences) |

### Determine when to use Microsoft Foundry or Copilot Studio to build agents

Copilot Studio for low-code agents, Power Platform connectors, channels and governance. Foundry for code-first agents, custom models, complex orchestration and fine-grained control. They connect through connected agents, Foundry models in Copilot Studio, and MCP.

---

## 1.2 Design solution components

| Skill | Key design points |
|---|---|
| **Power Apps reusable components** (generative pages, PCF, client scripting) | Reusable libraries, namespaced JS, PCF with properties instead of hard-coded logic |
| **Custom connectors and MCP servers** | OpenAPI quality (operation summaries/descriptions), auth, policies; MCP for agent tool reuse |
| **Dataverse code components** (plug-ins, custom APIs) | Custom API for reusable business operations; plug-ins for events |
| **Automations** (cloud flows, Copilot Studio workflows) | Trigger choice, error handling, child flows, connection references |
| **Inbound/outbound integrations with Dataverse and Azure** | Web API / SDK inbound; service endpoints (Service Bus/Event Hubs/webhooks) outbound |
| **Custom interfaces with code apps** | Connections, Dataverse data sources, CSP, App Insights |
| **Custom agents integrating with Power Platform** | Dataverse MCP server, connectors, Work IQ |
| **Monitoring and alerting** | Application Insights (Dataverse/flows/Copilot Studio export), Power Platform Monitor, alerts |

---

## 1.3 Implement application lifecycle management (ALM)

### Manage solution dependencies

Dependencies arise when a component references another (e.g. a form uses a column). **Missing dependencies** block imports; use the **dependency viewer** / "show dependencies" and layer your solutions (core → plug-ins → apps → agents). Remove components carefully: managed solution uninstalls fail if other solutions depend on them.

### Create and use environment variables

Types: text, number, boolean, JSON, data source, **secret (Azure Key Vault)**. Each has a definition (in the solution) and a current value (per environment; exclude values from the solution for portability). Use them in flows, canvas apps, plug-ins (retrieve from the `environmentvariablevalue` table) and Copilot Studio.

### Manage solution layers

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TB
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    U["Unmanaged layer (active)<br/>— wins at runtime —"]:::accent
    M2["Managed solution B (installed last)"]
    M1["Managed solution A"]
    S["System layer"]
    U --> M2 --> M1 --> S
```

- The **top layer wins**. Unmanaged customisations in production sit on top and hide managed updates.
- **See solution layers** on a component to diagnose; **remove the active customization** to restore managed behaviour.
- Use **merge** behaviour for forms/sitemaps (they merge across layers) vs. "top wins" for most properties.

### Implement and extend Power Platform Pipelines

Host environment; stages; deployment from the maker experience; **extensions** with gated pre-deployment steps (Power Automate on `OnDeploymentRequested`), approvals, delegated deployments with a service principal, and custom validations.

### Create CI/CD automations using Power Platform Build Tools

Azure DevOps tasks / GitHub Actions: **Tool installer**, **WhoAmI**, **Export solution**, **Unpack solution**, **Pack solution**, **Checker**, **Import solution**, **Set solution version**, **Publish customizations**, **Create/Delete/Copy/Backup environment**, **Deploy package**. Use **service principal** (or workload identity federation) service connections and **deployment settings files** for environment variables and connection references.

*Engineer Verduga*
