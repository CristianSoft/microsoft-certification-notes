# microsoft-certification-notes

**Study notes, architecture diagrams, labs and exam preparation material for the Microsoft AI Business Solutions certifications (the AB series)**, covering Dynamics 365, Power Platform, Copilot Studio, Microsoft 365 Copilot, Microsoft Foundry and agent governance.

Author: **Engineer Verduga**

---

Every study guide follows the **official skills outline published on Microsoft Learn** (checked November 2026). Each skill is explained as a concept, then followed by what the exam expects, common traps, and practice questions. Shared deep-dive topics that several exams use (RAG, MCP and A2A, Dataverse security, ALM, responsible AI) are written once in `technical/`, and the hands-on labs live in `code/`.

## The AB certification map

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    classDef expert fill:#1b2240,stroke:#1b2240,color:#ffffff
    subgraph BUILD["BUILDERS &amp; DEVELOPERS"]
        AB410["AB-410<br/>Intelligent Applications<br/>Builder"]
        AB400["AB-400<br/>Power Platform<br/>Developer"]
        AB620["AB-620<br/>AI Agent Builder"]:::accent
    end
    subgraph APPS["DYNAMICS 365 AI CONSULTANTS"]
        AB210["AB-210<br/>Sales AI Consultant"]
        AB250["AB-250<br/>Contact Center<br/>AI Engineer"]
    end
    subgraph ADMIN["ADMINISTRATORS"]
        AB650["AB-650<br/>Microsoft 365 &amp;<br/>AI Services Admin"]
    end
    AB100["AB-100<br/>Agentic AI Business<br/>Solutions Architect<br/>EXPERT"]:::expert
    BUILD --> AB100
    APPS --> AB100
```

| Exam | Certification | Level | Study guide |
|---|---|---|---|
| **AB-100** | Agentic AI Business Solutions Architect | Expert | [certifications/ab-100/](certifications/ab-100/) |
| **AB-620** | AI Agent Builder (Designing and Building Integrated AI Solutions in Copilot Studio) | Associate | [certifications/ab-620/](certifications/ab-620/) |
| **AB-400** | Power Platform Developer (Extending Power Platform Solutions with Code and AI) | Associate | [certifications/ab-400/](certifications/ab-400/) |
| **AB-410** | Intelligent Applications Builder (Building Intelligent Applications) | Associate | [certifications/ab-410/](certifications/ab-410/) |
| **AB-210** | Dynamics 365 Sales AI Consultant (Accelerating Sales Pipelines with AI) | Associate | [certifications/ab-210/](certifications/ab-210/) |
| **AB-250** | Dynamics 365 Contact Center AI Engineer (Transforming Contact Center Experiences with AI) | Associate | [certifications/ab-250/](certifications/ab-250/) |
| **AB-650** | Microsoft 365 and AI Services Administrator (Administering Microsoft 365 and AI Services) | Associate | [certifications/ab-650/](certifications/ab-650/) |

## Repository structure

```text
microsoft-certification-notes/
├── docs/              Study method, AB-series roadmap, exam logistics, glossary
├── certifications/    One folder per exam: overview, domain-by-domain notes,
│                      cheat sheet and practice questions
├── technical/         Shared deep dives (RAG, MCP/A2A, Copilot Studio internals,
│                      Dataverse security, ALM, responsible AI, agent governance)
├── code/labs/         Hands-on labs: plug-ins, PCF, Power Fx, agent tools,
│                      evaluation sets, Graph PowerShell, ROI model
├── pdf/               Latest PDF edition: one per certification + complete edition
└── tools/pdf/         PDF builder (Markdown + Mermaid → PDF)
```

## How each study guide is organised

| File | Purpose |
|---|---|
| `README.md` | Exam profile, skills-at-a-glance weights, prerequisites, 4–6 week study plan, official resources |
| `0N-<domain>.md` | One file per functional group: every skill from the outline explained, with key facts, decision tables, diagrams and **exam tips** |
| `cheat-sheet.md` | A one-page review for the day before the exam |
| `practice-questions.md` | Scenario questions with answers and explanations |

## Recommended paths

| If you are… | Path |
|---|---|
| A functional consultant (D365 CE) | AB-410 → AB-210 or AB-250 → AB-620 → AB-100 |
| A Power Platform developer | AB-410 → AB-400 → AB-620 → AB-100 |
| A Microsoft 365 administrator | AB-650 → AB-620 |
| A solution architect | AB-620 + AB-400 or AB-210/AB-250 → AB-100 |

## Building the PDFs

```bash
cd tools/pdf && npm install
node build-all.cjs           # one PDF per certification + complete edition
```

---

**Disclaimer:** these are my personal study notes, based on the public Microsoft Learn study guides and product documentation. They contain no exam content. Skills outlines change. Always check the current study guide on Microsoft Learn before your exam.

© Engineer Verduga
