"use client";

import { motion } from "framer-motion";
import { ArrowRight, GitBranch, LockKeyhole, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";

export function AuthCard({ mode }: { mode: "sign-in" | "sign-up" }) {
  const isSignUp = mode === "sign-up";
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070B16] px-5 py-12 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(124,58,237,0.22),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(6,182,212,0.16),transparent_30%)]" />
      <Link href="/" className="absolute left-6 top-6 z-10 flex items-center gap-2 text-sm font-semibold text-slate-200">
        <Sparkles className="h-5 w-5 text-violet-300" /> DevInsight AI PRO
      </Link>
      <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/60 p-7 shadow-2xl shadow-violet-950/40 backdrop-blur-2xl sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">{isSignUp ? "Create Workspace" : "Welcome Back"}</p>
        <h1 className="mt-4 text-3xl font-bold">{isSignUp ? "Start analyzing code" : "Sign in to DevInsight"}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Frontend preview only. Authentication services will be connected in the next platform phase.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm text-slate-300">Email address</span>
            <span className="mt-2 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/60 px-4 focus-within:border-violet-400">
              <Mail className="h-4 w-4 text-slate-500" />
              <input required type="email" placeholder="you@example.com" className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600" />
            </span>
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Password</span>
            <span className="mt-2 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/60 px-4 focus-within:border-violet-400">
              <LockKeyhole className="h-4 w-4 text-slate-500" />
              <input required minLength={8} type="password" placeholder="Minimum 8 characters" className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600" />
            </span>
          </label>
          {submitted && <p className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-xs text-cyan-200">UI validation passed. Backend authentication is intentionally not connected yet.</p>}
          <button className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-sm font-semibold transition hover:scale-[1.02]">
            {isSignUp ? "Create account" : "Sign in"} <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-slate-600"><span className="h-px flex-1 bg-slate-800" /> OR CONTINUE WITH <span className="h-px flex-1 bg-slate-800" /></div>
        <button type="button" className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-950/30 text-sm text-slate-300 transition hover:bg-slate-800/60"><GitBranch className="mr-2 h-4 w-4" /> GitHub placeholder</button>
        <p className="mt-7 text-center text-sm text-slate-500">
          {isSignUp ? "Already have an account?" : "New to DevInsight?"}{" "}
          <Link className="font-medium text-cyan-300" href={isSignUp ? "/auth/sign-in" : "/auth/sign-up"}>{isSignUp ? "Sign in" : "Create account"}</Link>
        </p>
      </motion.section>
    </main>
  );
}
