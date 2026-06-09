"use client";

import { useEffect, useMemo, useState } from "react";
import { Braces, FileCode2, GitBranch, Layers3, Search } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { PageHeading } from "@/components/dashboard/page-heading";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/status";
import { getInsights, InsightsResponse } from "@/services/insights";

export default function VectorStorePage() {
  const [data, setData] = useState<InsightsResponse | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [repositoryId, setRepositoryId] = useState("all");

  useEffect(() => {
    getInsights().then(setData).catch((requestError: Error) => setError(requestError.message));
  }, []);

  const chunks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return (data?.chunks || []).filter((chunk) => {
      const matchesRepository = repositoryId === "all" || chunk.repositoryId === repositoryId;
      const matchesQuery = !normalizedQuery || `${chunk.sourceFile} ${chunk.contentPreview || ""}`.toLowerCase().includes(normalizedQuery);
      return matchesRepository && matchesQuery;
    });
  }, [data, query, repositoryId]);

  return (
    <DashboardShell>
      <PageHeading eyebrow="Semantic Metadata Explorer" title="FAISS Vector Store" description="Explore persisted mappings for the in-memory FAISS index. Search source files and available chunk previews without fabricating vector data." />

      {!data && !error && (
        <LoadingState message="Loading vector metadata..." />
      )}
      {error && <ErrorState message={error} />}

      {data && (
        <>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Persisted vectors" value={data.summary.totalEmbeddings} detail="FAISS chunk mappings" icon={Layers3} accent="violet" />
            <StatCard label="Semantic chunks" value={data.chunks.length} detail="Metadata explorer records" icon={Braces} accent="cyan" />
            <StatCard label="Repositories" value={data.summary.totalRepositories} detail="Mapped vector namespaces" icon={GitBranch} accent="emerald" />
            <StatCard label="Source files" value={data.summary.totalFiles} detail="Processed during ingestion" icon={FileCode2} accent="amber" />
          </div>

          <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/55 p-5">
            <div className="grid gap-3 md:grid-cols-[1fr_260px]">
              <label className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/60 px-4 focus-within:border-violet-400">
                <Search className="h-4 w-4 text-slate-500" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search file names and chunk previews..." className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600" />
              </label>
              <select value={repositoryId} onChange={(event) => setRepositoryId(event.target.value)} className="h-12 rounded-xl border border-slate-700 bg-slate-950/60 px-4 text-sm text-slate-300 outline-none focus:border-violet-400">
                <option value="all">All repositories</option>
                {data.repositories.map((repository) => <option key={repository.id} value={repository.id}>{repository.name}</option>)}
              </select>
            </div>
          </section>

          {chunks.length === 0 ? (
            <EmptyState
              title="No matching vector metadata"
              description={data.chunks.length ? "Adjust the repository filter or search text." : "Ingest a repository to create FAISS mappings and persisted chunk records."}
            />
          ) : (
            <div className="mt-8 grid gap-4 xl:grid-cols-2">
              {chunks.map((chunk) => (
                <article key={chunk.id} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">{chunk.repositoryName}</p>
                      <h2 className="mt-2 break-all text-sm font-medium text-white">{chunk.sourceFile}</h2>
                    </div>
                    <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200">chunk {chunk.chunkIndex}</span>
                  </div>
                  <pre className="mt-5 max-h-44 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs leading-6 text-slate-400">{chunk.contentPreview || "Preview unavailable for this earlier ingestion. Re-ingest the repository to persist bounded chunk previews."}</pre>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span>{chunk.contentLength} chars</span>
                    <span>{new Date(chunk.createdAt).toLocaleString()}</span>
                    <span className="max-w-56 truncate font-mono">{chunk.vectorRepositoryId}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </DashboardShell>
  );
}
