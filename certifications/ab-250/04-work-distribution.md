# AB-250 · Domain 4 · Configure Work Distribution (10–15 %)

---

## 4.1 Configure queues

| Skill | Key facts |
|---|---|
| **Create and manage queues** | Queue type (messaging, voice, records), members (representatives/teams), operating hours, assignment method, overflow |
| **Queue prioritization** | Priority among queues (assignment prefers higher-priority queues) and among work items within a queue (based on priority/age via rules) |
| **Overflow and fallback** | **Overflow** conditions (work items exceed a threshold, wait time exceeds a threshold, outside operating hours) → actions: **transfer to another queue**, **voicemail**, **callback**, **end call**, **assign to agent/external number**; the **fallback queue** receives work when no route matches |
| **Work assignment methods** | **Highest capacity**, **advanced round robin**, **least active**, **custom assignment** (prioritization rules + assignment criteria such as skills, presence, capacity, preferred representative) |
| **Operating hours** | Weekly schedules, holidays, time zones; linked to queues and workstreams; behaviour outside hours (overflow) |

## 4.2 Configure basic and unified routing

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    W["Incoming work item"] --> C["CLASSIFICATION<br/>rulesets: set skills,<br/>priority, language, intent<br/>(rules · ML · AI)"]:::accent
    C --> R["ROUTE TO QUEUES<br/>ruleset: conditions →<br/>queue"]
    R --> A["ASSIGNMENT<br/>within queue: method +<br/>capacity + presence + skills"]:::accent
    A --> REP["Representative"]
    R -->|no match| FB["Fallback queue"]
```

| Skill | Key facts |
|---|---|
| **Workstreams, context variables, agents** | Workstream = channel + routing settings + **Copilot Studio agent** attachment; context variables defined on the workstream feed rules |
| **Work classification rules** | **Rulesets** (logical rules, ML models, or AI-based classification) that set attributes: skills, priority, severity, language |
| **Engagement agent** | The AI agent that first engages customers on the workstream (self-service front door) before routing |
| **Skills-based routing** | Skills with **rating models** (proficiency levels); match by **exact match** or **closest match**; skills attached by classification |
| **AI-enabled skills-based routing** | Skills inferred automatically from the conversation/case content by AI (intelligent skill finder), instead of only manual rules |
| **Intent-based routing** | The **Customer Intent agent** / intent detection determines the customer's intent from the conversation, and routing uses it to choose the queue/skills |
| **Preferred representative routing** | Route to the customer's preferred representative(s) (from customer records), with a fallback when unavailable |
| **Routing for records** | Cases, emails, custom table records routed via **record workstreams** and intake rules |
| **Basic routing rule sets** | Simpler routing (legacy basic routing) for records to queues |
| **Diagnose with conversation diagnostics** | **Routing diagnostics** show each stage (classification, route-to-queue, assignment) for a work item, so you can see why it went where it did |

> **Exam tip:** a work item went to the fallback queue → check the **route-to-queue rules** in routing diagnostics. Representatives with capacity are not getting work → check **presence, capacity profile, skills match and queue membership**.

*Engineer Verduga*
