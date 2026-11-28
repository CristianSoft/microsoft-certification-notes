<#
.SYNOPSIS
    Lab AB-650: tenant administration tasks with Microsoft Graph PowerShell.

.DESCRIPTION
    1. Bulk-creates users from CSV (DisplayName, UserPrincipalName, Department, UsageLocation)
    2. Applies group-based licensing for a Copilot pilot group
    3. Reports guests and their last sign-in
    4. Lists active privileged role assignments (candidates for PIM eligible assignments)
    5. Reports Copilot licence readiness

.NOTES
    Author: Engineer Verduga
    Requires: Microsoft.Graph (Users, Groups, Identity.DirectoryManagement, Reports)
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [string] $CsvPath,
    [string] $PilotGroupName = 'grp-copilot-pilot',
    [string] $CopilotSkuPartNumber = 'Microsoft_365_Copilot'
)

$ErrorActionPreference = 'Stop'
Connect-MgGraph -Scopes 'User.ReadWrite.All','Group.ReadWrite.All','Directory.Read.All','RoleManagement.Read.Directory','AuditLog.Read.All' -NoWelcome

# 1. Bulk users ---------------------------------------------------------------
if ($CsvPath) {
    foreach ($row in Import-Csv $CsvPath) {
        if (Get-MgUser -Filter "userPrincipalName eq '$($row.UserPrincipalName)'" -ErrorAction SilentlyContinue) {
            Write-Host "= $($row.UserPrincipalName) exists" -ForegroundColor DarkGray; continue
        }
        if ($PSCmdlet.ShouldProcess($row.UserPrincipalName, 'Create user')) {
            $password = -join ((48..57 + 65..90 + 97..122) | Get-Random -Count 16 | ForEach-Object { [char]$_ }) + '!a1'
            New-MgUser -DisplayName $row.DisplayName -UserPrincipalName $row.UserPrincipalName `
                -MailNickname ($row.UserPrincipalName.Split('@')[0]) -AccountEnabled `
                -Department $row.Department -UsageLocation $row.UsageLocation `
                -PasswordProfile @{ Password = $password; ForceChangePasswordNextSignIn = $true } | Out-Null
            Write-Host "+ $($row.UserPrincipalName)" -ForegroundColor Green
        }
    }
}

# 2. Group-based licensing for the Copilot pilot -------------------------------
$sku = Get-MgSubscribedSku | Where-Object SkuPartNumber -eq $CopilotSkuPartNumber
$group = Get-MgGroup -Filter "displayName eq '$PilotGroupName'"
if ($sku -and $group -and $PSCmdlet.ShouldProcess($PilotGroupName, "Assign $CopilotSkuPartNumber")) {
    Set-MgGroupLicense -GroupId $group.Id -AddLicenses @(@{ SkuId = $sku.SkuId }) -RemoveLicenses @() | Out-Null
    Write-Host "Group-based licence assigned to $PilotGroupName" -ForegroundColor Green
}

# 3. Guests and last sign-in --------------------------------------------------
Write-Host "`nGuests:" -ForegroundColor Cyan
Get-MgUser -Filter "userType eq 'Guest'" -All -Property DisplayName,Mail,CreatedDateTime,SignInActivity |
    Select-Object DisplayName, Mail, CreatedDateTime, @{n='LastSignIn';e={$_.SignInActivity.LastSignInDateTime}} |
    Sort-Object LastSignIn | Format-Table -AutoSize

# 4. Active privileged role assignments ---------------------------------------
Write-Host "Active directory role members (review for PIM):" -ForegroundColor Cyan
$roleReport = foreach ($role in Get-MgDirectoryRole -All) {
    $members = Get-MgDirectoryRoleMember -DirectoryRoleId $role.Id -All
    if ($members) {
        [pscustomobject]@{ Role = $role.DisplayName; Members = $members.Count }
    }
}
$roleReport | Sort-Object Members -Descending | Format-Table -AutoSize

# 5. Copilot readiness ----------------------------------------------------------
if ($sku) {
    "{0}: {1} assigned of {2} purchased" -f $sku.SkuPartNumber, $sku.ConsumedUnits, $sku.PrepaidUnits.Enabled
    $licensed = Get-MgUser -All -Filter "assignedLicenses/any(x:x/skuId eq $($sku.SkuId))" -ConsistencyLevel eventual -CountVariable c -Property UserPrincipalName,Mail
    $noMailbox = $licensed | Where-Object { -not $_.Mail }
    "Copilot users without a mailbox: $($noMailbox.Count)"
}
