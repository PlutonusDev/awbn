"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { NavItem } from "@/lib/site";

export function NavDropdown({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const active =
    item.children?.some((child) => pathname.startsWith(child.href)) ?? false;

  useEffect(() => {
    if (!open) return;

    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={clsx(
          "flex items-center gap-1.5 text-sm font-semibold tracking-wide whitespace-nowrap uppercase transition-colors",
          active ? "text-sage-dark" : "text-bark-light hover:text-sage-dark"
        )}
      >
        {item.label}
        <ChevronDown
          className={clsx(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3">
          <div className="rounded-2xl border border-bark/10 bg-paper p-2 shadow-xl shadow-bark/10">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 transition-colors hover:bg-cream-dark"
              >
                <span className="font-display block text-sm font-semibold normal-case">
                  {child.label}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-bark-light normal-case">
                  {child.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
