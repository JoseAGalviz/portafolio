import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const stats = [
  { value: "11", label: "proyectos en producción/desarrollo" },
  { value: "3", label: "motores de datos: SQL Server, MySQL, SQLite" },
  { value: "2", label: "CRM/ERP conectados: Profit Plus + Bitrix24" },
  { value: "1", label: "agente LLM consultando el ERP en español" },
];

const nodes = ["ERP Profit Plus", "API", "MySQL / Bitrix24", "Agente LLM"];

export default function About() {
  return (
    <CodeSection id="sobre-mi" index="01" filename="about.sql">
      <Reveal>
        <svg
          aria-hidden="true"
          viewBox="0 0 760 90"
          className="mb-10 h-auto w-full max-w-2xl"
          fill="none"
        >
          <line x1="30" y1="45" x2="730" y2="45" stroke="var(--color-line)" strokeWidth="2" />
          <line
            x1="30"
            y1="45"
            x2="730"
            y2="45"
            className="data-line"
            stroke="var(--color-amber)"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          {nodes.map((n, i) => {
            const x = 30 + i * (700 / (nodes.length - 1));
            return (
              <g key={n}>
                <circle cx={x} cy={45} r={7} fill="var(--color-panel)" stroke="var(--color-cyan)" strokeWidth="2" />
                <text
                  x={x}
                  y={72}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="11"
                  letterSpacing="0.03em"
                  fill="var(--color-ink-soft)"
                >
                  {n}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="max-w-3xl">
          <p className="com mb-3 font-mono text-sm">{"-- perfil"}</p>
          <p className="text-lg leading-relaxed text-ink-soft">
            Desarrollador full stack enfocado en{" "}
            <span className="font-medium text-ink">
              integraciones ERP y automatización de negocio
            </span>
            . Trabajo conectando el ERP Profit Plus (SQL Server) con aplicaciones web, móviles y
            el CRM Bitrix24: APIs REST, sincronización de datos entre bases heterogéneas,
            dashboards de auditoría con geolocalización y, más recientemente, un agente que
            traduce preguntas en español a consultas SQL seguras sobre el propio ERP.
          </p>
        </div>
      </Reveal>
      <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="h-full border border-line bg-panel p-4 sm:p-5">
              <dt className="font-display text-3xl font-bold text-amber sm:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-2 font-mono text-xs tracking-wide text-ink-faint uppercase">
                {s.label}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </CodeSection>
  );
}
