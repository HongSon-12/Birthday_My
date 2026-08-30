"use client";

import React from "react";

interface ProgressBarProps {
  progress: number; // 0 to 100
  label?: string;
  color?: "emerald" | "cyan" | "amber" | "red";
  onClick?: () => void;
  showBlocks?: boolean;
}

export function ProgressBar({
  progress,
  label,
  color = "emerald",
  onClick,
  showBlocks = true,
}: ProgressBarProps) {
  const colorStyles = {
    emerald: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    cyan: "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]",
    amber: "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]",
    red: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]",
  };

  const clampedProgress = Math.min(100, Math.max(0, progress));

  // ASCII block style calculation (20 blocks)
  const totalBlocks = 20;
  const filledBlocksCount = Math.floor((clampedProgress / 100) * totalBlocks);
  const filledBlocks = "█".repeat(filledBlocksCount);
  const emptyBlocks = "░".repeat(totalBlocks - filledBlocksCount);

  return (
    <div
      onClick={onClick}
      className={`w-full font-mono text-sm space-y-1.5 ${
        onClick ? "cursor-pointer hover:opacity-90" : ""
      }`}
    >
      {label && (
        <div className="flex justify-between items-center text-xs text-neutral-400">
          <span>{label}</span>
          <span>{Math.round(clampedProgress)}%</span>
        </div>
      )}

      {showBlocks ? (
        <div className="flex items-center space-x-2 text-sm sm:text-base">
          <span className="text-emerald-400 font-bold">[{filledBlocks}</span>
          <span className="text-neutral-700">{emptyBlocks}]</span>
          <span className="text-xs text-neutral-400 min-w-[3rem] text-right">
            {Math.round(clampedProgress)}%
          </span>
        </div>
      ) : (
        <div className="w-full bg-neutral-900 border border-neutral-800 rounded-full h-3 p-0.5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${colorStyles[color]}`}
            style={{ width: `${clampedProgress}%` }}
          />
        </div>
      )}
    </div>
  );
}
