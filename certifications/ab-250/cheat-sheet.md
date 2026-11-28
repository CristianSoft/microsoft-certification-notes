# AB-250 · Cheat Sheet

| Scenario | Answer |
|---|---|
| Identify logged-in website customers in chat | **Chat authentication** (signed JWT + public key URL) |
| Data from the pre-chat form used in routing | **Context variables** |
| Hide card numbers in chat | **Sensitive data masking** rules |
| Representative max 3 chats or 1 call | **Capacity profile** |
| Route to the best-skilled person | **Skills-based routing** (exact/closest match) |
| Infer skills automatically | **AI-enabled skills-based routing** |
| Route by what the customer wants | **Intent-based routing** (Customer Intent agent) |
| Route to the account's usual representative | **Preferred representative routing** |
| Too many waiting → send to another queue/callback | **Overflow** |
| Nothing matched | **Fallback queue** |
| Why did the item go there? | **Routing diagnostics** |
| What representatives see per session | **Session templates** + application tab templates |
| One-click repeated actions | **Macros** (used in **agent scripts**) |
| Auto-build articles from resolved cases | **Customer Knowledge Management agent** |
| Score every conversation for quality | **Quality Evaluation agent** |
| Third-party telephony with Copilot | **Copilot for third-party CCaaS** |
| Contact Center inside another CRM | **Embedded mode** |
| Pass data to an external IVR on transfer | **SIP headers** |
| Keypad menu | **DTMF** |
| Natural low-latency voice | **Real-time Speech agent** |
| Dialing ahead using statistics | **Predictive** dialing (vs. preview/progressive) |
| Staffing forecasts and schedules | **WFM** (forecasting, shifts) |
| Supervisor listens without the customer knowing | **Monitor** (whisper = speak to the representative only) |
| Move routing config between environments | Solution **+ configuration data** migration |

*Engineer Verduga*
