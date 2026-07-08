import type { ReactNode } from "react";

type Badge = { icon: string; label: string; sub: string; pos: "tl" | "br" };

function WindowChrome({
  url,
  badges,
  children,
}: {
  url: string;
  badges: Badge[];
  children: ReactNode;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[14px] border border-line bg-mock-outer px-[clamp(18px,4vw,60px)] py-[clamp(34px,5vw,64px)]"
      style={{
        backgroundImage:
          "radial-gradient(120% 130% at 50% -10%, rgba(255,255,255,0.05), transparent 55%)",
      }}
    >
      <div className="relative z-2 mx-auto max-w-[760px] overflow-hidden rounded-xl border border-line bg-mock-window shadow-[0_34px_70px_-24px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3.5 border-b border-line bg-mock-titlebar px-4 py-[11px]">
          <div className="flex gap-[7px]">
            <span className="h-[11px] w-[11px] rounded-full bg-dot-red" />
            <span className="h-[11px] w-[11px] rounded-full bg-dot-yellow" />
            <span className="h-[11px] w-[11px] rounded-full bg-dot-green" />
          </div>
          <div className="flex min-w-0 flex-1 justify-center">
            <span className="max-w-full truncate rounded-md border border-line bg-mock-outer px-4 py-[5px] font-mono text-xs text-muted">
              {url}
            </span>
          </div>
          <span className="w-11 shrink-0" />
        </div>
        <div className="relative aspect-[3/4] overflow-hidden bg-mock-screen text-[11px] text-ink sm:aspect-16/10">
          {children}
        </div>
      </div>
      {badges.map((b) => (
        <div
          key={b.label}
          className={`absolute z-3 hidden items-center gap-2.5 rounded-xl border border-line bg-mock-titlebar px-[15px] py-[11px] shadow-[0_16px_34px_-14px_rgba(0,0,0,0.75)] sm:flex ${
            b.pos === "tl"
              ? "top-[clamp(22px,5vw,56px)] left-[clamp(6px,2.5vw,30px)]"
              : "right-[clamp(6px,2.5vw,30px)] bottom-[clamp(22px,5vw,56px)]"
          }`}
        >
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] border border-accent bg-accent/[0.14] text-[15px] text-accent">
            {b.icon}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">{b.label}</span>
            <span className="font-mono text-[10.5px] text-muted">{b.sub}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function TextToSqlMockup() {
  return (
    <WindowChrome
      url="api.erp.local/query"
      badges={[
        { icon: "◇", label: "IA local", sub: "Ollama + LangChain", pos: "tl" },
        { icon: "✓", label: "SELECT-only", sub: "SQL verificado", pos: "br" },
      ]}
    >
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5 font-mono text-[10px] tracking-wide text-muted">
        <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-dot-green" />
        AGENTE · TEXT-TO-SQL
        <span className="ml-auto">ollama · llama3</span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5">
        <div className="self-end max-w-[82%] rounded-[10px_10px_2px_10px] border border-line bg-mock-titlebar px-3 py-2">
          ¿Cuánto facturó cada vendedor en junio?
        </div>
        <div className="rounded-lg border border-line bg-mock-code p-2.5 font-mono text-[10.5px] leading-[1.7] text-mock-text">
          <span className="text-muted">-- generado · validado SELECT-only</span>
          <br />
          <span className="text-accent">SELECT</span> v.nombre, <span className="text-accent">SUM</span>(f.total) <span className="text-accent">AS</span> facturado
          <br />
          <span className="text-accent">FROM</span> factura f <span className="text-accent">JOIN</span> vendedor v <span className="text-accent">ON</span> v.id = f.vendedor_id
          <br />
          <span className="text-accent">WHERE</span> f.fecha &gt;= &apos;2025-06-01&apos; <span className="text-accent">AND</span>{" "}
          f.fecha &lt; &apos;2025-07-01&apos;
          <br />
          <span className="text-accent">GROUP BY</span> v.nombre <span className="text-accent">ORDER BY</span> facturado <span className="text-accent">DESC</span>;
        </div>
        <div className="flex flex-col overflow-hidden rounded-lg border border-line font-mono text-[10.5px]">
          <div className="grid grid-cols-[1fr_auto] gap-2.5 bg-mock-titlebar px-3 py-1.5 text-muted">
            <span>zona</span>
            <span>facturado</span>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2.5 border-t border-line px-3 py-1.5">
            <span>Zona Norte</span>
            <span>$18.240</span>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2.5 border-t border-line px-3 py-1.5">
            <span>Zona Centro</span>
            <span>$14.905</span>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2.5 border-t border-line px-3 py-1.5">
            <span>Zona Sur</span>
            <span>$11.320</span>
          </div>
        </div>
        <div className="text-[10.5px] leading-snug text-muted">
          ↳ Zona Norte lidera junio con <span className="text-ink">$18.240</span>; 3 zonas por encima
          del promedio.
        </div>
      </div>
    </WindowChrome>
  );
}

export function ProfitApiMockup() {
  return (
    <WindowChrome
      url="profit-api.erp.local/orders"
      badges={[
        { icon: "◈", label: "Hexagonal", sub: "Casos de uso puros", pos: "tl" },
        { icon: "⇄", label: "RabbitMQ", sub: "Reconexión auto.", pos: "br" },
      ]}
    >
      <div className="grid h-full grid-cols-1 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="flex min-w-0 flex-col gap-2.5 border-b border-line p-3.5 sm:border-r sm:border-b-0">
          <div className="font-mono text-[10px] tracking-wide text-muted">ENDPOINTS</div>
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="shrink-0 rounded border border-dot-green/40 bg-dot-green/16 px-1.5 py-0.5 text-dot-green">
              POST
            </span>
            /orders
            <span className="ml-auto text-muted">201</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="shrink-0 rounded border border-dot-blue/40 bg-dot-blue/16 px-1.5 py-0.5 text-dot-blue">
              GET
            </span>
            <span className="truncate">/customers/:id/credit</span>
            <span className="ml-auto text-muted">200</span>
          </div>
          <div className="mt-0.5 rounded-lg border border-line bg-mock-code p-2.5 font-mono text-[10px] leading-[1.65] text-mock-text">
            {"{"}
            <br />
            &nbsp;&nbsp;<span className="text-accent">&quot;order&quot;</span>:{" "}
            <span className="text-dot-green">&quot;OV-10245&quot;</span>,
            <br />
            &nbsp;&nbsp;<span className="text-accent">&quot;status&quot;</span>:{" "}
            <span className="text-dot-green">&quot;committed&quot;</span>,
            <br />
            &nbsp;&nbsp;<span className="text-accent">&quot;tx&quot;</span>:{" "}
            <span className="text-dot-green">&quot;atomic&quot;</span>
            <br />
            {"}"}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-2.5 p-3.5">
          <div className="font-mono text-[10px] tracking-wide text-muted">RABBITMQ</div>
          <div className="flex flex-col gap-[7px] rounded-lg border border-line p-2.5">
            <div className="flex justify-between gap-2 font-mono text-[10.5px]">
              <span className="text-muted">queue</span>
              <span>orders.sync</span>
            </div>
            <div className="flex justify-between gap-2 font-mono text-[10.5px]">
              <span className="text-muted">ready</span>
              <span>0</span>
            </div>
            <div className="flex justify-between gap-2 font-mono text-[10.5px]">
              <span className="text-muted">consumers</span>
              <span>3</span>
            </div>
            <div className="mt-px flex items-center gap-[7px] font-mono text-[10px]">
              <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-dot-green" />
              conectado · heartbeat 30s
            </div>
          </div>
          <div className="rounded-lg border border-line p-2.5 font-mono text-[10px] leading-[1.7] text-muted">
            ↻ reconexión auto.
            <br />
            <span className="text-ink">webhook</span> → confirmación OK
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

export function AuditoriaMockup() {
  const bars = [48, 68, 100, 57, 36, 82, 30];
  return (
    <WindowChrome
      url="auditoria.erp.local/dashboard"
      badges={[
        { icon: "◎", label: "3 DBs + Bitrix24", sub: "Consolidados", pos: "tl" },
        { icon: "≡", label: "12 queries", sub: "En paralelo", pos: "br" },
      ]}
    >
      <div className="flex h-full flex-col gap-2.5 p-3.5">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-wide text-muted">
          AUDITORÍA · VENDEDORES
          <span className="ml-auto inline-flex items-center gap-1.5">
            <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-dot-green" />3 fuentes
            sincronizadas
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-line px-3 py-2.5">
            <div className="font-mono text-[9.5px] tracking-wide text-muted uppercase">
              Facturación
            </div>
            <div className="mt-0.5 text-[19px] font-semibold">$162.4k</div>
            <div className="mt-0.5 font-mono text-[10px] text-accent">▲ 9% vs may</div>
          </div>
          <div className="rounded-lg border border-line px-3 py-2.5">
            <div className="font-mono text-[9.5px] tracking-wide text-muted uppercase">
              Visitas hoy
            </div>
            <div className="mt-0.5 text-[19px] font-semibold">956</div>
            <div className="mt-0.5 font-mono text-[10px] text-muted">38 vendedores</div>
          </div>
          <div className="rounded-lg border border-line px-3 py-2.5">
            <div className="font-mono text-[9.5px] tracking-wide text-muted uppercase">
              Cobranza
            </div>
            <div className="mt-0.5 text-[19px] font-semibold">88%</div>
            <div className="mt-0.5 font-mono text-[10px] text-accent">▲ 4 pts</div>
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.25fr_1fr]">
          <div className="flex min-h-0 flex-col gap-2.5 rounded-lg border border-line p-3">
            <div className="font-mono text-[10px] text-muted">Facturación por vendedor</div>
            <div className="flex min-h-0 flex-1 items-end gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-[3px] ${i === 2 ? "bg-accent" : "bg-mock-neutral"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div
            className="relative overflow-hidden rounded-lg border border-line"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, var(--color-panel) 0 8px, var(--color-mock-screen) 8px 16px)",
            }}
          >
            <div className="absolute top-2 left-2.5 font-mono text-[9.5px] text-muted">
              GEO · HAVERSINE
            </div>
            <span className="absolute top-[38%] left-[30%] h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(228,67,30,0.2)]" />
            <span className="absolute top-[60%] left-[55%] h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(228,67,30,0.2)]" />
            <span className="absolute top-[48%] left-[72%] h-[9px] w-[9px] rounded-full bg-dot-green shadow-[0_0_0_4px_rgba(97,197,84,0.2)]" />
            <div className="absolute right-2.5 bottom-2 left-2.5 rounded bg-mock-screen/72 px-1.5 py-0.5 font-mono text-[9.5px] text-ink">
              9 clientes mal geolocalizados
            </div>
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

export function CrmMockup() {
  const columns: {
    label: string;
    count: number;
    cards: { name: string; amount: string; pct: number; won?: boolean }[];
  }[] = [
    {
      label: "Nuevo",
      count: 4,
      cards: [
        { name: "Acme Corp", amount: "$12.500", pct: 35 },
        { name: "Norte S.A.", amount: "$4.800", pct: 25 },
      ],
    },
    {
      label: "Contactado",
      count: 2,
      cards: [{ name: "Delta Retail", amount: "$21.000", pct: 55 }],
    },
    {
      label: "Propuesta",
      count: 3,
      cards: [
        { name: "Vega Tech", amount: "$38.400", pct: 78 },
        { name: "Orbe S.A.", amount: "$9.900", pct: 64 },
      ],
    },
    {
      label: "Ganado",
      count: 1,
      cards: [{ name: "Meridian Ltd.", amount: "$52.700", pct: 100, won: true }],
    },
  ];
  return (
    <WindowChrome
      url="crm.erp.local/pipeline"
      badges={[
        { icon: "◆", label: "2FA + JWT", sub: "Refresh rotativo", pos: "tl" },
        { icon: "●", label: "Tiempo real", sub: "Socket.IO", pos: "br" },
      ]}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2.5 border-b border-line px-3.5 py-2.5">
          <span className="text-[13px] font-semibold">Pipeline</span>
          <span className="rounded-[5px] border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-muted">
            ⌘K buscar
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[9.5px] text-muted">
            <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-dot-green" />
            en vivo
          </span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 overflow-hidden p-2.5 sm:grid-cols-4 sm:gap-2.5 sm:p-3">
          {columns.map((col) => (
            <div key={col.label} className="flex min-w-0 flex-col gap-2">
              <div className="flex justify-between font-mono text-[9.5px] tracking-wide text-muted uppercase">
                <span>{col.label}</span>
                <span>{col.count}</span>
              </div>
              {col.cards.map((c) => (
                <div
                  key={c.name}
                  className={`flex flex-col gap-1.5 rounded-lg border p-2 ${
                    c.won ? "border-dot-green/40" : "border-line"
                  } bg-mock-window`}
                >
                  <div className="font-medium">{c.name}</div>
                  <div className="font-mono text-[10px] text-muted">{c.amount}</div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/8">
                    <div
                      className={`h-full ${c.won ? "bg-dot-green" : "bg-accent"}`}
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </WindowChrome>
  );
}
