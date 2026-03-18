"use client";

import { motion } from "framer-motion";
import { Container } from "@/features/shared/components/Container";

const codeExample = `import { Mozia } from '@mozia/js';

const mozia = new Mozia({
  serverURL: 'https://your-server.com',
  appKey: 'your-app-key',
});

const client = mozia.withSession(sessionToken);

// Create a record in one call
await client.records.create(appId, 'posts', {
  title: 'Hello Mozia',
  content: 'Build backends faster.',
  publishedAt: new Date().toISOString(),
});`;

export function CodeExampleSection() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple by design
          </h2>
          <p className="mt-4 text-zinc-400">
            Create records, query collections, and subscribe to changes with a few lines of code.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-16 max-w-2xl"
        >
          <pre className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 text-sm">
            <code className="text-zinc-300">{codeExample}</code>
          </pre>
        </motion.div>
      </Container>
    </section>
  );
}
