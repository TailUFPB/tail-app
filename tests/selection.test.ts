import { test } from "node:test";
import assert from "node:assert/strict";
import {
  currentCycle,
  phaseRanges,
  phaseState,
  rotationEnd,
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

test("phases follow the application window and report their state", () => {
  const c = {
    ...cycle(
      "2026.2",
      "2026-10-01T00:00:00-03:00",
      "2026-10-15T23:59:00-03:00",
    ),
    phases: {
      notebook: {
        starts_at: "2026-10-17T00:00:00-03:00",
        ends_at: "2026-10-24T23:59:00-03:00",
      },
    },
    results_at: "2026-11-20T18:00:00-03:00",
  };
  const [application, notebook, group] = phaseRanges(c);
  assert.equal(application?.ends_at, c.closes_at);
  assert.equal(notebook?.starts_at, c.phases.notebook.starts_at);
  assert.equal(group, null);
  const at = (iso: string) => Date.parse(iso);
  assert.equal(
    phaseState(notebook!, at("2026-10-16T12:00:00-03:00")),
    "upcoming",
  );
  assert.equal(
    phaseState(notebook!, at("2026-10-20T12:00:00-03:00")),
    "active",
  );
  assert.equal(phaseState(notebook!, at("2026-10-25T00:00:00-03:00")), "done");
  assert.equal(rotationEnd(c), at(c.results_at));
});

const DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?-03:00$/;

test("selection.json is well formed", () => {
  const labels = new Set<string>();
  for (const c of selectionCycles) {
    assert.ok(!labels.has(c.label), `duplicate label ${c.label}`);
    labels.add(c.label);
    assert.equal(
      Boolean(c.opens_at),
      Boolean(c.closes_at),
      `${c.label}: set opens_at and closes_at together`,
    );
    const dates = [
      c.opens_at,
      c.closes_at,
      ...Object.values(c.phases ?? {}).flatMap((r) => [r.starts_at, r.ends_at]),
      c.results_at,
    ].filter((d): d is string => Boolean(d));
    for (const date of dates) {
      assert.match(
        date,
        DATE,
        `${c.label}: use a date like 2026-10-15T23:59:00-03:00, got ${date}`,
      );
      assert.ok(
        !Number.isNaN(Date.parse(date)),
        `${c.label}: invalid date ${date}`,
      );
    }
    // Phases run in order, each one ending after it starts.
    const ordered = [
      ...phaseRanges(c).flatMap((r) => (r ? [r.starts_at, r.ends_at] : [])),
      c.results_at,
    ]
      .filter((d): d is string => Boolean(d))
      .map(Date.parse);
    ordered.forEach((time, i) =>
      assert.ok(
        i === 0 || time >= ordered[i - 1],
        `${c.label}: dates must be in phase order`,
      ),
    );
    for (const url of [c.apply_url, c.instagram_url, c.notebook_url])
      if (url)
        assert.match(
          url,
          /^https:\/\//,
          `${c.label}: links must start with https://`,
        );
  }
});
