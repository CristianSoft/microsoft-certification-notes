# AB-410 · Domain 3 · Build Business Application Logic and Automation (40–45 %)

> The heaviest domain: cloud flows, AI Hub prompts and models, and Dataverse business logic.

---

## 3.1 Create cloud flows

### Recommend cloud flow triggers

| Trigger type | Example | Use |
|---|---|---|
| **Automated** (event) | *When a row is added, modified or deleted* (Dataverse), *When an email arrives*, *When a file is created* | React to events |
| **Instant** (manual) | *When Power Apps calls a flow (V2)*, *For a selected row*, button, *When an agent calls the flow* | User- or app-initiated |
| **Scheduled** | Recurrence | Periodic jobs |

Dataverse trigger options: **change type**, **table**, **scope** (user, BU, parent:child BU, organisation), **select columns** (filtering columns), **filter rows** (OData), **run as** (triggering user, row owner, flow owner).

### Evaluate and recommend connectors

Standard vs. **premium** (licensing), **custom** connectors, connector throttling, DLP classification (Business / Non-business / Blocked), and on-premises data gateway needs.

### Manage approvals by using cloud flows

**Approvals** connector: *Start and wait for an approval* types: **Approve/Reject – First to respond**, **Approve/Reject – Everyone must approve**, **Custom responses** (wait for one or all), **sequential approvals** (chain actions). Approvals appear in Teams, Outlook (actionable messages) and the Power Automate approvals centre. Reassignment and timeouts are configurable.

### Configure cloud flow actions

Dataverse actions (list rows with OData filter/expand/FetchXML, get, add, update, relate, perform bound/unbound action), Office 365, SharePoint, Teams, HTTP (premium), Compose, Select, Filter array, Parse JSON, variables.

### Implement flow control with conditions and loops

**Condition**, **Switch**, **Apply to each** (with concurrency control), **Do until** (with limits), **Scope**, parallel branches, **Terminate**.

### Test and troubleshoot cloud flows

Flow checker, **Test** (manual or with previous trigger data), **run history** (inputs and outputs per action), *Configure run after* for error paths, the **Copilot** assistant to explain or fix flows, and analytics.

---

## 3.2 Create prompts and models in AI Hub

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    P["Prompt (AI Hub)<br/>instructions + inputs +<br/>knowledge + model + output"]:::accent
    P --> APPS["Canvas apps<br/>(Power Fx)"]
    P --> FLOWS["Cloud flows<br/>(Run a prompt)"]
    P --> AG["Copilot Studio<br/>(prompt tool)"]
    P --> COL["Dataverse<br/>prompt columns"]
```

| Skill | Key facts |
|---|---|
| **Build prompts from templates or from blank** | AI Hub → Prompts: start from a **template** (summarise, classify, extract, respond to complaint…) or a blank prompt; write the instructions |
| **Consume a prompt in apps** | Add the prompt as a data source / AI model in a canvas app and call it with Power Fx, e.g. `'Summarize Inspection'.Predict(txtNotes.Text).Text` (newer runtime: call the prompt function and read `.Text` or the JSON output) |
| **Consume a prompt in cloud flows** | The *Run a prompt* action (AI Builder/AI Hub) with dynamic inputs; use the text/JSON output in later steps |
| **Add knowledge to a prompt** | Ground the prompt in **Dataverse data** (select tables/columns and filters) or **uploaded files/documents** so responses use business data |
| **Customize prompt settings, including models** | Choose the **model** (e.g. GPT-family default, reasoning models), temperature/creativity, **output format** (text or **JSON** with a schema), and record retrieval limits |
| **Add inputs to a prompt** | Typed input variables (text, image, document) inserted into the instructions; sample values for testing |
| **Consume an AI model in apps** | Prebuilt/custom AI Builder models (business card reader, receipt processing, text recognition, object detection, category classification, entity extraction) via controls or Power Fx functions |
| **Consume an AI model in cloud flows** | *Extract information from documents/invoices/receipts*, *Predict*, *Classify text*, *Analyze sentiment*, etc. |

> **Exam tip:** "a reusable natural-language instruction with variables, used in apps, flows and agents" → an **AI Hub prompt**. "Structured fields from invoices at scale" → the **document processing** (invoice) model.

---

## 3.3 Implement business and process logic

| Skill | Key facts |
|---|---|
| **Business rules** | No-code logic: set field values, set required/recommended, show/hide, enable/lock, show error messages, set defaults; **scope**: a specific form, all forms, or **Entity** (server-side, also applies to imports/API for set value/validation) |
| **Business process flows (BPF)** | Guided stages and steps across tables (up to 5 tables), branching conditions, required steps, stage-gating, **action steps** (run a flow), BPF table for reporting, security by role |
| **Calculated columns** | Server-calculated on retrieve from the same or parent row (legacy; prefer formula columns) |
| **Rollup columns** | Aggregations (count, sum, min, max, avg) over related rows; recalculated **asynchronously** (system job, hourly by default) or on demand |
| **Formula columns** | **Power Fx** expressions calculated in real time on retrieve; support logical, text, date and math functions; read-only |
| **Evaluate use cases for business logic** | See the decision table below |

| Requirement | Best fit |
|---|---|
| Show a field only when Type = Business, no code | Business rule (form scope) |
| Validation must also apply to imports | Business rule with **Entity** scope (or a plug-in, developer) |
| Total of child order lines | Rollup column (or formula column if supported) |
| Full name = First + Last, always up to date | Formula column |
| Guide users through qualification steps | Business process flow |
| Notify a manager when a high-value order is created | Cloud flow (automated trigger) |
| AI summary of notes stored on each row | Prompt column |

*Engineer Verduga*
