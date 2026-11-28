# AB-210 · Domain 1 · Configure Dynamics 365 Sales Core Features for AI (15–20 %)

---

## 1.1 Configure Sales

### Evaluate prerequisites for deploying Sales

Licences (Sales Professional / Enterprise / Premium; Microsoft Relationship Sales), a **Dataverse environment** with the Sales app installed (PPAC → environment → Dynamics 365 apps), the appropriate region, admin roles (System Administrator / Dynamics 365 admin), **Exchange Online** for server-side sync, **Copilot** enablement (feature settings, data movement across geographies if required), and Teams/SharePoint for collaboration.

### Configure mailboxes

**Server-side synchronization** (Exchange Online): email server profile → mailbox records → **approve email** (requires Exchange admin / the "approve mailboxes" privilege) → **test and enable**. Synchronisation choices: incoming email, outgoing email, appointments/contacts/tasks. Use the **Dynamics 365 App for Outlook** for tracking and Copilot email features.

### Set up and configure business process flows

The standard **Lead to Opportunity Sales Process** (Qualify → Develop → Propose → Close). Customise stages, steps, required fields, branching and action steps; assign to roles; use the BPF for guided selling and stage-based reporting.

### Configure the timeline

Configure which **activities, notes and posts** display; filters; record types; **rollup**-style views (related records); enable **Copilot summaries** and "what's new" in the timeline; configure in the form designer (timeline component properties).

### Evaluate options for importing and exporting data

| Option | Use |
|---|---|
| **Import from Excel/CSV** (data import wizard, with templates and mapping) | Ad-hoc business user imports |
| **Dataflows** (Power Query) | Recurring transformations from many sources |
| **Configuration Migration tool** | Reference/configuration data between environments |
| **Export to Excel / Excel templates / Excel Online** | Analysis and bulk edits |
| **Duplicate detection rules** | Prevent duplicates on import |
| **Copilot import / Dataverse connectors** | Assisted mapping |

### Examine the Sales security model

Business units, **security roles** (Salesperson, Sales Manager, Sales Team Member…), teams (owner, access, Entra group), **hierarchy security** (manager or position hierarchy), **field security**, and sharing. Sales agents and Copilot respect the user's access.

### Configure Microsoft 365 functionality: Teams, SharePoint, OneNote, Outlook and OneDrive

| Integration | Configuration |
|---|---|
| **Teams** | Basic collaboration (connect records to channels) and enhanced (private chats, linked chats, meeting integration); the Dynamics 365 app in Teams |
| **SharePoint** | Server-based document management integration, document locations per record |
| **OneNote** | OneNote integration per entity (requires SharePoint) |
| **Outlook** | Dynamics 365 App for Outlook; Copilot for Sales in Outlook |
| **OneDrive** | Personal document storage linked to Dynamics 365 |

---

## 1.2 Create and manage the product catalog

### Configure products and product families

**Product families** (hierarchy, with shared **properties** inherited by products), **products** (unit group, default unit, decimals), **bundles** and **kits**, **related products** (cross-sell, up-sell, accessory, substitute), **publish** products (draft → active), product properties (attributes) and their overrides.

### Create and manage price lists, including currencies

**Unit groups** (base unit, conversions), **price lists** (per currency) with **price list items** (pricing method: currency amount, % of list, % markup over current cost, % margin over standard cost…), **discount lists** (percentage/amount, quantity bands), **currencies** (base currency, exchange rates, transaction currency per record), and default price lists per territory/account. Enable **system-calculated pricing** or a custom pricing plug-in.

*Engineer Verduga*
