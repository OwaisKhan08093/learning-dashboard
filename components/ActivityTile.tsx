"use client";

import { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

// Seeded random to avoid hydration mismatch
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function generateMockActivity() {
  const weeks = 15;
  const days = weeks * 7;
  const result = [];
  for (let i = 0; i < days; i++) {
    const rand = seededRandom(i);
    const level = rand < 0.3 ? 0 : rand < 0.5 ? 1 : rand < 0.75 ? 2 : rand < 0.9 ? 3 : 4;
    result.push({ level });
  }
  return result;
}

const LEVEL_COLORS = [
  "rgba(255,255,255,0.05)",
  "rgba(139,92,246,0.2)",
  "rgba(139,92,246,0.4)",
  "rgba(139,92,246,0.65)",
  "rgba(139,92,246,0.9)",
];

export default function ActivityTile() {
  const activity = useMemo(() => generateMockActivity(), []);
  const weeks = useMemo(() => {
    const w: typeof activity[] = [];
    for (let i = 0; i < activity.length; i += 7) w.push(activity.slice(i, i + 7));
    return w;
  }, [activity]);

  const totalActive = activity.filter((d) => d.level > 0).length;
  const currentStreak = (() => {
    let s = 0;
    for (let i = activity.length - 1; i >= 0; i--) {
      if (activity[i].level > 0) s++;
      else break;
    }
    return s;
  })();

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 90% 10%, rgba(99,102,241,0.1) 0%, transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={16} style={{ color: "var(--accent-violet)" }} />
          <h2 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            Learning Activity
          </h2>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Active days</p>
            <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{totalActive}</p>
          </div>
          <div className="text-right">
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Streak</p>
            <p className="text-sm font-bold" style={{ color: "var(--accent-amber)" }}>{currentStreak}d</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((day, di) => (
                <motion.div
                  key={di}
                  className="w-3 h-3 rounded-sm"
                  style={{ background: LEVEL_COLORS[day.level] }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.003, type: "spring", stiffness: 300, damping: 20 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>Less</span>
        {LEVEL_COLORS.map((color, i) => (
          <div key={i} className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
        ))}
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>More</span>
      </div>
    </article>
  );
}