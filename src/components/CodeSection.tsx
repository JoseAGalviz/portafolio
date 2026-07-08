import type { ReactNode } from "react";

export default function CodeSection({
  id,
  index,
  label,
  meta,
  children,
}: {
  id: string;
  index: string;
  label: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line py-[clamp(56px,9vw,120px)]">
      <div className="mb-8 flex items-baseline gap-3.5 font-mono text-xs tracking-[1.5px] text-muted uppercase sm:mb-12">
        <span className="text-accent">{index}</span>
        <span>—</span>
        <span>{label}</span>
        {meta && (
          <>
            <span className="h-px flex-1 bg-line" />
            <span>{meta}</span>
          </>
        )}
      </div>
      {children}
    </section>
  );
}
