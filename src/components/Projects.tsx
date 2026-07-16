import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <CodeSection id="proyectos" index="04" label="Proyectos">
      <p className="m-0 max-w-2xl text-muted">
        Todos los proyectos abajo giran en torno a un mismo problema: hacer que el ERP Profit
        Plus hable con el resto del negocio — apps móviles, dashboards, CRM y, ahora, lenguaje
        natural.
      </p>

      <div className="mt-10 flex items-baseline gap-3.5 font-mono text-xs tracking-[1.5px] text-muted uppercase sm:mt-14">
        <span>Trabajo destacado</span>
        <span className="h-px flex-1 bg-line" />
        <span>{featured.length} proyectos</span>
      </div>
      <div className="flex flex-col">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <ProjectCard project={p} index={i + 1} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16 flex items-baseline gap-3.5 border-t border-line pt-10 font-mono text-xs tracking-[1.5px] text-muted uppercase">
        <span>Índice completo</span>
        <span className="h-px flex-1 bg-line" />
        <span>{projects.length} sistemas</span>
      </div>
      <div className="mt-6 flex flex-col border-t border-line">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 40}>
            <a
              href={p.repo ?? "#proyectos"}
              target={p.repo ? "_blank" : undefined}
              rel={p.repo ? "noopener noreferrer" : undefined}
              className="grid grid-cols-[38px_minmax(0,1.1fr)_minmax(0,1.4fr)_auto] items-baseline gap-4 border-b border-line px-2 py-4 text-ink transition-colors hover:bg-panel sm:gap-6"
            >
              <span className="font-mono text-xs text-accent">
                {String(i + featured.length + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 truncate font-medium">
                {p.name}
                {p.repo && <span className="ml-1.5 text-accent">↗</span>}
              </span>
              <span className="hidden min-w-0 truncate text-[0.92rem] text-muted sm:inline">
                {p.tagline}
              </span>
              <span className="whitespace-nowrap font-mono text-[11px] text-muted">
                {p.stack.slice(0, 2).join(" · ")}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </CodeSection>
  );
}
