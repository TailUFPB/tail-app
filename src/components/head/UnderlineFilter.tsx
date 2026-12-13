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
    <div className="min-w-0 overflow-x-auto">
      <div
        ref={container}
        className="relative flex min-w-full w-max border-b"
        role="group"
        aria-label={label}
      >
        {options.map((option) => (
          <button
            className="type-button min-h-control px-3 text-muted-foreground transition-colors first:pl-0 hover:text-primary focus-visible:-outline-offset-2 aria-pressed:text-foreground"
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
          className="absolute bottom-0 left-0 h-0.5 bg-primary transition-[transform,width] duration-slow"
          style={{ transform: `translateX(${line.left}px)`, width: line.width }}
        />
      </div>
    </div>
  );
}
