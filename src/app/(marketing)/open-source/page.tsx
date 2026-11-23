"use client";

import { motion } from "framer-motion";
import { Github, Server, Shield, Code2 } from "lucide-react";
import { Container } from "@/features/shared/components/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

const points = [
  { icon: Code2, title: "Fully open source", description: "Mozia is open source on GitHub. Build without vendor lock-in." },
  { icon: Server, title: "Self-hosting available", description: "Deploy on your infrastructure. Your data, your control." },
  { icon: Shield, title: "Apache 2.0 license", description: "Use commercially, modify, and distribute freely." },
  { icon: Github, title: "Community driven", description: "Contributions welcome. Build the future of backend platforms." },
];

// SDK release state. None is part of the Core 1.0 support contract; the REST API is the
// supported interface. Source: Core docs-site/sdks/index.md.
const sdks = [
  { name: "JavaScript", pkg: "@mozia/js", status: "0.3.0 release candidate; npm has the older 0.2.0" },
  { name: "React Native", pkg: "@mozia/react-native", status: "0.2.0 candidate; not on npm (needs @mozia/js 0.3.0)" },
  { name: "Flutter", pkg: "mozia_flutter", status: "0.2.0 candidate; not on pub.dev" },
  { name: "iOS / Swift", pkg: "Mozia (Swift package)", status: "0.2.0 candidate; no release tag, so SwiftPM cannot resolve it yet" },
  { name: "Android / Kotlin", pkg: "mozia-android", status: "0.2.0 candidate; not on Maven Central, coordinates provisional" },
  { name: "CLI", pkg: "mozia-cli", status: "0.2.0 candidate; npm has the older 0.1.0" },
];

export default function OpenSourcePage() {
  return (
    <div className="py-24">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight">Open Source</h1>
          <p className="mt-4 text-zinc-400">Mozia is built in the open. Use it, extend it, contribute to it.</p>
        </motion.div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {points.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
              <item.icon className="h-10 w-10 text-zinc-400" />
              <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-zinc-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">SDKs</h2>
          <p className="mt-2 text-center text-sm text-zinc-400">
            Not yet released. Until each SDK ships, the REST API is the supported interface.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/50 text-zinc-400">
                  <th className="px-4 py-3 font-medium">SDK</th>
                  <th className="px-4 py-3 font-medium">Package</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {sdks.map((sdk) => (
                  <tr key={sdk.name} className="border-b border-zinc-800/50 last:border-0">
                    <td className="px-4 py-3 text-zinc-300">{sdk.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-zinc-400">{sdk.pkg}</td>
                    <td className="px-4 py-3 text-zinc-400">{sdk.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Realtime (Beta) runs over Reverb in every SDK; the iOS and Android socket clients are
            implemented in the 0.2.0 candidates and not yet released. Push and cloud functions
            need a server key, so the client SDKs refuse them locally with{" "}
            <code>CLIENT_UNSUPPORTED</code>.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-zinc-400">Follow development on GitHub.</p>
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="gap-2">
              <Github className="h-5 w-5" />
              View on GitHub
            </Button>
          </a>
        </motion.div>
      </Container>
    </div>
  );
}
