# AB-250 · Domain 1 · Deploy Dynamics 365 Contact Center (15–20 %)

---

## 1.1 Implement Dynamics 365 Contact Center

| Skill | What to know |
|---|---|
| **Configure the Copilot Service workspace** | The representative app (formerly Customer Service workspace): multi-session (tabs per conversation/case), productivity pane, Copilot pane, inbox; configured through the **Copilot Service admin center** and experience profiles |
| **Configure and extend connectors** | Connectors to bring data and actions into Contact Center: Dataverse, CRMs (e.g. Salesforce, ServiceNow via connectors), custom connectors used by agents and flows |
| **Configure embedded Contact Center mode** | Run Contact Center **embedded in another CRM** (standalone/embedded deployment), where representatives use Contact Center capabilities (voice, routing, Copilot) inside a non-Dynamics CRM |
| **Configure Copilot for third-party CCaaS solutions** | Use **Copilot in Customer Service** with a third-party contact center (e.g. Genesys, NICE, Five9): conversation transcripts are streamed to Dynamics 365 for real-time Copilot assistance and summaries |
| **Enable agent simulation to evaluate journeys** | Simulate customer conversations against AI agents/journeys **before go-live** to test routing, self-service and handoffs |
| **Enable the Diagnose Dashboard** | Proactively investigate issues (routing failures, channel problems, configuration errors) across conversations |
| **Enable agents for transformation, migration and configuration** | AI agents that assist admins: migrating environments/configurations (e.g. from legacy routing), transforming setup, and configuring the contact center through natural language |

## 1.2 Administer Dynamics 365 Contact Center

| Skill | What to know |
|---|---|
| **Manage and roll out agents with the Agent hub** | The **Agent hub** is the central place to discover, configure, enable and monitor service AI agents (e.g. Case Management, Customer Intent, Customer Knowledge Management, Quality Evaluation), with staged rollout and performance views |
| **Create solutions for deployments** | Package Contact Center customisations (workstreams, queues, routing, experience profiles, Copilot Studio agents) into **solutions** |
| **Configure ALM** | Unmanaged in DEV → managed in TEST/PROD; **Configuration Migration tool** / deployment of omnichannel configuration data (records like workstreams, queues, rulesets are data, not only solution components); pipelines |
| **Manage an omnichannel environment** | Provisioning per environment, channel provisioning, data retention, environment copy/reset considerations (re-provisioning channels and phone numbers) |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    S["Solution<br/>(tables, forms, agents,<br/>experience profiles)"] --> T["TEST"]
    D["Configuration data<br/>(workstreams, queues,<br/>rulesets, capacity profiles)"]:::accent -->|"Configuration Migration tool /<br/>deployment package"| T
    T --> P["PROD"]
```

> **Exam tip:** many routing objects are **configuration data records**, so moving only the solution is not enough. Plan the data migration for workstreams, queues and rules.

## 1.3 Manage users

| Skill | What to know |
|---|---|
| **User settings** | Representative profile: **capacity profile**, **skills** (with proficiency), **queues**, **default presence**, phone numbers, language, enabling for voice |
| **Create user accounts** | Entra ID users → licence (Contact Center / Customer Service) → appear in Dataverse → enable in the Contact Center admin center (configure as representative/supervisor) |
| **Security roles and personas** | **Omnichannel administrator**, **Omnichannel supervisor**, **Omnichannel agent (representative)** roles; **custom security roles** mapped to **personas** (persona mapping in admin center) so the right experiences load |
| **Capacity profiles** | Define units a representative can handle per channel type (e.g. 1 voice call, or 3 chats), **block assignment** when capacity is full, **reset duration**, default and override per user |

*Engineer Verduga*
