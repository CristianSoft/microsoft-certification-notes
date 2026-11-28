# Lab AB-620 · Integrated Service Agent

**Skills:** MCP server as a tool · workflow with human-in-the-loop · skill with tool references · test set and evaluation · model candidates · solution, environment variables and pipelines.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Inter, sans-serif','primaryColor':'#ffffff','primaryTextColor':'#1b2240','primaryBorderColor':'#1b2240','lineColor':'#5b5bd6','secondaryColor':'#eef0fb','tertiaryColor':'#f6f7fb'}}}%%
flowchart LR
    classDef accent fill:#eef0fb,stroke:#5b5bd6,stroke-width:1.5px,color:#1b2240
    U(["User"]) --> AG["Service agent<br/>(Copilot Studio)"]:::accent
    AG -->|MCP| M["warranty_mcp_server.py"]
    AG -->|workflow| W["Refund workflow<br/>(approval &gt; $200)"]
    AG -->|skill| S["Warranty claim skill"]
    AG -->|connected agent| HR["Returns agent"]
```

## Steps

1. **MCP server**: run [warranty_mcp_server.py](warranty_mcp_server.py) (`pip install "mcp[cli]<2"` then `python warranty_mcp_server.py`) and expose it with a dev tunnel (`devtunnel host -p 8000 --allow-anonymous` for the lab only).
2. In Copilot Studio: **Tools → Add a tool → Model Context Protocol** → the server URL `/mcp` → the tools are discovered.
3. **Workflow**: `Request refund` with inputs (orderId, amount, reason) → condition amount > 200 → **request for information / approval** → output refundId or rejection.
4. **Skill**: create *Warranty claim* from [warranty-claim.skill.md](warranty-claim.skill.md).
5. **Evaluation**: import [service-agent.testset.csv](service-agent.testset.csv) → run → review the results → compare two models.
6. **ALM**: put everything in a solution, move the server URL to an **environment variable**, and deploy with a **pipeline** with a pre-deployment approval.

*Engineer Verduga*
