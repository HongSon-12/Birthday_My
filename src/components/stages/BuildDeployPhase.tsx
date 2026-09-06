"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { ProgressBar } from "../ui/ProgressBar";
import { Check, AlertTriangle, RefreshCw, ArrowRight } from "lucide-react";
import { soundManager } from "@/utils/sound";

interface BuildDeployPhaseProps {
  onComplete: () => void;
  onTriggerEasterEgg: (msg: string) => void;
}

export function BuildDeployPhase({
  onComplete,
  onTriggerEasterEgg,
}: BuildDeployPhaseProps) {
  const [phaseState, setPhaseState] = useState<
    "building" | "testing" | "deploying" | "failed" | "retrying" | "success"
  >("building");
  const [deployProgress, setDeployProgress] = useState(0);

  useEffect(() => {
    // Step 1: Building (2s)
    const t1 = setTimeout(() => {
      setPhaseState("testing");
    }, 2000);

    // Step 2: Testing -> Deploying (2s)
    const t2 = setTimeout(() => {
      setPhaseState("deploying");
    }, 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Deploy progress animation up to 99%
  useEffect(() => {
    if (phaseState === "deploying") {
      const interval = setInterval(() => {
        setDeployProgress((prev) => {
          if (prev >= 99) {
            clearInterval(interval);
            setPhaseState("failed");
            soundManager.playError();
            return 99;
          }
          return prev + 11;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [phaseState]);

  // Handle Failure -> Retry -> Success
  useEffect(() => {
    if (phaseState === "failed") {
      const tFail = setTimeout(() => {
        setPhaseState("retrying");
      }, 2500);

      return () => clearTimeout(tFail);
    }

    if (phaseState === "retrying") {
      const tRetry = setTimeout(() => {
        setDeployProgress(100);
        setPhaseState("success");
        soundManager.playSuccess();
      }, 1500);

      return () => clearTimeout(tRetry);
    }

    if (phaseState === "success") {
      const isAuto =
        typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("mode") === "auto";

      if (isAuto) {
        const tFinish = setTimeout(() => {
          onComplete();
        }, 2200);
        return () => clearTimeout(tFinish);
      }
    }
  }, [phaseState, onComplete]);

  const handleAccept = () => {
    soundManager.playSuccess();
    onComplete();
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="deploy.sh - Production Pipeline">
        <div className="space-y-5 font-mono">
          <div className="text-emerald-400 font-semibold border-b border-neutral-800 pb-2">
            &gt; Executing CI/CD Production Pipeline...
          </div>

          {/* Building Stage */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Step 1: Building production bundle</span>
              {phaseState !== "building" && (
                <span className="text-emerald-400 font-bold">✓ 100%</span>
              )}
            </div>
            <ProgressBar progress={phaseState === "building" ? 85 : 100} color="cyan" />
          </div>

          {/* Testing Stage */}
          {(phaseState === "testing" ||
            phaseState === "deploying" ||
            phaseState === "failed" ||
            phaseState === "retrying" ||
            phaseState === "success") && (
            <div className="space-y-2 bg-neutral-900/60 p-3 rounded-lg border border-neutral-800 text-xs sm:text-sm">
              <div className="text-neutral-400 font-bold text-xs">Step 2: Automated Unit Tests</div>
              <div className="grid grid-cols-2 gap-2 text-emerald-400">
                <div className="flex items-center"><Check className="w-3.5 h-3.5 mr-1" /> Happiness: PASS</div>
                <div className="flex items-center"><Check className="w-3.5 h-3.5 mr-1" /> Health: PASS</div>
                <div className="flex items-center"><Check className="w-3.5 h-3.5 mr-1" /> Family: PASS</div>
                <div className="flex items-center"><Check className="w-3.5 h-3.5 mr-1" /> Future: PASS</div>
              </div>
            </div>
          )}

          {/* Deploying Stage */}
          {(phaseState === "deploying" ||
            phaseState === "failed" ||
            phaseState === "retrying" ||
            phaseState === "success") && (
            <div className="space-y-3 pt-2">
              <div className="text-neutral-400 font-bold text-xs">
                Step 3: Deploying to Production Server
              </div>

              <div
                onClick={() =>
                  onTriggerEasterEgg(
                    "🐛 EASTER EGG FOUND: You clicked the famous 99% bug! Every dev knows the last 1% takes 90% of the time."
                  )
                }
                className="cursor-pointer"
              >
                <ProgressBar
                  progress={deployProgress}
                  label="Deployment Status (Click 99% for Easter Egg)"
                  color={phaseState === "failed" ? "red" : "emerald"}
                />
              </div>

              {/* Deployment Failure Alert */}
              {phaseState === "failed" && (
                <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/60 text-red-400 space-y-1 animate-glitch">
                  <div className="flex items-center space-x-2 font-bold text-sm glow-red">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>DEPLOYMENT FAILED AT 99%!</span>
                  </div>
                  <p className="text-xs text-red-300">
                    Reason: Developer is currently overthinking about life and the universe.
                  </p>
                </div>
              )}

              {/* Retrying Alert */}
              {phaseState === "retrying" && (
                <div className="flex items-center space-x-2 text-amber-400 text-sm animate-pulse">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Restarting deployment with override flag...</span>
                </div>
              )}

              {/* Success Alert & Accept Button */}
              {phaseState === "success" && (
                <div className="space-y-3 pt-2">
                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/60 text-emerald-400 font-bold text-sm flex items-center space-x-2 glow-green">
                    <Check className="w-5 h-5 shrink-0" />
                    <span>✓ Deployment completed successfully! All systems operational.</span>
                  </div>
                  <button
                    onClick={handleAccept}
                    className="w-full py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-sm sm:text-base transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.7)] animate-bounce flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>✓ ACCEPT & KEEP GROWING</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </TerminalWindow>
    </div>
  );
}