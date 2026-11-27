import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";

const NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Architecture", href: "#architecture" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Final Project", href: "#final-project" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#overview" aria-label="PayFlow Masterclass — back to top">
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
              An interactive preview of the PayFlow masterclass curriculum:
              building a production-grade payment platform with Spring Boot and
              Spring Cloud.
            </p>
            <p className="mt-3 max-w-xs text-[10px] leading-relaxed text-faint">
              Demo data only. No live transactions are shown or implied.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Sections
            </h2>
            <ul className="mt-3 space-y-2">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Course details
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li>15 modules · 23 hours</li>
              <li>12 independently deployable services</li>
              <li>Java · Spring Boot · Spring Cloud</li>
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent"
                />
                In preparation
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] text-faint">
            © 2026 PayFlow Masterclass
          </p>
          <p className="font-mono text-[10px] text-faint">
            Curriculum preview · no launch date announced
          </p>
        </div>
      </Container>
    </footer>
  );
}
