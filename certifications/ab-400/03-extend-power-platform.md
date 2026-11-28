# AB-400 · Domain 3 · Extend Microsoft Power Platform (35–40 %)

> This is the heaviest domain: plug-ins, platform APIs, Azure Functions, flows and Foundry agents.

---

## 3.1 Create a Dataverse plug-in

### Demonstrate the use of the different event execution pipeline stages

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    PV["PreValidation (10)<br/>outside transaction ·<br/>before security checks"] --> PO["PreOperation (20)<br/>inside transaction ·<br/>modify Target"]:::accent
    PO --> MO["MainOperation (30)<br/>platform only<br/>(custom API logic)"]
    MO --> PST["PostOperation (40)<br/>inside transaction (sync) ·<br/>or async"]
```

| Stage | Transaction | Typical use |
|---|---|---|
| **PreValidation (10)** | Outside | Cancel early with cheap validation; works before security checks |
| **PreOperation (20)** | Inside | Validate and **change Target values** without an extra update |
| **MainOperation (30)** | Inside | Only for **custom API** plug-ins (your implementation) |
| **PostOperation (40)** | Inside (sync) / queued (async) | Create related records, call integrations (async) |

### Develop a plug-in that uses the execution context

`IPluginExecutionContext`: `MessageName`, `PrimaryEntityName`, `Stage`, `Mode` (0 sync, 1 async), `Depth` (recursion guard), `InitiatingUserId`, `UserId`, `InputParameters` ("Target"), `OutputParameters`, `PreEntityImages` / `PostEntityImages`, `SharedVariables` (pass data between steps), `OrganizationId`, `CorrelationId`.

```csharp
public sealed class CreditCheckPlugin : IPlugin
{
    public void Execute(IServiceProvider sp)
    {
        var ctx = (IPluginExecutionContext)sp.GetService(typeof(IPluginExecutionContext));
        var trace = (ITracingService)sp.GetService(typeof(ITracingService));
        var factory = (IOrganizationServiceFactory)sp.GetService(typeof(IOrganizationServiceFactory));
        var svc = factory.CreateOrganizationService(ctx.UserId);

        if (ctx.Depth > 1 || !(ctx.InputParameters["Target"] is Entity target)) return;
        trace.Trace($"{ctx.MessageName} {ctx.PrimaryEntityName} stage {ctx.Stage}");
        // business logic …
    }
}
```

### Develop a plug-in that implements business logic

Keep plug-ins **stateless** (no instance fields holding data), fast and focused; throw `InvalidPluginExecutionException` with a user-friendly message to cancel; use `ITracingService` for diagnostics (Plug-in Trace Log).

### Implement images to support plug-in logic

**Pre-images** (state before) and **post-images** (state after), registered on the step with selected columns. Use them to compare old and new values without retrieving. They are not available for every message and stage (e.g. no pre-image on Create; no post-image in pre-stages).

### Perform operations in plug-ins by using the Organization service

`IOrganizationService`: `Create`, `Retrieve`, `RetrieveMultiple` (QueryExpression / FetchXML), `Update`, `Delete`, `Associate`, `Execute` (requests). Use `ctx.UserId` for the calling user's permissions, or `null` for SYSTEM (only when justified).

### Optimize plug-in performance

- **Filtering attributes** on Update steps.
- Retrieve only the needed columns (`ColumnSet`), not `AllColumns`.
- Use **images** instead of extra retrieves.
- Push heavy work to **async** steps or Azure.
- Avoid recursion (Depth, filtering attributes).
- No external calls in synchronous steps unless they are fast and essential.
- Respect the **2-minute timeout**.

### Configure a Dataverse custom API message

Custom API: unique name (with prefix), **binding type** (global, entity, entity collection), **bound entity**, **is function** (GET, no side effects) vs. action (POST), **allowed custom processing step type** (none, async only, sync and async), request parameters and response properties (typed), privilege required, and the **plug-in type** that implements it (MainOperation).

### Register plug-in components by using the Plug-in Registration Tool

Register the **assembly** (or **dependent assembly / plug-in package** via NuGet), then **steps** (message, primary entity, stage, mode, filtering attributes, run-in-user-context, execution order, configuration), then **images**. For packages: `pac plugin init`, build, and register the package. `pac plugin push` updates existing registrations.

### Develop a plug-in that implements a custom API

The plug-in reads `ctx.InputParameters["paramName"]`, performs the logic, and sets `ctx.OutputParameters["responseName"]`. It is registered as the custom API's plug-in type (no step needed for the main operation).

### Configure Dataverse business events

**Business events** in Dataverse make events (custom API with **IsCustomizable and enabled as business event**, or catalog events from tables) discoverable in a **catalog**, so that Power Automate (*When an action is performed* trigger) and Azure (Service Bus/Event Grid via service endpoints) can subscribe without custom plug-ins.

### Configure Power Platform managed identity for plug-ins

Plug-ins can call **Azure resources** (Key Vault, Storage, APIs) using a **managed identity** linked to the plug-in assembly/package through federated credentials, so no secrets are stored. Steps: create a user-assigned managed identity (or app registration) in Azure, configure the **federated identity credential** for the Dataverse environment/plug-in, create the `managedidentity` record in Dataverse and associate it with the plug-in assembly, then acquire tokens in code via `IManagedIdentityService`.

---

## 3.2 Perform operations by using platform APIs

| Skill | Key facts |
|---|---|
| **Dataverse Web API** | OData v4 at `/api/data/v9.2/`; `$select`, `$filter`, `$expand`, `$orderby`, `$top`, `$apply`; `Prefer: return=representation`; `If-Match` for concurrency; `$batch` with change sets |
| **Organization service** | .NET SDK (`ServiceClient` in `Microsoft.PowerPlatform.Dataverse.Client`); early-bound or late-bound entities; `ExecuteMultipleRequest` |
| **API limit retry policies** | Service protection limits per user per 5 min: **6,000 requests**, **20 min execution time**, **52 concurrent**; on **429**, wait for **`Retry-After`**; `ServiceClient` retries automatically |
| **Performance, concurrency, transactions, bulk** | `CreateMultiple` / `UpdateMultiple` / `UpsertMultiple` (bulk, fastest), `ExecuteMultiple` (≤ 1,000), `ExecuteTransaction` (all or nothing), optimistic concurrency with RowVersion; parallelism with multiple connections, tuned to the server-recommended degree of parallelism |
| **OAuth authentication** | MSAL; confidential client (secret/cert) or managed identity; scope `https://<org>.crm.dynamics.com/.default`; application user + security role; troubleshoot 401 (token/audience), 403 (privileges) |
| **Background operations** | Run custom APIs asynchronously with the **background operations** API: submit, get status, receive a callback; avoid timeouts for long work |
| **SDKs for .NET and Python** | .NET `ServiceClient`; **Dataverse SDK for Python** (`PowerPlatform-Dataverse-Client`): create/read/update/delete, query, with Entra auth (`azure-identity`) |

