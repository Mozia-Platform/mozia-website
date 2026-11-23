"use client";

import { motion } from "framer-motion";
import {
  Radio,
  Search,
  Wrench,
  Database,
  FolderOpen,
  Shield,
  Github,
  KeyRound,
} from "lucide-react";
import { Container } from "@/features/shared/components/Container";

// What Mozia Core 1.0 ships. Source: Core docs-site/guide/features.md.
const features = [
  { icon: Database, title: "Collections & Records", description: "Typed fields, JSON records, PostgreSQL 16" },
  { icon: Search, title: "Query Engine", description: "Parse-style operators, filters, cursor pagination" },
  { icon: KeyRound, title: "App Users & Keys", description: "Signup, sessions, public and secret keys" },
  { icon: Shield, title: "ACL & Roles", description: "Collection grants and record ACLs, closed by default" },
  { icon: FolderOpen, title: "File Storage", description: "Local or S3-compatible, 50 MiB per file" },
  { icon: Radio, title: "Realtime (Beta)", description: "Live queries over Reverb, best effort" },
  { icon: Wrench, title: "DevTools (opt-in)", description: "Enabled with MOZIA_DEVTOOLS_ENABLED" },
  { icon: Github, title: "Open Source", description: "Apache 2.0 licensed, self-hosted" },
];

// Present in the API surface but refused by Core 1.0. Client SDKs refuse these locally
// with CLIENT_UNSUPPORTED; a server key sees 501 / 503.
const notInCore = [
  { title: "Push notifications", detail: "push/send answers 501 PUSH_UNAVAILABLE" },
  { title: "Cloud functions and hooks", detail: "answers 503 CLOUD_CODE_DISABLED" },
  { title: "Payments", detail: "not supported in 1.0" },
  { title: "Hosted service", detail: "not offered; Mozia is self-hosted" },
];

export function FeaturesGridSection() {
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
            Everything you need
          </h2>
          <p className="mt-4 text-zinc-400">
            What Mozia Core 1.0 ships today.
          </p>
        </motion.div>
        <motion.div
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.1 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((item) => (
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
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
          <h3 className="font-semibold">Not in Core 1.0</h3>
          <p className="mt-1 text-sm text-zinc-500">
            The client SDKs refuse push and functions locally with <code>CLIENT_UNSUPPORTED</code>.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-zinc-400 sm:grid-cols-2">
            {notInCore.map((item) => (
              <li key={item.title}>
                <span className="text-zinc-300">{item.title}</span>: {item.detail}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
