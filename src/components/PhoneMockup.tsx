import type { ReactNode } from "react";

type Badge = { label: string; value: string; side: "left" | "right"; offset: string };

function BadgeCard({ label, value, side, offset }: Badge) {
  return (
    <div
      className={`absolute ${side === "left" ? "left-1 sm:left-3" : "right-1 sm:right-3"} ${offset} z-10 flex items-center gap-2 border border-line bg-panel/95 px-2.5 py-1.5 shadow-lg backdrop-blur-sm sm:px-3`}
    >
      <span className="led shrink-0 text-cyan" />
      <div className="leading-tight">
        <p className="font-mono text-[9px] tracking-wide text-ink uppercase sm:text-[10px]">{label}</p>
        <p className="font-mono text-[8px] text-ink-faint sm:text-[9px]">{value}</p>
      </div>
    </div>
  );
}

export default function PhoneMockup({
  badges,
  children,
}: {
  badges: Badge[];
  children: ReactNode;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {badges.map((b) => (
        <BadgeCard key={b.label} {...b} />
      ))}
      <div className="float relative h-[85%] w-28 rounded-[1.5rem] border-2 border-line bg-base py-1.5 shadow-[0_0_40px_-12px] shadow-cyan/30 sm:w-32">
        <div className="absolute top-2 left-1/2 h-1.5 w-9 -translate-x-1/2 rounded-full bg-panel-2" />
        <div className="absolute inset-1.5 top-5 bottom-4 overflow-hidden rounded-[1rem] bg-panel">
          {children}
        </div>
        <div className="absolute bottom-1.5 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-line" />
      </div>
      <div className="float-shadow absolute bottom-3 left-1/2 h-3 w-20 -translate-x-1/2 rounded-full bg-cyan/40 blur-md sm:w-24" />
    </div>
  );
}

export function SyncWareAppScreen() {
  const visits = [
    { name: "Cliente 01", status: "done" },
    { name: "Cliente 02", status: "done" },
    { name: "Cliente 03", status: "pending" },
  ];
  return (
    <div className="flex h-full flex-col px-2 py-2">
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[7px] text-amber">⌁ sin señal</span>
        <span className="h-1 w-3 rounded-sm border border-cyan" />
      </div>
      <p className="mt-2 font-mono text-[7px] tracking-wide text-ink-faint uppercase">Visitas hoy</p>
      <div className="mt-1.5 flex flex-1 flex-col gap-1.5">
        {visits.map((v) => (
          <div key={v.name} className="flex items-center gap-1.5 border border-line bg-base/60 px-1.5 py-1.5">
            <span className="text-[8px] text-cyan">◉</span>
            <div className="flex-1">
              <div className="h-1 w-10 rounded-full bg-ink-faint/40" />
              <div className="mt-1 h-1 w-14 rounded-full bg-ink-faint/20" />
            </div>
            <span className={`h-1.5 w-1.5 rounded-full ${v.status === "done" ? "bg-cyan" : "bg-amber"}`} />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex justify-around border-t border-line pt-1.5">
        <span className="h-2 w-2 rounded-sm bg-cyan/70" />
        <span className="h-2 w-2 rounded-sm bg-ink-faint/30" />
        <span className="h-2 w-2 rounded-sm bg-ink-faint/30" />
      </div>
    </div>
  );
}

export function FinanzasAppScreen() {
  const bars = [40, 70, 55, 85];
  const rows = [
    { label: "Comida", sign: "-", accent: "text-amber" },
    { label: "Salario", sign: "+", accent: "text-cyan" },
  ];
  return (
    <div className="flex h-full flex-col px-2 py-2">
      <p className="font-mono text-[7px] tracking-wide text-ink-faint uppercase">Patrimonio neto</p>
      <p className="font-display text-lg leading-none font-bold text-amber">$2,450</p>
      <div className="mt-2 flex h-8 items-end gap-1">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 bg-cyan/70"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-1 flex-col gap-1.5 border-t border-line pt-1.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-1.5">
            <div className="h-1 flex-1 rounded-full bg-ink-faint/30" />
            <span className={`font-mono text-[8px] ${r.accent}`}>{r.sign}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
