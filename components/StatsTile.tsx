"use client";

import { motion } from "framer-motion";
import { Clock, Target, TrendingUp, Zap } from "lucide-react";

const stats = [
  { label: "Hours this week", value: "14.5h", icon: Clock, color: "var(--accent-violet)" },
  { label: "Goals met", value: "8/10", icon: Target, color: "var(--accent-emerald)" },
  { label: "Weekly growth", value: "+23%", icon: TrendingUp, color: "var(--accent-cyan)" },
  { label: "XP earned", value: "2,840", icon: Zap, color: "var(--accent-amber)" },
];

export default function StatsTile() {
  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(16,185,129,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <h2
        className="relative z-10 text-sm font-semibold mb-4"
        style={{ color: "var(--text-primary)" }}
      >
        This Week
      </h2>

      <div className="relative z-10 grid grid-cols-2 gap-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="flex flex-col gap-2 p-3 rounded-xl"
              style={{ background: "var(--bg-elevated)" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, type: "spring", stiffness: 300, damping: 20 }}
            >
              <Icon size={14} style={{ color: stat.color }} />
              <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                {stat.value}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}
