# AB-400 · Domain 2 · Extend the User Experience (25–30 %)

---

## 2.1 Apply business logic in model-driven apps by using client scripting

### Build code that targets the Client API object model

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    EC["executionContext"] --> FC["formContext<br/>(getFormContext())"]:::accent
    FC --> D["data<br/>entity · attributes · process"]
    FC --> UI["ui<br/>controls · tabs · sections ·<br/>notifications"]
    XRM["Xrm (global)"] --> WA["Xrm.WebApi"]
    XRM --> NAV["Xrm.Navigation"]
    XRM --> UT["Xrm.Utility"]
    XRM --> APP["Xrm.App"]
```

Key objects: `formContext.data.entity`, `formContext.getAttribute("name")`, `formContext.getControl("name")`, `formContext.ui.tabs`, `Xrm.WebApi`, `Xrm.Navigation`, `Xrm.Utility`, `Xrm.App` (global notifications). **Always use `executionContext.getFormContext()`**; `Xrm.Page` is deprecated.

```typescript
// Show the credit section only for business accounts; warn when credit limit is exceeded.
export function onLoad(executionContext: Xrm.Events.EventContext): void {
  const form = executionContext.getFormContext() as Xrm.FormContext;
  const type = form.getAttribute<Xrm.Attributes.OptionSetAttribute>("customertypecode");
  type?.addOnChange(toggleCreditSection);
  toggleCreditSection(executionContext);
}

