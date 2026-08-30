"use client";

import React from "react";
import { Terminal, Minus, Square, X } from "lucide-react";

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  glowColor?: "green" | "cyan" | "amber" | "red";
}

export function TerminalWindow({
  title = "bash - developer.os v2026.0",
  children,
  className = "",
  glowColor = "green",
}: TerminalWindowProps) {
  const borderGlowMap = {
    green: "border-emerald-500/40 box-glow-green",
    cyan: "border-cyan-500/40 box-glow-cyan",
    amber: "border-amber-500/40",
    red: "border-red-500/40",
  };

  return (
    <div
      className={`w-full max-w-6xl rounded-2xl border bg-neutral-950/95 shadow-2xl backdrop-blur-md transition-all duration-300 ${borderGlowMap[glowColor]} ${className}`}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/80 px-5 py-3.5 rounded-t-2xl select-none">
        <div className="flex items-center space-x-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer transition-colors" />
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer transition-colors" />
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer transition-colors" />
        </div>
        <div className="flex items-center space-x-2 text-sm font-mono text-neutral-400 font-semibold">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span>{title}</span>
        </div>
        <div className="flex items-center space-x-3 text-neutral-500">
          <Minus className="w-4 h-4 cursor-pointer hover:text-neutral-300" />
          <Square className="w-3 h-3 cursor-pointer hover:text-neutral-300" />
          <X className="w-4 h-4 cursor-pointer hover:text-red-400" />
        </div>
      </div>

      {/* Terminal Content Body - Larger Font & Padding */}
      <div className="p-6 sm:p-8 font-mono text-base sm:text-lg lg:text-xl leading-relaxed text-neutral-200 overflow-x-auto min-h-[340px]">
        {children}
      </div>
    </div>
  );
}
