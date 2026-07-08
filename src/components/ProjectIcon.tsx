const stroke = { fill: "none", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function TextToSql() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <rect x="8" y="14" width="36" height="24" rx="6" className="text-cyan" stroke="currentColor" {...stroke} />
      <path d="M16 38l-4 7 8-4" className="text-cyan" stroke="currentColor" {...stroke} />
      <line x1="15" y1="22" x2="37" y2="22" className="text-ink-soft" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="15" y1="28" x2="30" y2="28" className="text-ink-soft" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="15" y1="34" x2="33" y2="34" className="text-ink-soft" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M52 26h20" className="data-line text-amber" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M68 20l8 6-8 6" className="text-amber" stroke="currentColor" {...stroke} />
      <rect x="82" y="12" width="30" height="28" rx="4" className="text-ink-soft" stroke="currentColor" {...stroke} />
      <path d="M89 22h16M89 27h10M89 32h13" className="text-ink-soft" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function HexArchitecture() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <polygon
        points="60,8 78,19 78,41 60,52 42,41 42,19"
        className="text-cyan"
        stroke="currentColor"
        {...stroke}
      />
      <circle cx="60" cy="30" r="4" className="text-amber" fill="currentColor" />
      <line x1="60" y1="30" x2="60" y2="14" className="text-ink-soft" stroke="currentColor" strokeWidth="1.2" />
      <line x1="60" y1="30" x2="74" y2="38" className="text-ink-soft" stroke="currentColor" strokeWidth="1.2" />
      <line x1="60" y1="30" x2="46" y2="38" className="text-ink-soft" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="12" r="3" className="text-cyan" stroke="currentColor" strokeWidth="1.4" fill="var(--color-panel)" />
      <circle cx="76" cy="40" r="3" className="text-cyan" stroke="currentColor" strokeWidth="1.4" fill="var(--color-panel)" />
      <circle cx="44" cy="40" r="3" className="text-cyan" stroke="currentColor" strokeWidth="1.4" fill="var(--color-panel)" />
    </svg>
  );
}

function AuditDashboard() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <circle cx="34" cy="24" r="14" className="text-cyan" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
      <circle cx="34" cy="24" r="8" className="text-cyan" stroke="currentColor" {...stroke} />
      <path d="M34 32v18l6-9-6 3-6-3 6 9" className="text-cyan" stroke="currentColor" {...stroke} />
      <rect x="70" y="30" width="8" height="18" className="text-amber" fill="currentColor" opacity="0.85" />
      <rect x="84" y="20" width="8" height="28" className="text-amber" fill="currentColor" />
      <rect x="98" y="12" width="8" height="36" className="text-amber" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function SyncPhone() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <rect x="42" y="6" width="28" height="52" rx="5" className="text-cyan" stroke="currentColor" {...stroke} />
      <line x1="52" y1="50" x2="60" y2="50" className="text-cyan" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <g className="spin-slow">
        <path d="M56 20a10 10 0 1 1-7 4" className="data-line text-amber" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M46 21l3 3 1-4" className="text-amber" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

function ChatBot() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <rect x="8" y="14" width="46" height="28" rx="8" className="text-cyan" stroke="currentColor" {...stroke} />
      <path d="M18 42l-4 8 9-5" className="text-cyan" stroke="currentColor" {...stroke} />
      <circle cx="22" cy="28" r="2.2" className="text-ink-soft" fill="currentColor" />
      <circle cx="31" cy="28" r="2.2" className="text-ink-soft" fill="currentColor" />
      <circle cx="40" cy="28" r="2.2" className="text-ink-soft" fill="currentColor" />
      <circle cx="90" cy="38" r="11" className="text-amber" stroke="currentColor" {...stroke} />
      <circle cx="90" cy="38" r="4" className="text-amber" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <line x1="90" y1="23" x2="90" y2="27" className="text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="90" y1="49" x2="90" y2="53" className="text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="75" y1="38" x2="79" y2="38" className="text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="101" y1="38" x2="105" y2="38" className="text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function MultiDb() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <g className="text-cyan" stroke="currentColor" {...stroke}>
        <ellipse cx="18" cy="16" rx="10" ry="4" />
        <path d="M8 16v18a10 4 0 0 0 20 0V16" />
      </g>
      <g className="text-cyan" stroke="currentColor" {...stroke}>
        <ellipse cx="102" cy="16" rx="10" ry="4" />
        <path d="M92 16v18a10 4 0 0 0 20 0V16" />
      </g>
      <rect x="46" y="18" width="28" height="22" rx="3" className="text-ink-soft" stroke="currentColor" {...stroke} />
      <path d="M52 27h16M52 32h10" className="text-ink-soft" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M28 28h18" className="data-line text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M74 28h18" className="data-line text-amber" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function DbSync() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <g className="text-cyan" stroke="currentColor" {...stroke}>
        <ellipse cx="20" cy="20" rx="12" ry="5" />
        <path d="M8 20v20a12 5 0 0 0 24 0V20" />
      </g>
      <g className="text-cyan" stroke="currentColor" {...stroke}>
        <ellipse cx="100" cy="20" rx="12" ry="5" />
        <path d="M88 20v20a12 5 0 0 0 24 0V20" />
      </g>
      <path d="M38 30h44" className="data-line text-amber" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M74 24l8 6-8 6" className="text-amber" stroke="currentColor" {...stroke} />
    </svg>
  );
}

