import { Container } from "./Container";

// Flat navy band for inner pages. The diagonal edge stays unique to the home hero.
export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-white/8 bg-navy">
      <Container className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <h1 className="t-h1 text-off-white">{title}</h1>
        {children && <div className="t-lede mt-4 max-w-[44rem] text-ink-2">{children}</div>}
      </Container>
    </div>
  );
}