```python
# Dataverse SDK for Python (illustrative)
from azure.identity import InteractiveBrowserCredential
from PowerPlatform.Dataverse.client import DataverseClient

client = DataverseClient("https://contoso.crm.dynamics.com", InteractiveBrowserCredential())
account_id = client.create("account", {"name": "Fabrikam"})[0]
for page in client.get("account", select=["name"], filter="statecode eq 0", top=10):
    for row in page:
        print(row["name"])
```

---

## 3.3 Process workloads by using Microsoft Azure Functions

- **Long-running operations**: move work out of plug-ins and flows into Functions (Durable Functions for orchestration), triggered by Service Bus messages from Dataverse.
- **Scheduled and event-driven triggers**: Timer trigger (CRON), Service Bus, Event Grid, HTTP (from custom connectors/flows).
- **Authenticate to Power Platform with managed identities**: the Function's managed identity is registered as an **application user** in Dataverse and gets a token for the environment URL.

---

## 3.4 Configure Power Automate cloud flows and Copilot Studio workflows

| Skill | Key facts |
|---|---|
| **Complex expressions** | `coalesce()`, `if()`, `formatDateTime()`, `addDays()`, `json()`, `xpath()`, `body('Action')?['value']`, `items('Apply_to_each')`, `outputs()`, `triggerOutputs()`; `Select`, `Filter array`, `Compose` |
| **Flow control and error handling** | Scopes (Try/Catch/Finally), *Configure run after*, `result('Scope')` to read failures, `Terminate` |
| **Trigger filters and retry** | **Trigger conditions** (`@equals(triggerOutputs()?['body/statuscode'], 2)`), Dataverse trigger **filtering columns** and **filter rows** (OData), action **retry policy** (default, exponential, fixed, none) |
| **Child flows** | *Run a child flow* (solution-aware flows only), child returns via *Respond to a Power App or flow*; reuse logic |
| **Dataverse connector with service principals** | Connection with an **application user** (service principal) so flows don't depend on a person's account |

---

## 3.5 Build Microsoft Foundry agents by using code that integrates with Power Platform

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    FA["Foundry agent (code)"]:::accent -->|MCP| DMCP["Dataverse MCP server /<br/>Power Platform MCP servers"]
    FA -->|"Work IQ"| WIQ["Dataverse + work context"]
    FA -->|"connected agent"| CSA["Copilot Studio agent"]
    APP["Custom app / service"] -->|"Copilot Studio client library"| CSA
```

| Skill | Notes |
|---|---|
| **Integrate custom agents using Power Platform MCP servers** | The **Dataverse MCP server** (and other Power Platform MCP servers) expose tables and operations as MCP tools; configure the Foundry agent with the MCP tool endpoint and auth; Dataverse security applies |
| **Connect custom agents to Copilot Studio agents** | Expose a Copilot Studio agent to a Foundry agent (and vice versa) through connected agents / A2A, so the Foundry agent can delegate business tasks |
| **Integrate with Dataverse data via Work IQ** | **Work IQ** gives agents grounded access to work context and Dataverse business data with security, without building custom retrieval |
| **Copilot Studio client library** | Call a published Copilot Studio agent from code (e.g. the Agents SDK `CopilotStudioClient` in .NET/JS/Python): start a conversation, send activities, read responses, with Entra auth |

*Engineer Verduga*
