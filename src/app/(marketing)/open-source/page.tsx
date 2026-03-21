"use client";

import { motion } from "framer-motion";
import { Github, Server, Shield, Code2 } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

const points = [
  { icon: Code2, title: "Open core", description: "The Mozia core is open source on GitHub. The hosted Mozia Cloud billing layer remains private." },
  { icon: Server, title: "Self-hosting available", description: "Deploy on your infrastructure. Your data, your control." },
  { icon: Shield, title: "Apache 2.0 license", description: "Use commercially, modify, and distribute freely." },
  { icon: Github, title: "Community driven", description: "Contributions welcome. Build the future of backend platforms." },
];

export default function OpenSourcePage() {
  return (
    <div className="py-24">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight">Open Source</h1>
          <p className="mt-4 text-zinc-400">Mozia is built in the open. Use it, extend it, contribute to it.</p>
        </motion.div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {points.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
              <item.icon className="h-10 w-10 text-zinc-400" />
              <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-zinc-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-zinc-400">Star us on GitHub and join the community.</p>
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="gap-2">
              <Github className="h-5 w-5" />
              View on GitHub
            </Button>
          </a>
        </motion.div>
      </Container>
    </div>
  );
}
