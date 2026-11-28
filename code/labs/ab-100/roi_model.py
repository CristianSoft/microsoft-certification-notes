"""
roi_model.py: ROI / TCO model for an AI-powered business solution (AB-100, Domain 1.3).

Models a 36-month horizon with an adoption ramp, three scenarios (conservative, expected,
optimistic), one-off and recurring costs, and reports ROI %, net benefit and payback month.

    python roi_model.py

Author: Engineer Verduga
"""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class Scenario:
    name: str
    minutes_saved_per_case: float
    containment_rate: float        # share of contacts fully handled by the agent
    adoption_months_to_full: int   # months to reach full adoption


@dataclass(frozen=True)
class Inputs:
    cases_per_month: int = 20_000
    loaded_cost_per_hour: float = 18.0          # representative cost incl. overhead (USD)
    avg_handle_minutes: float = 9.0
    # Costs
    build_cost: float = 120_000.0                # design, build, test (one-off)
    change_mgmt_cost: float = 25_000.0           # training, communications (one-off)
    licences_per_month: float = 6_500.0          # Copilot / D365 add-ons
    credits_per_contained_contact: float = 0.06  # agent consumption cost per contained contact
    run_cost_per_month: float = 4_000.0          # support, tuning, content ownership
    months: int = 36


def monthly_adoption(month: int, ramp: int) -> float:
    """Linear ramp to 100 % adoption."""
    return min(1.0, month / ramp) if ramp > 0 else 1.0


def evaluate(inp: Inputs, sc: Scenario) -> dict:
    cumulative_net = -(inp.build_cost + inp.change_mgmt_cost)
    total_benefit = total_cost = 0.0
    payback_month = None

    for m in range(1, inp.months + 1):
        a = monthly_adoption(m, sc.adoption_months_to_full)
        contained = inp.cases_per_month * sc.containment_rate * a
        assisted = (inp.cases_per_month - contained) * a

        # Benefits: contained contacts avoid the full handle time; assisted contacts save minutes.
        hours_saved = (contained * inp.avg_handle_minutes + assisted * sc.minutes_saved_per_case) / 60
        benefit = hours_saved * inp.loaded_cost_per_hour

        cost = inp.licences_per_month + inp.run_cost_per_month + contained * inp.credits_per_contained_contact
        total_benefit += benefit
        total_cost += cost
        cumulative_net += benefit - cost
        if payback_month is None and cumulative_net >= 0:
            payback_month = m

    total_cost += inp.build_cost + inp.change_mgmt_cost
    roi = (total_benefit - total_cost) / total_cost * 100
    return {
        "scenario": sc.name,
        "benefit": total_benefit,
        "cost": total_cost,
        "net": total_benefit - total_cost,
        "roi_pct": roi,
        "payback_month": payback_month,
    }


def main() -> None:
    inputs = Inputs()
    scenarios = [
        Scenario("Conservative", minutes_saved_per_case=1.0, containment_rate=0.15, adoption_months_to_full=9),
        Scenario("Expected", minutes_saved_per_case=2.0, containment_rate=0.25, adoption_months_to_full=6),
        Scenario("Optimistic", minutes_saved_per_case=3.0, containment_rate=0.35, adoption_months_to_full=4),
    ]
    print(f"{'Scenario':<14}{'Benefit':>14}{'TCO':>14}{'Net':>14}{'ROI %':>9}{'Payback':>10}")
    for sc in scenarios:
        r = evaluate(inputs, sc)
        payback = f"m{r['payback_month']}" if r["payback_month"] else "n/a"
        print(f"{r['scenario']:<14}{r['benefit']:>14,.0f}{r['cost']:>14,.0f}{r['net']:>14,.0f}{r['roi_pct']:>9.0f}{payback:>10}")


if __name__ == "__main__":
    main()