function toggleCreditSection(ctx: Xrm.Events.EventContext): void {
  const form = ctx.getFormContext() as Xrm.FormContext;
  const isBusiness = form.getAttribute("customertypecode")?.getValue() === 3;
  form.ui.tabs.get("tab_summary")?.sections.get("sec_credit")?.setVisible(isBusiness);
}
```

### Determine an event handler registration approach

| Approach | When |
|---|---|
| Form properties (designer): OnLoad, OnSave, OnChange, TabStateChange | Standard; registered in the solution |
| `addOnChange` / `addOnSave` / `addOnPostSave` in code | Dynamic handlers, conditional registration |
| Ribbon / command bar commands | Button actions |
| Grid events (editable grid OnRowSelect, OnChange) | Grid-level behaviour |

Remember to tick **"Pass execution context as first parameter"**. For async OnSave validation, use **async OnSave handlers** with `executionContext.getEventArgs().preventDefault()` when validation fails.

### Create client scripting that targets the Dataverse Web API

```typescript
// Retrieve open opportunities for the current account with Xrm.WebApi
const accountId = form.data.entity.getId().replace(/[{}]/g, "");
const result = await Xrm.WebApi.retrieveMultipleRecords(
  "opportunity",
  `?$select=name,estimatedvalue&$filter=_parentaccountid_value eq ${accountId} and statecode eq 0&$top=50`
);
```

`Xrm.WebApi` supports `createRecord`, `retrieveRecord`, `retrieveMultipleRecords`, `updateRecord`, `deleteRecord`, `execute` / `executeMultiple` (actions, functions, custom APIs), and `Xrm.WebApi.online`/`offline`.

### Configure commands and buttons by using Power Fx and JavaScript

**Modern commanding** (command designer): command bars for the main form, main grid, subgrid and associated view. Actions use **Power Fx** (e.g. `Patch(Accounts, Self.Selected.Item, {Status: 'Active'})`) or **JavaScript** (library + function + parameters such as `PrimaryControl`). Visibility uses Power Fx expressions (e.g. `Self.Selected.Item.'Credit Hold' = 'Credit Hold (Accounts)'.Yes`).

### Implement navigation, dialogs and notifications by using the Client API

| Need | API |
|---|---|
| Open a form/record | `Xrm.Navigation.openForm` / `navigateTo({pageType:"entityrecord"})` |
| Open a custom page as a dialog | `Xrm.Navigation.navigateTo({pageType:"custom", name:"..."}, {target:2})` |
| Alert / confirm dialogs | `Xrm.Navigation.openAlertDialog`, `openConfirmDialog`, `openErrorDialog` |
| Field notification | `control.setNotification(msg, id)` / `clearNotification` |
| Form notification | `formContext.ui.setFormNotification(msg, "WARNING", id)` |
| Global app notification | `Xrm.App.addGlobalNotification(...)` |
| Progress indicator | `Xrm.Utility.showProgressIndicator` / `closeProgressIndicator` |

---

## 2.2 Create PCF code components

### Demonstrate the use of the different lifecycle events

| Method | Called when | Do |
|---|---|---|
| `init(context, notifyOutputChanged, state, container)` | Component initialises | Create DOM elements, store `notifyOutputChanged`, read parameters |
| `updateView(context)` | Any property, dataset or container size changes | Re-render from `context.parameters` |
| `getOutputs()` | After `notifyOutputChanged()` is called | Return bound property values to the host |
| `destroy()` | Component removed | Clean up listeners and timers |

### Configure a code component manifest

`ControlManifest.Input.xml`: `<control namespace constructor version display-name-key control-type="standard|virtual">`, `<property>` (name, of-type, usage `bound|input|output`), `<data-set>`, `<type-group>`, `<resources>` (code, css, resx), `<feature-usage>` (`<uses-feature name="WebAPI" required="true"/>`, `Device.*`, `Utility`), and `<platform-library>` for React/Fluent (virtual controls). **Increment the version** to force updates.

### Implement component interfaces

Implement `ComponentFramework.StandardControl<IInputs, IOutputs>` (or `ReactControl` for virtual/React controls). `IInputs` and `IOutputs` are generated from the manifest (`ManifestTypes.d.ts`).

### Package, deploy and consume a component

```bash
pac pcf init --namespace Ctso --name CharCounter --template field --framework react --run-npm-install
npm run build
pac pcf push --publisher-prefix ctso          # dev: push to the environment
# or package in a solution:
pac solution init --publisher-name Contoso --publisher-prefix ctso
pac solution add-reference --path ../CharCounter
dotnet build -c Release
```

Consume it: add it to a field/view in the form designer (model-driven) or import it as a code component (canvas; enable code components in the environment).

### Configure and use Device, Utility and Web API features in component logic

`context.device` (captureImage, getBarcodeValue, getCurrentPosition, pickFile), `context.utils` (getEntityMetadata, lookupObjects, hasEntityPrivilege), `context.webAPI` (createRecord, retrieveMultipleRecords…), `context.navigation`, `context.formatting`, `context.resources`. Declare them in the manifest `<feature-usage>`.

---

## 2.3 Build Power Apps code apps

> **Code apps** let developers build apps with their preferred framework (e.g. React + Vite + TypeScript) and run them on Power Platform with Entra auth, connectors, DLP and Managed Environments.

| Skill | How |
|---|---|
| **Use Power Platform connections** | `pac code add-data-source -a <apiName> -c <connectionId>` generates typed services/models for the connector |
| **Use Dataverse tables** | Add Dataverse as a data source (`-a dataverse -t <table>`); generated services provide CRUD |
| **Table and metadata operations** | Generated service methods: create, get, getAll (with select/filter/orderBy/top), update, delete; retrieve table metadata |
| **Dataverse actions and functions** | Call bound/unbound actions, functions and custom APIs through the Dataverse data source |
| **Power Automate cloud flows** | Add a flow as a data source and invoke it with typed inputs/outputs |
| **Copilot Studio agents** | Add the agent as a data source / connection and call it from the app |
| **Environment variables** | Read environment variable values from the app (Dataverse environment variable tables / SDK) |

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app && npm install
pac code init --displayName "Field Inspections"
pac code add-data-source -a dataverse -t ctso_inspection
npm run build && pac code push
```

## 2.4 Deploy and manage Power Apps code apps

| Skill | Notes |
|---|---|
| **Content Security Policy (CSP)** | Configure CSP directives (environment-level settings for code apps) to allow required sources (e.g. `connect-src`, `img-src`) and block others |
| **Monitoring with Application Insights** | Add the App Insights JS SDK, initialise with a connection string (environment variable), track page views, events, exceptions, dependencies |
| **Package, deploy and share** | `pac code push` to an environment; add to a solution for ALM; share with users/groups like other apps |
| **Troubleshoot** | Power Apps **Monitor** (network calls, connector traces), browser DevTools (console, network, performance), source maps |
| **Optimise performance** | Code splitting, lazy loading, caching, `$select`/paging for data, avoid chatty connector calls, bundle size budgets |

*Engineer Verduga*
