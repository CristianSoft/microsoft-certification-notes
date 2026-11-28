# Dataverse Security Model

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TB
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    E["Environment access<br/>(security group)"] --> BU["Business unit<br/>(data partition)"]
    BU --> R["Security roles<br/>privilege × depth"]:::accent
    R --> O["Ownership<br/>user / team"]
    O --> SH["Sharing<br/>(exceptions)"]
    R --> H["Hierarchy security<br/>manager / position"]
    R --> F["Column security<br/>profiles"]
```

## Access levels (depth)

| Level | Icon meaning | Scope |
|---|---|---|
| None | — | No access |
| **User** | Own records | Records owned by the user or shared with them, plus records owned by their teams |
| **Business Unit** | BU | All records in the user's BU |
| **Parent: Child BU** | BU + children | The user's BU and all descendant BUs |
| **Organization** | All | All records |

## Privileges per table

Create, Read, Write, Delete, Append, Append To, Assign, Share. **Append** means attaching this record to another; **Append To** means letting other records be attached to this one (both are needed for lookups).

## Key rules

- Roles are **additive**: the effective permission is the union of all roles (user + teams).
- **Owner teams** can own records; **access teams** are for record-level collaboration (team templates).
- **Entra group teams** synchronise membership from Entra ID.
- **Matrix data access**: assign roles in other BUs to a user without moving them.
- **Column security** overrides table privileges for specific columns (read/update/create per profile).
- **Application users** (service principals) get roles like users; use least privilege.
- Copilot, agents, flows and APIs **respect** Dataverse security for the calling identity.

*Engineer Verduga*
