"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Database,
  GitBranch,
  Layers3,
  LayoutDashboard,
  Menu,
  SearchCode,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { title: "Repositories", icon: GitBranch, href: "/dashboard/repositories" },
  { title: "Code Search", icon: SearchCode, href: "/dashboard/code-search" },
  { title: "Embeddings", icon: Database, href: "/dashboard/embeddings" },
  { title: "Vector Store", icon: Layers3, href: "/dashboard/vector-store" },
  { title: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const sidebarContent = (
    <>
      <div>
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
            <Sparkles className="h-5 w-5" />
          </span>
          <h1 className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
            DevInsight AI
          </h1>
        </Link>
        <p className="mt-4 text-xs uppercase tracking-[0.22em] text-slate-500">
          Repository Intelligence
        </p>
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.title}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                isActive
                  ? "border-violet-400/20 bg-violet-500/10 text-white shadow-lg shadow-violet-500/5"
                  : "border-transparent text-slate-400 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-2xl border border-cyan-500/15 bg-cyan-500/5 p-4">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
          Local AI Engine
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Ollama streaming and FAISS retrieval are active.
        </p>
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-slate-200 shadow-xl backdrop-blur-xl lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-slate-800/80 bg-[#111827]/95 p-6 backdrop-blur-xl lg:flex">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation"
              className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-[#111827] p-6 shadow-2xl lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
