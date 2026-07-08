import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const responsibilities = [
  "Diseño y mantenimiento de APIs que integran el ERP Profit Plus (SQL Server) con apps web, móviles y el CRM Bitrix24",
  "Sincronización de datos entre SQL Server, MySQL y SQLite para paneles internos y apps de campo",
  "Dashboards de auditoría de vendedores con geolocalización, KPIs y exportación de reportes",
  "Bots y agentes asistidos por LLMs (Gemini, modelos locales vía Ollama) conectados a datos de negocio",
];

export default function Experience() {
  return (
    <CodeSection id="experiencia" index="03" label="Experiencia">
      <Reveal>
        <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted uppercase">
          <span className="led text-accent" />
          Activo — 2025 — presente
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="m-0 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
            Desarrollador Full Stack
          </h3>
          <span className="font-mono text-xs tracking-wide text-accent uppercase">
            Crist Medicals
          </span>
        </div>
        <ul className="mt-6 m-0 flex list-none flex-col gap-2.5 p-0">
          {responsibilities.map((r) => (
            <li key={r} className="flex gap-3 text-[0.94rem] leading-relaxed text-ink">
              <span className="shrink-0 font-mono text-accent">→</span>
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </CodeSection>
  );
}
