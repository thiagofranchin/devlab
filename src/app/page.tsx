"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { IdCard, FileText, Plus, ArrowRight, GripVertical, Check, Building2, Braces } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// ──────────────────────────────────────────────
// Tool definitions
// ──────────────────────────────────────────────
type Tool = {
  href: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
};

const TOOLS: Tool[] = [
  {
    href: "/cpf-generator",
    label: "CPF Generator",
    description: "Gere CPFs brasileiros válidos para testes e desenvolvimento.",
    icon: <IdCard size={22} />,
    tag: "Dados",
  },
  {
    href: "/cnpj-generator",
    label: "CNPJ Generator",
    description: "Gere CNPJs brasileiros válidos para testes e desenvolvimento.",
    icon: <Building2 size={22} />,
    tag: "Dados",
  },
  {
    href: "/lorem-ipsum",
    label: "Lorem Ipsum",
    description: "Gere textos placeholder para protótipos e layouts.",
    icon: <FileText size={22} />,
    tag: "Texto",
  },
  {
    href: "/json-formatter",
    label: "JSON Formatter",
    description: "Formate, minifique e valide JSON instantaneamente.",
    icon: <Braces size={22} />,
    tag: "Utilidade",
  },
];

const STORAGE_KEY = "devlab:tool-order";

function loadOrder(): Tool[] {
  if (typeof window === "undefined") return TOOLS;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return TOOLS;
    const order: string[] = JSON.parse(saved);
    const sorted = order
      .map((href) => TOOLS.find((t) => t.href === href))
      .filter(Boolean) as Tool[];
    const missing = TOOLS.filter((t) => !order.includes(t.href));
    if (missing.length > 0) {
      const next = [...sorted, ...missing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.map((t) => t.href)));
      return next;
    }
    return sorted;
  } catch {
    return TOOLS;
  }
}

function saveOrder(tools: Tool[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools.map((t) => t.href)));
}

// ──────────────────────────────────────────────
// Sortable card
// ──────────────────────────────────────────────
function SortableCard({ tool, isOrdering }: { tool: Tool; isOrdering: boolean }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tool.href });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  const cardContent = (
    <div
      className={`
        relative h-full flex flex-col bg-bg-surface rounded-lg p-5 border transition-all duration-200
        ${isOrdering
          ? isDragging
            ? "border-accent/60 shadow-[0_8px_30px_rgba(0,229,255,0.15)] scale-[1.02]"
            : "border-accent/20 cursor-grab active:cursor-grabbing"
          : "border-border hover:border-accent/50 hover:bg-bg-elevated"
        }
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`transition-colors duration-200 ${isOrdering ? "text-text-dim" : "text-text-muted"}`}>
          {tool.icon}
        </span>
        {isOrdering ? (
          <span className="text-text-dim/60">
            <GripVertical size={14} />
          </span>
        ) : (
          <span className="font-mono text-xs text-text-dim bg-bg-elevated border border-border rounded px-2 py-0.5">
            {tool.tag}
          </span>
        )}
      </div>
      <h2 className={`font-semibold mb-1 transition-colors duration-200 ${isOrdering ? "text-text-muted" : "text-text-primary"}`}>
        {tool.label}
      </h2>
      <p className="text-sm text-text-muted leading-relaxed mb-3 flex-1">
        {tool.description}
      </p>
      {!isOrdering && (
        <span className="flex items-center gap-1 text-xs font-mono text-text-dim group-hover:text-accent transition-colors duration-200">
          Abrir <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-150" />
        </span>
      )}
      {isOrdering && (
        <span className="text-xs font-mono text-text-dim/50">Arraste para reordenar</span>
      )}
    </div>
  );

  return (
    <div ref={setNodeRef} style={style} {...(isOrdering ? { ...attributes, ...listeners } : {})}>
      {isOrdering ? (
        cardContent
      ) : (
        <Link href={tool.href} className="group block h-full">
          {cardContent}
        </Link>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
};

// ──────────────────────────────────────────────
// Home page
// ──────────────────────────────────────────────
export default function Home() {
  const [orderedTools, setOrderedTools] = useState<Tool[]>(TOOLS);
  const [isOrdering, setIsOrdering] = useState(false);

  // Carregar ordem do localStorage só no client (evita hydration mismatch)
  useEffect(() => {
    setOrderedTools(loadOrder());
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;
      setOrderedTools((prev) => {
        const oldIndex = prev.findIndex((t) => t.href === active.id);
        const newIndex = prev.findIndex((t) => t.href === over.id);
        const next = arrayMove(prev, oldIndex, newIndex);
        saveOrder(next);
        return next;
      });
    },
    []
  );

  return (
    <div className="p-4 sm:p-8 max-w-4xl">
      {/* Header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-xs text-accent bg-bg-elevated border border-accent/20 px-2 py-1 rounded">
            v0.1.0
          </span>
          <span className="font-mono text-xs text-text-dim">
            {TOOLS.length} ferramenta{TOOLS.length !== 1 ? "s" : ""} disponível{TOOLS.length !== 1 ? "s" : ""}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-3">
          <span className="text-accent">Dev</span>Lab
        </h1>
        <p className="text-text-muted text-lg leading-relaxed max-w-xl">
          Ferramentas de auxílio ao desenvolvimento de software. Sem bloat, sem rastreamento.
          Tudo que você precisa, direto no browser.
        </p>
      </motion.div>

      {/* Divider + Ordenar button */}
      <motion.div
        className="flex items-center gap-3 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-text-dim">
          Ferramentas
        </span>
        <div className="flex-1 h-px bg-border" />
        <button
          onClick={() => setIsOrdering((v) => !v)}
          className={`
            inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono
            border transition-all duration-200
            ${isOrdering
              ? "border-accent/40 text-accent bg-accent/10"
              : "border-border text-text-dim bg-transparent hover:border-accent/30 hover:text-text-muted"
            }
          `}
        >
          {isOrdering ? (
            <><Check size={11} /> Pronto</>
          ) : (
            <><GripVertical size={11} /> Ordenar</>
          )}
        </button>
      </motion.div>

      {/* Tool Cards */}
      <AnimatePresence mode="wait">
        {isOrdering ? (
          <motion.div
            key="ordering"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={orderedTools.map((t) => t.href)}
                strategy={rectSortingStrategy}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {orderedTools.map((tool) => (
                    <SortableCard key={tool.href} tool={tool} isOrdering={true} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </motion.div>
        ) : (
          <motion.div
            key="normal"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
          >
            {orderedTools.map((tool) => (
              <motion.div key={tool.href} variants={item}>
                <SortableCard tool={tool} isOrdering={false} />
              </motion.div>
            ))}

            {/* Placeholder */}
            <motion.div variants={item}>
              <div className="flex flex-col bg-bg-surface border border-dashed border-border rounded-lg p-5 opacity-40 cursor-default">
                <div className="flex items-start justify-between mb-3">
                  <Plus size={22} className="text-text-dim" />
                </div>
                <h2 className="font-semibold text-text-dim mb-1">Em breve</h2>
                <p className="text-sm text-text-dim">
                  Mais ferramentas chegando.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
