# AB-100 · Domain 3 · Deploy AI-Powered Business Solutions (20–25 %)

---

## 3.1 Analyze, monitor and tune AI-powered business solutions

### Recommend the process and tools required for monitoring agents

| Layer | Tool | What you see |
|---|---|---|
| Copilot Studio | **Analytics** (sessions, engagement, resolution, escalation, abandonment, CSAT, topic and knowledge usage, generative answer quality) | Agent effectiveness |
| Copilot Studio → Azure | **Application Insights** export | Custom telemetry, errors, latency |
| Conversation records | **Transcripts in Dataverse** (ConversationTranscript table) | Detailed review |
| Foundry | **Tracing, monitoring, evaluations** (Azure Monitor / App Insights) | Model latency, tokens, safety, quality |
| Microsoft 365 | **Copilot Analytics / Copilot dashboard**, usage reports, Agent 365 | Adoption, usage, agent activity |
| Power Platform | **Admin center analytics**, Managed Environments insights | Capacity, usage, governance |

**Process:** define KPIs per agent → instrument → dashboard → weekly review → tuning backlog → re-evaluate.

### Analyze backlog and user feedback of AI and agent usage

Sources: thumbs up/down and comments, CSAT, escalation reasons, unanswered questions, support tickets. **Classify** feedback (knowledge gap, wrong tool, bad instruction, UX issue, out of scope) → **prioritise** by frequency × impact → **fix** → **verify** with the test set.

### Apply AI-based tools to analyze and identify issues and perform tuning

- Copilot Studio **topic/knowledge suggestions** and analytics themes (clustering unrecognised utterances).
- **LLM-as-judge evaluations** in Foundry (groundedness, relevance, coherence, fluency, similarity) and Copilot Studio agent evaluation.
- Copilot-assisted **transcript analysis** to find patterns in failed conversations.

### Monitor agent performance and metrics

| Metric | Meaning |
|---|---|
| Resolution rate | % of sessions resolved without escalation |
| Escalation rate | % of sessions handed to a human |
| Abandonment rate | % of sessions the user leaves unresolved |
| CSAT | User satisfaction |
| Latency | Time per response / per tool call |
| Cost | Credits/tokens per session, per resolved session |
| Tool success rate | % of tool calls that succeed |
| Groundedness | % of answers supported by sources |

### Interpret telemetry data for performance and model tuning

High latency → check tool calls and reasoning-model use. Low groundedness → retrieval quality (chunking, sources). High escalation on one topic → missing knowledge or tool. Rising cost → long contexts, wrong model, so consider a model router or smaller model. Errors after a model update → regression, so pin the model version and re-evaluate.

---

## 3.2 Manage the testing of AI-powered business solutions

### Recommend the process and metrics to test agents

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    A["Test set design<br/>happy · edge · out-of-scope ·<br/>safety · permissions"] --> B["Evaluation method<br/>exact · semantic ·<br/>LLM-judge · tool-call"]
    B --> C["Run in TEST<br/>after every change"]:::accent
    C --> D["Thresholds<br/>gate release"]
    D --> E["Production monitoring<br/>+ sampling"]
    E --> A
