"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What does Mozia cost?",
    a: "Mozia Core is free and open source under the Apache License 2.0. You pay only for the infrastructure you run it on.",
  },
  {
    q: "Is there a hosted or cloud version?",
    a: "No. Mozia is self-hosted only. There is no hosted service, free tier, usage limit or paid plan.",
  },
  {
    q: "What do I need to run it?",
    a: "PHP 8.2 or newer and PostgreSQL 16, the engine Core 1.0 was qualified on. Redis and a Reverb server are optional; Reverb is needed only for realtime (Beta).",
  },
  {
    q: "Is support available?",
    a: "There is no paid support offering. Bug reports and questions go to the issue tracker of the repository concerned.",
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-24"
    >
      <h2 className="mb-8 text-center text-2xl font-bold">Frequently asked questions</h2>
      <div className="mx-auto max-w-2xl space-y-2">
        {faqs.map((faq, i) => (
          <div
            key={faq.q}
            className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium text-zinc-50 hover:bg-zinc-800/30 transition-colors"
            >
              {faq.q}
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-zinc-800 px-6 py-4 text-sm text-zinc-400">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
