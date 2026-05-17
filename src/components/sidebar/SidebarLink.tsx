"use client";

import Link from "next/link";
import { motion } from "motion/react";

interface SidebarLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClose?: () => void;
}

export function SidebarLink({ href, label, icon, isActive, onClose }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className={`
        relative flex items-center gap-3 px-3 py-2 rounded-md text-sm mx-2
        transition-colors duration-150
        ${isActive
          ? "text-text-primary font-medium"
          : "text-text-muted hover:text-text-primary"
        }
      `}
    >
      {isActive && (
        <motion.span
          layoutId="sidebar-active"
          className="absolute inset-0 rounded-md bg-bg-elevated border-l-2 border-accent"
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
        />
      )}
      <span className={`relative z-10 w-4 h-4 shrink-0 ${isActive ? "text-accent" : ""}`}>
        {icon}
      </span>
      <span className="relative z-10">{label}</span>
    </Link>
  );
}
