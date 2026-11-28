# AB-650 · Microsoft 365 and AI Services Administrator Associate

> **Exam AB-650: Administering Microsoft 365 and AI Services.** The recommended next step for MS-102 candidates; no prerequisite certification. Passing score: **700**.

## 1. Who this exam is for

An administrator who **configures, manages, secures and governs Microsoft 365 tenants, workloads and AI services**, including **Microsoft 365 Copilot, agents and Agent 365**. Expected experience: Microsoft 365 workloads, **Microsoft Entra ID**, Defender XDR concepts, and **Microsoft Graph PowerShell**.

## 2. Skills at a glance

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb','pie1':'#1b2240','pie2':'#5b5bd6','pie3':'#b9bdf0'}}}%%
pie showData
    title AB-650 weight (midpoint %)
    "Govern and secure tenants and workloads (40–45%)" : 42.5
    "Manage and secure AI services (35–40%)" : 37.5
    "Configure and manage tenants and workloads (20–25%)" : 22.5
```

| # | Functional group | Weight | Notes |
|---|---|---|---|
| 1 | Configure and manage Microsoft 365 tenants and workloads | 20–25 % | [01-tenant-and-workloads.md](01-tenant-and-workloads.md) |
| 2 | Govern and secure Microsoft 365 tenants and workloads | 40–45 % | [02-govern-and-secure.md](02-govern-and-secure.md) |
| 3 | Manage and secure AI services in Microsoft 365 | 35–40 % | [03-ai-services.md](03-ai-services.md) |

## 3. Where things live

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    MAC["Microsoft 365 admin center<br/>tenant · licences · Copilot ·<br/>agents · usage · health"]:::accent
    ENTRA["Microsoft Entra admin center<br/>users · groups · CA · PIM ·<br/>Agent ID · ID Protection"]
    DEF["Microsoft Defender portal<br/>Defender for Office 365 ·<br/>alerts · attack simulation"]
    PUR["Microsoft Purview portal<br/>DLP · labels · retention ·<br/>DSPM for AI · audit"]
    SP["SharePoint admin center<br/>sites · SAM · search"]
    TEAMS["Teams admin center<br/>teams · meetings · policies"]
    A365["Agent 365<br/>agent registry · monitoring ·<br/>protection"]:::accent
```

## 4. Five-week plan

| Week | Focus | Lab ([code/labs/ab-650](../../code/labs/ab-650/)) |
|---|---|---|
| 1 | Tenant: branding, domains, org settings, licences (incl. AI), Backup, network insights, Service health; workloads | Graph PowerShell licensing report |
| 2 | Entra: users, guests, groups, roles + PIM, AUs, contacts, bulk; authentication, SSPR, Password Protection, CA + ID Protection | Bulk user script |
| 3 | Defender for Office 365; Purview DLP, labels, retention, DSPM for AI | Policy design workbook |
| 4 | Copilot readiness, oversharing, web search, Copilot Search, settings, Cowork, third-party AI, connectors | Readiness checklist |
| 5 | Agents: Entra Agent ID, access, owners, settings, registry, Agent 365 tools/monitoring/protection; costs and usage | Agent inventory script |

*Engineer Verduga*
