"use client";

import React, { useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { birthdayConfig } from "@/config/birthday";
import { Tag, Sparkles, Bug, AlertTriangle, Flame } from "lucide-react";

interface ReleaseNotesPhaseProps {
  onComplete: () => void;
}

export function ReleaseNotesPhase({ onComplete }: ReleaseNotesPhaseProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 8500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[65vh] p-4">
      <TerminalWindow title="CHANGELOG.md - Developer Release Notes">
        <div className="space-y-6">
          {/* Header Tag */}
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div className="flex items-center space-x-2">
              <Tag className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white font-mono">
                DEVELOPER {birthdayConfig.currentVersion} RELEASE NOTES
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-xs font-mono">
              Latest Release
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs sm:text-sm">
            {/* NEW FEATURES */}
            <div className="p-4 rounded-xl bg-neutral-900/60 border border-emerald-500/30 space-y-2">
              <h3 className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                NEW FEATURES
              </h3>
              <ul className="space-y-1.5 text-neutral-300">
                {birthdayConfig.releaseNotes.newFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-emerald-400 font-bold">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BUG FIXES */}
            <div className="p-4 rounded-xl bg-neutral-900/60 border border-cyan-500/30 space-y-2">
              <h3 className="font-bold text-cyan-400 flex items-center gap-1.5 text-sm">
                <Bug className="w-4 h-4 text-cyan-400" />
                BUG FIXES
              </h3>
              <ul className="space-y-1.5 text-neutral-300">
                {birthdayConfig.releaseNotes.bugFixes.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-cyan-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* KNOWN ISSUES */}
            <div className="p-4 rounded-xl bg-neutral-900/60 border border-amber-500/30 space-y-2">
              <h3 className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                KNOWN ISSUES
              </h3>
              <ul className="space-y-1.5 text-neutral-300">
                {birthdayConfig.releaseNotes.knownIssues.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-amber-400 font-bold">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BREAKING CHANGES */}
            <div className="p-4 rounded-xl bg-neutral-900/60 border border-red-500/30 space-y-2">
              <h3 className="font-bold text-red-400 flex items-center gap-1.5 text-sm">
                <Flame className="w-4 h-4 text-red-400" />
                BREAKING CHANGES
              </h3>
              <ul className="space-y-1.5 text-neutral-300">
                {birthdayConfig.releaseNotes.breakingChanges.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-red-400 font-bold">❌</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
