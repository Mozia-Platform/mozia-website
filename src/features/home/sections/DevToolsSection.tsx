"use client";

import { motion } from "framer-motion";
import { Search, Bug, RotateCcw, Radio } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tools = [
  {
    icon: Search,
    title: "Query Analyzer",
    description: "Inspect and optimize your LiveQuery subscriptions. See exactly what data flows through.",
  },
  {
    icon: Bug,
    title: "API Debugger",
    description: "Trace REST requests and responses. Debug ACL, validation, and server logic.",
  },
  {
    icon: RotateCcw,
    title: "Time Travel",
    description: "Replay events and state changes. Debug complex flows with full visibility.",
  },
  {
    icon: Radio,
    title: "Subscription Visualizer",
    description: "Visualize realtime connections. Monitor active subscriptions and event streams.",
  },
];

export function DevToolsSection() {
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
            Built-in DevTools
          </h2>
          <p className="mt-4 text-zinc-400">
            Debug, inspect, and optimize with tools designed for Mozia.
          </p>
        </motion.div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <item.icon className="h-8 w-8 text-zinc-400" />
                  <CardTitle className="mt-2">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
