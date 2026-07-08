import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const groups = [
  { label: "backend", items: ["Node.js", "Express", "TypeScript", "Python (FastAPI)", "PHP", "Socket.IO"] },
  { label: "frontend-mobile", items: ["React", "Vite", "TailwindCSS", "React Native (Expo)"] },
  { label: "datos", items: ["SQL Server", "MySQL", "SQLite", "SQLAlchemy"] },
  { label: "integraciones", items: ["Profit Plus ERP", "Bitrix24 CRM", "RabbitMQ", "WhatsApp (Baileys)"] },
  { label: "ia-llm", items: ["LangChain", "Ollama", "Google Gemini", "Anthropic SDK"] },
  { label: "devops", items: ["Docker", "Git", "GitHub"] },
];

export default function Skills() {
  return (
    <CodeSection id="skills" index="02" filename="skills.ts">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.label} delay={i * 60}>
            <div className="h-full border border-line bg-panel p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                <span className="flex items-center gap-2 font-mono text-xs tracking-widest text-cyan uppercase">
                  <span className="led text-cyan" />
                  {g.label}
                </span>
                <span className="font-mono text-xs text-ink-faint">{g.items.length}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-none border border-line px-2.5 py-1 text-sm text-ink-soft transition-colors hover:border-cyan/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </CodeSection>
  );
}
