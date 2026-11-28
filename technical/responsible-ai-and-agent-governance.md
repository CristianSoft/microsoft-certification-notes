# Responsible AI and Agent Governance

## 1. Microsoft Responsible AI principles

| Principle | In practice |
|---|---|
| **Fairness** | No disadvantage to groups; exclude sensitive attributes; test by segment |
| **Reliability and safety** | Evaluations, fallbacks, deterministic tools for critical logic |
| **Privacy and security** | Permission-trimmed grounding, labels, DLP, least privilege |
| **Inclusiveness** | Accessibility, languages, plain language |
| **Transparency** | AI disclosure, citations, explanations |
| **Accountability** | Named owners, audit, human oversight |

## 2. The agent governance stack

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TB
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    subgraph BUILD["BUILD-TIME"]
        PP["Power Platform: environments ·<br/>DLP for agents · Managed Environments ·<br/>maker permissions"]
        FD["Foundry: RBAC · content filters ·<br/>evaluations · private networking"]
    end
    subgraph PUBLISH["PUBLISH-TIME"]
        REG["Agent registry / Agent 365:<br/>review · publish · block"]:::accent
    end
    subgraph RUN["RUN-TIME"]
        ID["Entra Agent ID · Conditional Access ·<br/>access packages · lifecycle"]
        PV["Purview: DLP for Copilot · labels ·<br/>DSPM for AI · audit"]
        DF["Defender: threat detection for AI"]
        MON["Agent 365 monitoring ·<br/>analytics · cost"]
    end
    BUILD --> PUBLISH --> RUN
```

## 3. AI threats and controls

| Threat | Control |
|---|---|
| Direct prompt injection / jailbreak | Prompt Shields, content moderation, robust instructions |
| Indirect prompt injection | Treat retrieved content as data; restrict tools; human approval |
| Oversharing | SAM reports, DSPM for AI, Restricted Content Discovery, labels |
| Data exfiltration through tools | DLP policies, connector restrictions, least privilege |
| Excessive agency | Scope limits, confirmations, approvals, kill switch |
| Hallucination | Grounding, citations, groundedness evaluation |
| Shadow AI / third-party AI | DSPM for AI discovery, third-party AI provider controls, policies |

*Engineer Verduga*
