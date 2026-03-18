"use client";

import Link from "next/link";
import { Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "./Container";
import { siteConfig } from "@/lib/config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight text-zinc-50">
            Mozia
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href={siteConfig.links.docs}
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
            >
              Docs
            </Link>
            <Link
              href="/examples"
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
            >
              Examples
            </Link>
            <Link
              href="/pricing"
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
            >
              Pricing
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-50"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
              <span className="flex items-center gap-1 text-xs">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {siteConfig.githubStars}
            </span>
            </a>
            <Link href={siteConfig.links.docs}>
              <Button>Start Building</Button>
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}
