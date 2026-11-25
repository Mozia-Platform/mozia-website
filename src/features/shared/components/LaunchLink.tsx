import { siteConfig, sourceIsPublic } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * A link to GitHub source or the Core docs. While the repositories are private
 * (siteConfig.launch.sourcePublic === false) it renders `fallback` as plain text instead,
 * so nothing presents an unreachable page as reachable.
 */
export function LaunchLink({
  href,
  children,
  fallback = siteConfig.launchNotice,
  className,
}: {
  href: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}) {
  if (!sourceIsPublic) return <>{fallback}</>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("mz-link", className)}>
      {children}
    </a>
  );
}
