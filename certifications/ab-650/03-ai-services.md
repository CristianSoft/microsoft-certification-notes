# AB-650 · Domain 3 · Manage and Secure AI Services in Microsoft 365 (35–40 %)

---

## 3.1 Enable and manage Microsoft 365 Copilot

| Skill | Key facts |
|---|---|
| **Tenant readiness, incl. in-app experiences** | Licences (base M365/O365 + Copilot), Entra accounts, Microsoft 365 Apps on supported channels, **new Outlook**, OneDrive, Teams; network endpoints; the **Copilot readiness** report in the admin center; Copilot Chat availability for all users |
| **Data readiness: leaks, oversharing, compliance** | Run **SAM data access governance** and **DSPM for AI oversharing assessments**; remediate broad permissions (EEEU/Everyone), sharing links, stale sites; labels and DLP for Copilot; **Restricted Content Discovery** for sensitive sites |
| **Web search for Copilot and Copilot Chat** | Allow or block **web grounding** (Bing) via the Copilot settings / cloud policy ("Allow web search in Copilot"); separate control for Copilot Chat; users may have a toggle where permitted |
| **Microsoft 365 Copilot Search** | AI-powered enterprise search across Microsoft 365 and connectors; configure it in the admin center (Search & intelligence), with bookmarks/Q&A, connectors, and verticals |
| **Copilot settings for a tenant** | **Self-service purchases** (allow/block users buying), **Copilot in admin centers**, **release preferences** (Frontier/early features), **AI disclaimer** (custom disclaimer text/link), **video and image generation** settings, pinning Copilot Chat, data residency options |
| **Copilot user experiences** | Pin Copilot in Teams/Outlook, Copilot app deployment, plugins/agents availability, feature controls per user/group via cloud policies |
| **Microsoft 365 Copilot Cowork** | Manage **Cowork**, the agentic collaborative experience where Copilot carries out multi-step work with users (plugins/skills via MCP): enable/disable, control which users and which **Cowork plugins** are allowed, review requested permissions |
| **Third-party AI providers** | Manage the use of **non-Microsoft models/providers** in Copilot experiences (e.g. Anthropic models in Copilot/Copilot Studio): enable or disable, understand data handling outside Microsoft's boundary, and apply them per policy |
| **Copilot connectors** | Configure Copilot (Graph) connectors in the admin center (Search & intelligence → Data sources / Copilot connectors): source auth, crawl schedule, **ACL mapping**, schema, and visibility in Copilot |

## 3.2 Implement and manage agents in Microsoft 365 and Agent 365

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    B["Builders<br/>(Copilot Studio · Agents Toolkit ·<br/>partners)"] -->|submit| REG["Agent registry<br/>(Microsoft 365 admin center /<br/>Agent 365)"]:::accent
    REG -->|review| ADM["Admin: publish · reject ·<br/>block · assign users"]
    ADM --> U["Users get agents"]
    REG --> ID["Entra Agent ID<br/>identity · lifecycle · CA"]
    A365["Agent 365<br/>monitor · protect · tools"]:::accent -.-> REG
```

| Skill | Key facts |
|---|---|
| **Lifecycle workflows for agent identities (Entra Agent ID)** | Agents get identities in **Microsoft Entra Agent ID**; use **lifecycle workflows** (and access reviews) to manage creation, sponsor/owner changes, and **deprovisioning** of agent identities (e.g. when the owner leaves) |
| **Secure agent access** (access packages, Conditional Access) | **Entitlement management access packages** grant agents time-bound access to resources; **Conditional Access for agents** restricts agent identities (e.g. block risky agents, limit resources) |
| **Manage agent owners** | Every agent has owners/sponsors; reassign orphaned agents; ownership is required for accountability and lifecycle |
| **Agent settings** | Microsoft 365 admin center → Agents (Copilot → Agents): **allowed agent types** (Microsoft, partner, custom/org-built), **sharing** settings (who can share agents and with whom), **templates**, **user access** (which users/groups can use agents) |
| **Discover and manage agents in the agent registry** | Inventory of Microsoft and third-party agents with metadata (publisher, capabilities, data access, permissions) |
| **Review requests; publish or reject** | Agents submitted by makers/developers appear as requests; review the manifest, permissions and data access; **publish** to the org or **reject** with a reason |
| **Install, block or control access; upload custom agents** | Deploy agents to users/groups, **block** agents org-wide, and **upload custom agent packages** (app packages with declarative agents) |
| **Manage tools in Agent 365** | Govern the **tools** (e.g. MCP servers/connectors) that agents can use: approve, restrict and monitor tool availability |

## 3.3 Secure and govern agents by using Agent 365

| Skill | Key facts |
|---|---|
| **Monitor agent activity** | Agent 365 dashboards: agent inventory, usage, activity logs, anomalies, risky behaviour |
| **Protect sensitive data** | Apply Purview protections (DLP, labels) and Defender capabilities to agent interactions; restrict agent data access |
| **Evaluate compliance gaps** | Compliance and risk views for agents: missing owners, over-permissioned agents, unlabelled data access, policy violations, with recommendations |

## 3.4 Monitor AI services in Microsoft 365

| Skill | Key facts |
|---|---|
| **Costs for AI services** | Licence usage vs. assigned; **pay-as-you-go** meters (Copilot Chat agents, Copilot Studio credits) in the billing/Cost Management views; budgets and alerts |
| **Copilot usage reports** | Microsoft 365 admin center → Reports → Usage → **Microsoft 365 Copilot**: active users, enabled users, usage per app (Teams, Outlook, Word…), **workload-level adoption** |
| **Usage and adoption via the Copilot Control System** | The **Copilot Control System** groups data security, management controls and **measurement and reporting** (Copilot Analytics / Copilot dashboard) to track adoption and impact |
| **Service health via the Copilot Control System** | Copilot-related service health incidents/advisories and readiness signals surfaced in the Copilot admin experience |

```powershell
# Copilot licence assignment overview with Graph PowerShell (SKU names vary by tenant)
Connect-MgGraph -Scopes "User.Read.All","Organization.Read.All"
$copilot = Get-MgSubscribedSku | Where-Object SkuPartNumber -like "*Copilot*"
foreach ($sku in $copilot) {
  "{0}: {1} assigned of {2}" -f $sku.SkuPartNumber, $sku.ConsumedUnits, $sku.PrepaidUnits.Enabled
}
```

*Engineer Verduga*
