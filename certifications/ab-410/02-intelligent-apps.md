# AB-410 · Domain 2 · Create Intelligent Applications (25–30 %)

---

## 2.1 Create model-driven apps

| Skill | Key facts |
|---|---|
| **Forms** | Main (data entry), quick create (fast creation from lookups/views), quick view (read-only related data), card (compact views); business rules on forms; form order and fallback form |
| **Views** | Public, personal, system (quick find, lookup, associated, advanced find); filters, sort, columns, column widths; editable grid control |
| **Generative pages** | Describe a page in natural language (and optionally attach images/sketches) → Copilot generates a **React-based page** bound to Dataverse data; iterate with prompts; add to the app navigation |
| **Compose an app** | App designer: add pages (tables, dashboards, custom/generative pages), configure the **navigation (site map)**, select forms and views per table, publish |
| **Access to forms and views** | Assign forms to **security roles**; views are available per app (select them in the app designer) |
| **Access to the app** | Share the app with **security roles** (model-driven apps are shared by role) and users/groups |
| **Charts and dashboards** | System charts (bar, column, line, pie, funnel, tag), drill-down; system dashboards (classic, interactive for streams/tiles), Power BI embedded dashboards |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    APP["Model-driven app"] --> NAV["Navigation<br/>areas · groups · subareas"]
    NAV --> T["Table pages<br/>views → forms"]
    NAV --> D["Dashboards"]
    NAV --> G["Generative pages"]:::accent
    APP --> SEC["Shared by<br/>security roles"]
```

---

## 2.2 Create canvas apps

| Skill | Key facts |
|---|---|
| **Create from data** | Start from Dataverse, SharePoint, Excel, SQL, or with **Copilot** (describe the app); three-screen template (browse, detail, edit) |
| **Accessibility, performance, responsiveness, usability** | AccessibleLabel, TabIndex, contrast, screen-reader support, App checker; delegation (avoid non-delegable queries over large data), `Concurrent()`, `App.Formulas` for lazy evaluation; responsive containers (horizontal/vertical), `Parent.Width`, `App.Width`; consistent navigation |
| **Automate processes from canvas apps** | Call cloud flows (Power Automate pane), `Patch()`, `SubmitForm()`, `Launch()`; use **Copilot in Power Apps** to add AI |
| **Reusable components** | **Named formulas** (`App.Formulas`: `TaxRate = 0.12;`), **user-defined functions** (`Discounted(Price: Number): Number = Price * 0.9;`), **components** and **component libraries** (custom properties, behaviour properties) |
| **Variables and collections** | Global (`Set`), context (`UpdateContext`, screen-scoped), collections (`ClearCollect`, `Collect`, `Remove`), `With()` for local values |
| **Error handling** | `IfError()`, `IsError()`, `Errors()` for data sources, `App.OnError` for global handling, `Notify()` for messages; enable formula-level error management |
| **Test, incl. Monitor** | **Monitor** (live traces of network calls, delegation warnings, formulas), Test Studio / Power Apps Test Engine, App checker |
| **Create a Copilot Studio agent from a canvas app** | Add an agent (Copilot) to the app / create an agent from the app's data and context so users chat within the app |

```powerfx
// App.Formulas: named formulas and a user-defined function
CurrentUserEmail = User().Email;
OpenInspections = Filter(Inspections, Status = 'Status (Inspections)'.Open);
SeverityColor(sev: Text): Color =
    Switch(sev, "Critical", Color.Red, "High", Color.Orange, Color.Gray);

// Save with error handling
IfError(
    Patch(Inspections, Defaults(Inspections), { Name: txtName.Text, Notes: txtNotes.Text }),
    Notify("Could not save: " & FirstError.Message, NotificationType.Error),
    Notify("Inspection saved", NotificationType.Success)
)
```

*Engineer Verduga*
