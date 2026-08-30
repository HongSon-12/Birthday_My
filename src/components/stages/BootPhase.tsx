"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "../ui/TerminalWindow";
import { TypewriterText } from "../ui/TypewriterText";

interface BootPhaseProps {
  onComplete: () => void;
}

export function BootPhase({ onComplete }: BootPhaseProps) {
  const [lineIndex, setLineIndex] = useState(0);

  const lines = [
    { text: "> Initializing system...", speed: 25, delay: 200 },
    { text: "> Checking environment...", speed: 25, delay: 100 },
    { text: "> Environment detected: HUMAN / DEVELOPER", speed: 25, delay: 100 },
    { text: "> Target detected: Son Nguyen", speed: 25, delay: 100 },
    { text: "> Identity verification required.", speed: 25, delay: 200 },
  ];

  useEffect(() => {
    if (lineIndex >= lines.length) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [lineIndex, lines.length, onComplete]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-4">
      <TerminalWindow title="boot.sh - Initializing System">
        <div className="space-y-3 font-mono">
          {lines.slice(0, lineIndex + 1).map((line, idx) => (
            <div key={idx} className="flex items-center text-emerald-400">
              <TypewriterText
                text={line.text}
                speed={line.speed}
                delay={idx === lineIndex ? line.delay : 0}
                onComplete={() => {
                  if (idx === lineIndex && lineIndex < lines.length) {
                    setLineIndex((prev) => prev + 1);
                  }
                }}
                cursor={idx === lineIndex}
              />
            </div>
          ))}
        </div>
      </TerminalWindow>
    </div>
  );
}
