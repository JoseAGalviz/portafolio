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
    <CodeSection id="experiencia" index="03" filename="experience.log">
      <Reveal>
        <div className="panel-corners border border-line bg-panel p-5 sm:p-8">
          <div className="flex items-center gap-2 border-b border-line pb-4">
            <span className="led text-amber" />
            <span className="font-mono text-xs tracking-widest text-ink-faint uppercase">
              Activo — 2025 — presente
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-2xl font-bold text-ink uppercase">
              Desarrollador Full Stack
            </p>
            <p className="font-mono text-xs tracking-wide text-amber uppercase">Crist Medicals</p>
          </div>
          <ul className="mt-5 space-y-3">
            {responsibilities.map((r) => (
              <li key={r} className="flex min-w-0 gap-3 leading-relaxed text-ink-soft">
                <span className="shrink-0 text-cyan">▸</span>
                <span className="min-w-0 text-sm break-words">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </CodeSection>
  );
}
