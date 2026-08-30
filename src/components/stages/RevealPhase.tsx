"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { birthdayConfig } from "@/config/birthday";
import { Sparkles, Heart, Gift, GitCommit, Award, ShieldCheck, Share2, RefreshCw } from "lucide-react";
import { BirthdayCake } from "../ui/BirthdayCake";

interface RevealPhaseProps {
  onRestart: () => void;
}

export function RevealPhase({ onRestart }: RevealPhaseProps) {
  const [stageState, setStageState] = useState<"dark" | "protocol" | "revealed">("dark");
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const triggerConfetti = useCallback(() => {
    // Left side cannon burst
    confetti({
      particleCount: 130,
      angle: 60,
      spread: 85,
      origin: { x: 0, y: 0.7 },
      colors: ["#ec4899", "#8b5cf6", "#10b981", "#f59e0b", "#3b82f6", "#ffffff"],
    });

    // Right side cannon burst
    confetti({
      particleCount: 130,
      angle: 120,
      spread: 85,
      origin: { x: 1, y: 0.7 },
      colors: ["#ec4899", "#8b5cf6", "#10b981", "#f59e0b", "#3b82f6", "#ffffff"],
    });

    // Center burst
    confetti({
      particleCount: 150,
      spread: 110,
      origin: { x: 0.5, y: 0.45 },
      colors: ["#fbbf24", "#f43f5e", "#10b981", "#a855f7"],
    });
  }, []);

  useEffect(() => {
    // Step 1: Dark screen -> Protocol (1.8s)
    const t1 = setTimeout(() => {
      setStageState("protocol");
    }, 1800);

    // Step 2: Protocol -> Revealed (2.4s)
    const t2 = setTimeout(() => {
      setStageState("revealed");
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [triggerConfetti]);

  const handleBlowOutCandles = () => {
    triggerConfetti();
  };

  return (
    <div className="flex justify-center items-center w-full max-w-7xl p-2 sm:p-4 select-none">
      <AnimatePresence mode="wait">
        {/* State 1 & 2: Dark Protocol Booting */}
        {(stageState === "dark" || stageState === "protocol") && (
          <motion.div
            key="dark-protocol"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg p-6 rounded-2xl bg-neutral-950 border border-neutral-800 font-mono text-center space-y-4"
          >
            <p className="text-neutral-400 text-sm">&gt; System build ready.</p>

            {stageState === "protocol" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 pt-4 border-t border-neutral-900"
              >
                <p className="text-emerald-400 font-bold text-base animate-pulse">
                  &gt; Deploying upgrade package...
                </p>

                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 space-y-2 animate-glitch font-mono">
                  <span className="text-xs text-emerald-400 uppercase tracking-widest block font-bold">
                    SYSTEM EVENT DETECTED
                  </span>
                  <span className="text-xl font-extrabold glow-green tracking-wider block">
                    🚀 INITIALIZING NEW VERSION v2026.0...
                  </span>
                </div>

                <div className="w-full bg-neutral-900 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* State 3: ULTIMATE ENLARGED ZERO-SCROLL FINAL SCREEN WITH DUAL SIDE FIREWORKS */}
        {stageState === "revealed" && (
          <motion.div
            key="birthday-revealed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="w-full rounded-3xl bg-gradient-to-b from-neutral-900/95 via-neutral-950/95 to-purple-950/40 border-2 border-purple-500/50 box-glow-cyan p-5 sm:p-8 lg:p-10 backdrop-blur-2xl relative overflow-hidden my-auto shadow-2xl"
          >
            {/* Ambient Background Glow Flares */}
            <div className="absolute -top-24 -left-24 w-52 h-52 bg-pink-500/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-emerald-500/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />

            {/* 2-Column Responsive Layout - Bigger Spacing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              {/* LEFT COLUMN: Cake, Title, Wishes & Fireworks */}
              <div className="flex flex-col items-center text-center space-y-4 font-mono">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/50 text-purple-300 text-xs sm:text-sm font-semibold"
                >
                  <Gift className="w-4 h-4 text-pink-400" />
                  <span>ANNUAL SYSTEM UPDATE SUCCESSFUL</span>
                </motion.div>

                <div className="space-y-1.5">
                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-emerald-400 tracking-tight"
                  >
                    🎂 HAPPY BIRTHDAY 🎂
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 glow-green tracking-tight uppercase"
                  >
                    {birthdayConfig.name}
                  </motion.div>
                  <div className="text-sm sm:text-base text-pink-400 font-bold font-mono">
                    Alias: {birthdayConfig.nickname} <span className="text-neutral-400 font-normal">[{birthdayConfig.currentVersion}]</span>
                  </div>
                </div>

                {/* Cake with candles */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="py-2"
                >
                  <BirthdayCake onBlowOut={handleBlowOutCandles} />
                </motion.div>

                {/* Wishes Paragraph */}
                <div className="space-y-1.5 text-neutral-300 text-xs sm:text-sm max-w-md border-t border-b border-neutral-800/80 py-3">
                  <p className="flex items-center justify-center gap-2">
                    <Heart className="w-4 h-4 text-pink-500 fill-current animate-pulse" />
                    <span>Another magnificent year deployed into production!</span>
                  </p>
                  <p className="text-emerald-400 font-bold">
                    May this version bring zero bugs, high happiness, & endless coffee! ☕
                  </p>
                </div>

                {/* Confetti Button */}
                <button
                  onClick={triggerConfetti}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500/30 to-purple-500/30 hover:from-pink-500/40 hover:to-purple-500/40 border border-pink-500/60 text-pink-200 text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                >
                  <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                  <span>FIREWORKS & DUAL CANNONS! 🚀🎉</span>
                </button>
              </div>

              {/* RIGHT COLUMN: Git Signature, Certificate Card & Actions */}
              <div className="space-y-5 text-left font-mono">
                {/* Compact Git Commit Window */}
                <div className="bg-neutral-950/90 rounded-xl border border-neutral-800 p-4 text-xs sm:text-sm space-y-2.5 shadow-lg">
                  <div className="flex items-center justify-between text-neutral-400 border-b border-neutral-800 pb-2 font-bold">
                    <span className="flex items-center gap-2 text-emerald-400">
                      <GitCommit className="w-4 h-4 text-emerald-400" />
                      <span>git-commit.sh</span>
                    </span>
                    <span className="text-xs text-neutral-500">#20261212-KIJITO</span>
                  </div>

                  <div className="space-y-1 text-emerald-400 font-mono text-xs sm:text-sm">
                    <p>&gt; git add life</p>
                    <p>&gt; git commit -m &quot;Happy Birthday to me - v2026.0&quot;</p>
                    <p>&gt; git push origin 2026</p>
                  </div>

                  <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-emerald-400 font-bold">✓ Deployed to production</span>
                    <span className="text-white font-extrabold glow-green">{birthdayConfig.finalMessage}</span>
                  </div>
                </div>

                {/* Developer Certificate Card */}
                <div className="p-5 rounded-2xl bg-neutral-950/90 border border-emerald-500/50 box-glow-green space-y-4">
                  <div className="flex justify-between items-start border-b border-neutral-800 pb-3">
                    <div>
                      <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
                        <Award className="w-4 h-4" />
                        <span>{birthdayConfig.card.title}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-white mt-1">{birthdayConfig.displayName}</h3>
                      <p className="text-xs text-neutral-400">{birthdayConfig.role}</p>
                    </div>
                    <span className="px-3 py-1 rounded bg-emerald-950 border border-emerald-500/50 text-emerald-400 font-bold text-xs">
                      {birthdayConfig.currentVersion}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                      <span className="text-neutral-500 block text-xs">LEVEL</span>
                      <span className="text-white font-bold">{birthdayConfig.card.level}</span>
                    </div>
                    <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                      <span className="text-neutral-500 block text-xs">STATUS</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> ACTIVE
                      </span>
                    </div>
                  </div>

                  {/* Share & Restart Buttons */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      onClick={handleCopyLink}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs sm:text-sm font-bold transition-all border border-neutral-700 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      <span>{copied ? "COPIED LINK! 📋" : "SHARE LINK"}</span>
                    </button>

                    <button
                      onClick={onRestart}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs sm:text-sm font-bold transition-all shadow-[0_0_15px_rgba(16,185,129,0.5)] cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      <span>RESTART OS</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
