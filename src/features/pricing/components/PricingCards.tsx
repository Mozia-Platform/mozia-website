"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Get started with Mozia",
    limits: ["50K requests/month", "10K records", "100 MB storage", "100 realtime connections"],
    features: ["All core features", "DevTools", "Realtime", "Community support", "Self-hosting"],
    cta: "Get Started",
    href: siteConfig.links.docs,
    recommended: false,
    badge: null,
  },
  {
    name: "Pro",
    price: "Custom",
    description: "For growing teams",
    limits: ["1M requests/month", "100K records", "10 GB storage", "1K realtime connections"],
    features: ["Everything in Free", "Realtime scaling", "Priority support", "Advanced analytics"],
    cta: "Contact Sales",
    href: siteConfig.links.github,
    recommended: true,
    badge: "Most popular",
  },
  {
    name: "Team",
    price: "Custom",
    description: "For enterprises",
    limits: ["Custom limits", "Unlimited apps", "Unlimited collections"],
    features: ["Everything in Pro", "Dedicated support", "SLA guarantee", "Custom integrations"],
    cta: "Contact Sales",
    href: siteConfig.links.github,
    recommended: false,
    badge: null,
  },
];

export function PricingCards() {
  return (
    <div className="mt-16 grid gap-8 lg:grid-cols-3">
      {tiers.map((tier, i) => (
        <motion.div
          key={tier.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card
            className={`h-full ${
              tier.recommended ? "border-emerald-500/50 ring-2 ring-emerald-500/20" : ""
            }`}
          >
            <CardHeader>
              {tier.badge && (
                <span className="mb-2 inline-block w-fit rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400">
                  {tier.badge}
                </span>
              )}
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <div className="mt-4 text-3xl font-bold">{tier.price}</div>
              <ul className="mt-2 space-y-1 text-sm text-zinc-500">
                {tier.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={tier.href} className="mt-6 block">
                <Button
                  className="w-full"
                  variant={tier.recommended ? "default" : "secondary"}
                >
                  {tier.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
