# AB-250 · Domain 2 · Implement Channels (30–35 %)

> The heaviest domain. Learn the configuration objects and where each setting lives.

---

## 2.1 Configure chat and digital channels

| Skill | Key facts |
|---|---|
| **Chat channel** | Create a **messaging workstream** (type: messaging, channel: chat) → **chat channel** settings (widget appearance, language, operating hours, survey, file attachments, typing indicators, email transcripts) |
| **Record-based channel** | **Record routing** for cases, emails, custom records: a record workstream + intake rules, routed through unified routing to queues |
| **Digital channels** | SMS (Azure Communication Services/providers), **WhatsApp** (via ACS/Meta), Facebook, Microsoft Teams, Apple Messages for Business, LINE, WeChat, custom; each has a channel account + channel instance in the workstream |
| **Configure and embed a chat widget** | Copy the **widget code snippet** to the website (or Power Pages); configure the theme, position, greeting, proactive behaviour; authenticated vs. anonymous |
| **Proactive chat** | Invite visitors to chat based on rules (time on page, URL, custom events) via the Live Chat SDK or Customer Insights – Journeys triggers |
| **Pre-chat surveys** | Collect name, email, issue type before the conversation; answers become **context variables** for routing |
| **Quick replies** | Predefined messages representatives insert (with slugs for personalisation), managed per language/category |
| **Extend chat with the Live Chat SDK** | JavaScript SDK (`Microsoft.Omnichannel.LiveChatWidget.SDK`) to start/end chat, set context, get transcripts, build custom widgets |
| **Authentication for chat** | **Chat authentication settings**: a public key URL and a JavaScript client function that returns a **signed JWT** for the logged-in user, so customers are identified and verified |
| **Chat in native mobile apps** | **Messaging SDK** (iOS/Android) for in-app chat |
| **Custom messaging channel via APIs** | Messaging APIs / Bot Framework Direct Line-based custom channel to connect proprietary messaging platforms |
| **Real-time translation** | Translate conversations between customer and representative languages in real time (enable per workstream) |
| **Customer settings** | Location detection, self-service settings (capture visited pages, actions before chat), customer data shown to representatives |

---

## 2.2 Provision and manage the voice channel

| Skill | Key facts |
|---|---|
| **Configure the voice channel** | Built on **Azure Communication Services** (Microsoft-managed or your ACS resource); a voice workstream with phone numbers, operating hours, behaviours |
| **Integrate a non-Microsoft IVR** | Bring your own IVR/carrier: **direct routing / SIP**, or IVR handoff with context (SIP headers / call metadata) into Contact Center voice |
| **Manage phone numbers** | Acquire numbers (toll-free/geographic) through ACS or bring your own carrier; assign them to workstreams; inbound/outbound calling capabilities, SMS-enabled numbers |
| **Inbound/outbound calling profiles** | Outbound profiles define the caller ID number, queue/recording settings for outbound calls; inbound profiles per number/workstream |
| **Recording, transcription, real-time translation** | Enable call recording and transcription (consent message, storage/retention), real-time transcription for Copilot, live translation |
| **Agent feedback** | Configure post-call surveys / feedback (e.g. through a Copilot Studio feedback agent) |
| **Manage voice calls via the CCaaS SDK/API** | Programmatic call control (e.g. start/transfer/hold) and integrations for third-party CCaaS or custom telephony |

---

## 2.3 Configure channel features

| Skill | Key facts |
|---|---|
| **Context variables** | Key-value data on the workstream (from pre-chat, agent, SDK, IVR) used in **classification and routing rules** and shown to representatives |
| **Automatic customer identification** | Match customers by phone number, email, authenticated ID, or pre-chat values; auto-link the conversation to contact/account/case |
| **Close conversations automatically** | Auto-close after customer inactivity / wrap-up time settings per workstream |
| **Consult and transfer** | Consult another representative or supervisor; **transfer** to a queue or person; blind vs. consult transfer for voice; context travels with the conversation |
| **Sensitive data masking** | Regex-based **data masking rules** (credit card, SSN, custom) applied to customer and representative messages |
| **Custom presences** | Add presence statuses (e.g. "Training", "Wrap-up") mapped to base statuses (Available, Busy, Busy-DND, Away, Offline) |
| **Messages: templates, formatting, automated, outbound** | **Message templates** (per channel, language), rich formatting, **automated messages** (system notifications like "agent joined"), **outbound messages** (notifications via SMS/WhatsApp triggered by flows) |
| **Active conversation settings** | Fields and forms shown on the active conversation form; customer summary |
| **Timeline** | Show conversations, activities and cases on the customer/case timeline |
| **Custom connectors with the timeline control** | Surface external activity data in the timeline via a custom connector / timeline data source |
| **Channel integration framework (CIF)** | Embed third-party communication widgets (softphones) in the workspace; CIF v2 for multi-session |
| **Manage conversations** | Conversation states (open, active, waiting, wrap-up, closed), ownership, transcripts |
| **Feedback with Copilot Studio** | A Copilot Studio agent collects post-conversation feedback/CSAT |
| **File attachments** | Allow customer/representative attachments per channel, file type/size limits |

### Proactive outbound engagement

| Skill | Key facts |
|---|---|
| **Manage proactive outbound engagement** | Outbound campaigns that reach customers by voice/SMS (e.g. payment reminders, appointment confirmations), often with an AI agent |
| **Campaigns: workstreams and triggers** | Campaign configuration bound to an outbound workstream; triggered by **Customer Insights – Journeys**, Power Automate or lists |
| **Dialing methods** | **Preview** (representative reviews before dialling), **progressive** (dial when the representative becomes available), **predictive** (dial ahead based on statistics), agent-led (AI) outbound |
| **Proactive outbound dashboard** | Campaign KPIs: contacts attempted, connected, abandoned, outcomes |

### Workforce management (WFM)

| Skill | Key facts |
|---|---|
| **Configure WFM** | Native WFM in Contact Center: forecasting, scheduling, adherence, skills alignment |
| **Shift management and scheduling** | Shift plans, activities (breaks, training), schedule publishing, shift swaps/requests, adherence monitoring |
| **Forecasting** | Volume and handle-time forecasting per queue/channel from historical data; required staffing |
| **Integrate third-party WFM** | Export historical data/real-time adherence to external WFM (e.g. Verint, NICE) via APIs/connectors |

### Design the Contact Center setup

- **Voice best practices**: number strategy, ACS region close to users, recording consent, fallback queues, operating hours and holidays, overflow to callback/voicemail, latency testing.
- **AI best practices**: start with high-volume, low-complexity intents; design graceful escalation; monitor containment and CSAT; ground answers in curated knowledge.
- **Total cost of ownership**: licences (Contact Center/Customer Service), ACS telephony and number costs, Copilot Credits for agents, storage (recordings, transcripts), implementation and run costs vs. savings (containment, AHT reduction).

*Engineer Verduga*
