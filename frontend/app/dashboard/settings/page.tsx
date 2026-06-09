"use client";

import { useState } from "react";
import { Bot, Database, Layers3, Moon, Radio, Settings2 } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { PageHeading } from "@/components/dashboard/page-heading";

const panels = [
  { icon: Bot, title: "AI Model Settings", detail: "Active Ollama chat model", value: "llama3.2:1b" },
  { icon: Database, title: "Embedding Model", detail: "Sentence transformer pipeline", value: "all-MiniLM-L6-v2" },
  { icon: Layers3, title: "Vector Store Preferences", detail: "Semantic similarity index", value: "FAISS IndexFlatIP" },
];

export default function SettingsPage() {
  const [streaming, setStreaming] = useState(true);
  const [darkTheme, setDarkTheme] = useState(true);
  const [repositoryMemory, setRepositoryMemory] = useState(true);
  const [reranking, setReranking] = useState(true);

  return (
    <DashboardShell>
      <PageHeading eyebrow="Workspace Configuration" title="Settings" description="Review the active local AI configuration and tune frontend preferences. These controls remain local to the current UI until user accounts are connected." />

      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {panels.map((panel) => (
          <article key={panel.title} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5">
            <panel.icon className="h-5 w-5 text-cyan-300" />
            <h2 className="mt-5 font-semibold">{panel.title}</h2>
            <p className="mt-2 text-xs text-slate-500">{panel.detail}</p>
            <p className="mt-4 break-all rounded-lg bg-slate-950/60 px-3 py-2 font-mono text-xs text-violet-200">{panel.value}</p>
          </article>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/55 p-6">
        <div className="flex items-center gap-3"><Settings2 className="h-5 w-5 text-violet-300" /><h2 className="text-lg font-semibold">Platform preferences</h2></div>
        <div className="mt-6 divide-y divide-slate-800">
          <SettingRow icon={Radio} title="Streaming responses" description="Render Ollama tokens as the local model generates them." checked={streaming} setChecked={setStreaming} />
          <SettingRow icon={Moon} title="Dark interface" description="Keep the low-glare developer workspace theme active." checked={darkTheme} setChecked={setDarkTheme} />
          <SettingRow icon={Database} title="Persistent repository memory" description="Store repository records, chats, and embedding metadata in PostgreSQL." checked={repositoryMemory} setChecked={setRepositoryMemory} />
          <SettingRow icon={Layers3} title="Hybrid keyword reranking" description="Blend semantic similarity with code-aware keyword matches." checked={reranking} setChecked={setReranking} />
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-cyan-500/15 bg-cyan-500/5 p-6">
        <h2 className="font-semibold text-cyan-200">Ollama configuration</h2>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div><p className="text-slate-500">Provider</p><p className="mt-1 text-slate-200">Local Ollama</p></div>
          <div><p className="text-slate-500">Streaming endpoint</p><p className="mt-1 font-mono text-xs text-slate-200">/api/chat/stream</p></div>
          <div><p className="text-slate-500">Embedding dimension</p><p className="mt-1 text-slate-200">384</p></div>
        </div>
      </section>
    </DashboardShell>
  );
}

function SettingRow({ icon: Icon, title, description, checked, setChecked }: { icon: typeof Radio; title: string; description: string; checked: boolean; setChecked: (checked: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-5 py-5 first:pt-0 last:pb-0">
      <div className="flex gap-4">
        <Icon className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
        <div><h3 className="font-medium text-slate-200">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{description}</p></div>
      </div>
      <button type="button" onClick={() => setChecked(!checked)} aria-pressed={checked} className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? "bg-gradient-to-r from-violet-500 to-cyan-400" : "bg-slate-700"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${checked ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );
}
