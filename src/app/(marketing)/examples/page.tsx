"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, MessageCircle, ShoppingBag, Users } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/config";

// Illustrative data models. They are not published sample apps: the only worked example
// is the one in Core's docs (siteConfig.links.exampleApp).
const examples = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Posts and comments, with drafts readable only by their author.",
    collections: ["posts", "comments"],
    realtime: "Live query on new comments (Beta)",
  },
  {
    icon: MessageCircle,
    title: "Chat App",
    description: "Rooms and messages, with record ACLs limiting who reads a room.",
    collections: ["rooms", "messages"],
    realtime: "Live query on new messages per room (Beta)",
  },
  {
    icon: ShoppingBag,
    title: "Catalog and orders",
    description: "Products, carts and orders. Payment processing is not part of Core 1.0.",
    collections: ["products", "orders", "cart_items"],
    realtime: "Live query on order status (Beta)",
  },
  {
    icon: Users,
    title: "Social Network",
    description: "Profiles, posts, likes and follows.",
    collections: ["profiles", "posts", "likes", "follows"],
    realtime: "Live query on new posts and likes (Beta)",
  },
];

export default function ExamplesPage() {
  return (
    <div className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight">Examples</h1>
          <p className="mt-4 text-zinc-400">
            Data models that fit Mozia Core 1.0. For a complete, runnable walkthrough, follow
            the{" "}
            <Link
              href={siteConfig.links.exampleApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
            >
              example app in the Core docs
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            .
          </p>
        </motion.div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {examples.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <ex.icon className="h-10 w-10 text-zinc-400" />
                  <CardTitle className="mt-2">{ex.title}</CardTitle>
                  <CardDescription>{ex.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="text-xs font-medium text-zinc-500">Collections:</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {ex.collections.map((c) => (
                        <span key={c} className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs text-zinc-400">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-zinc-500">Realtime:</span>
                    <p className="mt-1 text-sm text-zinc-400">{ex.realtime}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
