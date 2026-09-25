"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Adapted from Modern UI's Underline Tabs: https://modern-ui.org/docs/components/underline-tabs
// Controlled filters use pressed buttons rather than tab semantics (there are no tab panels).
export function UnderlineFilter({
  options,
  value,
  onChange,
  label,
}: {
  // The value is what filtering runs on (and what the URL carries); the label
  // is what the reader sees, so it can change with the language.
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const update = () => {
      const active = container.current?.querySelector<HTMLElement>(
        '[aria-pressed="true"]',
      );
      if (active)
        setLine({ left: active.offsetLeft, width: active.offsetWidth });
    };
    update();
    const observer = new ResizeObserver(update);
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, [value]);
  return (
    <div className="head-filter-scroll">
      <div
        ref={container}
        className="head-filter-tabs"
        role="group"
        aria-label={label}
      >
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
        <span
          aria-hidden="true"
          className="head-filter-line"
          style={{ transform: `translateX(${line.left}px)`, width: line.width }}
        />
      </div>
    </div>
  );
}
