"use client";

import React, { useState, useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number; // ms per character
  delay?: number; // delay before starting
  onComplete?: () => void;
  className?: string;
  cursor?: boolean;
}

export function TypewriterText({
  text,
  speed = 30,
  delay = 0,
  onComplete,
  className = "",
  cursor = true,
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
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setIsFinished(true);
      if (onComplete) {
        onComplete();
      }
    }
  }, [isStarted, displayedText, text, speed, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {cursor && !isFinished && (
        <span className="inline-block w-2 h-4 ml-1 bg-emerald-400 cursor-blink align-middle" />
      )}
    </span>
  );
}
