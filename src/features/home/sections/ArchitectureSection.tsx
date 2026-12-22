import { Container } from "@/features/shared/components/Container";
import { Reveal } from "@/features/shared/components/Reveal";
import { ArchitectureDiagram } from "@/features/home/components/ArchitectureDiagram";

export function ArchitectureSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="architecture-title"
      className="border-t border-divider bg-bg-alt py-20 lg:py-30"
    >
      <Container>
        <Reveal className="max-w-[44rem]">
          <h2 id="architecture-title" className="t-h2 text-ink-1">
            How a request flows
          </h2>
          <p className="t-lede mt-4 text-ink-2">
            Your app calls the REST API with a public key and an app-user session. Mozia Core
            validates the request against your schema and record ACLs, reads or writes your
            database, and returns JSON — all on servers you run.
          </p>
        </Reveal>

        <Reveal className="mt-10 lg:mt-14" delay={0.05}>
          <ArchitectureDiagram />
        </Reveal>
      </Container>
    </section>
  );
}
