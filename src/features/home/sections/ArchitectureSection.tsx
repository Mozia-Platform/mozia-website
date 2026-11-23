"use client";

import { motion } from "framer-motion";
import { Monitor, Package, Server, Database, Radio, Zap } from "lucide-react";
import { Container } from "@/features/shared/components/Container";

const flow = [
  { icon: Monitor, label: "Client", description: "Web, mobile, server" },
  { icon: Package, label: "SDK or REST", description: "JS, RN, Flutter, iOS, Android" },
  { icon: Server, label: "Mozia API", description: "REST & LiveQuery" },
  { icon: Database, label: "Database", description: "PostgreSQL 16" },
  { icon: Radio, label: "Transport", description: "Reverb (Pusher protocol)" },
  { icon: Zap, label: "Realtime", description: "Beta, best effort" },
];

export function ArchitectureSection() {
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
            How it works
          </h2>
          <p className="mt-4 text-zinc-400">
            A simple flow from your app to realtime updates.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-16 overflow-x-auto pb-4"
        >
          <div className="flex min-w-max items-center justify-center gap-2 px-4">
            {flow.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-center gap-2"
              >
                <div className="flex flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/50 px-5 py-4 transition-colors hover:border-zinc-700">
                  <item.icon className="h-8 w-8 text-zinc-400" />
                  <span className="mt-2 font-semibold">{item.label}</span>
                  <span className="text-xs text-zinc-500">{item.description}</span>
                </div>
                {i < flow.length - 1 && (
                  <span className="text-zinc-600" aria-hidden>
                    →
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
