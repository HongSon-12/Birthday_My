"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface EasterEggToastProps {
  message: string | null;
}

export function EasterEggToast({ message }: EasterEggToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-3 bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md"
        >
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <span className="font-mono text-sm font-semibold">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
