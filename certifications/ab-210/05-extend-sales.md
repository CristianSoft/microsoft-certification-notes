# AB-210 · Domain 5 · Extend and Enhance Sales (15–20 %)

---

## 5.1 Configure supporting apps and services

### Deploy and configure the Sales mobile app

**Dynamics 365 Sales mobile** (iOS/Android): sign in with Entra ID, the app module "Sales Hub mobile" or a custom app, **offline profile** (tables, filters, sync intervals) with **mobile offline** enabled on tables, Copilot on mobile, and Intune/MAM policies for device security.

### Set up Teams calling

Make and receive **Teams calls inside Dynamics 365 Sales**: enable Teams dialer in Sales settings, assign the **Teams Phone** licence to sellers, configure the dialer for roles, enable **recording and transcription** (feeding conversation intelligence), and automatically log calls as phone call activities.

### Configure an SMS channel

Configure an SMS provider (e.g. Azure Communication Services or a supported provider), phone numbers, **SMS templates**, consent/opt-out handling, and use SMS steps in **sequences** and conversations from records.

---

## 5.2 Expand the sales footprint by using Microsoft Power Platform

### Create Power Automate flows

Examples: notify the manager in Teams when an opportunity > $100k is created; create a follow-up task when a quote is won; sync to an ERP when an order is submitted; approvals for discounts above the threshold. Use solution-aware flows, connection references and Dataverse triggers with filters.

### Embed Power Apps components and controls

Embed a **canvas app** in a model-driven form (canvas app control, receiving `ModelDrivenFormIntegration` data), use **custom pages**, **PCF controls** (e.g. rating, map), or **generative pages** to extend the seller experience.

### Embed Power BI reports

Options: **system dashboards with Power BI** (enable Power BI visualisation embedding in system settings), **personal dashboards** with Power BI tiles, **Power BI embedded on forms** (contextual filtering to the record via the form's Power BI control / report embedding), and Power BI in the Sales app navigation. Data comes through Dataverse (DirectQuery/import) or Fabric link.

*Engineer Verduga*
