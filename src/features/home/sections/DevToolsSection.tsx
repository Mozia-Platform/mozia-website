"use client";

import { motion } from "framer-motion";
import { Search, Bug, RotateCcw, Radio } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { DevToolsMock } from "../components/DevToolsMock";
import { siteConfig } from "@/lib/config";

const tools = [
  {
    icon: Search,
    title: "Query Playground",
    description: "Test queries against collections. Build where, order, limit and run live.",
    mock: "query" as const,
  },
  {
    icon: Search,
    title: "Query Analyzer",
    description: "Inspect SQL execution plans. See index usage, cost, and rows examined.",
    mock: "query" as const,
  },
  {
    icon: Radio,
    title: "Realtime Tester",
    description: "Test live subscriptions. Subscribe to collections with where/order filters.",
    mock: "subscription" as const,
  },
  {
    icon: Bug,
    title: "Event Inspector",
    description: "Monitor platform events. Track created, updated, deleted in real time.",
    mock: "api" as const,
  },
  {
    icon: Bug,
    title: "API Debugger",
    description: "Trace REST requests and responses. Debug ACL, validation, and server logic.",
    mock: "api" as const,
  },
  {
    icon: RotateCcw,
    title: "Time Travel",
    description: "Replay events and state changes. Debug complex flows with full visibility.",
    mock: "time" as const,
  },
  {
    icon: Radio,
    title: "Subscription Visualizer",
    description: "Visualize realtime connections. Monitor active subscriptions and event streams.",
    mock: "subscription" as const,
  },
  {
    icon: Bug,
    title: "Event Logs",
    description: "System event logs. Audit and debug application activity.",
    mock: "api" as const,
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
            Debug, inspect, and optimize with tools designed for Mozia. Off by default: a
            deployment enables them with <code>MOZIA_DEVTOOLS_ENABLED</code>.
          </p>
          <a
            href={siteConfig.links.docs}
            className="mt-4 inline-block text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            See DevTools in action →
          </a>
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
          {tools.map((item) => (
            <motion.div
              key={item.title}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            >
              <Card className="h-full">
                <CardHeader>
                  <item.icon className="h-8 w-8 text-zinc-400" />
                  <CardTitle className="mt-2">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <DevToolsMock type={item.mock} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
