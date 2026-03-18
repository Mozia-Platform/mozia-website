"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { Container } from "@/features/shared/components/Container";

const withoutMozia = [
  "Debugging backend is hard",
  "Realtime is a black box",
  "ACL failures are opaque",
  "No visibility into events",
];

const withMozia = [
  "See queries, SQL plans, execution",
  "See what subscriptions match, event flow",
  "Trace requests, inspect ACL decisions",
  "Event Inspector, Time Travel",
];

export function WhyMoziaSection() {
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
            Why Mozia?
          </h2>
          <p className="mt-4 text-zinc-400">
            Backend platforms are powerful—until something breaks. Mozia gives you visibility.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2"
        >
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
            <div className="flex items-center gap-2 text-zinc-500">
              <X className="h-5 w-5" />
              <h3 className="font-semibold">Without Mozia</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {withoutMozia.map((item, i) => (
                <li key={item} className="text-sm text-zinc-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="h-5 w-5" />
              <h3 className="font-semibold">With Mozia</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {withMozia.map((item, i) => (
                <li key={item} className="text-sm text-zinc-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
