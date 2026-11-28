# RAG and Grounding

## 1. Why grounding matters

Foundation models know a lot, but nothing about **your** policies, products or customers, and they can **hallucinate**. **Retrieval-augmented generation (RAG)** retrieves relevant, authorised content at question time and asks the model to answer **only from it**, with citations.

## 2. The RAG pipeline

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    subgraph IDX["INDEXING (offline)"]
        S["Sources"] --> C["Clean ·<br/>chunk"] --> E["Embed ·<br/>enrich metadata"] --> I[("Index<br/>vector + keyword")]
    end
    subgraph Q["QUERY (runtime)"]
        U["Question"] --> RW["Rewrite /<br/>expand query"] --> R["Retrieve<br/>hybrid + semantic<br/>ranker + security trim"]:::accent
        R --> G["Ground prompt<br/>question + top chunks"] --> L["LLM answer<br/>+ citations"]
    end
    I --> R
```

| Stage | Key decisions |
|---|---|
| **Chunking** | Size (e.g. 500–1,000 tokens), overlap (10–20 %), split on structure (headings) |
| **Embeddings** | The embedding model; re-embed when the model changes |
| **Retrieval** | **Hybrid** (keyword + vector) + **semantic ranking** gives the best relevance; filters by metadata |
| **Security trimming** | Only return chunks the user may see (ACLs in the index or permission-aware sources) |
| **Prompt** | "Answer only from the sources; cite; say you don't know" |
| **Evaluation** | Groundedness, relevance, retrieval precision/recall |

## 3. Grounding options in the Microsoft stack

| Option | Permission-aware | Best for |
|---|---|---|
| Microsoft 365 Copilot (Graph semantic index) | Yes | Employee content in M365 |
| Copilot Studio knowledge: SharePoint, OneDrive | Yes | Departmental knowledge |
| Copilot Studio knowledge: Dataverse | Yes (Dataverse security) | Structured business data |
| Copilot connectors | Yes (ACL mapping) | External systems indexed into Graph |
| Public websites | N/A | Public product information |
| Azure AI Search / Foundry IQ | If you index ACLs | Large, custom corpora, advanced retrieval |
| Fabric IQ / Fabric data agents | Fabric permissions | Analytical questions |
| AI Hub prompts with Dataverse knowledge | Yes | Single-shot business prompts |

## 4. Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| "I couldn't find that" for content that exists | Not indexed, permissions, poor chunking | Check the source scope, re-index, improve chunking |
| Outdated answers | Stale index or duplicate old versions | Refresh cadence, archive old versions |
| Answer mixes two products | Weak metadata filters | Add product metadata and filter |
| Confident wrong answer | Weak grounding instruction, low relevance threshold | Strict instructions, raise the threshold, require citations |
| Sensitive data in answers | Oversharing | Remediate permissions, labels, DLP for Copilot |

*Engineer Verduga*
