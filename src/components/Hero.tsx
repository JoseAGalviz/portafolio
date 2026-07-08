import QueryConsole from "./QueryConsole";

export default function Hero() {
  return (
    <section id="top" className="relative scroll-mt-20 overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 h-[640px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-10">
        <div className="max-w-2xl text-center lg:text-left">
          <p className="flex items-center justify-center gap-2 font-mono text-xs tracking-[0.3em] text-cyan uppercase lg:justify-start">
            <span className="led text-cyan" />
            Hola, soy
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,8vw,5.25rem)] leading-[0.95] font-bold tracking-tight text-ink uppercase">
            Jose A. Galviz
          </h1>
          <span className="grow-bar mx-auto block h-1 w-24 bg-amber lg:mx-0" />
          <p className="mt-4 inline-block border border-line px-3 py-1 font-mono text-sm tracking-wide text-ink-soft uppercase">
            Desarrollador Full Stack
          </p>
          <p className="mt-5 text-balance text-sm leading-relaxed text-ink-soft sm:text-base">
            Integro el ERP Profit Plus con apps web, móviles y CRM. Construyo APIs,
            sincronización de datos entre SQL Server y MySQL, dashboards de auditoría
            y agentes con LLMs para consultar sistemas de negocio en lenguaje natural.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#proyectos"
              className="rounded-none border border-amber bg-amber px-5 py-2.5 font-mono text-sm font-semibold tracking-wide text-base uppercase transition-colors hover:bg-transparent hover:text-amber"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-none border border-cyan/40 px-5 py-2.5 font-mono text-sm tracking-wide text-cyan uppercase transition-colors hover:border-cyan hover:bg-cyan/10"
            >
              Contactar
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-xs tracking-wide text-ink-faint uppercase lg:justify-start">
            <span>9 proyectos activos</span>
            <span>3 motores de datos</span>
            <span>ERP + CRM conectados</span>
          </div>
        </div>
        <QueryConsole />
      </div>
    </section>
  );
}
