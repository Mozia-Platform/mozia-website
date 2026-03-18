import Link from "next/link";
import { Github } from "lucide-react";
import { Container } from "./Container";
import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 bg-zinc-950 py-16">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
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
            <Link
              href="/open-source"
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
            >
              Open Source
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-zinc-50"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <span className="text-sm text-zinc-500">Apache 2.0</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
