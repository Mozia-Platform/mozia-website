"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

const tiers = [
  { name: "Free", price: "$0", description: "Get started", features: ["Limited usage", "Community support", "Self-hosting"], cta: "Get Started", href: siteConfig.links.docs, recommended: false },
  { name: "Pro", price: "Custom", description: "For teams", features: ["More requests", "Realtime scaling", "Priority support"], cta: "Contact", href: siteConfig.links.github, recommended: true },
  { name: "Team", price: "Custom", description: "Enterprise", features: ["High limits", "Dedicated support", "SLA"], cta: "Contact", href: siteConfig.links.github, recommended: false },
];

export default function PricingPage() {
  return (
    <div className="py-24">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight">Pricing</h1>
          <p className="mt-4 text-zinc-400">Choose the plan that fits your needs.</p>
        </motion.div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div key={tier.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className={tier.recommended ? "border-emerald-500/50 ring-2 ring-emerald-500/20" : ""}>
                <CardHeader>
                  {tier.recommended && <span className="mb-2 inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">Recommended</span>}
                  <CardTitle>{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4 text-3xl font-bold">{tier.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                        <Check className="h-4 w-4 text-emerald-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={tier.href} className="mt-6 block">
                    <Button className="w-full" variant={tier.recommended ? "default" : "secondary"}>{tier.cta}</Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
