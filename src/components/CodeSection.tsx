import type { ReactNode } from "react";

export default function CodeSection({
  id,
  index,
  filename,
  children,
}: {
  id: string;
  index: string;
  filename: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative scroll-mt-20 border-b border-line px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 select-none font-display text-8xl font-bold text-ink/[0.04] sm:top-6 sm:right-8 sm:text-9xl"
      >
        {index}
      </span>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="led text-amber" />
          <span className="font-mono text-xs tracking-widest text-ink-faint uppercase">
            Panel {index}
          </span>
          <span className="border border-line bg-panel px-3 py-1.5 font-mono text-xs tracking-wide text-ink-soft uppercase">
            {filename}
          </span>
        </div>
        <div className="border-l-2 border-line pl-6 sm:pl-9">{children}</div>
      </div>
    </section>
  );
}
