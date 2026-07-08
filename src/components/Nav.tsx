const links = [
  { href: "#sobre-mi", label: "Sobre" },
  { href: "#skills", label: "Skills" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-y-2.5 border-b border-line bg-base py-4">
      <a href="#top" className="flex items-center gap-3 text-ink">
        <span className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center border-[1.5px] border-ink font-mono text-[13px] font-semibold tracking-[-0.5px]">
          JG
        </span>
        <span className="hidden font-mono text-xs tracking-wide uppercase sm:inline">Jose A. Galviz</span>
      </a>
      <nav className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs tracking-wide uppercase sm:gap-x-6 lg:gap-x-8">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group border-b border-transparent pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
