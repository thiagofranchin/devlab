"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, Wand2, Minimize2, X, Braces } from "lucide-react";
import { Button } from "@/components/ui/button";

type Status = "idle" | "valid" | "invalid";

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  function validate(val: string): boolean {
    if (!val.trim()) {
      setStatus("idle");
      setErrorMsg("");
      return false;
    }
    try {
      JSON.parse(val);
      setStatus("valid");
      setErrorMsg("");
      return true;
    } catch (e) {
      setStatus("invalid");
      setErrorMsg((e as Error).message);
      return false;
    }
  }

  function handleInput(val: string) {
    setInput(val);
    validate(val);
    setOutput("");
  }

  function handleFormat() {
    if (!validate(input)) return;
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, 2));
    } catch {
      // já tratado pelo validate
    }
  }

  function handleMinify() {
    if (!validate(input)) return;
    try {
      setOutput(JSON.stringify(JSON.parse(input)));
    } catch {
      // já tratado pelo validate
    }
  }

  function handleClear() {
    setInput("");
    setOutput("");
    setStatus("idle");
    setErrorMsg("");
  }

  async function handleCopy() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard não disponível
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-5xl">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" as const }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Braces size={14} className="text-accent" />
          <span className="font-mono text-xs text-accent bg-bg-elevated border border-accent/20 px-2 py-1 rounded">
            Utilidade
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-2">
          JSON Formatter
        </h1>
        <p className="text-text-muted leading-relaxed">
          Formate, minifique e valide JSON instantaneamente.
        </p>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        className="flex flex-wrap items-center gap-2 mb-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
      >
        <Button
          onClick={handleFormat}
          size="sm"
          disabled={status !== "valid"}
          className="bg-accent text-bg-base hover:bg-accent-dim font-mono font-semibold gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Wand2 size={13} />
          Formatar
        </Button>
        <Button
          onClick={handleMinify}
          variant="outline"
          size="sm"
          disabled={status !== "valid"}
          className="font-mono gap-1.5 border-border text-text-muted hover:border-accent hover:text-text-primary bg-transparent disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Minimize2 size={13} />
          Minificar
        </Button>
        <Button
          onClick={handleClear}
          variant="outline"
          size="sm"
          disabled={!input}
          className="font-mono gap-1.5 border-border text-text-muted hover:border-accent hover:text-text-primary bg-transparent disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <X size={13} />
          Limpar
        </Button>

        <AnimatePresence>
          {status !== "idle" && (
            <motion.span
              key={status}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className={`ml-2 font-mono text-xs px-2.5 py-1 rounded border ${
                status === "valid"
                  ? "text-green-400 bg-green-400/10 border-green-400/20"
                  : "text-red-400 bg-red-400/10 border-red-400/20"
              }`}
            >
              {status === "valid" ? "JSON válido" : "Inválido"}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Panels */}
      <motion.div
        className="flex flex-col md:flex-row gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
      >
        {/* Input panel */}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-text-dim">
              Entrada
            </span>
          </div>
          <textarea
            className={`w-full h-64 md:h-96 bg-bg-surface border rounded-lg p-4 font-mono text-sm text-text-primary resize-none focus:outline-none transition-colors leading-relaxed ${
              status === "invalid"
                ? "border-red-400/40 focus:border-red-400/60"
                : "border-border focus:border-accent"
            }`}
            placeholder={'{\n  "exemplo": "cole seu JSON aqui"\n}'}
            value={input}
            onChange={(e) => handleInput(e.target.value)}
            spellCheck={false}
          />
          <AnimatePresence>
            {status === "invalid" && errorMsg && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-xs text-red-400 bg-red-400/5 border border-red-400/20 rounded px-3 py-2"
              >
                {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Output panel */}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-text-dim">
              Saída
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="font-mono text-xs px-2 py-1 rounded border border-border text-text-dim hover:border-accent hover:text-accent transition-all inline-flex items-center gap-1"
              >
                {copied ? (
                  <><Check size={11} className="text-accent" /> Copiado!</>
                ) : (
                  <><Copy size={11} /> Copiar</>
                )}
              </button>
            )}
          </div>
          <div className="w-full h-64 md:h-96 bg-bg-surface border border-border rounded-lg overflow-auto">
            {output ? (
              <pre className="p-4 font-mono text-sm text-text-primary leading-relaxed whitespace-pre-wrap break-all">
                {output}
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="font-mono text-sm text-text-dim text-center px-4">
                  {status === "valid"
                    ? "Clique em Formatar ou Minificar"
                    : "O resultado aparece aqui"}
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
