import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { DemoOrder } from "@/lib/orders";

const order: DemoOrder = {
  number: "AUR-DEMO-123456",
  placedAt: "2025-01-15T12:00:00.000Z",
  total: 1480,
  items: [
    {
      name: "Meridian 38 Ivory",
      variant: "Regular strap · 115 / 75 mm",
      quantity: 1,
      lineTotal: 1480,
      image: "/images/meridian-ivory.webp",
    },
  ],
};

describe("order confirmation", () => {
  beforeEach(() => {
    vi.resetModules();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("restores a saved preview after a reload", async () => {
    const { saveDemoOrder } = await import("@/lib/orders");
    saveDemoOrder(order);
    vi.resetModules();
    const { loadDemoOrder } = await import("@/lib/orders");
    expect(loadDemoOrder()).toEqual(order);
  });

  it("shows a just-completed order when browser storage is blocked", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage unavailable", "QuotaExceededError");
    });
    const { saveDemoOrder, loadDemoOrder } = await import("@/lib/orders");
    saveDemoOrder(order);
    expect(loadDemoOrder()).toEqual(order);
  });
});