function Warehouse() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <rect x="30" y="30" width="18" height="18" className="text-cyan" stroke="currentColor" {...stroke} />
      <rect x="50" y="22" width="18" height="26" className="text-cyan" stroke="currentColor" {...stroke} />
      <rect x="70" y="34" width="18" height="14" className="text-cyan" stroke="currentColor" {...stroke} />
      <circle cx="88" cy="18" r="9" className="text-amber" stroke="currentColor" {...stroke} />
      <path d="M84 18l3 3 5-6" className="text-amber" stroke="currentColor" {...stroke} />
    </svg>
  );
}

function Kanban() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      {[14, 46, 78].map((x, i) => (
        <g key={x}>
          <rect x={x} y="10" width="28" height="44" rx="3" className="text-cyan" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <rect x={x + 5} y={16 + i * 3} width="18" height="7" rx="1.5" className="text-ink-soft" stroke="currentColor" strokeWidth="1.2" fill="none" />
          {i < 2 && (
            <rect x={x + 5} y={26 + i * 3} width="18" height="7" rx="1.5" className="text-ink-soft" stroke="currentColor" strokeWidth="1.2" fill="none" />
          )}
        </g>
      ))}
      <circle cx="98" cy="16" r="8" className="text-amber" stroke="currentColor" strokeWidth="1.6" fill="var(--color-panel)" />
      <path d="M94 15h8M94 18h5" className="text-amber" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function FinanceApp() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <rect x="40" y="6" width="30" height="52" rx="5" className="text-cyan" stroke="currentColor" {...stroke} />
      <rect x="47" y="34" width="5" height="14" className="text-amber" fill="currentColor" opacity="0.85" />
      <rect x="55" y="26" width="5" height="22" className="text-amber" fill="currentColor" />
      <rect x="63" y="30" width="5" height="18" className="text-amber" fill="currentColor" opacity="0.7" />
      <circle cx="90" cy="20" r="10" className="text-cyan" stroke="currentColor" {...stroke} />
      <path d="M86 20h8M90 16v8" className="text-cyan" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function LegacyFiles() {
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full">
      <path d="M22 14h20l6 6v28H22z" className="text-cyan" stroke="currentColor" {...stroke} opacity="0.5" />
      <path d="M32 20h20l6 6v28H32z" className="text-cyan" stroke="currentColor" {...stroke} opacity="0.75" />
      <path d="M42 26h20l6 6v22H42z" className="text-cyan" stroke="currentColor" {...stroke} />
      <circle cx="94" cy="24" r="10" className="text-amber" stroke="currentColor" {...stroke} />
      <path d="M89 24a5 5 0 0 1 10 0v4" className="text-amber" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <rect x="87" y="28" width="14" height="10" rx="2" className="text-amber" stroke="currentColor" strokeWidth="1.6" fill="var(--color-panel)" />
    </svg>
  );
}

const icons: Record<string, () => React.JSX.Element> = {
  "text-to-sql-erp": TextToSql,
  "profit-api": HexArchitecture,
  "sistema-auditoria": AuditDashboard,
  syncwareapp: SyncPhone,
  "api-app": ChatBot,
  "gestion-pedidos": MultiDb,
  "profit-sync": DbSync,
  "proyecto-almacen": Warehouse,
  "crm-pro": Kanban,
  "finanzas-app": FinanceApp,
  "profit-a2": LegacyFiles,
};

export default function ProjectIcon({ id, className = "" }: { id: string; className?: string }) {
  const Icon = icons[id] ?? HexArchitecture;
  return (
    <div className={className}>
      <Icon />
    </div>
  );
}
