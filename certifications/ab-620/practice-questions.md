# AB-620 · Practice Questions

> These are original practice questions I wrote to test my own understanding. They are not exam questions.

**1.** An agent must create refunds, but refunds above $200 require a supervisor's approval before they are created. What should you build?
A. A topic with a condition  B. A workflow with a human-in-the-loop approval step used as a tool  C. A skill  D. A Copilot connector
<details><summary>Answer</summary>

**B.** Approvals that pause and resume belong in a workflow with human-in-the-loop.

</details>

**2.** Five agents from different teams (Copilot Studio and Foundry) need the same "lookup customer" and "open ticket" operations, with one contract. What should you implement?
A. A custom connector per agent  B. An MCP server configured as a tool  C. A child agent  D. A test set
<details><summary>Answer</summary>

**B.**

</details>

**3.** ServiceNow knowledge articles must be searchable by an agent and by Microsoft 365 Copilot, respecting article permissions. What should you use?
A. Public website knowledge  B. A Copilot connector for ServiceNow  C. Computer use  D. Environment variables
<details><summary>Answer</summary>

**B.**

</details>

**4.** Your HR agent is maintained by HR IT; the helpdesk agent is maintained by Service Desk. The helpdesk agent must delegate HR questions. What should you configure?
A. Copy the HR topics into the helpdesk agent  B. Add the HR agent as a connected agent  C. A child agent  D. A skill
<details><summary>Answer</summary>

**B.** Independently owned and published → connected agent.

</details>

**5.** You want to know whether switching the agent to a reasoning model improves quality enough to justify the extra latency. What should you do?
A. Ask users  B. Run the same test set against both models and compare results  C. Check DLP  D. Enable memory
<details><summary>Answer</summary>

**B.** This is evaluating AI model candidates.

</details>

**6.** Which evaluation method suits test cases whose expected answer is a specific order number?
A. AI-graded quality  B. Exact / keyword match  C. Semantic similarity  D. Custom tone rubric
<details><summary>Answer</summary>

**B.**

</details>

**7.** The API URL differs between TEST and PROD. Where should it be stored?
A. Hard-coded in the topic  B. An environment variable  C. Agent memory  D. A global variable
<details><summary>Answer</summary>

**B.**

</details>

**8.** A workflow calls an external API that sometimes times out. The agent must tell the user and offer escalation instead of failing silently. Which TWO techniques apply? (Choose two.)
A. A Try/Catch scope with *configure run after* on failure  B. Return an error output to the agent  C. Disable the workflow  D. Raise the content moderation level
<details><summary>Answer</summary>

**A and B.**

</details>

**9.** Makers must deploy agents to TEST themselves, but a release manager must approve before the import. What should you configure?
A. Power Platform Pipelines with a pre-deployment approval extension  B. Manual export/import  C. DLP  D. Memory
<details><summary>Answer</summary>

**A.**

</details>

**10.** An agent should remember that a user prefers answers in Spanish and works in the Quito office across sessions. What should you enable?
A. Global variables  B. Memory for user-specific context  C. A Copilot connector  D. A skill
<details><summary>Answer</summary>

**B.**

</details>

**11.** Users must only see their own tickets when the agent calls the ticketing connector. How should the tool's connection be configured?
A. Maker-provided credentials with an admin account  B. User (end-user) credentials  C. No authentication  D. API key in a topic variable
<details><summary>Answer</summary>

**B.**

</details>

**12.** Executives ask "What was gross margin by region last quarter?" and the data lives in a Fabric semantic model. What should you connect?
A. Fabric IQ  B. SharePoint knowledge  C. Computer use  D. A Copilot connector for SharePoint
<details><summary>Answer</summary>

**A.**

</details>

**13.** You have a 3-step procedure for contract review that must reference a "clause extractor" tool and a "legal" connected agent in a specific order, and be reused by several agents. What should you create?
A. A skill whose instructions reference the tool and the connected agent  B. An environment variable  C. A test set  D. A Copilot connector
<details><summary>Answer</summary>

**A.**

</details>

**14.** Which TWO items must be added to a solution, alongside the agent, for a clean import into a new environment? (Choose two.)
A. Connection references used by its tools  B. Environment variables it uses  C. The maker's personal connections  D. Test pane conversations
<details><summary>Answer</summary>

**A and B.**

</details>

**15.** A public FAQ agent on a website shows no personal data. Which authentication option is appropriate?
A. No authentication  B. Authenticate with Microsoft  C. Manual authentication with Entra External ID  D. Certificate auth
<details><summary>Answer</summary>

**A.**

</details>

*Engineer Verduga*
