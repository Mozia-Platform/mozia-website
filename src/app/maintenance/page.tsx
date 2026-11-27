import type { Metadata } from "next";
import Image from "next/image";
import { LaunchLink } from "@/features/shared/components/LaunchLink";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Maintenance",
  robots: { index: false },
};

// Served by the server with a 503 status while ~/mozia.zossia.com/.maintenance exists
// (deploy/htaccess/root.htaccess). It is not linked from anywhere.
export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-2.5 text-ink-1">
          <Image src="/brand/mozia-icon.svg" alt="" width={36} height={34} unoptimized priority />
          <span className="text-2xl font-extrabold tracking-[-0.02em]">Mozia</span>
        </div>
        <h1 className="t-h2 text-off-white">Mozia is under maintenance</h1>
        <p className="text-ink-2">
          We&apos;re making things better. {siteConfig.maintenanceEta}.
        </p>
        <p className="text-sm text-ink-3">
          <LaunchLink href={siteConfig.links.github} fallback={null}>
            Mozia Core on GitHub
          </LaunchLink>
        </p>
      </div>
    </div>
  );
}
