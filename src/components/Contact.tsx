import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <CodeSection id="contacto" index="05" filename="contact.sh">
      <Reveal>
        <div className="panel-corners border border-line bg-panel px-6 py-12 text-center sm:px-10 sm:py-16">
          <p className="flex items-center justify-center gap-2 font-mono text-xs tracking-[0.3em] text-ink-faint uppercase">
            <span className="led text-amber" />
            Transmitir mensaje
          </p>
          <h3 className="mt-4 font-display text-3xl font-bold text-ink uppercase sm:text-4xl">
            ¿Hablamos de tu proyecto?
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft sm:text-base">
            Abierto a integraciones ERP, automatización de datos y proyectos full stack.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:tecnologia@cristmedicals.com"
              className="rounded-none border border-amber bg-amber px-6 py-2.5 font-mono text-sm font-semibold tracking-wide text-base uppercase transition-colors hover:bg-transparent hover:text-amber"
            >
              tecnologia@cristmedicals.com
            </a>
            <a
              href="https://github.com/JoseAGalviz"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-none border border-cyan/40 px-6 py-2.5 font-mono text-sm text-cyan uppercase transition-colors hover:border-cyan hover:bg-cyan/10"
            >
              github.com/JoseAGalviz
            </a>
          </div>
        </div>
      </Reveal>
    </CodeSection>
  );
}
