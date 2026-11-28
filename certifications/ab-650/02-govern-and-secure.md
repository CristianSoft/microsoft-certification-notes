# AB-650 · Domain 2 · Govern and Secure Microsoft 365 Tenants and Workloads (40–45 %)

> The heaviest domain: Entra identities, authentication and access, Defender for Office 365, and Purview.

---

## 2.1 Manage identities in Microsoft Entra

| Skill | Key facts |
|---|---|
| **Users** | Create (admin center, Entra, PowerShell, bulk CSV), cloud-only vs. synchronised (Entra Connect / Cloud Sync), usage location (required for licensing), block sign-in, restore deleted users (30 days) |
| **Guests and external access** | **External collaboration settings** (who can invite, guest permissions, allowed/blocked domains), **cross-tenant access settings** (B2B collaboration/direct connect, inbound/outbound trust: MFA, compliant device), Teams external access vs. guest access |
| **Groups, incl. Microsoft 365 groups** | Security, Microsoft 365 (mailbox, SharePoint site, Planner), mail-enabled security, distribution; **assigned** vs. **dynamic** membership (rules, Entra ID P1); group naming and expiration policies |
| **Roles, incl. PIM** | Least privilege: Global Reader, User Administrator, Exchange/SharePoint/Teams Administrator, **AI Administrator**, Copilot-related roles; **PIM** (Entra ID P2): eligible vs. active assignments, activation with MFA/justification/approval, time-bound, access reviews |
| **Administrative units (AUs)** | Scope admin roles to a subset of users/groups/devices (e.g. regional helpdesk), restricted management AUs |
| **Contacts** | Mail contacts (external people in the GAL) and mail users |
| **Bulk management, incl. Graph PowerShell** | Bulk create/invite/delete via CSV in Entra; **Microsoft Graph PowerShell** (`New-MgUser`, `Update-MgUser`, `Set-MgUserLicense`, `New-MgGroupMember`) |

## 2.2 Implement and manage authentication and access

| Skill | Key facts |
|---|---|
| **Authentication methods** | Authentication methods policy: **Microsoft Authenticator** (push, passwordless, number matching), **FIDO2 security keys / passkeys**, **Windows Hello for Business**, **Temporary Access Pass**, SMS/voice (weaker), certificate-based auth; migrate from legacy MFA/SSPR policies |
| **Entra Password Protection** | Global banned password list + **custom banned passwords**, smart lockout (threshold, duration), on-premises AD integration via agents |
| **SSPR** | Enable for groups/all, number of methods required (1 or 2), methods (Authenticator, email, phone, security questions), registration enforcement, **password writeback** for hybrid |
| **Investigate authentication issues** | **Sign-in logs** (failure reason, CA policy result, MFA details), **audit logs**, the *What If* tool, Microsoft Entra Connect Health (hybrid), troubleshooting MFA registration |
| **Conditional Access, ID Protection and MFA** | CA policy = assignments (users, apps/actions, conditions: location, device platform, **sign-in risk**, **user risk**, client apps) + grant (MFA, **authentication strength**, compliant device, terms of use) + session (sign-in frequency, app-enforced restrictions); **report-only** mode first; **ID Protection** risk policies (user risk → secure password change; sign-in risk → MFA) |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    S["Sign-in"] --> A["ASSIGNMENTS<br/>who · what app/agent ·<br/>conditions (risk, location,<br/>device)"]
    A --> D{"Policy applies?"}
    D -->|yes| G["GRANT<br/>MFA / auth strength /<br/>compliant device / block"]:::accent
    G --> SE["SESSION<br/>sign-in frequency ·<br/>app restrictions"]
    D -->|no| OK["Allow"]
```

## 2.3 Secure Microsoft 365 workloads (Defender for Office 365)

| Skill | Key facts |
|---|---|
| **Manage alerts** | Defender portal → Incidents & alerts; alert policies (default and custom), severity, automated investigation and response (AIR, Plan 2) |
| **Threat policies and rules** | **Anti-phishing** (impersonation protection, spoof intelligence, mailbox intelligence), **anti-spam** (inbound/outbound, bulk threshold), **anti-malware** (common attachments filter, zero-hour auto purge), **Safe Links** (URL rewrite, time-of-click), **Safe Attachments** (detonation, dynamic delivery); **preset security policies** (Standard/Strict); Tenant Allow/Block List |
| **Investigate and respond** | **Threat Explorer / Real-time detections**, email entity page, quarantine (release/delete), user-reported messages, remediation actions (soft delete, move to junk), campaigns view |
| **Attack simulations and training** | **Attack simulation training** (Plan 2): techniques (credential harvest, malware attachment, link in attachment, OAuth consent grant, drive-by URL), payloads, target users, assigned training, reports |

## 2.4 Protect data in Microsoft 365 with Microsoft Purview

| Skill | Key facts |
|---|---|
| **DLP requirements** (Exchange, SharePoint, OneDrive, Teams, endpoints, **Copilot**) | Policy = locations + conditions (sensitive info types, labels) + actions (block, notify, override with justification); **DLP for Microsoft 365 Copilot** location: prevent Copilot from processing content with specified sensitivity labels; simulation mode first |
| **Information protection** | **Sensitive information types** (built-in, custom regex/keywords, exact data match, trainable classifiers), **sensitivity labels** (encryption, content marking, scopes: files/emails, groups & sites, schematized data), **label policies** (publish to users, default label, mandatory labelling), auto-labelling; Copilot honours labels and EXTRACT rights |
| **Data lifecycle management** | **Retention policies** (location-wide), **retention labels** (item-level, manual or auto-apply, can mark as record), retention label policies; retain/delete/retain then delete; Copilot interactions retention |
| **Review and respond to DLP alerts** | DLP alerts in Purview/Defender: alert details, matched content, user, activity explorer, remediate, tune the policy |
| **DSPM for AI** | Purview **Data Security Posture Management for AI**: discover AI usage (Copilot, agents, third-party AI), **oversharing assessments**, one-click policies (DLP for AI, insider risk for risky AI use), activity explorer for prompts/responses, recommendations |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    K["KNOW your data<br/>SITs · classifiers ·<br/>content explorer"] --> P["PROTECT<br/>sensitivity labels ·<br/>encryption"]
    P --> PR["PREVENT loss<br/>DLP (incl. Copilot)"]:::accent
    PR --> G["GOVERN<br/>retention · records"]
    G --> AI["AI posture<br/>DSPM for AI · audit"]:::accent
```

*Engineer Verduga*
