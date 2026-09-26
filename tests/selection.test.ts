import { test } from "node:test";
import assert from "node:assert/strict";
import { currentCycle, selectionStatus } from "../src/common/lib/selection";

const cycle = (
  label: string,
  opens_at: string | null,
  closes_at: string | null,
) => ({
  label,
  opens_at,
  closes_at,
  apply_url: null,
  instagram_url: null,
  notebook_url: null,
});

test("status follows the open and close instants", () => {
  const c = cycle("2026.2", "2026-10-01T03:00:00Z", "2026-10-15T02:59:59Z");
  assert.equal(
    selectionStatus(c, Date.parse("2026-09-30T12:00:00Z")),
    "upcoming",
  );
  assert.equal(selectionStatus(c, Date.parse("2026-10-01T03:00:00Z")), "open");
  assert.equal(selectionStatus(c, Date.parse("2026-10-15T02:59:59Z")), "open");
  assert.equal(
    selectionStatus(c, Date.parse("2026-10-15T03:00:00Z")),
    "closed",
  );
});

test("cycles without dates are never open", () => {
  assert.equal(
    selectionStatus(cycle("2020.2", null, null), Date.now()),
    "closed",
  );
  assert.equal(selectionStatus(undefined, Date.now()), "closed");
});

test("current cycle is the one that opens last", () => {
  const cycles = [
    cycle("2026.1", "2026-03-01T03:00:00Z", "2026-03-15T03:00:00Z"),
    cycle("2026.2", "2026-10-01T03:00:00Z", "2026-10-15T03:00:00Z"),
    cycle("2020.2", null, null),
  ];
  assert.equal(currentCycle(cycles)?.label, "2026.2");
  assert.equal(currentCycle([cycle("2020.2", null, null)]), undefined);
});
