# AB-100 · Practice Questions

> These are original practice questions I wrote to test my own understanding of the skills outline. They are not exam questions.

---

**1.** A retailer wants employees to ask questions about HR policies stored on one SharePoint site from inside Microsoft 365 Copilot. All employees have Microsoft 365 Copilot licences. The solution must need the least development effort.

A. Build a Foundry agent with Azure AI Search
B. Create a declarative agent for Microsoft 365 Copilot grounded on the SharePoint site
C. Build a Copilot Studio agent with generative orchestration and an agent flow
D. Build a canvas app with an AI Builder prompt

<details><summary>Answer</summary>

**B.** Licensed employees, M365 data, Q&A only: a declarative agent is the lowest-effort fit. Foundry and Copilot Studio add unnecessary build and ALM.
</details>

---

**2.** A contact center agent must answer billing questions on the phone and transfer complex calls to a human with the reason and customer ID. Which TWO design elements are required? (Choose two.)

A. A Copilot Studio voice-enabled agent attached to the voice workstream
B. A declarative agent in Microsoft 365 Copilot
C. Context variables passed during transfer for unified routing
D. A Power BI dashboard

<details><summary>Answer</summary>

**A and C.** The voice agent handles self-service; context variables enable routing and give the representative context.
</details>

---

**3.** Token costs for a Foundry-based assistant are too high. Most requests are simple lookups, but some need complex reasoning. You must reduce cost without lowering quality on complex requests, with minimal code changes.

A. Replace the model with the smallest model available
B. Fine-tune a large model
C. Deploy a model router
D. Cache all responses for 24 hours

<details><summary>Answer</summary>

**C.** A model router sends simple prompts to cheaper models and complex ones to capable models through a single endpoint.
</details>

---

**4.** Which CAF AI adoption phase defines the use cases, technology strategy, data strategy and responsible AI strategy?

A. Plan  B. Ready  C. Strategy  D. Govern

<details><summary>Answer</summary>

**C. Strategy.**
</details>

---

**5.** An autonomous agent reads supplier emails and updates purchase order delivery dates in the ERP. Security asks how to stop malicious instructions inside emails from making the agent change unrelated records. Which TWO mitigations should you recommend? (Choose two.)

A. Treat email content as data and enable prompt-injection protection (Prompt Shields)
B. Give the agent an admin identity so it never fails
C. Restrict the agent's tool to a business-level operation that validates the PO and supplier server-side
D. Increase the model temperature

<details><summary>Answer</summary>

**A and C.** These address indirect prompt injection and limit agency. B is the opposite of least privilege; D is irrelevant.
</details>

---

**6.** Sellers complain that Copilot in Dynamics 365 Sales misunderstands internal deal-stage names such as "Gate 2". What should you design?

A. A custom model in Foundry
B. Business terms (glossary) for Copilot in Dynamics 365
C. A new security role
D. A Power Automate flow

<details><summary>Answer</summary>

**B.** Business terms teach Copilot the company vocabulary.
</details>

---

**7.** You need an agent to update a legacy desktop application that has no API. What should you propose?

A. MCP server  B. Computer use in Copilot Studio  C. Dataverse virtual table  D. Custom connector

<details><summary>Answer</summary>

**B.** Computer use operates applications through the UI when no API exists.
</details>

---

**8.** A Copilot Studio agent has 40 topics, 12 tools and 5 knowledge sources, and users often ask several things in one message. Which approach should you use?

A. Classic trigger phrases only
B. CLU integration
C. Generative orchestration
D. A separate agent per topic

<details><summary>Answer</summary>

**C.** Generative orchestration handles many topics, tools and knowledge sources, plus multi-intent utterances.
</details>

---

**9.** Which metric best indicates that an agent's answers are supported by its knowledge sources?

A. CSAT  B. Groundedness  C. Session count  D. Latency

<details><summary>Answer</summary>

**B.**
</details>

---

**10.** A company must ensure that Copilot features in a European Dynamics 365 environment do not process data outside the EU. What should you validate?

A. The DLP policy
B. The cross-geography data movement setting for generative AI features in the Power Platform admin center, plus the environment region
C. Solution checker results
D. The Copilot dashboard

<details><summary>Answer</summary>

**B.**
</details>

---

**11.** Your organisation has 30 agent ideas. Which element of an AI Center of Excellence prioritises them?

A. Use-case portfolio management with value/feasibility/risk scoring
B. Solution checker
C. Environment routing
D. Managed identities

<details><summary>Answer</summary>

**A.**
</details>

---

**12.** Which ALM practice is specific to Copilot Studio agents and is often forgotten after importing a managed solution into production?

A. Running solution checker
B. Publishing the agent in the target environment
C. Creating a security role
D. Enabling auditing

<details><summary>Answer</summary>

**B.** Changes reach channels only after publishing.
</details>

---

**13.** A Finance agent must answer questions using company procedures as well as F&O data in the F&O Copilot chat. What should you design?

A. Extend the F&O Copilot agent in Copilot Studio with additional knowledge sources
B. Export the data to Fabric
C. Build a canvas app
D. Enable dual-write

<details><summary>Answer</summary>

**A.**
</details>

---

**14.** When should a custom AI model be created instead of prompting a foundation model with RAG?

A. Always, for accuracy
B. When prompt engineering and RAG cannot meet quality, cost or latency targets for a narrow task
C. When users want a chatbot
D. When the data is in SharePoint

<details><summary>Answer</summary>

**B.**
</details>

---

**15.** You must let several agent platforms (Copilot Studio, Foundry agents, GitHub Copilot) reuse the same set of order-management operations. What should you design?

A. A custom connector per platform  B. An MCP server  C. A Power BI dataset  D. A declarative agent

<details><summary>Answer</summary>

**B.**
</details>

---

**16–25. Yes / No series: Agent testing strategy**

For each statement, decide whether it is a valid part of the test strategy for a customer-facing agent.

| # | Statement | Answer |
|---|---|---|
| 16 | Include adversarial prompts (jailbreak attempts) in the test set | Yes |
| 17 | Test only happy-path questions to measure success | No |
| 18 | Re-run the evaluation after changing the instructions | Yes |
| 19 | Use LLM-as-judge to score groundedness | Yes |
| 20 | Skip permission tests because Copilot respects permissions automatically | No: you must verify that sources are permissioned correctly |
| 21 | Use Copilot to generate test-case variations, then have humans curate them | Yes |
| 22 | Release to production when the overall pass rate is 95 % even if a safety case fails | No |
| 23 | Pin model versions and re-evaluate before moving to a new model version | Yes |
| 24 | Include tool-call correctness checks for task agents | Yes |
| 25 | Monitor production escalation rate as a quality signal | Yes |

*Engineer Verduga*
