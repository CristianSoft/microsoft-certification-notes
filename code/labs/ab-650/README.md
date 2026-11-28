# Lab AB-650 · Microsoft Graph PowerShell for Microsoft 365 and AI Administration

**Skills:** bulk user management · group-based licensing · guests · admin roles · Copilot licence and readiness reporting.

```powershell
Install-Module Microsoft.Graph -Scope CurrentUser
./Invoke-TenantAdminLab.ps1 -WhatIf      # dry run
./Invoke-TenantAdminLab.ps1 -CsvPath ./new-users.csv
```

| Script section | What it practises |
|---|---|
| Bulk users from CSV | `New-MgUser`, usage location, password profile |
| Group-based licensing | `Set-MgGroupLicense` on a Copilot pilot group |
| Guest inventory | Guests and their last sign-in |
| Privileged roles | Active role assignments to review for PIM |
| Copilot readiness | Copilot licences assigned/available, users with Copilot but no mailbox |

*Engineer Verduga*
