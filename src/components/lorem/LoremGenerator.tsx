"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Copy,
  Check,
  RefreshCw,
  AlignLeft,
  AlignJustify,
  List,
  Hash,
  Type,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ──────────────────────────────────────────────
// Lorem ipsum word bank
// ──────────────────────────────────────────────
const WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
  "deserunt", "mollit", "anim", "id", "est", "laborum", "pellentesque", "habitant",
  "morbi", "tristique", "senectus", "netus", "malesuada", "fames", "ac", "turpis",
  "egestas", "integer", "eget", "aliquet", "nibh", "praesent", "tristique",
  "magna", "sit", "amet", "purus", "gravida", "quis", "blandit", "turpis", "cursus",
  "vitae", "congue", "mauris", "rhoncus", "aenean", "vel", "elit", "scelerisque",
  "mauris", "pellentesque", "pulvinar", "pellentesque", "habitant", "morbi",
  "volutpat", "lacus", "laoreet", "non", "curabitur", "gravida", "arcu", "ac",
  "tortor", "dignissim", "convallis", "aenean", "et", "tortor", "at", "risus",
  "viverra", "adipiscing", "pharetra", "vel", "turpis", "nunc", "eget", "lorem",
  "donec", "adipiscing", "tristique", "risus", "nec", "feugiat", "nisl",
  "pretium", "fusce", "id", "velit", "ut", "tortor", "pretium", "viverra",
];

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function randomWord(): string {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function generateSentence(wordCount?: number): string {
  const count = wordCount ?? Math.floor(Math.random() * 12) + 8;
  const words = Array.from({ length: count }, (_, i) =>
    i === 0 ? capitalize(randomWord()) : randomWord()
  );
  const punctuations = [".", ".", ".", ".", "!", "?"];
  return words.join(" ") + punctuations[Math.floor(Math.random() * punctuations.length)];
}

function generateParagraph(sentenceCount?: number): string {
  const count = sentenceCount ?? Math.floor(Math.random() * 4) + 3;
  return Array.from({ length: count }, () => generateSentence()).join(" ");
}

// The classic opening
const CLASSIC_START = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

type OutputType = "paragraphs" | "sentences" | "words" | "list";

interface GeneratedContent {
  type: OutputType;
  items: string[];
  key: number;
}

// ──────────────────────────────────────────────
// Counter input sub-component
// ──────────────────────────────────────────────
function CounterInput({
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <div className="flex items-center border border-border rounded overflow-hidden bg-bg-elevated">
      <button
        onClick={() => onChange(clamp(value - 1))}
        className="px-2 py-1.5 text-text-dim hover:text-text-primary hover:bg-bg-elevated transition-colors"
      >
        <ChevronDown size={13} />
      </button>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(clamp(parseInt(e.target.value) || min))}
        className="w-10 text-center bg-transparent text-sm font-mono text-text-primary focus:outline-none py-1.5 [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        onClick={() => onChange(clamp(value + 1))}
        className="px-2 py-1.5 text-text-dim hover:text-text-primary hover:bg-bg-elevated transition-colors"
      >
        <ChevronUp size={13} />
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────
export function LoremGenerator() {
  const [outputType, setOutputType] = useState<OutputType>("paragraphs");
  const [count, setCount] = useState(3);
  const [classicStart, setClassicStart] = useState(true);
  const [copied, setCopied] = useState(false);
  const [content, setContent] = useState<GeneratedContent>(() => ({
    type: "paragraphs",
    items: [
      CLASSIC_START + " " + generateParagraph(3),
      generateParagraph(),
      generateParagraph(),
    ],
    key: 0,
  }));

  const generate = useCallback(
    (type: OutputType = outputType, qty: number = count, classic: boolean = classicStart) => {
      let items: string[];

      if (type === "paragraphs") {
        items = Array.from({ length: qty }, (_, i) => {
          const p = generateParagraph();
          if (i === 0 && classic) return CLASSIC_START + " " + p;
          return capitalize(p);
        });
      } else if (type === "sentences") {
        items = Array.from({ length: qty }, (_, i) => {
          if (i === 0 && classic) return CLASSIC_START;
          return generateSentence();
        });
      } else if (type === "words") {
        const words = Array.from({ length: qty }, (_, i) =>
          i === 0 && classic ? "lorem" : randomWord()
        );
        items = [words.join(" ")];
      } else {
        // list
        items = Array.from({ length: qty }, (_, i) =>
          i === 0 && classic ? capitalize("lorem ipsum " + randomWord()) : capitalize(generateSentence(Math.floor(Math.random() * 5) + 3).replace(/[.!?]$/, ""))
        );
      }

      setContent((prev) => ({ type, items, key: prev.key + 1 }));
    },
    [outputType, count, classicStart]
  );

  const handleCopy = async () => {
    const text =
      content.type === "list"
        ? content.items.map((item, i) => `${i + 1}. ${item}`).join("\n")
        : content.items.join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const outputTypes: { id: OutputType; label: string; icon: React.ReactNode }[] = [
    { id: "paragraphs", label: "Parágrafos", icon: <AlignJustify size={14} /> },
    { id: "sentences", label: "Frases", icon: <AlignLeft size={14} /> },
    { id: "words", label: "Palavras", icon: <Type size={14} /> },
    { id: "list", label: "Lista", icon: <List size={14} /> },
  ];

  const countLabel =
    outputType === "paragraphs" ? "parágrafos"
    : outputType === "sentences" ? "frases"
    : outputType === "words" ? "palavras"
    : "itens";

  const maxCount = outputType === "words" ? 500 : 30;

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
          <Hash size={14} className="text-accent" />
          <span className="font-mono text-xs text-accent bg-bg-elevated border border-accent/20 px-2 py-1 rounded">
            Texto
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-2">
          Lorem Ipsum Generator
        </h1>
        <p className="text-text-muted leading-relaxed">
          Gere textos placeholder para protótipos, layouts e testes de interface.
        </p>
      </motion.div>

      {/* Layout: controls left on desktop, stacked on mobile */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Controls panel */}
        <motion.aside
          className="w-full md:w-56 md:shrink-0 flex flex-col gap-5"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.35, ease: "easeOut" as const }}
        >
          {/* Type selector */}
          <div className="bg-bg-surface border border-border rounded-lg p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-text-dim mb-3">
              Tipo
            </p>
            <div className="flex flex-col gap-1">
              {outputTypes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setOutputType(t.id);
                    const newMax = t.id === "words" ? 500 : 30;
                    const newCount = t.id === "words" ? Math.max(count, 20) : Math.min(count, newMax);
                    setCount(newCount);
                    generate(t.id, newCount, classicStart);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded text-sm transition-all duration-150 text-left ${
                    outputType === t.id
                      ? "bg-bg-elevated border border-accent/30 text-text-primary"
                      : "text-text-muted hover:bg-bg-elevated hover:text-text-primary"
                  }`}
                >
                  <span className={outputType === t.id ? "text-accent" : ""}>{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <div className="bg-bg-surface border border-border rounded-lg p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-text-dim mb-3">
              Quantidade
            </p>
            <div className="flex flex-col gap-3">
              <CounterInput
                value={count}
                min={1}
                max={maxCount}
                onChange={(v) => {
                  setCount(v);
                  generate(outputType, v, classicStart);
                }}
              />
              <p className="font-mono text-xs text-text-dim">{count} {countLabel}</p>
            </div>
          </div>

          {/* Options */}
          <div className="bg-bg-surface border border-border rounded-lg p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-text-dim mb-3">
              Opções
            </p>
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => {
                  const next = !classicStart;
                  setClassicStart(next);
                  generate(outputType, count, next);
                }}
                className={`relative w-8 h-4.5 rounded-full transition-colors duration-200 cursor-pointer flex items-center px-0.5 ${
                  classicStart ? "bg-accent" : "bg-bg-elevated border border-border"
                }`}
              >
                <motion.div
                  layout
                  className={`w-3 h-3 rounded-full ${classicStart ? "bg-bg-base" : "bg-text-dim"}`}
                  animate={{ x: classicStart ? 14 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              </div>
              <span className="text-sm text-text-muted group-hover:text-text-primary transition-colors">
                Início clássico
              </span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => generate()}
              className="w-full bg-accent text-bg-base hover:bg-accent-dim font-mono font-semibold gap-2"
              size="sm"
            >
              <RefreshCw size={13} />
              Regenerar
            </Button>
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="w-full font-mono gap-2 border-border text-text-muted hover:border-accent hover:text-text-primary bg-transparent"
            >
              {copied ? (
                <><Check size={13} className="text-accent" /> Copiado!</>
              ) : (
                <><Copy size={13} /> Copiar texto</>
              )}
            </Button>
          </div>
        </motion.aside>

        {/* Preview panel */}
        <motion.div
          className="flex-1 min-w-0"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.35, ease: "easeOut" as const }}
        >
          <div className="bg-bg-surface border border-border rounded-lg overflow-hidden h-full">
            {/* Preview header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-text-dim" />
                <span className="font-mono text-xs text-text-dim">preview</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-text-dim">
                  {content.type === "list"
                    ? `${content.items.length} itens`
                    : content.type === "words"
                    ? `${content.items[0]?.split(" ").length ?? 0} palavras`
                    : `${content.items.length} ${outputType === "paragraphs" ? "parágrafos" : "frases"}`}
                </span>
                <button
                  onClick={handleCopy}
                  className="font-mono text-xs px-2 py-1 rounded border border-border text-text-dim hover:border-accent hover:text-accent transition-all inline-flex items-center gap-1"
                >
                  {copied ? (
                    <><Check size={11} className="text-accent" /> OK</>
                  ) : (
                    <><Copy size={11} /> Copiar</>
                  )}
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-80 md:max-h-150">
              <AnimatePresence mode="wait">
                <motion.div
                  key={content.key}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {content.type === "list" ? (
                    <ol className="space-y-2">
                      {content.items.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03, duration: 0.2 }}
                          className="flex items-start gap-3 group"
                        >
                          <span className="font-mono text-xs text-accent mt-1 shrink-0 w-5 text-right">
                            {i + 1}.
                          </span>
                          <span className="text-text-muted text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                            {item}
                          </span>
                        </motion.li>
                      ))}
                    </ol>
                  ) : content.type === "words" ? (
                    <p className="text-text-muted text-sm leading-loose font-mono">
                      {content.items[0]}
                    </p>
                  ) : (
                    <div className="space-y-5">
                      {content.items.map((item, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.06, duration: 0.3 }}
                          className="text-text-muted text-sm leading-relaxed hover:text-text-primary transition-colors cursor-default"
                        >
                          {item}
                        </motion.p>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
