"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, MessageCircle, ShoppingBag, Users } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const examples = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Create a blog with posts, comments, and realtime updates.",
    href: "https://mozia-platform.github.io/mozia-docs/examples/blog",
  },
  {
    icon: MessageCircle,
    title: "Chat App",
    description: "Build a realtime chat application with rooms and presence.",
    href: "https://mozia-platform.github.io/mozia-docs/examples/chat-app",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "Product catalog, cart, and checkout with Mozia.",
    href: "https://mozia-platform.github.io/mozia-docs/examples/ecommerce",
  },
  {
    icon: Users,
    title: "Social Network",
    description: "Profiles, feeds, and social features.",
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
                    <CardTitle className="mt-2">{ex.title}</CardTitle>
                    <CardDescription>{ex.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
