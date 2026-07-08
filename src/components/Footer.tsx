export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-7 font-mono text-[11px] tracking-wide text-muted uppercase">
      <span>Jose A. Galviz — Ingeniero Full-Stack</span>
      <span>Construido con Next.js + TailwindCSS · {new Date().getFullYear()}</span>
      <a href="#top" className="text-muted transition-colors hover:text-accent">
        Volver arriba ↑
      </a>
    </footer>
  );
}
