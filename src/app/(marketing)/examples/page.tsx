"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, MessageCircle, ShoppingBag, Users } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const examples = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Posts, comments, and realtime updates. Query posts, publish drafts, live comments.",
    collections: ["posts", "comments", "users"],
    realtime: "LiveQuery for new comments",
    href: "https://mozia-platform.github.io/mozia-docs/examples/blog",
  },
  {
    icon: MessageCircle,
    title: "Chat App",
    description: "Rooms, messages, and presence. Real-time messaging with WebSockets.",
    collections: ["rooms", "messages", "users"],
    realtime: "LiveQuery for new messages per room",
    href: "https://mozia-platform.github.io/mozia-docs/examples/chat-app",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "Product catalog, cart, and checkout. Orders, inventory, and payments.",
    collections: ["products", "orders", "cart_items", "users"],
    realtime: "LiveQuery for order status updates",
    href: "https://mozia-platform.github.io/mozia-docs/examples/ecommerce",
  },
  {
    icon: Users,
    title: "Social Network",
    description: "Profiles, feeds, likes, comments, follows. Build a social backend.",
    collections: ["users", "posts", "likes", "comments", "follows"],
    realtime: "LiveQuery for new posts, likes, and notifications",
    href: "https://mozia-platform.github.io/mozia-docs/examples/social-network",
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
            Learn by example. See how others build with Mozia.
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
              <Link href={ex.href} target="_blank" rel="noopener noreferrer">
                <Card className="h-full transition-colors hover:border-zinc-600">
                  <CardHeader>
                    <ex.icon className="h-10 w-10 text-zinc-400" />
                    <CardTitle className="mt-2 flex items-center gap-2">
                      {ex.title}
                      <ExternalLink className="h-4 w-4 text-zinc-500" />
                    </CardTitle>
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
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
