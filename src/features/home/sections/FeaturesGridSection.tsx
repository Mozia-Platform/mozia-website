"use client";

import { motion } from "framer-motion";
import {
  Radio,
  Search,
  Wrench,
  Cloud,
  Bell,
  FolderOpen,
  Shield,
  Github,
} from "lucide-react";
import { Container } from "@/features/shared/components/Container";

const features = [
  { icon: Radio, title: "Realtime Subscriptions", description: "LiveQuery for instant updates" },
  { icon: Search, title: "Query Engine", description: "Parse-style operators & filters" },
  { icon: Wrench, title: "DevTools", description: "Debug with built-in tools" },
  { icon: Cloud, title: "Cloud Functions", description: "Server-side logic & hooks" },
  { icon: Bell, title: "Push Notifications", description: "FCM & APNS support" },
  { icon: FolderOpen, title: "File Storage", description: "ACL-aware uploads" },
  { icon: Shield, title: "ACL & Roles", description: "Role-based access control" },
  { icon: Github, title: "Open Source", description: "Apache 2.0 licensed" },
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
            A complete backend platform in one place.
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
      </Container>
    </section>
  );
}
