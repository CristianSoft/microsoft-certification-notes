# AB-620 · Cheat Sheet

| If the scenario says… | Think… |
|---|---|
| Multi-step logic, approvals, retries | **Workflow** (as a tool), human-in-the-loop action |
| Reusable "how-to" expertise across agents | **Skill** |
| Tool catalogue reused by many agent platforms | **MCP server** as a tool |
| Single API call with a prebuilt/custom connector | **Connector** as a tool |
| External content, permission-trimmed, reused by M365 Copilot | **Copilot connector** |
| Large curated corpus, advanced retrieval | **Foundry IQ** |
| Analytical questions on Fabric data with business semantics | **Fabric IQ** |
| Reuse an independently owned agent | **Connected agent** |
| Split one big agent, same lifecycle | **Child agent** |
| Remember user preferences across sessions | **Memory** |
| Different model quality/latency/cost | **Evaluate model candidates** with the same test set |
| Values that differ per environment | **Environment variables** (secrets → Key Vault) |
| In-product deployment with approvals | **Power Platform Pipelines** + extensions |
| Users see only their own data in tools | **User (delegated) credentials** |
| Public website, no personal data | **No authentication** (otherwise manual OAuth) |
| Teams/M365 SSO | **Authenticate with Microsoft** |

**Evaluation methods:** exact match · semantic similarity · AI-graded quality · tool/capability use · custom criteria.

**Workflow error handling:** scopes (try/catch) · configure run after · retry policy · terminate · error outputs to the agent.

*Engineer Verduga*
