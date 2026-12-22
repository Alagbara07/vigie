import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CommandCenterLoader } from "@/components/command-center-loader";

const loadSession = vi.fn();
const evaluateBusiness = vi.fn();
const recommendActions = vi.fn();
const loadSignals = vi.fn();
const loadDashboardSummary = vi.fn();

vi.mock("@/components/app-shell", () => ({
  AppShell: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/lib/api/auth", () => ({
  loadSession: () => loadSession(),
}));

vi.mock("@/lib/api/evaluations", () => ({
  evaluateBusiness: (...args: unknown[]) => evaluateBusiness(...args),
}));

vi.mock("@/lib/api/actions", () => ({
  recommendActions: (...args: unknown[]) => recommendActions(...args),
}));

vi.mock("@/lib/api/signals", () => ({
  loadSignals: (...args: unknown[]) => loadSignals(...args),
  signalHref: () => "/signals/1",
}));

vi.mock("@/lib/api/dashboard", () => ({
  loadDashboardSummary: (...args: unknown[]) => loadDashboardSummary(...args),
}));

describe("command center loader", () => {
  beforeEach(() => {
    loadSession.mockReset();
    evaluateBusiness.mockReset();
    recommendActions.mockReset();
    loadSignals.mockReset();
    loadDashboardSummary.mockReset();
    loadSession.mockResolvedValue({
      current_business: {
        id: "biz-1",
        name: "Adaeze Wears",
        timezone: "Africa/Lagos",
        default_currency: "NGN",
      },
    });
    evaluateBusiness.mockResolvedValue(undefined);
    recommendActions.mockResolvedValue(undefined);
    loadSignals.mockResolvedValue([]);
    loadDashboardSummary.mockResolvedValue({
      business_id: "biz-1",
      business_name: "Adaeze Wears",
      timezone: "Africa/Lagos",
      currency: "NGN",
      open_signals: 0,
      high_priority_signals: 0,
      revenue_at_risk: "0",
      missed_commitments: 0,
      opportunity_signals: 0,
      recent_conversations: [],
    });
  });

  it("evaluates the business before it loads the signal feed", async () => {
    const order: string[] = [];
    evaluateBusiness.mockImplementation(async () => {
      order.push("evaluate");
    });
    loadSignals.mockImplementation(async () => {
      order.push("signals");
      return [];
    });

    render(<CommandCenterLoader />);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "You're all caught up." })).toBeInTheDocument();
    });
    expect(evaluateBusiness).toHaveBeenCalledWith("biz-1");
    expect(order).toEqual(["evaluate", "signals"]);
  });
});
