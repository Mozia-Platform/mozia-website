"use client";

interface DevToolsMockProps {
  type: "query" | "api" | "time" | "subscription";
}

export function DevToolsMock({ type }: DevToolsMockProps) {
  if (type === "query") {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-3 font-mono text-xs">
        <div className="mb-2 flex items-center gap-2 text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Query Plan
        </div>
        <pre className="overflow-x-auto text-zinc-400">
{`EXPLAIN SELECT * FROM records
WHERE collection_id = 1
  AND data->>'status' = 'active'
  ORDER BY created_at DESC
  LIMIT 20;

Seq Scan on records
  Filter: (data->>'status' = 'active')
  Rows: 42`}
        </pre>
      </div>
    );
  }

  if (type === "api") {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-3 font-mono text-xs">
        <div className="mb-2 flex items-center gap-2 text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          POST /api/apps/1/collections/1/records
        </div>
        <div className="space-y-2">
          <div>
            <span className="text-zinc-500">Request:</span>
            <pre className="mt-1 text-zinc-400">{`{ "data": { "title": "Hello" } }`}</pre>
          </div>
          <div>
            <span className="text-emerald-500">Response 201:</span>
            <pre className="mt-1 text-zinc-400">{`{ "data": { "id": 42, ... } }`}</pre>
          </div>
        </div>
      </div>
    );
  }

  if (type === "time") {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-3 font-mono text-xs">
        <div className="mb-2 flex items-center gap-2 text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Version History
        </div>
        <div className="space-y-1 text-zinc-400">
          <div className="flex justify-between">
            <span>v3</span>
            <span className="text-zinc-500">2m ago</span>
          </div>
          <div className="flex justify-between">
            <span>v2</span>
            <span className="text-zinc-500">1h ago</span>
          </div>
          <div className="flex justify-between text-emerald-400">
            <span>v1</span>
            <span className="text-zinc-500">Created</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "subscription") {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-3 font-mono text-xs">
        <div className="mb-2 flex items-center gap-2 text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
          Live Subscriptions
        </div>
        <div className="space-y-1 text-zinc-400">
          <div>posts • where: status=published</div>
          <div>comments • where: post_id=123</div>
          <div className="text-zinc-500">2 active</div>
        </div>
      </div>
    );
  }

  return null;
}
