# AB-620 · Domain 1 · Plan and Configure Agent Solutions (50–55 %)

---

## 1.1 Plan an agent solution

### Plan integration with enterprise systems

| Integration need | Copilot Studio mechanism | Notes |
|---|---|---|
| Read/write a SaaS system with a prebuilt connector (ServiceNow, SAP, Salesforce, Dataverse) | Connector as a tool | 1,500+ connectors; governed by DLP |
| Internal REST API | Custom connector (OpenAPI) or REST API tool | Authentication: API key, OAuth 2.0, Entra ID |
| Reusable tool catalogue for many agents/platforms | MCP server as a tool | Tools discovered from the server |
| Multi-step deterministic logic, approvals | Workflow (agent flow) as a tool | Error handling, monitoring |
| Enterprise content for answers | Knowledge: SharePoint, Dataverse, Copilot connectors, Foundry IQ, Fabric IQ, websites, files | Permission-aware where supported |
| UI-only legacy apps | Computer use | Last resort |

### Plan identity strategy

- **User authentication**: *Authenticate with Microsoft* (Entra ID, SSO in Teams/M365) for internal agents; *manual authentication* (OAuth 2.0 identity provider: Entra ID, Entra External ID, other OIDC providers) for websites/custom channels; *no authentication* only for public information.
- **Tool connections**: **user credentials** (delegated, so the user sees only their own data) vs. **maker-provided credentials** (the agent acts with a fixed identity, so use least privilege).
- **Agent identity**: for autonomous agents, an agent identity (Microsoft Entra Agent ID) enables Conditional Access, lifecycle and audit.

### Plan channels and deployment

Channels: **Microsoft Teams and Microsoft 365 Copilot**, **websites** (embed/web chat), **mobile and custom apps** (Direct Line / Agents SDK), **SharePoint**, **Dynamics 365 Customer Service / Contact Center** (voice and digital), **telephony**, **Facebook, WhatsApp** and others. Plan authentication per channel (SSO is available in Teams/M365), the publishing process, and availability for licensed vs. unlicensed users.

### Plan responsible AI strategy

Content moderation level, instructions that set boundaries, AI disclosure to users, sensitive topics escalated to humans, data minimisation, evaluation for harmful outputs, accessibility, and a feedback mechanism. Document intended use and limitations.

### Evaluate security and governance considerations

- **Data policies (DLP)** for agents: block unauthenticated publishing, restrict knowledge sources (public websites), channels, HTTP and connectors.
- **Environment strategy**: DEV/TEST/PROD, Managed Environments, maker security groups.
- **Sharing** controls: who can edit and who can use.
- **Audit**: Purview audit for agent activity; transcripts in Dataverse with retention.
- **Tenant settings**: Copilot Studio author roles, generative AI feature settings, data movement across geographies.

### Plan reusable agent components

Reuse through **component collections** (topics, knowledge, actions shared across agents), **skills**, **workflows**, **shared connectors/MCP servers**, **connected agents**, environment variables and templates. Benefit: consistent behaviour and lower maintenance.

### Design agents for internal or external audiences

| Aspect | Internal (employees) | External (customers/partners) |
|---|---|---|
| Authentication | Entra ID SSO | Optional; an external IdP for personal data |
| Channels | Teams, M365 Copilot, SharePoint | Website, WhatsApp, voice, mobile |
| Knowledge | Internal SharePoint, Dataverse | Public site, curated FAQ, customer-specific data after auth |
| Risk | Oversharing | Brand, safety, privacy, abuse |
| Licensing | M365 Copilot users / credits | Copilot Credits (messages) |

---

## 1.2 Create and configure workflows

> In the Copilot Studio harness, **workflows** (the evolution of *agent flows*) are deterministic, Power Automate-based automations that agents call as tools or that run on triggers.

### Create a workflow

Create it from the agent (**Tools → Add → Workflow**) or the **Flows** area: define a trigger (when called by an agent, or an event/schedule), add actions, and return outputs. Describe the workflow clearly, because the orchestrator uses its name and description.

### Create a human-in-the-loop workflow

Use the **request for information / approvals** actions: the workflow pauses, sends a request (Outlook/Teams) to a person, waits for the response (approve/reject/provide data), then continues. Typical uses: refunds above a threshold, data changes in finance, publishing content.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    A["Agent calls workflow<br/>RefundRequest(order, amount)"] --> B{"amount &gt; 200?"}
    B -->|no| C["Create refund"]
    B -->|yes| D["Request for information /<br/>approval to supervisor"]:::accent
    D -->|approved| C
    D -->|rejected| E["Return 'rejected' + reason"]
    C --> F["Return refund ID"]
```

### Configure actions and connectors

Add connector actions (Dataverse, Outlook, SharePoint, ServiceNow, custom), configure connection references, and use expressions (Power Fx / workflow expressions) to shape data.

### Monitor workflow runs

Run history shows status, duration, inputs and outputs per action. Configure failure notifications, export to Application Insights (environment-level), and review it in the Power Automate / Copilot Studio activity views.

### Add input and output parameters

Inputs (text, number, boolean, date, file) come from the agent: the orchestrator fills them from conversation context, so describe each input clearly. Outputs are returned to the agent and used in the response.

### Implement error handling in workflows

Use **scopes** (Try/Catch/Finally pattern), **Configure run after** (has failed / timed out / skipped), **retry policies** on actions, **Terminate** with status, and meaningful error outputs to the agent so it can tell the user what happened and offer escalation.

---

## 1.3 Create and manage skills

**Skills** are reusable, instruction-based capabilities (packaged expertise: a set of instructions plus references to tools, connected agents and files) that an agent loads when relevant.

| Task | How |
|---|---|
| **Create a new skill** | In the agent, add a skill: name, description (when to use it), and instructions with steps, rules and output format |
| **Upload a skill** | Import a skill package/definition (e.g. a skill file) created elsewhere, to reuse expertise across agents |
| **Reference tools and connected agents from skill instructions** | In the skill's instructions, refer to tools and connected agents by name (insert references), so the skill orchestrates them in the intended order |

> **Exam tip:** skills describe *how to do a type of task*; tools *do* an action; knowledge *informs* an answer.

---

## 1.4 Configure agent identity, instructions and behaviour

### Reference skills, tools and connected agents from within agent instructions

Agent instructions can explicitly reference (e.g. with `/` insertion) **skills, tools, topics and connected agents**: "When the user asks about invoice status, use **/GetInvoiceStatus**; for refunds, delegate to **/Returns agent**." This improves orchestration accuracy.

### Configure safety and access settings

- **Content moderation** level (low to high).
- **Authentication** settings and who can chat (security groups).
- **Sharing** permissions (editors and viewers).
- Restricting **knowledge to authorised sources** and turning off general knowledge where needed.
- Sensitive-topic handling (escalation), and blocking web search when required.

### Enable and manage memory for user-specific context

Memory lets an agent remember **user-specific context** across sessions (preferences, recurring facts) to personalise responses. Configure what is remembered, inform users, allow them to view or clear memory, and respect privacy and retention policies. Do not use memory for sensitive data without governance.

### Select and configure AI models

Choose the **primary model** for orchestration and responses (Microsoft-hosted models, reasoning models, or models from **Microsoft Foundry**, bring your own model). Considerations: quality, latency, cost (credits), data residency, model availability per region, and evaluation results (see Domain 3: *Evaluate AI model candidates*).

*Engineer Verduga*
