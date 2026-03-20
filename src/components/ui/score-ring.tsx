"use client";
// src/components/ui/score-ring.tsx

import { useEffect, useState } from "react";
import { getScoreColor, getScoreRingColor } from "@/lib/utils";

interface Props {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  animate?: boolean;
}

export function ScoreRing({ score, size = 100, strokeWidth = 8, showLabel = true, animate = true }: Props) {
  const [displayed, setDisplayed] = useState(animate ? 0 : score);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (displayed / 100) * circumference;
  const ringColor = getScoreRingColor(score);
  const scoreColor = getScoreColor(score);

  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 2;
        if (current >= score) {
          setDisplayed(score);
          clearInterval(interval);
        } else {
          setDisplayed(current);
        }
      }, 20);
      return () => clearInterval(interval);
    }, 200);
    return () => clearTimeout(timer);
  }, [score, animate]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="score-ring transition-all duration-1000"
          style={{
            filter: `drop-shadow(0 0 6px ${ringColor}60)`,
          }}
        />
      </svg>

      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-display font-bold leading-none ${scoreColor}`}
            style={{ fontSize: size * 0.26 }}>
            {displayed}
          </span>
          <span className="text-muted-foreground" style={{ fontSize: size * 0.1 }}>
            /100
          </span>
        </div>
      )}
    </div>
  );
}
