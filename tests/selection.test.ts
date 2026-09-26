import { test } from "node:test";
import assert from "node:assert/strict";
import {
  currentCycle,
  selectionCycles,
  selectionStatus,
} from "../src/common/lib/selection";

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

test("selection.json is well formed", () => {
  const labels = new Set<string>();
  for (const cycle of selectionCycles) {
    assert.ok(!labels.has(cycle.label), `duplicate label ${cycle.label}`);
    labels.add(cycle.label);
    assert.equal(
      Boolean(cycle.opens_at),
      Boolean(cycle.closes_at),
      `${cycle.label}: set opens_at and closes_at together`,
    );
    for (const date of [cycle.opens_at, cycle.closes_at]) {
      if (!date) continue;
      assert.match(
        date,
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?-03:00$/,
        `${cycle.label}: use a date like 2026-10-15T23:59:00-03:00`,
      );
      assert.ok(
        !Number.isNaN(Date.parse(date)),
        `${cycle.label}: invalid date ${date}`,
      );
    }
    if (cycle.opens_at && cycle.closes_at)
      assert.ok(
        Date.parse(cycle.closes_at) > Date.parse(cycle.opens_at),
        `${cycle.label}: closes_at must be after opens_at`,
      );
    for (const url of [
      cycle.apply_url,
      cycle.instagram_url,
      cycle.notebook_url,
    ])
      if (url)
        assert.match(
          url,
          /^https:\/\//,
          `${cycle.label}: links must start with https://`,
        );
  }
});
