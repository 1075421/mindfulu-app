import { describe, it, expect, beforeEach, vi } from "vitest";
import { render as rtlRender, act, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// Mock supabase so mounting the panel doesn't hit the network.
vi.mock("@/hooks/use-session", () => ({
  useSession: () => ({ session: { user: { id: "owner-test" } }, loading: false }),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: {
      invoke: vi.fn().mockResolvedValue({ data: { siteEntry: [], rows: [] }, error: null }),
    },
  },
}));

// Recharts needs a size in jsdom — stub ResponsiveContainer.
vi.mock("recharts", async () => {
  const actual = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...actual,
    ResponsiveContainer: ({ children }: any) => <div style={{ width: 500, height: 300 }}>{children}</div>,
  };
});

import GSCPerformancePanel from "./GSCPerformancePanel";

const render = (ui: React.ReactElement) => rtlRender(<MemoryRouter>{ui}</MemoryRouter>);

const STORAGE_KEY = "mindfulu-gsc-site";
const DAYS_STORAGE_KEY = "mindfulu-gsc-days";

const fireStorage = (key: string | null, newValue: string | null) => {
  act(() => {
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: key ?? undefined,
        newValue: newValue ?? undefined,
        storageArea: window.localStorage,
      }),
    );
  });
};

describe("GSCPerformancePanel storage listener", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it("mounts without throwing when storage values are absent", () => {
    expect(() => render(<GSCPerformancePanel />)).not.toThrow();
    cleanup();
  });

  it("ignores malformed storage events without crashing", () => {
    render(<GSCPerformancePanel />);

    // unrelated key
    expect(() => fireStorage("unrelated-key", "xxx")).not.toThrow();
    // null key (some browsers dispatch this on clear())
    expect(() => fireStorage(null, null)).not.toThrow();
    // days key with garbage
    expect(() => fireStorage(DAYS_STORAGE_KEY, "not-a-number")).not.toThrow();
    // days key with negative / zero
    expect(() => fireStorage(DAYS_STORAGE_KEY, "-5")).not.toThrow();
    expect(() => fireStorage(DAYS_STORAGE_KEY, "0")).not.toThrow();
    // site key with empty string
    expect(() => fireStorage(STORAGE_KEY, "")).not.toThrow();

    cleanup();
  });

  it("uses persisted days default when localStorage contains an invalid value", () => {
    window.localStorage.setItem(DAYS_STORAGE_KEY, "not-a-number");
    // Panel should mount and fall back to the 28-day default, not NaN.
    const { container } = render(<GSCPerformancePanel />);
    expect(container.textContent).toMatch(/Last 28 days/);
    cleanup();
  });

  it("survives a getItem that throws on mount", () => {
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    expect(() => render(<GSCPerformancePanel />)).not.toThrow();
    spy.mockRestore();
    cleanup();
  });
});
