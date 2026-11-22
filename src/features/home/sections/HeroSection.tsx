"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ArrowRight } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { siteConfig } from "@/lib/config";

const codeSnippet = `import { Mozia } from '@mozia/js';

const mozia = new Mozia({
  serverURL: 'https://your-mozia-server.example',
  appKey: 'your-public-app-key', // a public key; never ship a secret key
});

// Writes need a signed-in app user.
const { data } = await mozia.auth.login(appId, { email, password });
const client = mozia.withSession(data.session_token);

const collectionId = 1; // collections are addressed by numeric id
await client.records.create(appId, collectionId, {
  title: 'Hello Mozia',
});`;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <Container>
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Build backends you can actually debug.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
              An open-source, self-hosted backend platform: typed collections, a Parse-style query engine, access control that is closed by default, and Beta realtime.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href={siteConfig.links.docs}>
                <Button size="lg" className="gap-2">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Button variant="secondary" size="lg" className="gap-2">
                  <Github className="h-5 w-5" />
                  GitHub
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-16"
          >
            <CopyButton text={codeSnippet} />
            <pre className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 pr-12 text-sm">
              <code className="text-zinc-300">{codeSnippet}</code>
            </pre>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
