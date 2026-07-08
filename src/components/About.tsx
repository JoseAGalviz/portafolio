import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const stats = [
  { label: "Enfoque", value: "Integración de sistemas" },
  { label: "Sistemas en prod./desarrollo", value: "11" },
  { label: "Motores de datos", value: "SQL Server · MySQL · SQLite" },
  { label: "CRM/ERP conectados", value: "Profit Plus + Bitrix24" },
];

export default function About() {
  return (
    <CodeSection id="sobre-mi" index="01" label="Sobre">
      <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 sm:gap-12 lg:gap-16">
        <Reveal>
          <p className="m-0 text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.3] font-medium tracking-[-0.02em] text-ink">
            Desarrollador full stack enfocado en{" "}
            <span className="text-accent">integraciones ERP y automatización de negocio</span>.
          </p>
          <p className="mt-7 max-w-[56ch] text-[1.02rem] leading-relaxed text-muted">
            Trabajo conectando el ERP Profit Plus (SQL Server) con aplicaciones web, móviles y
            el CRM Bitrix24: APIs REST, sincronización de datos entre bases heterogéneas y
            dashboards de auditoría con geolocalización.
          </p>
          <p className="mt-5 max-w-[56ch] text-[1.02rem] leading-relaxed text-muted">
            Más recientemente, un agente que traduce preguntas en español a{" "}
            <span className="font-mono text-[0.85em] text-ink">SELECT</span>-only sobre el
            propio ERP, verificado y anclado a datos reales — no a alucinaciones.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col border-t border-line">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between gap-4 border-b border-line py-4 font-mono text-sm"
              >
                <span className="text-[11px] tracking-wide text-muted uppercase">{s.label}</span>
                <span className="text-right text-ink">{s.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </CodeSection>
  );
}
