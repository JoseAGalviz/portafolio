import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const links = [
  { label: "Email", value: "ing.josearaqueg@gmail.com", href: "mailto:ing.josearaqueg@gmail.com" },
  { label: "GitHub", value: "@JoseAGalviz ↗", href: "https://github.com/JoseAGalviz" },
];

export default function Contact() {
  return (
    <CodeSection id="contacto" index="05" label="Contacto">
      <Reveal>
        <h2 className="m-0 max-w-[19ch] text-[clamp(1.9rem,5vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-ink">
          ¿Construimos algo que tenga que hablar{" "}
          <span className="text-accent">con todo lo demás?</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line sm:mt-16 sm:grid-cols-2">
          {links.map((l) => {
            const isExternal = l.href.startsWith("http");
            return (
              <a
                key={l.label}
                href={l.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="flex flex-col gap-2 bg-base p-6 text-ink transition-colors hover:bg-panel"
              >
                <span className="font-mono text-[11px] tracking-wide text-muted uppercase">
                  {l.label}
                </span>
                <span className="font-mono text-sm">{l.value}</span>
              </a>
            );
          })}
        </div>
      </Reveal>
    </CodeSection>
  );
}
