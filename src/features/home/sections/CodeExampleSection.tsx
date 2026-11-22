"use client";

import { motion } from "framer-motion";
import { Container } from "@/features/shared/components/Container";
import { CopyButton } from "@/components/ui/copy-button";

const codeExample = `import { Mozia } from '@mozia/js';

const mozia = new Mozia({
  serverURL: 'https://your-mozia-server.example',
  appKey: 'your-public-app-key', // a public key; never ship a secret key
  // Realtime (Beta) needs your Reverb settings, passed explicitly:
  reverbKey: 'your-reverb-app-key',
  reverbHost: 'your-mozia-server.example',
  reverbPort: 443,
  reverbSecure: true,
});

const { data } = await mozia.auth.login(appId, { email, password });
const client = mozia.withSession(data.session_token);

// Records are addressed by numeric collection id.
await client.records.create(appId, collectionId, { title: 'Hello Mozia', done: false, priority: 2 });

const page = await client.records.query(appId, collectionId, {
  where: { done: false },
  order: '-priority',
  limit: 20,
});

// Live queries subscribe by collection name. Delivery is best effort.
const unsubscribe = await client.livequery.subscribe(appId, 'todos',
  { where: { done: false } },
  { onEnter: (r) => console.log('created', r), onError: (e) => console.warn(e.code) },
);`;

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
            Create records, query collections, and subscribe to changes with a few lines of code. Shown with @mozia/js 0.3.0, a release candidate that is not on npm yet (npm has 0.2.0).
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative mx-auto mt-16 max-w-2xl"
        >
          <CopyButton text={codeExample} />
          <pre className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 pr-12 text-sm">
            <code className="text-zinc-300">{codeExample}</code>
          </pre>
        </motion.div>
      </Container>
    </section>
  );
}
