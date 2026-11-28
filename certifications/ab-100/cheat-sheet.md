# AB-100 · Cheat Sheet

## Platform choice
| Requirement | Answer |
|---|---|
| Prebuilt capability exists | Configure the prebuilt agent / Copilot feature |
| Employees, M365 data, minimal effort | Declarative agent for Microsoft 365 Copilot |
| External channels, workflows, autonomy, connectors | Copilot Studio custom agent |
| Custom/fine-tuned models, complex pipelines, full control | Microsoft Foundry (connected to Copilot Studio if a conversational surface is needed) |
| Reuse tools across agent platforms | MCP server |
| Delegate to another reasoning agent | Connected agent / A2A |
| No API exists | Computer use (last resort) |

## Orchestration
| Need | Choose |
|---|---|
| Few fixed intents | Classic NLU (trigger phrases) |
| Existing Azure CLU model, custom entities | CLU integration |
| Many topics/tools/knowledge, multi-intent | Generative orchestration |

## Cost
- ROI = (Benefits − Costs) / Costs. Include licences, Azure consumption, build, run, change management.
- Cheap and fast for simple, strong for complex → **model router**.
- Narrow, high-volume, edge or private → **SLM** (fine-tuned).

## Quality and operations
- Monitor: Copilot Studio analytics + App Insights + Foundry tracing + Copilot Analytics/Agent 365.
- Test: test sets (happy/edge/out-of-scope/safety/permissions) + LLM-judge + tool-call checks; gate releases.
- ALM: solutions + env variables + connection references + pipelines (Copilot Studio); code + IaC + evals (Foundry).

## Security and RAI
- Prompt injection → Prompt Shields, data/instruction separation, least-privilege tools, approvals.
- Oversharing → SAM/DSPM, labels, Restricted Content Discovery.
- Residency → environment geo + cross-geo data movement setting + Foundry deployment type.
- Audit → Purview audit, Dataverse audit, Git/pipeline history, model registry.
- RAI principles: fairness · reliability & safety · privacy & security · inclusiveness · transparency · accountability.

## CAF AI adoption
Strategy → Plan → Ready → Govern · Manage · Secure.

*Engineer Verduga*
