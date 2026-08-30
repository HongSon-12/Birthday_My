"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TerminalWindow } from "../ui/TerminalWindow";
import { birthdayConfig } from "@/config/birthday";
import { GitCommit, GitPullRequest, Share2, RefreshCw, ShieldCheck, Award } from "lucide-react";

interface FinalPhaseProps {
  onRestart: () => void;
}

export function FinalPhase({ onRestart }: FinalPhaseProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 space-y-8">
      {/* Git Terminal Commit Window */}
      <TerminalWindow title="git-commit.sh - Final Signature" className="w-full max-w-xl">
        <div className="space-y-4 font-mono text-sm sm:text-base">
          <div className="space-y-2 text-emerald-400">
            <p>&gt; git add life</p>
            <p>&gt; git commit -m &quot;Happy Birthday to me - v2026.0&quot;</p>
            <p>&gt; git push origin 2026</p>
          </div>

          <div className="pt-3 border-t border-neutral-800 space-y-2 text-neutral-300">
            <p className="text-emerald-400 font-bold flex items-center gap-1.5">
              <GitCommit className="w-4 h-4 text-emerald-400" />
              <span>✓ Successfully deployed to production.</span>
            </p>
            <p className="text-xs text-neutral-400">&gt; Commit Hash: #20260830-BDAY</p>
            <p className="text-amber-400 text-xs font-semibold">&gt; No rollback available.</p>
          </div>

          <div className="pt-4 text-center border-t border-neutral-800">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white glow-green">
              {birthdayConfig.finalMessage}
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              {birthdayConfig.subFinalMessage}
            </p>
          </div>
        </div>
      </TerminalWindow>

      {/* Shareable Developer Certificate Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-xl p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-emerald-500/40 box-glow-green space-y-6 relative overflow-hidden font-mono"
      >
        <div className="flex justify-between items-start border-b border-neutral-800 pb-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
              <Award className="w-4 h-4" />
              <span>{birthdayConfig.card.title}</span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">{birthdayConfig.name}</h3>
            <p className="text-xs text-neutral-400">{birthdayConfig.role}</p>
          </div>
          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-400 font-bold text-xs">
              {birthdayConfig.currentVersion}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="bg-neutral-900/60 p-3 rounded-lg border border-neutral-800">
            <span className="text-neutral-500 block">LEVEL</span>
            <span className="text-white font-bold text-sm">{birthdayConfig.card.level}</span>
          </div>

          <div className="bg-neutral-900/60 p-3 rounded-lg border border-neutral-800">
            <span className="text-neutral-500 block">STATUS</span>
            <span className="text-emerald-400 font-bold text-sm flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> ACTIVE
            </span>
          </div>
        </div>

        <div className="bg-neutral-900/60 p-3 rounded-lg border border-neutral-800 text-xs space-y-1">
          <span className="text-neutral-500 block">SPECIAL ABILITY</span>
          <span className="text-cyan-400 font-semibold">{birthdayConfig.card.specialSkill}</span>
        </div>

        {/* Buttons: Share & Restart */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            onClick={handleCopyLink}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold transition-all border border-neutral-700"
          >
            <Share2 className="w-4 h-4 mr-2" />
            <span>{copied ? "COPIED SHARE LINK! 📋" : "SHARE WEBSITE LINK"}</span>
          </button>

          <button
            onClick={onRestart}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            <span>RESTART OS</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
