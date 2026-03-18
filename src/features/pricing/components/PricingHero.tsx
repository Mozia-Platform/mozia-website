"use client";

import { motion } from "framer-motion";

export function PricingHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl text-center"
    >
      <h1 className="text-4xl font-bold tracking-tight">Simple, transparent pricing</h1>
      <p className="mt-4 text-zinc-400">Start free. Scale when you need to.</p>
    </motion.div>
  );
}
