"use client";

import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";

const sessions = [
  { title: "React Deep Dive", time: "Today, 3:00 PM", duration: "45 min", color: "var(--accent-violet)" },
  { title: "System Design", time: "Tomorrow, 10:00 AM", duration: "60 min", color: "var(--accent-cyan)" },
  { title: "TypeScript Advanced", time: "Thu, 2:00 PM", duration: "30 min", color: "var(--accent-emerald)" },
];

export default function UpcomingTile() {
  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-4"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 0% 100%, rgba(6,182,212,0.08) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center gap-2">
        <Calendar size={16} style={{ color: "var(--accent-cyan)" }} />
        <h2 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          Upcoming Sessions
        </h2>
      </div>

      <ul className="relative z-10 flex flex-col gap-2 list-none m-0 p-0">
        {sessions.map((s, i) => (
          <motion.li
            key={s.title}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: "var(--bg-elevated)" }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i, type: "spring", stiffness: 300, damping: 20 }}
          >
            <div
              className="w-1 h-8 rounded-full shrink-0"
              style={{ background: s.color }}
            />
            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <span
                className="text-xs font-medium truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {s.title}
              </span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {s.time}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Clock size={10} style={{ color: "var(--text-muted)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {s.duration}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </article>
  );
}
