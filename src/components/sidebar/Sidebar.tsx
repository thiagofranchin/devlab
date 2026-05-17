"use client";

import { usePathname } from "next/navigation";
import { Home, IdCard, Plus, FileText, Building2, Braces } from "lucide-react";
import { SidebarLink } from "./SidebarLink";

const navItems = [
  { href: "/", label: "Home", icon: <Home size={16} /> },
  { href: "/cpf-generator", label: "CPF Generator", icon: <IdCard size={16} /> },
  { href: "/cnpj-generator", label: "CNPJ Generator", icon: <Building2 size={16} /> },
  { href: "/lorem-ipsum", label: "Lorem Ipsum", icon: <FileText size={16} /> },
  { href: "/json-formatter", label: "JSON Formatter", icon: <Braces size={16} /> },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 flex flex-col bg-bg-surface border-r border-border h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent bg-bg-elevated px-1.5 py-0.5 rounded border border-accent/20">
            &gt;_
          </span>
          <span className="font-display font-bold text-base tracking-tight">
            <span className="text-accent">Dev</span>
            <span className="text-text-primary">Lab</span>
          </span>
        </div>
        <p className="text-xs text-text-dim mt-1 font-mono">v0.1.0</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4">
        <div className="px-4 mb-2">
          <span className="text-xs font-mono uppercase tracking-widest text-text-dim">
            Tools
          </span>
        </div>
        <ul className="space-y-0.5">
          {navItems.map((item) => (
            <li key={item.href}>
              <SidebarLink
                href={item.href}
                label={item.label}
                icon={item.icon}
                isActive={
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href)
                }
                onClose={onClose}
              />
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border flex items-center gap-2">
        <Plus size={12} className="text-text-dim" />
        <p className="text-xs text-text-dim font-mono">
          Mais ferramentas em breve
        </p>
      </div>
    </aside>
  );
}
