"use client";

import React from "react";
import { motion } from "framer-motion";
import { Terminal, Play, Cpu, Code2 } from "lucide-react";

interface WelcomePhaseProps {
  onStart: () => void;
}

export function WelcomePhase({ onStart }: WelcomePhaseProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl p-8 rounded-2xl bg-neutral-900/60 border border-emerald-500/30 box-glow-green backdrop-blur-xl"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400">
            <Cpu className="w-12 h-12 animate-pulse" />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight mb-3">
          DEVELOPER OS <span className="text-emerald-400">v2026.0</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-mono mb-8">
          Annual Developer System Diagnostics & Upgrade Utility
        </p>

        <div className="space-y-4">
          <button
            onClick={onStart}
            className="w-full group relative inline-flex items-center justify-center px-8 py-4 text-base font-mono font-bold text-black transition-all duration-300 bg-emerald-400 rounded-xl hover:bg-emerald-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] active:scale-95"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            <span>START SYSTEM DIAGNOSTICS</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-500">
          <div className="flex items-center space-x-1.5">
            <Code2 className="w-4 h-4 text-emerald-500" />
            <span>Interactive Mode</span>
          </div>
          <span>Tip: Add <code className="text-emerald-400">?mode=auto</code> for video recording</span>
        </div>
      </motion.div>
    </div>
  );
}
