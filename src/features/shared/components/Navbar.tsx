"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, sourceIsPublic } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { navItems } from "./nav-items";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  };

  const isCurrent = (href: string) => !href.includes("#") && (pathname === href || `${pathname}/` === href);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-white/8 bg-navy/95 backdrop-blur-md supports-[backdrop-filter]:bg-navy/85"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) close(true);
      }}
    >
      <Container>
        <nav aria-label="Main" className="flex h-16 items-center justify-between gap-6">
          <Logo />

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-sm px-3 py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors duration-150 ease-out hover:text-ink-1",
                  isCurrent(item.href) && "text-ink-1",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.docs.home}
              className="rounded-sm px-3 py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors duration-150 ease-out hover:text-ink-1"
            >
              Docs
            </a>
            {sourceIsPublic && (
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex size-10 items-center justify-center rounded-sm text-ink-2 transition-colors hover:text-ink-1"
                aria-label="Mozia Core on GitHub"
              >
                <Github className="size-5" aria-hidden />
              </a>
            )}
            <Link
              href="/#get-started"
              className={cn(buttonVariants({ size: "sm" }), "ml-3")}
              data-mz-event="click_get_started"
              data-mz-placement="header"
            >
              Get started
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-ink-1 transition-colors hover:bg-white/5 md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </nav>
      </Container>

      <div id={menuId} hidden={!open} className="border-t border-white/8 bg-navy md:hidden">
        <Container className="py-3">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => close()}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center rounded-sm px-1 text-base font-semibold text-ink-1",
                    isCurrent(item.href) && "text-brand-300",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.docs.home}
                className="flex min-h-12 items-center rounded-sm px-1 text-base font-semibold text-ink-1"
              >
                Docs
              </a>
            </li>
          </ul>
          <Link
            href="/#get-started"
            onClick={() => close()}
            className={cn(buttonVariants(), "mt-3 mb-2 w-full")}
            data-mz-event="click_get_started"
            data-mz-placement="mobile_menu"
          >
            Get started
          </Link>
        </Container>
      </div>
    </header>
  );
}
