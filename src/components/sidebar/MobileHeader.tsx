"use client";

import { Menu } from "lucide-react";

interface MobileHeaderProps {
  onOpen: () => void;
}

export function MobileHeader({ onOpen }: MobileHeaderProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-bg-surface md:hidden shrink-0">
      <button
        onClick={onOpen}
        className="text-text-muted hover:text-text-primary transition-colors"
        aria-label="Abrir menu"
      >
        <Menu size={20} />
      </button>
      <span className="font-display font-bold text-sm tracking-tight">
        <span className="text-accent">Dev</span>
        <span className="text-text-primary">Lab</span>
      </span>
    </div>
  );
}
