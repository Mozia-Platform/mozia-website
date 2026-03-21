"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, BookOpen } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

export function CTASection() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900/50 px-8 py-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Start building with Mozia today
          </h2>
          <p className="mt-4 text-zinc-400">
            Get up and running in minutes with a self-hosted backend built for developers.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href={siteConfig.links.docs}>
              <Button size="lg" className="gap-2">
                <BookOpen className="h-5 w-5" />
                View Docs
              </Button>
            </Link>
            <Link href={siteConfig.links.docs}>
              <Button variant="secondary" size="lg">
                Get Started
              </Button>
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Button variant="ghost" size="lg" className="gap-2">
                <Github className="h-5 w-5" />
                GitHub
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
