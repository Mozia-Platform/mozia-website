"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const rows = [
  { feature: "Requests/month", free: "50K", pro: "1M", team: "Custom" },
  { feature: "Records", free: "10K", pro: "100K", team: "Custom" },
  { feature: "Storage", free: "100 MB", pro: "10 GB", team: "Custom" },
  { feature: "Realtime connections", free: "100", pro: "1K", team: "Custom" },
  { feature: "DevTools", free: true, pro: true, team: true },
  { feature: "Realtime", free: true, pro: true, team: true },
  { feature: "Support", free: "Community", pro: "Priority", team: "Dedicated" },
  { feature: "Self-hosting", free: true, pro: true, team: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto h-5 w-5 text-emerald-500" />
    ) : (
      <span className="text-zinc-500">—</span>
    );
  }
  return <span className="text-zinc-300">{value}</span>;
}

export function ComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-24"
    >
      <h2 className="mb-8 text-center text-2xl font-bold">Compare plans</h2>
      <div className="overflow-x-auto rounded-2xl border border-zinc-800">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50">
              <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">
                Feature
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">
                Free
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">
                Pro
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">
                Team
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.feature}
                className="border-b border-zinc-800/50 last:border-0"
              >
                <td className="px-6 py-4 text-sm text-zinc-300">{row.feature}</td>
                <td className="px-6 py-4 text-center">
                  <Cell value={row.free} />
                </td>
                <td className="px-6 py-4 text-center">
                  <Cell value={row.pro} />
                </td>
                <td className="px-6 py-4 text-center">
                  <Cell value={row.team} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
