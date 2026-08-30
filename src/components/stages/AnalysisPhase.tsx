"use client";

import React, { useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { ProgressBar } from "../ui/ProgressBar";
import { birthdayConfig } from "@/config/birthday";
import { Code2, Coffee, Bug, Sparkles, MessageSquareWarning } from "lucide-react";

interface AnalysisPhaseProps {
  onComplete: () => void;
}

export function AnalysisPhase({ onComplete }: AnalysisPhaseProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 7500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[65vh] p-4">
      <TerminalWindow title="report.dashboard - Annual Developer System Report">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
            <div>
              <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                <Code2 className="w-5 h-5 text-emerald-400" />
                ANNUAL SYSTEM REPORT
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                DEVELOPER: <span className="text-emerald-400">{birthdayConfig.name}</span> | VERSION: {birthdayConfig.previousVersion}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold animate-pulse">
              STATUS: ACTIVE
            </span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Code Written</span>
              </div>
              <p className="text-xl font-bold text-emerald-400 font-mono">
                {birthdayConfig.stats.codeWritten}%
              </p>
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <Bug className="w-3.5 h-3.5 text-cyan-400" />
                <span>Bugs Fixed</span>
              </div>
              <p className="text-xl font-bold text-cyan-400 font-mono">
                {birthdayConfig.stats.bugsFixed}%
              </p>
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <MessageSquareWarning className="w-3.5 h-3.5 text-amber-400" />
                <span>Bugs Created</span>
              </div>
              <p className="text-xl font-bold text-amber-400 font-mono">
                {birthdayConfig.stats.bugsCreated}%
              </p>
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <Coffee className="w-3.5 h-3.5 text-amber-500" />
                <span>Coffee Consumed</span>
              </div>
              <p className="text-xl font-bold text-amber-300 font-mono">
                {birthdayConfig.stats.coffeeConsumed}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>AI Prompts</span>
              </div>
              <p className="text-xl font-bold text-purple-400 font-mono">
                {birthdayConfig.stats.aiPromptsSent}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400">
                <span>StackOverflow</span>
              </div>
              <p className="text-xl font-bold text-emerald-400 font-mono">
                {birthdayConfig.stats.stackoverflowVisits}
              </p>
            </div>
          </div>

          {/* Behavior Jokes Table */}
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider">
              DEVELOPER BEHAVIOR PATTERNS
            </h3>
            <div className="bg-neutral-900/90 rounded-lg border border-neutral-800 overflow-hidden divide-y divide-neutral-800 text-xs sm:text-sm font-mono">
              {birthdayConfig.behaviors.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-3 py-2 hover:bg-neutral-800/40 transition-colors"
                >
                  <span className="text-neutral-300">{item.claim}</span>
                  <span className="text-amber-400 font-bold">→ {item.reality}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
