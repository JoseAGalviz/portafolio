import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <CodeSection id="proyectos" index="04" filename="projects/index.ts">
      <p className="max-w-2xl text-zinc-400">
        Todos los proyectos abajo giran en torno a un mismo problema: hacer que el ERP Profit
        Plus hable con el resto del negocio — apps móviles, dashboards, CRM y, ahora, lenguaje
        natural.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 70} className="h-full min-w-0">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal
            key={p.id}
            delay={i * 70}
            className={`h-full min-w-0 ${p.id === "syncwareapp" ? "sm:col-span-2 lg:col-span-2" : ""}`}
          >
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </CodeSection>
  );
}
