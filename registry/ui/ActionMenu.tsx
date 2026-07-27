"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";
import { cn } from "@/lib/utils";

export type ActionMenuItem =
  | { label: string; icon?: IconName; onSelect: () => void; tone?: "default" | "danger"; disabled?: boolean }
  | { separator: true };

export type ActionMenuHandle = {
  /** Open the menu at arbitrary viewport coordinates (context-menu mode). */
  openAt(x: number, y: number): void;
};

type ActionMenuProps = {
  items: ActionMenuItem[];
  /** Accessible label for the trigger button. Defaults to "More actions". */
  label?: string;
};

type Position = { top: number; left: number } | null;

/** Clamp menu coordinates so the panel stays inside the viewport. */
function clampToViewport(x: number, y: number): { top: number; left: number } {
  const PANEL_W = 180;
  const PANEL_H = 200; // approximate max height
  return {
    top: Math.max(8, Math.min(y, window.innerHeight - PANEL_H - 8)),
    left: Math.max(8, Math.min(x, window.innerWidth - PANEL_W - 8)),
  };
}

export const ActionMenu = forwardRef<ActionMenuHandle, ActionMenuProps>(
  function ActionMenu({ items, label = "More actions" }, ref) {
    const [open, setOpen] = useState(false);
    // null = anchored below the trigger; set = fixed context-menu position
    const [pos, setPos] = useState<Position>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      openAt(x: number, y: number) {
        setPos(clampToViewport(x, y));
        setOpen(true);
      },
    }));

    const close = useCallback(() => {
      setOpen(false);
      setPos(null);
    }, []);

    // Close on outside mousedown
    useEffect(() => {
      if (!open) return;
      function onMouseDown(e: MouseEvent) {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          close();
        }
      }
      document.addEventListener("mousedown", onMouseDown);
      return () => document.removeEventListener("mousedown", onMouseDown);
    }, [open, close]);

    // Close on Escape
    useEffect(() => {
      if (!open) return;
      function onKeyDown(e: KeyboardEvent) {
        if (e.key === "Escape") close();
      }
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, close]);

    function handleTriggerClick() {
      if (open) {
        close();
      } else {
        setPos(null); // anchor below trigger
        setOpen(true);
      }
    }

    const panelStyle: React.CSSProperties = pos
      ? { position: "fixed", top: pos.top, left: pos.left, zIndex: 9999 }
      : {};

    return (
      <div ref={containerRef} className="relative inline-block">
        <button
          type="button"
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={handleTriggerClick}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg border border-transparent",
            "text-muted-foreground hover:bg-muted hover:text-foreground",
            "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
            open && "bg-muted text-foreground",
          )}
        >
          <Icon name="moreV" size={16} />
        </button>

        {open && (
          <div
            role="menu"
            data-testid="action-menu-panel"
            style={panelStyle}
            className={cn(
              "z-50 min-w-[160px] rounded-lg border border-border bg-card p-1.5 shadow-md",
              !pos && "absolute right-0 top-full mt-1",
            )}
          >
            {items.map((item, i) => {
              if ("separator" in item) {
                return <div key={`sep-${i}`} role="separator" className="my-1 h-px bg-border" />;
              }
              const isDanger = item.tone === "danger";
              return (
                <button
                  key={item.label}
                  role="menuitem"
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return;
                    close();
                    item.onSelect();
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                    "outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    isDanger
                      ? "text-destructive hover:bg-destructive/10 focus-visible:ring-destructive/30"
                      : "text-foreground hover:bg-muted",
                    item.disabled && "pointer-events-none opacity-50",
                  )}
                >
                  {item.icon && <Icon name={item.icon} size={14} className="shrink-0" />}
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);
