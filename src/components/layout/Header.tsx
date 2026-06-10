"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/graphics/BrandMark";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { navItems, navLinks, siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-bark/10 bg-cream/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-bark"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-9 w-9 shrink-0 text-sage-dark" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold tracking-wide sm:text-xl">
              {siteConfig.shortName}
            </span>
            <span className="hidden text-xs tracking-[0.2em] text-bark-light/70 uppercase xl:block">
              {siteConfig.name}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            if (item.children) {
              return <NavDropdown key={item.label} item={item} />;
            }

            const href = item.href!;
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "text-sm font-semibold tracking-wide whitespace-nowrap uppercase transition-colors",
                  active
                    ? "text-sage-dark"
                    : "text-bark-light hover:text-sage-dark"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold whitespace-nowrap text-bark-light hover:text-sage-dark xl:flex"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            {siteConfig.phone}
          </a>
          <Button href="/contact" className="px-5 py-2.5 text-xs whitespace-nowrap">
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-bark lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <X className="h-6 w-6" strokeWidth={1.75} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          )}
        </button>
      </Container>

      {open && (
        <div className="border-t border-bark/10 bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "rounded-lg px-3 py-3 text-sm font-semibold tracking-wide uppercase",
                    active
                      ? "bg-cream-dark text-sage-dark"
                      : "text-bark-light hover:bg-cream-dark"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={siteConfig.phoneHref}
              className="mt-2 flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-bark-light"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {siteConfig.phone}
            </a>
            <Button
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 w-full"
            >
              Get in Touch
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
