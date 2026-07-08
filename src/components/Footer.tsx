export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-6 py-8 font-mono text-xs text-ink-faint">
        <span className="led text-amber" />
        <span>
          © {new Date().getFullYear()} Jose A. Galviz — sistema en línea · construido con
          Next.js + TailwindCSS
        </span>
      </div>
    </footer>
  );
}
