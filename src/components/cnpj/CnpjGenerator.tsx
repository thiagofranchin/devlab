"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, RefreshCw, ClipboardList, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CnpjEntry {
  formatted: string;
  raw: string;
  id: number;
}

let _idCounter = 0;

function generateCnpj(): CnpjEntry {
  const digits: number[] = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10));
  digits.push(0, 0, 0, 1);

  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const sum1 = digits.reduce((acc, d, i) => acc + d * w1[i], 0);
  const r1 = sum1 % 11;
  const d1 = r1 < 2 ? 0 : 11 - r1;

  const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const all = [...digits, d1];
  const sum2 = all.reduce((acc, d, i) => acc + d * w2[i], 0);
  const r2 = sum2 % 11;
  const d2 = r2 < 2 ? 0 : 11 - r2;

  const raw = [...digits, d1, d2].join("");
  const formatted = raw.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");

  return { formatted, raw, id: ++_idCounter };
}

function generateBatch(count: number): CnpjEntry[] {
  return Array.from({ length: count }, generateCnpj);
}

export function CnpjGenerator() {
  const [cnpjs, setCnpjs] = useState<CnpjEntry[]>([]);
  const [count, setCount] = useState(5);
  const [copiedId, setCopiedId] = useState<number | "all" | null>(null);

  useEffect(() => {
    setCnpjs(generateBatch(5));
  }, []);

  function handleGenerate() {
    const clamped = Math.min(100, Math.max(1, count));
    setCnpjs(generateBatch(clamped));
  }

  async function handleCopy(text: string, id: number | "all") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // clipboard não disponível
    }
  }

  function handleCopyAll() {
    handleCopy(cnpjs.map((c) => c.raw).join("\n"), "all");
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" as const }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Building2 size={14} className="text-accent" />
          <span className="font-mono text-xs text-accent bg-bg-elevated border border-accent/20 px-2 py-1 rounded">
            Dados
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-2">
          CNPJ Generator
        </h1>
        <p className="text-text-muted leading-relaxed">
          Gere CNPJs brasileiros válidos para testes e desenvolvimento.
        </p>
      </motion.div>

      {/* Controls */}
      <motion.div
        className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-bg-surface border border-border rounded-lg"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
      >
        <label className="font-mono text-sm text-text-muted whitespace-nowrap">
          Quantidade:
        </label>
        <input
          type="number"
          min={1}
          max={100}
          value={count}
          onChange={(e) => {
            const v = parseInt(e.target.value) || 1;
            setCount(Math.min(100, Math.max(1, v)));
          }}
          className="w-20 bg-bg-elevated border border-border rounded px-3 py-1.5 text-sm font-mono text-text-primary focus:outline-none focus:border-accent transition-colors"
        />
        <Button
          onClick={handleGenerate}
          className="bg-accent text-bg-base hover:bg-accent-dim font-mono font-semibold gap-2"
          size="sm"
        >
          <RefreshCw size={14} />
          Gerar
        </Button>
        {cnpjs.length > 0 && (
          <Button
            onClick={handleCopyAll}
            variant="outline"
            size="sm"
            className="font-mono gap-2 border-border text-text-muted hover:border-accent hover:text-text-primary bg-transparent"
          >
            {copiedId === "all" ? (
              <><Check size={14} className="text-accent" /> Copiados!</>
            ) : (
              <><ClipboardList size={14} /> Copiar todos</>
            )}
          </Button>
        )}
        <span className="ml-auto font-mono text-xs text-text-dim">
          {cnpjs.length > 0
            ? `${cnpjs.length} CNPJ${cnpjs.length !== 1 ? "s" : ""} gerado${cnpjs.length !== 1 ? "s" : ""}`
            : ""}
        </span>
      </motion.div>

      {/* Results table */}
      <AnimatePresence mode="wait">
        {cnpjs.length > 0 && (
          <motion.div
            key="table"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="bg-bg-surface border border-border rounded-lg overflow-hidden"
          >
            {/* Desktop header */}
            <div className="hidden sm:grid grid-cols-[2rem_1fr_1fr_6rem] border-b border-border">
              <div className="px-3 py-2.5 font-mono text-xs text-text-dim">#</div>
              <div className="px-3 py-2.5 font-mono text-xs text-text-dim uppercase tracking-wider">Formatado</div>
              <div className="px-3 py-2.5 font-mono text-xs text-text-dim uppercase tracking-wider">Sem formatação</div>
              <div className="px-3 py-2.5 font-mono text-xs text-text-dim uppercase tracking-wider text-right">Ação</div>
            </div>
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.04 } } }}
              initial="hidden"
              animate="show"
            >
              {cnpjs.map((cnpj, i) => (
                <motion.div
                  key={cnpj.id}
                  variants={{
                    hidden: { opacity: 0, x: -8 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
                  }}
                  className="border-b border-border last:border-b-0 hover:bg-bg-elevated transition-colors group"
                >
                  {/* Mobile layout */}
                  <div className="sm:hidden flex items-center justify-between px-3 py-3">
                    <div>
                      <div className="font-mono text-sm text-accent">{cnpj.formatted}</div>
                      <div className="font-mono text-xs text-text-dim mt-0.5">{cnpj.raw}</div>
                    </div>
                    <button
                      onClick={() => handleCopy(cnpj.raw, cnpj.id)}
                      className="font-mono text-xs px-2 py-1 rounded border border-border text-text-dim hover:border-accent hover:text-accent transition-all inline-flex items-center gap-1 shrink-0"
                    >
                      {copiedId === cnpj.id
                        ? <><Check size={11} className="text-accent" /> OK</>
                        : <><Copy size={11} /> Copiar</>
                      }
                    </button>
                  </div>
                  {/* Desktop layout */}
                  <div className="hidden sm:grid grid-cols-[2rem_1fr_1fr_6rem]">
                    <div className="px-3 py-3 font-mono text-xs text-text-dim self-center">
                      {i + 1}
                    </div>
                    <div className="px-3 py-3 font-mono text-sm text-accent self-center">
                      {cnpj.formatted}
                    </div>
                    <div className="px-3 py-3 font-mono text-sm text-text-muted self-center">
                      {cnpj.raw}
                    </div>
                    <div className="px-3 py-3 self-center text-right">
                      <button
                        onClick={() => handleCopy(cnpj.raw, cnpj.id)}
                        className="font-mono text-xs px-2 py-1 rounded border border-border text-text-dim hover:border-accent hover:text-accent transition-all opacity-0 group-hover:opacity-100 inline-flex items-center gap-1"
                      >
                        {copiedId === cnpj.id
                          ? <><Check size={11} className="text-accent" /> OK</>
                          : <><Copy size={11} /> Copiar</>
                        }
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {cnpjs.length === 0 && (
        <div className="flex items-center justify-center h-40 bg-bg-surface border border-dashed border-border rounded-lg">
          <p className="font-mono text-sm text-text-dim">
            Clique em &quot;Gerar&quot; para criar CNPJs
          </p>
        </div>
      )}
    </div>
  );
}
