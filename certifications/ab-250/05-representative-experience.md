# AB-250 · Domain 5 · Configure the Representative Experience (15–20 %)

---

## 5.1 Configure experience profiles

| Skill | Key facts |
|---|---|
| **Create experience profiles** | Bundle the representative experience: session templates, notification templates, productivity pane, Copilot features, channels; assigned to **users** (one profile per user) |
| **Application tab templates** | Define tabs opened in a session (entity record, dashboard, search, third-party website, web resource, Power BI), with parameters (slugs) |
| **Agent inbox, incl. custom views** | A unified inbox for async work (cases, emails, conversations); configure views/filters per profile |
| **Session templates** | Per channel/work item type: the anchor tab, additional tabs, session title (slugs like `{customerName}`), communication panel mode |
| **Notification templates** | The incoming-work notification: title, fields shown, timeout, accept/reject buttons, auto-accept |

## 5.2 Configure productivity tools

| Skill | Key facts |
|---|---|
| **Custom productivity panels** | The right-side **productivity pane**: Copilot, smart assist, knowledge search, agent scripts, plus custom panels (pages/web resources/PCF) |
| **Scripts, incl. slugs** | **Agent scripts** guide representatives step by step: text instructions, **macros**, and Copilot Studio steps; slugs insert context (e.g. `{customer.name}`); select scripts by rule |
| **Macros** | Automate repetitive actions (open forms, create records, send templates, search knowledge) as a sequence of actions run with one click or from scripts |
| **Teams collaboration** | Swarming: chat with experts/teams from the record, linked Teams chats, presence |
| **Extend with the app profile manager JavaScript API** | Programmatically control panes and tabs (e.g. open a custom panel based on the session) |
| **Extend with the Omnichannel JavaScript API** | Client-side API (`Microsoft.Omnichannel`) to get conversation context, set presence, link records, listen to events (new message, conversation end) |

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    EP["Experience profile"]:::accent --> ST["Session templates"]
    EP --> NT["Notification templates"]
    EP --> PP["Productivity pane<br/>Copilot · smart assist ·<br/>knowledge · scripts"]
    ST --> AT["Application tab templates"]
    PP --> SC["Agent scripts → macros"]
```

## 5.3 Create and administer knowledge management

| Skill | Key facts |
|---|---|
| **Internal knowledge search** | Knowledge article table, Dataverse search, filters (language, product), knowledge search control on forms, suggestions as the representative types |
| **External knowledge sources** | **Integrated search providers** (e.g. SharePoint, other sites/indexes) so representatives search external content alongside articles |
| **Tables for knowledge management** | Enable knowledge management for tables (e.g. cases) so articles can be linked and searched in context |
| **Customer Knowledge Management agent** | An AI agent that **creates and updates knowledge articles** from resolved cases/conversations and existing content, with review and approval |
| **Knowledge in portals** | Publish articles to **Power Pages** for customer self-service, with categories and ratings |

*Engineer Verduga*
