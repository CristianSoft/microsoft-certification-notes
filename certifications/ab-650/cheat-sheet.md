# AB-650 · Cheat Sheet

| Scenario | Answer |
|---|---|
| Licence many users automatically by department | **Group-based licensing** (dynamic group) |
| Verify a custom domain | **TXT** record |
| Admin role only when needed, with approval | **PIM** eligible assignment |
| Helpdesk manages only Ecuador users | **Administrative unit** + scoped role |
| Block risky sign-ins | **Conditional Access** + **ID Protection** sign-in risk |
| Require phishing-resistant MFA for admins | CA **authentication strength** |
| Ban company-specific weak passwords | **Entra Password Protection** custom list |
| Users reset their own passwords (hybrid) | **SSPR** + password writeback |
| Protect from malicious links at click time | **Safe Links** |
| Detonate attachments | **Safe Attachments** |
| Phishing training campaign | **Attack simulation training** |
| Stop Copilot processing "Highly Confidential" content | **DLP for Microsoft 365 Copilot** (label condition) |
| Find oversharing before Copilot rollout | **SAM** data access governance + **DSPM for AI** oversharing assessment |
| Hide sensitive sites from Copilot discovery | **Restricted Content Discovery** |
| Stop Copilot using the web | Disable **web search** for Copilot |
| Custom text warning that AI can be wrong | **AI disclaimer** setting |
| Users cannot buy Copilot themselves | Block **self-service purchases** |
| Bring ServiceNow content to Copilot | **Copilot connector** |
| Approve a maker's agent for the org | **Agent registry** → review request → publish |
| Block an agent org-wide | Agent registry → **block** |
| Agent identities with CA and lifecycle | **Entra Agent ID** + lifecycle workflows + access packages |
| See agent activity and compliance gaps | **Agent 365** |
| Copilot adoption by app | **Copilot usage report** / Copilot Analytics |
| Restore a deleted OneDrive folder from last week | **Microsoft 365 Backup** |
| Get notified about Exchange incidents | **Service health** email notifications |

*Engineer Verduga*
