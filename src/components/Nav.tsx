const links = [
  { href: "#sobre-mi", label: "sobre-mi", n: "01" },
  { href: "#skills", label: "skills", n: "02" },
  { href: "#experiencia", label: "experiencia", n: "03" },
  { href: "#proyectos", label: "proyectos", n: "04" },
  { href: "#contacto", label: "contacto", n: "05" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/90 backdrop-blur-md relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-amber/50 after:to-transparent">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <span className="led text-amber" />
          <span className="font-mono text-xs tracking-widest text-ink-faint">JG-01</span>
          <span className="hidden font-display text-lg font-semibold tracking-wide text-ink uppercase sm:inline">
            Jose A. Galviz
          </span>
        </a>
        <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 sm:gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative inline-flex items-baseline gap-1.5 font-mono text-xs tracking-wide text-ink-soft uppercase transition-colors hover:text-ink sm:text-sm"
              >
                <span className="text-[10px] text-ink-faint">{link.n}</span>
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:tecnologia@cristmedicals.com"
          className="hidden shrink-0 rounded-none border border-amber px-4 py-1.5 font-mono text-xs tracking-widest text-amber uppercase transition-colors hover:bg-amber hover:text-base md:block"
        >
          contactar
        </a>
      </nav>
    </header>
  );
}
