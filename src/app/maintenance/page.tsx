import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4">
      <div className="flex max-w-md flex-col items-center gap-8 text-center">
        <div className="text-3xl font-bold tracking-tight text-zinc-50">
          Mozia
        </div>
        <h1 className="text-2xl font-semibold text-zinc-100">
          Mozia is under maintenance
        </h1>
        <p className="text-zinc-400">
          We&apos;re making things better. {siteConfig.maintenanceEta}
        </p>
        <Link
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800/50 hover:text-zinc-50"
        >
          View on GitHub
        </Link>
      </div>
    </div>
  );
}
