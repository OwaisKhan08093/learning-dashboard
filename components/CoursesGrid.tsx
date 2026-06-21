"use client";

import { motion } from "framer-motion";
import type { Course } from "@/lib/supabase";
import CourseCard from "./CourseCard";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 25 },
  },
};

export default function CoursesGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="contents"
    >
      {courses.map((course, i) => (
        <motion.div key={course.id} variants={item}>
          <CourseCard course={course} index={i} />
        </motion.div>
      ))}
    </motion.div>
  );
}
