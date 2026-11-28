# AB-400 · Domain 4 · Develop Integrations (10–15 %)

---

## 4.1 Publish and consume Dataverse events

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    EV["Dataverse event<br/>(Create/Update…)"] --> STEP["Step registered on a<br/>service endpoint"]:::accent
    STEP --> WH["Webhook<br/>(HTTPS)"]
    STEP --> SBQ["Service Bus<br/>queue / topic"]
    STEP --> EH["Event Hub"]
    PLG["Plug-in code<br/>IServiceEndpointNotificationService"] --> SBQ
```

| Skill | Key facts |
|---|---|
| **Publish with `IServiceEndpointNotificationService`** | Inside a plug-in: `notificationService.Execute(new EntityReference("serviceendpoint", id), context)` posts the execution context to the endpoint, for custom conditions or enriched messages |
| **Publish with the Plug-in Registration Tool** | Register a **service endpoint**, then register **steps** on it (no code); async is recommended |
| **Register service endpoints** | **Webhook** (URL + auth: HttpHeader/WebhookKey/HttpQueryString), **Azure Service Bus** (queue, topic, one-way, two-way, REST; SAS auth; message format JSON/XML/.NETBinary), **Event Hub** |
| **Recommend listening options** | Power Automate Dataverse trigger (low-code), webhooks (simple HTTP, sync possible), Service Bus (reliable, decoupled, many consumers via topics), Event Hubs (high-volume streaming), business events (catalog-based), Synapse/Fabric link (analytics) |

> **Exam tip:** synchronous webhook steps can **cancel the operation** if the endpoint returns an error; asynchronous steps are retried by the async service.

---

## 4.2 Implement synchronization for Dataverse data

### Perform data synchronization by using change tracking

Enable **change tracking** on the table. The first call returns all rows plus a **delta token**: `GET /api/data/v9.2/accounts?$select=name` with the header `Prefer: odata.track-changes`. The response includes `@odata.deltaLink`; later calls to the delta link return **only new/changed rows and deleted rows** (`$deletedEntity`). In the SDK: `RetrieveEntityChangesRequest` with `DataVersion`.

### Develop code that uses alternate keys

Define **alternate keys** (one or more columns, unique) on the table. Address rows by key: `PATCH /accounts(ctso_externalid='A-1001')`, or set lookups with `@odata.bind` using keys: `"parentaccountid@odata.bind": "/accounts(ctso_externalid='A-0001')"`. In the SDK: `new Entity("account", "ctso_externalid", "A-1001")` / `KeyAttributeCollection`.

### Synchronize data by using the UpsertRequest message

`UpsertRequest` creates the row if the key doesn't exist and updates it if it does, which makes it **idempotent**. The Web API equivalent is `PATCH` by key (upsert by default; add `If-Match: *` to prevent create, or `If-None-Match: *` to prevent update). Use `UpsertMultiple` for bulk.

---

## 4.3 Create custom connectors

| Skill | Key facts |
|---|---|
| **Authentication** | No auth, Basic, API key (header/query), **OAuth 2.0** (generic, Entra ID: client ID/secret, resource URL/scope, redirect URL added to the app registration) |
| **Policy templates** | Runtime modification without code: *set host URL*, *set header*, *set query parameter*, *route request*, *convert array to object*, *set property*, *dynamic host URL* (from connection parameters) |
| **Import definitions** | From an **OpenAPI** (file/URL), **Postman collection**, **Azure services** (API Management, Azure Functions), **GitHub** (certified connectors repo), or build from blank |
| **Custom connector for an Azure service** | Export from APIM / Functions to Power Platform, or import OpenAPI; secure with Entra ID |
| **Azure Function for a custom connector** | HTTP-triggered Function (OpenAPI extension or definition) with Entra auth (Easy Auth), called by the connector |
| **Extend the OpenAPI definition** | `x-ms-summary`, `x-ms-visibility` (important/advanced/internal), `x-ms-dynamic-values` / `x-ms-dynamic-schema` (dropdowns, dynamic fields), `x-ms-trigger` (webhook/polling triggers), `x-ms-capabilities`, operation `summary`/`description` (also used by agents) |
| **Code to transform data** | **Custom code** (C# script in the connector, `ScriptBase.ExecuteAsync`) transforms requests/responses at runtime; limits: execution time (a few seconds), no external dependencies beyond the supported libraries |

```csharp
// Custom connector code: normalise a legacy API response
public class Script : ScriptBase
{
    public override async Task<HttpResponseMessage> ExecuteAsync()
    {
        var response = await this.Context.SendAsync(this.Context.Request, this.CancellationToken).ConfigureAwait(false);
        if (this.Context.OperationId == "GetCustomer" && response.IsSuccessStatusCode)
        {
            var json = JObject.Parse(await response.Content.ReadAsStringAsync().ConfigureAwait(false));
            var result = new JObject
            {
                ["id"] = json["CUST_NO"],
                ["name"] = json["CUST_NAME"]?.ToString().Trim(),
                ["creditLimit"] = json["CR_LIM"]?.Value<decimal>() ?? 0
            };
            response.Content = CreateJsonContent(result.ToString());
        }
        return response;
    }
}
```

*Engineer Verduga*
