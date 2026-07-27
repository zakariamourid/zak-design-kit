"use client";

import { useState } from "react";
import { Icon } from "./Icon";

type FilterGroupProps = {
  title: string;
  summary?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

export function FilterGroup({ title, summary, defaultOpen = true, children }: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  const label = summary ? `${title}, ${summary}` : title;

  return (
    <div className="filter-group">
      <button className="head" type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="filter-group-title">
          <span>{title}</span>
          {summary && <span className="filter-group-summary">{summary}</span>}
        </span>
        <span
          aria-hidden="true"
          style={{
            transform: open ? "rotate(0)" : "rotate(-90deg)",
            transition: "var(--t)",
            color: "var(--on-surface-variant)",
          }}
        >
          <Icon name="chevD" size={14} />
        </span>
      </button>
      {open && <div className="body">{children}</div>}
    </div>
  );
}
