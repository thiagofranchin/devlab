"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { IdCard, FileText, Plus, ArrowRight } from "lucide-react";

const tools = [
  {
    href: "/cpf-generator",
    label: "CPF Generator",
    description: "Gere CPFs brasileiros válidos para testes e desenvolvimento.",
    icon: <IdCard size={22} />,
    tag: "Dados",
  },
  {
    href: "/lorem-ipsum",
    label: "Lorem Ipsum",
    description: "Gere textos placeholder para protótipos e layouts.",
    icon: <FileText size={22} />,
    tag: "Texto",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
};

export default function Home() {
  return (
    <div className="p-8 max-w-4xl">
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
            {tools.length} ferramenta{tools.length !== 1 ? "s" : ""} disponível{tools.length !== 1 ? "s" : ""}
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary mb-3">
          <span className="text-accent">Dev</span>Lab
        </h1>
        <p className="text-text-muted text-lg leading-relaxed max-w-xl">
          Ferramentas de auxílio ao desenvolvimento de software. Sem bloat, sem rastreamento.
          Tudo que você precisa, direto no browser.
        </p>
      </motion.div>

      {/* Divider */}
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
      </motion.div>

      {/* Tool Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {tools.map((tool) => (
          <motion.div key={tool.href} variants={item}>
            <Link
              href={tool.href}
              className="group block bg-bg-surface border border-border rounded-lg p-5 transition-all duration-200 hover:border-accent/50 hover:bg-bg-elevated"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-text-muted group-hover:text-accent transition-colors duration-200">
                  {tool.icon}
                </span>
                <span className="font-mono text-xs text-text-dim bg-bg-elevated border border-border rounded px-2 py-0.5">
                  {tool.tag}
                </span>
              </div>
              <h2 className="font-semibold text-text-primary mb-1 group-hover:text-accent transition-colors duration-200">
                {tool.label}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed mb-3">
                {tool.description}
              </p>
              <span className="flex items-center gap-1 text-xs font-mono text-text-dim group-hover:text-accent transition-colors duration-200">
                Abrir <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </span>
            </Link>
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
    </div>
  );
}
