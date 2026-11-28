"""
Lab AB-620 · A minimal MCP server exposing warranty tools to a Copilot Studio agent.

    pip install "mcp[cli]<2"
    python warranty_mcp_server.py          # Streamable HTTP on http://localhost:8000/mcp

Author: Engineer Verduga
"""
from __future__ import annotations

from datetime import date, timedelta

from mcp.server.fastmcp import FastMCP

mcp = FastMCP("contoso-warranty", host="0.0.0.0", port=8000)

# In-memory sample data (a real server would call the ERP/CRM API).
PRODUCTS = {
    "SN-1001": {"product": "Contoso Drill X200", "purchased": date(2025, 3, 14), "warranty_months": 24},
    "SN-1002": {"product": "Contoso Saw S90", "purchased": date(2024, 1, 2), "warranty_months": 12},
}
CLAIMS: dict[str, dict] = {}


@mcp.tool()
def check_warranty(serial_number: str) -> dict:
    """Check whether a product is under warranty. Use when the user gives a serial number (format SN-####)."""
    item = PRODUCTS.get(serial_number.upper())
    if not item:
        return {"found": False, "message": f"Serial number {serial_number} not found."}
    expires = item["purchased"] + timedelta(days=30 * item["warranty_months"])
    return {
        "found": True,
        "product": item["product"],
        "purchased": item["purchased"].isoformat(),
        "expires": expires.isoformat(),
        "in_warranty": date.today() <= expires,
    }


@mcp.tool()
def create_warranty_claim(serial_number: str, issue_description: str) -> dict:
    """Create a warranty claim for an in-warranty product. Only call after the user confirms the details.
    Idempotent: returns the existing claim if one is already open for this serial number."""
    status = check_warranty(serial_number)
    if not status.get("found"):
        return {"created": False, "message": status["message"]}
    if not status["in_warranty"]:
        return {"created": False, "message": "Product is out of warranty; offer paid repair instead."}
    key = serial_number.upper()
    if key in CLAIMS:
        return {"created": False, "claim_id": CLAIMS[key]["claim_id"], "message": "A claim is already open."}
    claim_id = f"WC-{len(CLAIMS) + 1:05d}"
    CLAIMS[key] = {"claim_id": claim_id, "issue": issue_description, "status": "Open"}
    return {"created": True, "claim_id": claim_id, "status": "Open"}


if __name__ == "__main__":
    mcp.run(transport="streamable-http")
