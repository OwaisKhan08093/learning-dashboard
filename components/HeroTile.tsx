"use client";

import { motion } from "framer-motion";
import { Flame, Star } from "lucide-react";

interface HeroTileProps {
  userName?: string;
  streak?: number;
}

export default function HeroTile({ userName = "Alex", streak = 12 }: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-6 md:p-8 flex flex-col justify-between"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        minHeight: 200,
      }}
    >
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 80% 20%, rgba(139,92,246,0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 80%, rgba(6,182,212,0.08) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      {/* Subtle grain */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
          {greeting},
        </p>
        <h1
          className="text-3xl md:text-4xl font-bold mb-1"
          style={{ color: "var(--text-primary)" }}
        >
          Welcome back,{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {userName}
          </span>
        </h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          You're making incredible progress. Keep it up!
        </p>
      </div>

      {/* Streak Badge */}
      <motion.div
        className="relative z-10 flex items-center gap-2 self-start mt-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.4 }}
      >
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{
            background: "rgba(245,158,11,0.12)",
            border: "1px solid rgba(245,158,11,0.25)",
          }}
        >
          <Flame
            size={18}
            className="streak-icon"
            style={{ color: "var(--accent-amber)" }}
          />
          <span
            className="font-bold text-sm"
            style={{ color: "var(--accent-amber)" }}
          >
            {streak} day streak
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-full"
          style={{
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          <Star size={14} style={{ color: "var(--accent-violet)" }} />
          <span className="text-xs font-medium" style={{ color: "var(--accent-violet)" }}>
            Top 5%
          </span>
        </div>
      </motion.div>
    </article>
  );
}
