"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { Check, X } from "lucide-react";

interface InstallPhaseProps {
  onComplete: () => void;
}

export function InstallPhase({ onComplete }: InstallPhaseProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    { text: "Preparing system update package...", success: true },
    { text: "Backing up core memories & lessons learned...", success: true },
    { text: "Installing +10 Experience Points...", success: true },
    { text: "Installing +10 Wisdom & Patience...", success: true },
    { text: "Removing unnecessary drama & toxic energy...", success: true },
    { text: "Updating financial expectations & bank balance...", success: false },
    { text: "It's okay. Continuing patch deployment anyway...", success: true },
  ];

  useEffect(() => {
    if (stepIndex < steps.length) {
      const timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(finishTimer);
    }
  }, [stepIndex, steps.length, onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="installer.sh - Unpacking Version 2026.0">
        <div className="space-y-4 font-mono text-sm sm:text-base">
          <div className="text-emerald-400 font-semibold border-b border-neutral-800 pb-2">
            &gt; Executing upgrade script v2026.0...
          </div>

          <div className="space-y-3">
            {steps.slice(0, stepIndex + 1).map((s, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-2 rounded bg-neutral-900/60 border ${
                  s.success === false
                    ? "border-red-500/50 text-red-400 animate-glitch"
                    : "border-neutral-800 text-neutral-200"
                }`}
              >
                <span>&gt; {s.text}</span>
                {idx < stepIndex && (
                  <span>
                    {s.success ? (
                      <span className="flex items-center text-emerald-400 font-bold text-xs">
                        <Check className="w-4 h-4 mr-1" /> SUCCESS
                      </span>
                    ) : (
                      <span className="flex items-center text-red-400 font-bold text-xs">
                        <X className="w-4 h-4 mr-1" /> FAILED
                      </span>
                    )}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
