const connections = ["SQL Server", "MySQL", "RabbitMQ", "Bitrix24", "WhatsApp", "dBase"];

export default function Hero() {
  return (
    <section id="top" className="pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
      <div className="mb-7 flex items-center gap-3.5 font-mono text-xs tracking-wide text-muted uppercase sm:mb-10">
        <span className="inline-flex items-center gap-2">
          <span className="led text-accent" />
          Disponible para nuevos proyectos
        </span>
        <span className="h-px flex-1 bg-line" />
        <span>Venezuela · UTC−4</span>
      </div>

      <p className="m-0 mb-5 font-mono text-xs tracking-[2px] text-accent uppercase">
        Ingeniero full-stack · Integración de sistemas
      </p>

      <h1 className="m-0 max-w-[17ch] text-[clamp(2.3rem,6.2vw,5.2rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-ink">
        Hago que sistemas que nunca fueron pensados para hablarse{" "}
        <span className="text-accent">se entiendan.</span>
      </h1>

      <p className="mt-7 max-w-[56ch] text-[clamp(1rem,1.4vw,1.16rem)] leading-relaxed text-muted sm:mt-10">
        Integro el ERP Profit Plus con apps web, móviles y CRM. Construyo APIs,
        sincronización de datos entre SQL Server y MySQL, dashboards de auditoría
        y agentes con LLMs para consultar sistemas de negocio en lenguaje natural.
      </p>

      <div className="relative mt-11 sm:mt-16">
        <span className="absolute top-1/2 right-0 left-0 h-px bg-line" />
        <div className="relative flex flex-wrap items-center gap-x-2 gap-y-2.5">
          <span className="bg-base py-1 pr-3 font-mono text-[11px] tracking-wide text-muted uppercase">
            Conecta →
          </span>
          {connections.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-2 border border-line bg-panel px-3 py-1.5 font-mono text-xs text-ink"
            >
              <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-accent" />
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
