"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  Code2, Cpu, Globe, Layers, Palette, Database,
  BrainCircuit, Smartphone, Terminal, Shield,
  BookOpen, BarChart2
} from "lucide-react";
import type { Course } from "@/lib/supabase";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Cpu, Globe, Layers, Palette, Database,
  BrainCircuit, Smartphone, Terminal, Shield,
  BookOpen, BarChart2,
};

const COURSE_THEMES: Record<number, { from: string; to: string; glow: string }> = {
  0: { from: "rgba(139,92,246,0.15)", to: "rgba(99,102,241,0.05)", glow: "rgba(139,92,246,0.3)" },
  1: { from: "rgba(6,182,212,0.15)", to: "rgba(16,185,129,0.05)", glow: "rgba(6,182,212,0.3)" },
  2: { from: "rgba(244,63,94,0.15)", to: "rgba(245,158,11,0.05)", glow: "rgba(244,63,94,0.3)" },
  3: { from: "rgba(16,185,129,0.15)", to: "rgba(6,182,212,0.05)", glow: "rgba(16,185,129,0.3)" },
};

interface CourseCardProps {
  course: Course;
  index: number;
}

function AnimatedProgressBar({ value }: { value: number }) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;
    const timeout = setTimeout(() => {
      el.style.width = `${value}%`;
    }, 100);
    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <div
      className="relative h-1.5 rounded-full overflow-hidden"
      style={{ background: "var(--bg-base)" }}
    >
      <div
        ref={progressRef}
        className="h-full rounded-full"
        style={{
          width: "0%",
          transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s",
          background: "linear-gradient(90deg, var(--accent-violet), var(--accent-cyan))",
        }}
      />
    </div>
  );
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const theme = COURSE_THEMES[index % 4];
  const Icon = ICON_MAP[course.icon_name] ?? BookOpen;

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="relative overflow-hidden rounded-2xl p-5 cursor-pointer group flex flex-col gap-4"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        height: "100%",
      }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 10% 20%, ${theme.from} 0%, ${theme.to} 60%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Hover glow border */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        style={{ boxShadow: `inset 0 0 0 1px ${theme.glow}` }}
        aria-hidden="true"
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${theme.glow}33`, border: `1px solid ${theme.glow}` }}
        >
          <Icon size={18} style={{ color: "var(--text-primary)" }} />
        </div>
        <span
          className="text-xs font-semibold tabular-nums"
          style={{ color: "var(--text-secondary)" }}
        >
          {course.progress}%
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-2 flex-1">
        <h2
          className="text-sm font-semibold leading-snug"
          style={{ color: "var(--text-primary)" }}
        >
          {course.title}
        </h2>
        <AnimatedProgressBar value={course.progress} />
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          {course.progress < 30
            ? "Just getting started"
            : course.progress < 60
            ? "Making good progress"
            : course.progress < 90
            ? "Almost there!"
            : "Near completion"}
        </p>
      </div>
    </motion.article>
  );
}
