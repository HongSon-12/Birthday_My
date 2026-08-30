"use client";

import { useState, useEffect, useCallback } from "react";

export type BirthdayStage =
  | "welcome"
  | "boot"
  | "auth"
  | "diagnostics"
  | "analysis"
  | "update"
  | "install"
  | "release"
  | "build"
  | "deploy"
  | "birthday"
  | "final";

export const STAGE_ORDER: BirthdayStage[] = [
  "boot",
  "auth",
  "diagnostics",
  "analysis",
  "update",
  "install",
  "release",
  "deploy",
  "birthday",
];

export function useBirthdayOS() {
  const [stage, setStage] = useState<BirthdayStage>("welcome");
  const [isAutoMode, setIsAutoMode] = useState<boolean>(false);
  const [konamiActivated, setKonamiActivated] = useState<boolean>(false);
  const [easterEggMessage, setEasterEggMessage] = useState<string | null>(null);

  // Check URL query param for ?mode=auto
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const auto = params.get("mode") === "auto";
      setIsAutoMode(auto);
      if (auto) {
        setStage("boot");
      }

      // DevTools Easter Egg in Console
      console.log(
        "%c👀 You found the Developer's Secret Console!",
        "color: #10B981; font-size: 16px; font-weight: bold;"
      );
      console.log(
        "%cgit commit -m 'Still alive and coding'",
        "color: #3B82F6; font-size: 14px;"
      );
    }
  }, []);

  // Konami Code Listener (Up Up Down Down Left Right Left Right B A)
  useEffect(() => {
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "KeyB",
      "KeyA",
    ];
    let keyIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === konamiSequence[keyIndex]) {
        keyIndex++;
        if (keyIndex === konamiSequence.length) {
          setKonamiActivated(true);
          triggerEasterEgg("🎮 CHEAT CODE ACTIVATED: +100 Happiness | +100 Cake | Unlimited Energy!");
          keyIndex = 0;
        }
      } else {
        keyIndex = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerEasterEgg = (msg: string) => {
    setEasterEggMessage(msg);
    setTimeout(() => {
      setEasterEggMessage(null);
    }, 4000);
  };

  const nextStage = useCallback(() => {
    setStage((prev) => {
      const currentIndex = STAGE_ORDER.indexOf(prev);
      if (currentIndex !== -1 && currentIndex < STAGE_ORDER.length - 1) {
        return STAGE_ORDER[currentIndex + 1];
      }
      return prev;
    });
  }, []);

  const startSystem = () => {
    setStage("boot");
  };

  const goToStage = (targetStage: BirthdayStage) => {
    setStage(targetStage);
  };

  return {
    stage,
    isAutoMode,
    startSystem,
    nextStage,
    goToStage,
    konamiActivated,
    easterEggMessage,
    triggerEasterEgg,
  };
}
