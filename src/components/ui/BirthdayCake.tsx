"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Flame, Sparkles } from "lucide-react";

interface BirthdayCakeProps {
  onBlowOut?: () => void;
}

export function BirthdayCake({ onBlowOut }: BirthdayCakeProps) {
  const [candlesLit, setCandlesLit] = useState(true);

  const fireDualSideFireworks = () => {
    // 1. Left Cannon Burst
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 75,
      origin: { x: 0, y: 0.7 },
      colors: ["#ec4899", "#8b5cf6", "#10b981", "#f59e0b", "#3b82f6", "#ffffff"],
    });

    // 2. Right Cannon Burst
    confetti({
      particleCount: 100,
      angle: 120,
      spread: 75,
      origin: { x: 1, y: 0.7 },
      colors: ["#ec4899", "#8b5cf6", "#10b981", "#f59e0b", "#3b82f6", "#ffffff"],
    });

    // 3. Center High Burst
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ["#fbbf24", "#f43f5e", "#10b981", "#a855f7"],
    });
  };

  const handleCakeClick = () => {
    if (candlesLit) {
      setCandlesLit(false);
      if (onBlowOut) onBlowOut();
      fireDualSideFireworks();
    } else {
      setCandlesLit(true);
      fireDualSideFireworks();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3 select-none my-2">
      {/* Interactive Birthday Cake Container - Bigger Size */}
      <div
        onClick={handleCakeClick}
        className="cursor-pointer group relative flex flex-col items-center justify-center p-4 transition-all duration-300 hover:scale-105"
        title={candlesLit ? "Click to blow out candles & make a wish!" : "Click to relight candles & fire fireworks!"}
      >
        {/* Flames / Smoke Layer */}
        <div className="flex justify-center space-x-8 mb-1 relative z-10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center">
              {candlesLit ? (
                <motion.div
                  animate={{
                    scale: [1, 1.3, 0.85, 1.2, 1],
                    opacity: [0.9, 1, 0.85, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.5 + i * 0.1,
                    ease: "easeInOut",
                  }}
                  className="relative flex items-center justify-center"
                >
                  <Flame className="w-7 h-7 text-amber-400 fill-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,1)]" />
                  <div className="absolute w-2.5 h-2.5 bg-white rounded-full blur-[1px]" />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 1, y: 0, scale: 0.5 }}
                  animate={{ opacity: 0, y: -25, scale: 1.8 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-xs text-neutral-400 font-mono font-bold"
                >
                  💨
                </motion.div>
              )}
              {/* Candle Body */}
              <div className="w-3 h-8 bg-gradient-to-b from-pink-300 via-pink-400 to-purple-600 rounded-t-sm shadow-md border-x border-pink-200/50 relative">
                <div className="w-full h-1 bg-purple-700/60 my-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Top Cake Layer - Enlarged */}
        <div className="w-48 h-12 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 rounded-t-2xl border-t-2 border-pink-300/70 shadow-[0_0_25px_rgba(236,72,153,0.5)] relative overflow-hidden flex items-center justify-around">
          <div className="w-4 h-5 bg-white/90 rounded-b-full shadow" />
          <div className="w-5 h-6 bg-white/90 rounded-b-full shadow" />
          <div className="w-4 h-5 bg-white/90 rounded-b-full shadow" />
          <div className="w-5 h-6 bg-white/90 rounded-b-full shadow" />
          <div className="w-4 h-5 bg-white/90 rounded-b-full shadow" />
        </div>

        {/* Bottom Cake Layer - Enlarged */}
        <div className="w-64 h-16 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-b-2xl border-t border-purple-400/50 shadow-2xl relative flex flex-col items-center justify-center">
          <span className="font-mono text-sm sm:text-base font-black text-amber-300 tracking-wider uppercase drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
            NGUYỄN LÊ HỒNG SƠN
          </span>
          <span className="font-mono text-[10px] text-white/80 font-bold tracking-wider uppercase">
            v2026.0 RELEASE
          </span>
        </div>

        {/* Cake Stand Base */}
        <div className="w-72 h-3.5 bg-neutral-800 rounded-full shadow-xl border-t border-neutral-700 mt-0.5" />

        {/* Ambient Sparkles */}
        <Sparkles className="w-6 h-6 text-amber-300 absolute -top-2 -right-6 animate-pulse" />
        <Sparkles className="w-5 h-5 text-emerald-400 absolute bottom-2 -left-6 animate-bounce" />
      </div>

      {/* Interactive Helper Text */}
      <div className="text-center font-mono text-xs sm:text-sm">
        {candlesLit ? (
          <span className="text-amber-400 animate-pulse font-bold flex items-center justify-center gap-1.5 glow-amber">
            🕯️ CLICK ON THE CAKE TO BLOW OUT CANDLES & FIRE SIDE CANNONS! 🚀
          </span>
        ) : (
          <span className="text-emerald-400 font-extrabold flex items-center justify-center gap-1.5 glow-green">
            ✨ WISH GRANTED! MAY ALL YOUR CODE RUN WITH 0 BUGS! ✨
          </span>
        )}
      </div>
    </div>
  );
}
