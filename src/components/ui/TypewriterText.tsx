"use client";

import React, { useState, useEffect } from "react";
import { soundManager } from "@/utils/sound";

interface TypewriterTextProps {
  text: string;
  speed?: number; // ms per character
  delay?: number; // delay before starting
  onComplete?: () => void;
  className?: string;
  cursor?: boolean;
  playSound?: boolean;
}

export function TypewriterText({
  text,
  speed = 30,
  delay = 0,
  onComplete,
  className = "",
  cursor = true,
  playSound = true,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setIsStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!isStarted) return;

    if (displayedText.length < text.length) {
      const timer = setTimeout(() => {
        const nextChar = text[displayedText.length];
        if (playSound && nextChar && nextChar.trim() !== "") {
          soundManager.playTyping();
        }
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setIsFinished(true);
      if (onComplete) {
        onComplete();
      }
    }
  }, [isStarted, displayedText, text, speed, onComplete, playSound]);

  return (
    <span className={className}>
      {displayedText}
      {cursor && !isFinished && (
        <span className="inline-block w-2 h-4 ml-1 bg-emerald-400 cursor-blink align-middle" />
      )}
    </span>
  );
}