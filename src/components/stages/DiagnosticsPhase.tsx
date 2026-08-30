"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { ProgressBar } from "../ui/ProgressBar";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

interface DiagnosticsPhaseProps {
  onComplete: () => void;
  onTriggerEasterEgg: (msg: string) => void;
}

export function DiagnosticsPhase({
  onComplete,
  onTriggerEasterEgg,
}: DiagnosticsPhaseProps) {
  const [step, setStep] = useState<"checking" | "calculating" | "error" | "okay">("checking");

  useEffect(() => {
    // Step 1: Checking resources (2.5s)
    const t1 = setTimeout(() => {
      setStep("calculating");
    }, 2500);

    // Step 2: Calculating age (2s)
    const t2 = setTimeout(() => {
      setStep("error");
    }, 4800);

    // Step 3: Okay message (1.8s)
    const t3 = setTimeout(() => {
      setStep("okay");
    }, 7000);

    // Step 4: Complete (1.2s)
    const t4 = setTimeout(() => {
      onComplete();
    }, 8500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="diagnostics.sh - Annual Diagnostics">
        <div className="space-y-6">
          <div className="text-emerald-400 font-mono font-semibold border-b border-neutral-800 pb-2">
            &gt; Running annual system diagnostics...
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              onClick={() =>
                onTriggerEasterEgg(
                  "🔥 CPU STATUS: 100% Usage... Probably Chrome tab #84 open in background!"
                )
              }
              className="cursor-pointer group p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 hover:border-emerald-500/50 transition-colors"
            >
              <ProgressBar label="CPU (Clickable)" progress={100} color="red" />
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
              <ProgressBar label="MEMORY (RAM)" progress={91} color="amber" />
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
              <ProgressBar label="ENERGY LEVEL" progress={42} color="amber" />
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
              <ProgressBar label="MOTIVATION" progress={61} color="cyan" />
            </div>

            <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 md:col-span-2">
              <ProgressBar label="SLEEP AMOUNT" progress={18} color="red" />
            </div>
          </div>

          {/* Age Calculation Section */}
          <div className="pt-4 border-t border-neutral-800 font-mono">
            {step === "calculating" && (
              <div className="flex items-center space-x-2 text-cyan-400">
                <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Checking age parameters... Calculating developer age...</span>
              </div>
            )}

            {(step === "error" || step === "okay") && (
              <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/50 space-y-2 animate-glitch">
                <div className="flex items-center space-x-2 text-red-400 font-bold text-lg glow-red">
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                  <span>ERROR 404: Youth not found.</span>
                </div>
                <p className="text-xs text-red-300/80">
                  System warning: Memory index overflowed. Previous age version unreachable.
                </p>
              </div>
            )}

            {step === "okay" && (
              <div className="mt-4 flex items-center space-x-2 text-emerald-400 font-semibold animate-pulse">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>...but that&apos;s totally okay. Upgrading to next release!</span>
              </div>
            )}
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
