"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What counts as a request?",
    a: "Each API call (query, create, update, delete, auth, etc.) counts as one request. WebSocket connections for realtime are billed separately.",
  },
  {
    q: "Can I self-host?",
    a: "Yes. The Mozia core is open source and self-hostable. The hosted Mozia Cloud billing and orchestration layer is private.",
  },
  {
    q: "What's included in Pro?",
    a: "Pro includes higher request limits, priority support, and advanced analytics. Contact us for pricing.",
  },
  {
    q: "How do I upgrade?",
    a: "Upgrade anytime from the dashboard or contact us for Team plans. Your data migrates seamlessly.",
  },
  {
    q: "Is there a free tier?",
    a: "Yes. The Free cloud tier currently includes 50K requests/month, 10K records, 100 MB storage, and 100 realtime connections.",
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
