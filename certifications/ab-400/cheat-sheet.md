# AB-400 · Cheat Sheet

## Plug-ins
| Item | Value |
|---|---|
| Stages | 10 PreValidation (outside tx) · 20 PreOperation (modify Target) · 30 MainOperation (custom API only) · 40 PostOperation |
| Timeout | 2 minutes (sync and async plug-in execution) |
| Recursion guard | `context.Depth` + filtering attributes |
| Images | Pre: not on Create. Post: not in pre-stages |
| Cancel the operation | `throw new InvalidPluginExecutionException("msg")` |
| Azure without secrets | Power Platform **managed identity** for plug-ins |
| Notify Service Bus from code | `IServiceEndpointNotificationService` |

## API limits (per user, 5-minute window)
6,000 requests · 20 min combined execution · 52 concurrent → **429 + Retry-After**.

## Bulk
`CreateMultiple/UpdateMultiple/UpsertMultiple` > `ExecuteMultiple (≤1,000)`; `ExecuteTransaction` = all or nothing.

## Sync
Change tracking (`Prefer: odata.track-changes`, deltaLink) · alternate keys · `UpsertRequest` / PATCH by key.

## Client API
`executionContext.getFormContext()` · `Xrm.WebApi` · `Xrm.Navigation.navigateTo` (custom page dialog: `target: 2`) · `setNotification` · `Xrm.App.addGlobalNotification`.

## PCF
`init → updateView → getOutputs → destroy` · manifest `<feature-usage>` for WebAPI/Device/Utility · `pac pcf init/push` · bump the version.

## Code apps
`pac code init` · `pac code add-data-source` · `pac code push` · CSP settings · App Insights · Monitor.

## Custom connectors
OAuth 2.0 (Entra) · policy templates (set header/host/route) · `x-ms-dynamic-values` · custom code (C# `ScriptBase`).

## ALM
Env variables (incl. Key Vault secrets) · layers (top wins; remove active customisation) · Pipelines + extensions · Build Tools (export, unpack, pack, checker, import, set version).

## Choose UX
Code app (full SPA) · generative page (custom page from NL) · PCF (reusable control) · web resource (legacy) · interactive agent · MCP app widget.

*Engineer Verduga*
