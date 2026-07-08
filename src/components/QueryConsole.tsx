"use client";

import { useEffect, useState } from "react";

type Token = { text: string; cls?: string };

const QUERY_LINES: Token[][] = [
  [{ text: "SELECT ", cls: "kw" }, { text: "nombre, rol, foco" }],
  [{ text: "FROM   ", cls: "kw" }, { text: "desarrolladores" }],
  [{ text: "WHERE  ", cls: "kw" }, { text: "stack " }, { text: "ILIKE ", cls: "kw" }, { text: "'%erp%'", cls: "str" }],
  [{ text: "  AND  ", cls: "kw" }, { text: "disponible = " }, { text: "true", cls: "num" }],
  [{ text: "LIMIT  ", cls: "kw" }, { text: "1", cls: "num" }, { text: ";" }],
];

function lineLength(line: Token[]) {
  return line.reduce((n, t) => n + t.text.length, 0);
}

function renderTyped(line: Token[], count: number) {
  const nodes: { text: string; cls?: string; key: number }[] = [];
  let remaining = count;
  line.forEach((tok, i) => {
    if (remaining <= 0) return;
    const slice = tok.text.slice(0, remaining);
    if (slice) nodes.push({ text: slice, cls: tok.cls, key: i });
    remaining -= tok.text.length;
  });
  return nodes;
}

export default function QueryConsole() {
  const [line, setLine] = useState(0);
  const [count, setCount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (line >= QUERY_LINES.length) {
      const t = setTimeout(() => setShowResult(true), 350);
      return () => clearTimeout(t);
    }
    const total = lineLength(QUERY_LINES[line]);
    if (count < total) {
      const t = setTimeout(() => setCount((c) => c + 1), 16);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLine((l) => l + 1);
      setCount(0);
    }, 180);
    return () => clearTimeout(t);
  }, [line, count]);

  return (
    <div className="panel-corners relative w-full max-w-lg rounded-none border border-cyan/25 bg-panel shadow-[0_0_50px_-15px] shadow-cyan/30">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="led text-amber" />
        <span className="font-mono text-xs tracking-widest text-ink-faint uppercase">
          Monitor — query.sql
        </span>
      </div>
      <div className="px-4 py-4 font-mono text-[13px] leading-6 text-ink">
        {QUERY_LINES.slice(0, line).map((l, i) => (
          <div key={i} className="whitespace-pre">
            {renderTyped(l, lineLength(l)).map((n) => (
              <span key={n.key} className={n.cls}>
                {n.text}
              </span>
            ))}
          </div>
        ))}
        {line < QUERY_LINES.length && (
          <div className="whitespace-pre">
            {renderTyped(QUERY_LINES[line], count).map((n) => (
              <span key={n.key} className={n.cls}>
                {n.text}
              </span>
            ))}
            <span className="caret text-cyan">▍</span>
          </div>
        )}

        {showResult && (
          <div className="reveal mt-4 overflow-x-auto border-t border-line pt-3">
            <table className="w-full min-w-max text-left text-xs">
              <thead>
                <tr className="text-ink-faint">
                  <th className="pr-4 pb-2 font-normal">nombre</th>
                  <th className="pr-4 pb-2 font-normal">rol</th>
                  <th className="pb-2 font-normal">foco</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-line text-ink">
                  <td className="pr-4 py-2 whitespace-nowrap">
                    <span className="str">Jose A. Galviz</span>
                  </td>
                  <td className="pr-4 py-2 whitespace-nowrap">Full Stack Dev</td>
                  <td className="py-2 whitespace-nowrap">integraciones ERP</td>
                </tr>
              </tbody>
            </table>
            <p className="com mt-3 text-xs">(1 row returned)</p>
          </div>
        )}
      </div>
    </div>
  );
}
