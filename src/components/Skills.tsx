import CodeSection from "./CodeSection";
import Reveal from "./Reveal";

const groups = [
  { label: "Backend", items: ["Node.js · Express", "TypeScript", "Python (FastAPI)", "PHP", "Socket.IO"] },
  { label: "Frontend", items: ["React · Vite", "TailwindCSS", "React Native · Expo"] },
  { label: "Datos", items: ["SQL Server", "MySQL", "SQLite", "SQLAlchemy"] },
  { label: "Integraciones", items: ["Profit Plus ERP", "Bitrix24 CRM", "RabbitMQ", "WhatsApp (Baileys)"] },
  { label: "IA", items: ["LangChain", "Ollama", "Google Gemini", "Anthropic SDK"] },
  { label: "DevOps", items: ["Docker", "Git", "GitHub"] },
];

export default function Skills() {
  return (
    <CodeSection id="skills" index="02" label="Skills">
      <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.label} delay={i * 60} className="bg-base p-6">
            <h4 className="m-0 mb-4 font-mono text-[11px] tracking-wide text-accent uppercase">
              {g.label}
            </h4>
            <p className="m-0 text-[1.02rem] leading-[2] text-ink">
              {g.items.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < g.items.length - 1 && <br />}
                </span>
              ))}
            </p>
          </Reveal>
        ))}
      </div>
    </CodeSection>
  );
}
