import type { Project } from "@/data/projects";
import { TextToSqlMockup, ProfitApiMockup, AuditoriaMockup, CrmMockup } from "./ProjectMockups";

const mockups: Record<string, () => React.JSX.Element> = {
  "text-to-sql-erp": TextToSqlMockup,
  "profit-api": ProfitApiMockup,
  "sistema-auditoria": AuditoriaMockup,
  "crm-pro": CrmMockup,
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Mockup = mockups[project.id];

  return (
    <article className="group grid grid-cols-1 gap-6 border-t border-line py-[clamp(28px,4vw,44px)] transition-[padding,background-color] duration-300 hover:bg-panel hover:pl-4">
      {Mockup && <Mockup />}

      <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-3.5 flex items-baseline gap-4">
            <span className="font-mono text-[13px] text-accent">
              {String(index).padStart(2, "0")}
            </span>
            {project.category && (
              <span className="border border-line px-2.5 py-[3px] font-mono text-[11px] tracking-wide text-muted uppercase">
                {project.category}
              </span>
            )}
          </div>
          <h3 className="m-0 mb-2.5 flex items-center gap-3 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
            {project.name}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-mono text-[13px] font-normal tracking-wide text-accent uppercase hover:underline"
              >
                Repo ↗
              </a>
            )}
          </h3>
          <p className="m-0 font-mono text-[13px] leading-snug text-muted">{project.tagline}</p>
        </div>
        <div>
          <p className="m-0 mb-5.5 max-w-[54ch] text-base leading-relaxed text-ink">
            {project.description}
          </p>
          <ul className="m-0 mb-5.5 flex list-none flex-col gap-2.5 p-0">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[0.94rem] leading-relaxed text-ink">
                <span className="shrink-0 font-mono text-accent">→</span>
                {h}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11.5px]">
            {project.stack.map((s) => (
              <span key={s} className="border border-line px-2.5 py-1 text-muted">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
