# 02 · Study Method

## 1. The five-step loop

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    A["1 · MAP<br/>skills outline →<br/>checklist"] --> B["2 · LEARN<br/>Learn modules +<br/>docs per skill"]
    B --> C["3 · BUILD<br/>hands-on lab in a<br/>trial / dev environment"]:::accent
    C --> D["4 · RECALL<br/>notes → flashcards ·<br/>explain aloud"]
    D --> E["5 · TEST<br/>practice assessment ·<br/>practice questions"]
    E -->|"gaps"| B
```

1. **Map**: copy the official skills outline into a checklist (each study guide here starts with one) and rate yourself 0–3 on every bullet.
2. **Learn**: for each bullet, read the Microsoft Learn module *and* the product documentation page. Exams test product behaviour, so documentation is often more precise than training.
3. **Build**: do it in a real environment. A Power Platform developer plan environment, a Microsoft 365 developer tenant and Dynamics 365 trials cover nearly everything. Labs are in [code/labs/](../code/labs/).
4. **Recall**: rewrite what you learned in your own words (that is how these notes were written), then turn the facts into flashcards.
5. **Test**: take the free **Practice Assessment** on Microsoft Learn / AI Skills Navigator, then the practice questions in each guide. Every wrong answer goes back into step 2.

## 2. Weekly rhythm (5–6 hours a week)

| Day | Activity | Time |
|---|---|---|
| Mon | Read: 2–3 skills from the outline | 60 min |
| Tue | Lab: build what you read | 60 min |
| Wed | Read + lab | 60 min |
| Thu | Flashcard review + rewrite notes | 45 min |
| Sat | Practice questions + gap analysis | 90 min |

## 3. Techniques that work for Microsoft exams

- **Decision tables**: many questions are "which feature should you use?" Build a table of *requirement → feature* for every domain (each guide here includes them).
- **Limits and defaults**: memorise the numbers that matter (timeouts, limits, retention) and where each setting lives (which admin center, which page).
- **Read the scenario twice**: find the *constraint words*: "minimise development effort", "least privilege", "without custom code", "must not copy data".
- **Eliminate first**: two options are usually clearly wrong. Decide between the remaining two using the constraint words.
- **Do not overthink new features**: if a question describes a requirement that a newly released feature meets exactly, that feature is usually the answer.

## 4. Self-assessment scale

| Score | Meaning |
|---|---|
| 0 | Never heard of it |
| 1 | I recognise it |
| 2 | I can explain it and know when to use it |
| 3 | I have configured or built it and know its limits |

**Target before booking the exam:** no zeros, at least 70 % of skills at level 2+, and the practice assessment consistently ≥ 80 %.

*Engineer Verduga*
