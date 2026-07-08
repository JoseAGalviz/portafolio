import type { Project } from "@/data/projects";
import TiltCard from "./TiltCard";
import ProjectIcon from "./ProjectIcon";
import PhoneMockup, { SyncWareAppScreen, FinanzasAppScreen } from "./PhoneMockup";

const phoneBanners: Record<string, { badges: Parameters<typeof PhoneMockup>[0]["badges"]; Screen: () => React.JSX.Element }> = {
  syncwareapp: {
    Screen: SyncWareAppScreen,
    badges: [
      { label: "Offline-first", value: "Sync automático", side: "left", offset: "top-3" },
      { label: "Campo", value: "GPS + escaneo", side: "right", offset: "bottom-3" },
    ],
  },
  "finanzas-app": {
    Screen: FinanzasAppScreen,
    badges: [
      { label: "100% offline", value: "Sin backend", side: "left", offset: "top-3" },
      { label: "Multi-moneda", value: "USD · COP · VES", side: "right", offset: "bottom-3" },
    ],
  },
};

function extFor(stack: string[]) {
  if (stack.some((s) => s.includes("Python"))) return ".py";
  if (stack.some((s) => s.includes("PHP"))) return ".php";
  if (stack.some((s) => s.includes("TypeScript"))) return ".ts";
  if (stack.some((s) => s.includes("React Native"))) return ".jsx";
  return ".js";
}

export default function ProjectCard({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <TiltCard
      className={`panel-corners flex h-full min-w-0 flex-col overflow-hidden rounded-none border bg-panel ${
        project.featured ? "border-amber/30" : "border-line"
      } ${className}`}
    >
      <div className="flex min-w-0 items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="flex min-w-0 items-center gap-2 truncate font-mono text-xs text-ink-faint">
          <span className="led text-cyan" />
          {project.id}
          <span className="text-ink-faint/70">{extFor(project.stack)}</span>
        </p>
        {project.featured && (
          <span className="shrink-0 rounded-none border border-amber bg-amber/10 px-2 py-0.5 font-mono text-[10px] tracking-widest text-amber uppercase">
            destacado
          </span>
        )}
      </div>

      {phoneBanners[project.id] ? (
        <div className="panel-grid relative flex h-56 shrink-0 items-center justify-center overflow-hidden border-b border-line bg-base/70 sm:h-64">
          <PhoneMockup badges={phoneBanners[project.id].badges}>
            {(() => {
              const Screen = phoneBanners[project.id].Screen;
              return <Screen />;
            })()}
          </PhoneMockup>
        </div>
      ) : (
        <div className="panel-grid relative flex h-24 shrink-0 items-center justify-center overflow-hidden border-b border-line bg-base/70 sm:h-28">
          <ProjectIcon id={project.id} className="relative z-10 h-14 w-28 sm:h-16 sm:w-32" />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold break-words text-ink uppercase">
          {project.name}
        </h3>
        <p className="mt-1 text-sm break-words text-cyan">{project.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed break-words text-ink-soft">
          {project.description}
        </p>

        <ul className="mt-4 min-w-0 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex min-w-0 gap-2 text-sm leading-relaxed text-ink-soft">
              <span className="mt-0.5 shrink-0 text-amber">▸</span>
              <span className="min-w-0 break-words">{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex min-w-0 flex-wrap gap-2 pt-1">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-none border border-line px-2 py-0.5 font-mono text-xs break-words text-ink-soft"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}
