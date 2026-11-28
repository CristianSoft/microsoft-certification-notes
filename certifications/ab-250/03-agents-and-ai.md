# AB-250 · Domain 3 · Configure Agents and AI Capabilities (10–15 %)

---

## 3.1 Configure agent assist capabilities

| Skill | Key facts |
|---|---|
| **Copilot summaries** | Conversation summary (on transfer/end) and case summary; configure the fields/sections included; auto-generate on transfer so the next representative has context |
| **Ask a question** | The representative asks Copilot; answers are grounded in configured knowledge sources, with citations |
| **Knowledge sources for Copilot** | Dynamics 365 knowledge articles, SharePoint, public websites, files and other sources added through Copilot Studio (the Copilot in Customer Service agent), with permission settings |
| **Extend Copilot with prompt plugins and tools** | Add custom **plugins/tools** (prompts, connectors, flows, APIs) via Copilot Studio so Copilot can, for example, look up orders or apply company-specific prompts |
| **Interpret the Copilot analytics report** | Usage (questions asked, summaries generated), adoption by representatives, ratings (thumbs up/down), impact metrics (handle time with vs. without Copilot) |
| **Create a smart assist bot** | A Copilot Studio agent/bot that suggests **knowledge articles, similar cases or next actions** in the productivity pane during conversations |

## 3.2 Configure voice agents

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
sequenceDiagram
    actor C as Caller
    participant V as Voice channel (ACS)
    participant A as Copilot Studio voice agent
    participant UR as Unified routing
    participant R as Representative
    C->>V: Calls support number
    V->>A: Start conversation (voice)
    A-->>C: Greeting + "say or press 1 for billing"
    C->>A: Speech / DTMF
    A->>A: Recognise intent (generative or classic NLU)
    alt resolved
        A-->>C: Answer, end call
    else needs human
        A->>UR: Transfer with context variables (+ SIP headers if external)
        UR->>R: Route by skills / intent
    end
```

| Skill | Key facts |
|---|---|
| **IVR with voice agents (generative or classic orchestration)** | Copilot Studio agent attached to the voice workstream; **generative orchestration** for natural conversations vs. **classic** topics for deterministic menus |
| **Manage variables in Copilot Studio** | Global/topic variables; **context variables from Contact Center** (e.g. customer phone number, language) read by the agent; output variables passed back on transfer |
| **Secure the voice channel** | Caller authentication (ANI match, PIN/OTP via DTMF), data masking, consent messages, restricted transfers |
| **Compliant call recording in Copilot Studio** | Pause/resume recording around sensitive steps (e.g. payments) and play consent prompts |
| **SIP header transfers** | Pass data in SIP headers (UUI) when transferring to/from external telephony or IVR |
| **Real-time Speech agent** | A low-latency speech-to-speech agent (real-time voice model) for natural, interruptible conversations |
| **DTMF, NLU and speech-based IVR** | DTMF menus (keypad), NLU (intent recognition), speech recognition settings (silence detection, barge-in, speech/DTMF timeouts), speech phrases for recognition accuracy |
| **Voice triggers** | Copilot Studio voice-specific triggers/events (e.g. on silence, on DTMF input, conversation start) |
| **Best practices** | Short responses, confirm critical data, offer DTMF fallback, limit retries, quick escalation, SSML for pronunciation, test with real accents/noise |
| **Multilingual voice agents** | Enable secondary languages, language detection or menu selection, localised prompts and voices |

*Engineer Verduga*
