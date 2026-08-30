"use client";

import React, { useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { birthdayConfig } from "@/config/birthday";
import { ArrowRight, Download, AlertOctagon } from "lucide-react";

interface UpdatePhaseProps {
  onComplete: () => void;
}

export function UpdatePhase({ onComplete }: UpdatePhaseProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="update.sh - System Update Alert">
        <div className="max-w-lg mx-auto py-8 text-center space-y-6">
          <div className="inline-flex p-4 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-400 animate-pulse">
            <AlertOctagon className="w-10 h-10" />
          </div>

          <div className="space-y-2 font-mono">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide glow-amber">
              ⚠ MAJOR SYSTEM UPDATE AVAILABLE
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400">
              A brand new version of Developer ({birthdayConfig.name}) is ready for deployment.
            </p>
          </div>

          {/* Version Transfer Display */}
          <div className="flex items-center justify-center space-x-4 bg-neutral-900/80 p-4 rounded-xl border border-neutral-800 font-mono">
            <div className="text-neutral-400">
              <span className="text-xs block text-neutral-500">CURRENT</span>
              <span className="text-lg font-bold">{birthdayConfig.previousVersion}</span>
            </div>

            <ArrowRight className="w-6 h-6 text-emerald-400 animate-pulse" />

            <div className="text-emerald-400 glow-green">
              <span className="text-xs block text-emerald-500">TARGET</span>
              <span className="text-2xl font-extrabold">{birthdayConfig.currentVersion}</span>
            </div>
          </div>

          <button
            onClick={onComplete}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-mono font-bold text-black bg-emerald-400 hover:bg-emerald-300 transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
          >
            <Download className="w-5 h-5 mr-2" />
            <span>INSTALL UPDATE NOW</span>
          </button>
        </div>
      </TerminalWindow>
    </div>
  );
}
