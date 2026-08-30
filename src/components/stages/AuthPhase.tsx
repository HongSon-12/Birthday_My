"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { ProgressBar } from "../ui/ProgressBar";
import { Lock, ShieldCheck } from "lucide-react";

interface AuthPhaseProps {
  onComplete: () => void;
  developerName: string;
}

export function AuthPhase({ onComplete, developerName }: AuthPhaseProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDone(true);
          return 100;
        }
        // Step progress with small pauses
        const increment = Math.floor(Math.random() * 25) + 10;
        return Math.min(100, prev + increment);
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isDone) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isDone, onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="auth.sh - System Authentication">
        <div className="max-w-md mx-auto py-6 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 mb-2">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-lg font-bold text-white tracking-wide">
              DEVELOPER AUTHENTICATION
            </h2>
            <p className="text-xs text-neutral-400">
              Verifying developer privileges & tokens...
            </p>
          </div>

          <div className="space-y-3 bg-neutral-900/80 p-4 rounded-lg border border-neutral-800 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Developer ID:</span>
              <span className="text-emerald-400 font-bold">{developerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Password:</span>
              <span className="text-neutral-400">••••••••••••••</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Access Level:</span>
              <span className="text-cyan-400 font-semibold">ROOT / ADMIN</span>
            </div>
          </div>

          <div className="space-y-2">
            <ProgressBar progress={progress} label="Authenticating identity" />
          </div>

          {isDone && (
            <div className="flex items-center justify-center space-x-2 text-emerald-400 font-semibold text-sm animate-bounce">
              <ShieldCheck className="w-5 h-5" />
              <span>✓ Identity Verified. Access Granted.</span>
            </div>
          )}
        </div>
      </TerminalWindow>
    </div>
  );
}
