"use client";

import { motion } from "framer-motion";
import HeroTile from "./HeroTile";
import ActivityTile from "./ActivityTile";
import StatsTile from "./StatsTile";
import UpcomingTile from "./UpcomingTile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      type: "spring" as const,
      stiffness: 280,
      damping: 24,
    },
  }),
};

const HoverTile = ({ children, className, style, index }: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  index: number;
}) => (
  <motion.div
    variants={fadeUp}
    custom={index}
    initial="hidden"
    animate="show"
    whileHover={{
      scale: 1.015,
      transition: { type: "spring" as const, stiffness: 300, damping: 20 },
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

interface BentoGridProps {
  coursesSlot: React.ReactNode;
}

export default function BentoGrid({ coursesSlot }: BentoGridProps) {
  return (
    <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <p className="text-xs font-medium uppercase tracking-widest mb-1"
            style={{ color: "var(--text-muted)" }}>
            Dashboard
          </p>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Welcome to your learning hub
          </p>
        </motion.header>

        <section
          className="grid gap-3 md:gap-4"
          style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
          aria-label="Dashboard content"
        >
          <HoverTile index={0} style={{ gridColumn: "span 12" }} className="lg:[grid-column:span_8]">
            <HeroTile userName="Alex" streak={12} />
          </HoverTile>

          <HoverTile index={1} style={{ gridColumn: "span 12" }} className="lg:[grid-column:span_4]">
            <StatsTile />
          </HoverTile>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            style={{ gridColumn: "span 12" }}
            className="flex items-center justify-between"
          >
            <h2 className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
              Active Courses
            </h2>
            <button
              className="text-xs font-medium"
              style={{ color: "var(--accent-violet)", background: "none", border: "none", cursor: "pointer" }}
            >
              View all →
            </button>
          </motion.div>

          {/* Courses slot — passed from server page.tsx */}
          <div
            style={{ gridColumn: "span 12" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {coursesSlot}
          </div>

          <HoverTile index={4} style={{ gridColumn: "span 12" }} className="lg:[grid-column:span_8]">
            <ActivityTile />
          </HoverTile>

          <HoverTile index={5} style={{ gridColumn: "span 12" }} className="lg:[grid-column:span_4]">
            <UpcomingTile />
          </HoverTile>
        </section>
      </div>
    </main>
  );
}