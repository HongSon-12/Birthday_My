"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useBirthdayOS } from "@/hooks/useBirthdayOS";
import { birthdayConfig } from "@/config/birthday";
import { soundManager } from "@/utils/sound";

// UI Components
import { EasterEggToast } from "./ui/EasterEggToast";

// Stage Components
import { WelcomePhase } from "./stages/WelcomePhase";
import { BootPhase } from "./stages/BootPhase";
import { AuthPhase } from "./stages/AuthPhase";
import { DiagnosticsPhase } from "./stages/DiagnosticsPhase";
import { AnalysisPhase } from "./stages/AnalysisPhase";
import { UpdatePhase } from "./stages/UpdatePhase";
import { InstallPhase } from "./stages/InstallPhase";
import { ReleaseNotesPhase } from "./stages/ReleaseNotesPhase";
import { BuildDeployPhase } from "./stages/BuildDeployPhase";
import { RevealPhase } from "./stages/RevealPhase";

export function BirthdayOS() {
  const {
    stage,
    startSystem,
    nextStage,
    goToStage,
    easterEggMessage,
    triggerEasterEgg,
  } = useBirthdayOS();

  const [isMuted, setIsMuted] = useState(() => soundManager.getMuted());

  const handleToggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundManager.playClick();
    }
  };

  return (
    <div className="relative h-screen max-h-screen w-full bg-[#050505] text-neutral-100 flex flex-col justify-between scanline font-mono selection:bg-emerald-500 selection:text-black overflow-hidden">
      {/* Toast notification for Easter Eggs */}
      <EasterEggToast message={easterEggMessage} />

      {/* Header bar */}
      <header className="w-full border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md px-4 sm:px-8 py-2 flex items-center justify-between text-xs font-mono text-neutral-400 z-30 select-none shrink-0">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold text-white tracking-wider">
            {stage === "birthday" ? "🎂 BIRTHDAY OS" : "DEVELOPER OS"}
          </span>
          <span className="text-neutral-600">|</span>
          <span className="text-emerald-400">{birthdayConfig.currentVersion}</span>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={handleToggleSound}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-emerald-400 text-xs font-mono transition-colors cursor-pointer"
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                <span className="text-[11px] text-neutral-500">MUTED</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px] text-emerald-400">SOUND ON</span>
              </>
            )}
          </button>

          <span className="hidden sm:inline text-neutral-500">STAGE: <span className="text-neutral-300 uppercase">{stage}</span></span>
          <span className="text-neutral-500">SYSTEM: <span className="text-emerald-400 font-bold">OK</span></span>
        </div>
      </header>

      {/* Main Container with Stage Switcher */}
      <main className="flex-1 flex items-center justify-center p-2 sm:p-4 z-20 overflow-hidden">
        <AnimatePresence mode="wait">
          {stage === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <WelcomePhase onStart={startSystem} />
            </motion.div>
          )}

          {stage === "boot" && (
            <motion.div
              key="boot"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <BootPhase onComplete={nextStage} />
            </motion.div>
          )}

          {stage === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <AuthPhase onComplete={nextStage} developerName={birthdayConfig.displayName} />
            </motion.div>
          )}

          {stage === "diagnostics" && (
            <motion.div
              key="diagnostics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <DiagnosticsPhase
                onComplete={nextStage}
                onTriggerEasterEgg={triggerEasterEgg}
              />
            </motion.div>
          )}

          {stage === "analysis" && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <AnalysisPhase onComplete={nextStage} />
            </motion.div>
          )}

          {stage === "update" && (
            <motion.div
              key="update"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <UpdatePhase onComplete={nextStage} />
            </motion.div>
          )}

          {stage === "install" && (
            <motion.div
              key="install"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <InstallPhase onComplete={nextStage} />
            </motion.div>
          )}

          {stage === "release" && (
            <motion.div
              key="release"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <ReleaseNotesPhase onComplete={nextStage} />
            </motion.div>
          )}

          {stage === "deploy" && (
            <motion.div
              key="deploy"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <BuildDeployPhase
                onComplete={nextStage}
                onTriggerEasterEgg={triggerEasterEgg}
              />
            </motion.div>
          )}

          {stage === "birthday" && (
            <motion.div
              key="birthday"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="w-full flex justify-center"
            >
              <RevealPhase onRestart={() => goToStage("welcome")} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer bar */}
      <footer className="w-full border-t border-neutral-900 bg-neutral-950/80 backdrop-blur-md px-4 sm:px-8 py-1.5 flex items-center justify-between text-[11px] font-mono text-neutral-500 z-30 select-none shrink-0">
        <div>
          <span>Annual System Update &copy; 2026 {birthdayConfig.name}</span>
        </div>
        <div className="flex items-center space-x-3 text-neutral-600">
          <span>Konami Cheat: ↑↑↓↓←→←→BA</span>
        </div>
      </footer>
    </div>
  );
}