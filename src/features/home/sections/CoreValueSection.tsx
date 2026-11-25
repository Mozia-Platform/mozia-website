"use client";

import { motion } from "framer-motion";
import { Zap, Radio, Server, Code2 } from "lucide-react";
import { Container } from "@/features/shared/components/Container";

const values = [
  {
    icon: Zap,
    title: "Backend without boilerplate",
    description: "Define collections, grant access, and ship. Runs on PHP 8.2+ and PostgreSQL 16; Redis is optional.",
  },
  {
    icon: Radio,
    title: "Realtime (Beta)",
    description: "Live queries over Reverb. Best effort, at most once: reload from the API after a reconnect.",
  },
  {
    icon: Server,
    title: "Full control with self-hosting",
    description: "Deploy on your infrastructure. Your data stays yours. No vendor lock-in.",
  },
  {
    icon: Code2,
    title: "Built for developers",
    description: "REST API, a CLI, and SDKs for JavaScript and React Native (on npm), and Flutter, iOS and Android (release candidates).",
  },
];

export function CoreValueSection() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Mozia
          </h2>
          <p className="mt-4 text-zinc-400">
            Everything you need to build and ship modern backends.
          </p>
        </motion.div>
        <motion.div
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.1 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((item) => (
            <motion.div
              key={item.title}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 transition-colors hover:border-zinc-700"
            >
              <item.icon className="h-8 w-8 text-zinc-400" />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
