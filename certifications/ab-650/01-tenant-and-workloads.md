# AB-650 · Domain 1 · Configure and Manage Microsoft 365 Tenants and Workloads (20–25 %)

---

## 1.1 Configure and manage a Microsoft 365 tenant

| Skill | Key facts |
|---|---|
| **Branding** (logo, company URL, themes, backgrounds) | Microsoft 365 admin center → Settings → Org settings → **Organization profile → Custom themes** (logo, colours, URL, multiple themes by group); **Entra company branding** for sign-in pages (background, banner logo, sign-in text) |
| **Domains** | Add a custom domain → verify with a **TXT record** → set the purpose (Exchange, Teams, Intune) → add DNS records (MX, CNAME autodiscover, SPF TXT, DKIM CNAMEs, DMARC TXT); set the default domain; you cannot remove the `onmicrosoft.com` domain |
| **Org settings** (security and privacy, organization profile) | Password expiration policy, privacy profile (privacy statement URL), self-service password reset link, sharing settings, idle session timeout, customer lockbox, release preferences |
| **Licences** (incl. group-based, pay-as-you-go) | Assign directly or **group-based licensing** (Entra groups); handle licence errors (conflicts, insufficient licences); **pay-as-you-go** (Azure subscription billing) for services like SharePoint Syntex/Backup, Copilot Chat agents and Copilot Studio |
| **Licences for AI services** (Microsoft 365 Copilot, Agent 365, Copilot Studio) | Assign Microsoft 365 Copilot licences to users/groups; **Agent 365** licensing for agent management; Copilot Studio capacity (credits) via tenant/environment; monitor assigned vs. available and usage |
| **Microsoft 365 Backup** | Set up billing (pay-as-you-go), select protected resources (OneDrive accounts, SharePoint sites, Exchange mailboxes), backup policies, **restore** (point-in-time, granular or full), monitor jobs |
| **Network connectivity insights** | Microsoft 365 admin center → Health → **Network connectivity**: office locations, egress, performance scores, recommendations (local egress, avoid proxies for Optimize endpoints) |
| **Service health** | Health → **Service health**: incidents and advisories; configure **email notifications** (which services, incidents/advisories); the **Message center** for change announcements |

## 1.2 Manage Microsoft 365 workloads

| Skill | Key facts |
|---|---|
| **Mailboxes, incl. shared mailboxes** | User mailboxes (licensed), **shared mailboxes** (no licence up to 50 GB, permissions Full Access/Send As/Send on Behalf), resource mailboxes (rooms/equipment), aliases, forwarding |
| **Teams: channels, owners, members** | Create teams (from scratch, a Microsoft 365 group or a template), standard/private/shared channels, owners vs. members, guest access, Teams policies (messaging, meeting) |
| **Copilot in Teams meetings, incl. transcription** | Meeting policy: **Copilot** setting (*On* requires transcription, or *On only with retained transcript* vs. *On without transcript*), **transcription** allowed, recording; organiser options |
| **SharePoint sites and permissions** | Team sites (group-connected) vs. communication sites; site owners/members/visitors; sharing settings (org and site level); access requests |
| **SharePoint and OneDrive for Copilot** | **SharePoint Advanced Management (SAM)**: data access governance reports (oversharing), site access reviews, **Restricted Content Discovery** (exclude sites from Copilot/search discovery), **Restricted SharePoint Search** (temporary allow-list), inactive site policies; **Microsoft Search** settings; **site exclusions** from Copilot |

```powershell
# Group-based licensing report with Microsoft Graph PowerShell
Connect-MgGraph -Scopes "Group.Read.All","Organization.Read.All"
$skus = Get-MgSubscribedSku | Select-Object SkuId, SkuPartNumber, ConsumedUnits, @{n='Enabled';e={$_.PrepaidUnits.Enabled}}
$skus | Format-Table
Get-MgGroup -Filter "assignedLicenses/any()" -All -Property DisplayName,AssignedLicenses |
  Select-Object DisplayName, @{n='Skus';e={($_.AssignedLicenses.SkuId | ForEach-Object { ($skus | Where-Object SkuId -eq $_).SkuPartNumber }) -join ', '}}
```

*Engineer Verduga*
