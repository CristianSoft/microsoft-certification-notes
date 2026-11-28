# Copilot Studio Architecture

## 1. Building blocks

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart TB
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    CH["Channels<br/>Teams · M365 Copilot · web ·<br/>voice · D365 · WhatsApp · custom"] --> AG
    AG["AGENT<br/>instructions · model ·<br/>orchestration mode · memory"]:::accent
    AG --> TOP["Topics<br/>system + custom"]
    AG --> KN["Knowledge<br/>SharePoint · Dataverse · web ·<br/>files · connectors · Foundry IQ"]
    AG --> TL["Tools<br/>connectors · workflows · prompts ·<br/>REST · MCP · computer use"]
    AG --> SK["Skills"]
    AG --> AGS["Agents<br/>child · connected · Foundry · A2A"]
    AG --> TRG["Triggers<br/>(autonomous events)"]
    ENV["Environment (Dataverse)<br/>solution · security · DLP · ALM"] -.-> AG
```

| Component | Purpose |
|---|---|
| **Instructions** | Role, boundaries, tone, how to use tools/knowledge |
| **Model** | The primary model (Microsoft-hosted or a Foundry model) |
| **Orchestration** | Generative (AI picks the components) or classic (trigger phrases) |
| **Topics** | Authored conversation logic (Power Fx, variables, adaptive cards, conditions) |
| **Knowledge** | Grounding sources for generative answers |
| **Tools** | Actions the agent can take |
| **Skills** | Reusable task expertise (instructions + references) |
| **Agents** | Delegation to other agents |
| **Triggers** | Event-based activation for autonomous agents |
| **Memory** | User-specific context across sessions |
| **Variables** | Topic, global, system, environment variables |

## 2. Generative orchestration loop

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
sequenceDiagram
    participant U as User
    participant O as Orchestrator (LLM)
    participant C as Components (topics/tools/knowledge/agents)
    U->>O: message
    O->>O: plan: which components, in which order, with which inputs
    loop until the plan is complete
        O->>C: invoke (inputs filled from context or by asking the user)
        C-->>O: outputs
    end
    O-->>U: composed response (+ citations)
```

**Implication:** names and descriptions of topics, tools, inputs and agents **are the routing logic**. Write them like API documentation.

## 3. Authentication options

| Option | Use |
|---|---|
| No authentication | Public information only |
| Authenticate with Microsoft | Teams / M365 / Power Apps SSO for employees |
| Authenticate manually (OAuth 2.0) | Websites and custom channels with Entra ID, Entra External ID or other IdPs |

## 4. Licensing and billing basics

Agent usage is metered in **Copilot Credits** (messages, generative answers, tool actions, autonomous triggers, with different rates). Microsoft 365 Copilot licensed users chatting with agents in M365 surfaces may be covered for many scenarios; others are billed by capacity packs or pay-as-you-go. Always check the current licensing guide.

*Engineer Verduga*