```

### Create validation criteria of custom AI models

Define **metrics per task** (precision/recall/F1 for classification, exact match/field accuracy for extraction, groundedness and relevance for generation), a **hold-out dataset** representative of production, **fairness checks** across segments, **latency and cost** budgets, and **acceptance thresholds** agreed with the business.

### Validate effective Copilot prompt best practices

Good prompts state the **goal, context, source and expectations** (Microsoft's guidance for Copilot prompts). Validate with the prompt library's test cases: consistent output, correct format, grounded content, no sensitive leakage.

### Design end-to-end test scenarios of AI solutions that use multiple Dynamics 365 apps

Example: lead captured (Sales) → qualified by agent → opportunity → order (dual-write to F&O) → invoice → service case → collections agent. Test **data flow, agent hand-offs, security per persona, and AI outputs** at each step, with synthetic but realistic data.

### Build the strategy for creating test cases by using Copilot

Use Copilot to **generate test cases** from requirements and user stories (variations, edge cases, adversarial prompts), to **generate synthetic data**, and to draft test scripts. Humans review, curate and own the final test set.

---

## 3.3 Design the ALM process for AI-powered business solutions

| Component | ALM approach |
|---|---|
| **Data used in AI models and agents** | Versioned datasets, data lineage, knowledge source ownership, environment-specific sources (env variables), refresh pipelines for indexes |
| **Copilot Studio agents, connectors, actions** | Solutions (unmanaged in DEV, managed downstream), environment variables, connection references, pipelines, publish after import, evaluation gates |
| **Foundry Agent Service** | Agent definitions as code (SDK/YAML), Git + CI/CD (GitHub Actions / Azure DevOps), IaC for Foundry resources (Bicep/Terraform), evaluations in the pipeline, model version pinning |
| **Custom AI models** | Model registry, versioning, training pipelines, evaluation gates, staged rollout, rollback |
| **AI in D365 finance and supply chain** | Feature management state per environment, Copilot Studio extensions in solutions, X++ AI plugins in deployable packages, configuration via data packages |
| **AI in D365 CX and service** | Copilot feature settings (per environment), Copilot Studio extensions in solutions, knowledge sources configuration, agent configuration documented and scripted |

---

## 3.4 Design responsible AI, security, governance, risk management and compliance

### Design security for agents

- **Authentication**: Entra ID for internal users; secure auth for external users; no unauthenticated access to internal data.
- **Agent identity**: Microsoft Entra Agent ID for autonomous agents; least-privilege permissions.
- **Tools**: connection references with least-privilege service accounts or user-delegated auth.
- **Network**: private endpoints for Foundry/AI Search; VNet support for Power Platform.
- **DLP**: agent data policies (knowledge sources, channels, HTTP, connectors).

### Design governance for agents

Environment strategy, maker permissions, agent inventory/registry (Agent 365), approval workflows for publishing, ownership, lifecycle (retire unused agents), cost controls.

### Design model security

Private networking, managed identity access to model endpoints, key management (no keys in code), content filters, abuse monitoring, model version control, protection against model extraction (rate limits, APIM).

### Analyze solution and AI vulnerabilities and mitigations, including prompt manipulation

| Vulnerability | Mitigation |
|---|---|
| Direct prompt injection (jailbreak) | Prompt Shields, robust instructions, content moderation |
| Indirect prompt injection (malicious content in documents/emails) | Treat retrieved content as data; Prompt Shields for documents; restrict tools; human approval for actions |
| Data exfiltration through tools | DLP, restricted connectors, least privilege |
| Oversharing | Permission remediation, sensitivity labels, Restricted Content Discovery |
| Hallucination | Grounding, citations, groundedness detection, "I don't know" behaviour |
| Excessive agency | Scope limits, confirmations, approvals, kill switch |

### Review solution for adherence to responsible AI principles

Fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability. Run a **Responsible AI impact assessment** for medium/high-risk use cases; document intended use, limitations and human oversight.

### Validate data residency and movement compliance

Check the **environment/tenant geography**, where models run (Copilot features may process data across geographies unless restricted, via the PPAC setting for **data movement across geographies**), Foundry deployment type (global vs. data zone vs. regional), and logging/storage locations. Document these in the solution's compliance record.

### Design access controls on grounding data and model tuning

Security trimming in retrieval (user permissions), separate indexes per sensitivity, RBAC on training data and fine-tuning jobs, approval for datasets used in tuning.

### Design audit trails for changes to models and data

Purview audit for Copilot and agent interactions, Dataverse auditing for record changes (including by agents), Git history plus pipeline logs for agent/model changes, the model registry for versions, and the change approval records.

*Engineer Verduga*
