# Power Platform ALM

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    DEV["DEV<br/>unmanaged solution"] -->|"export + unpack"| GIT[("Source control")]
    GIT -->|"pack managed +<br/>checker"| ART[("Managed artifact")]:::accent
    ART -->|"import + deployment<br/>settings"| TEST["TEST"]
    TEST -->|approval| PROD["PROD"]
```

| Concept | Remember |
|---|---|
| **Solutions** | Unmanaged in DEV, **managed** downstream; one publisher per organisation |
| **Layers** | The top layer wins; unmanaged changes in production create an *active* layer that hides updates |
| **Patches / upgrades** | Upgrade = full replacement (removes deleted components); patch = incremental (legacy approach) |
| **Environment variables** | Per-environment values; secret type → Key Vault |
| **Connection references** | Bind connections per environment |
| **Deployment settings file** | Values for env variables and connection references at import |
| **Power Platform Pipelines** | In-product, maker-friendly; host environment; stages; extensions for approvals |
| **Build Tools / GitHub Actions** | Pro-dev CI/CD: export, unpack, pack, checker, import, set version |
| **Git integration** | Connect Dataverse solutions directly to Git (source control in the maker portal) |
| **Solution checker** | Static analysis for plug-ins, web resources and flows; enforceable in Managed Environments |
| **Agents** | After import: configure connections, check auth/channels, **publish** |

*Engineer Verduga*
