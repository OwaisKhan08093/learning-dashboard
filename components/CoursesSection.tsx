import { getCourses } from "@/lib/supabase";
import CourseCard from "./CourseCard";
import CoursesGrid from "./CoursesGrid";

export default async function CoursesSection() {
  let courses: import("@/lib/supabase").Course[] = [];
  let error: string | null = null;

  try {
    courses = await getCourses();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load courses";
    courses = [];
  }

  if (error) {
    return (
      <div
        className="col-span-full rounded-2xl p-6 flex flex-col items-center gap-3"
        style={{
          background: "rgba(244,63,94,0.08)",
          border: "1px solid rgba(244,63,94,0.2)",
        }}
        role="alert"
      >
        <p className="text-sm font-medium" style={{ color: "var(--accent-rose)" }}>
          Could not load courses
        </p>
        <p className="text-xs text-center" style={{ color: "var(--text-muted)", maxWidth: 300 }}>
          {error}. Check your Supabase environment variables and try again.
        </p>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div
        className="col-span-full rounded-2xl p-6 flex flex-col items-center gap-2"
        style={{
          background: "var(--bg-card)",
          border: "1px dashed var(--border-subtle)",
        }}
      >
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          No courses yet
        </p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          Add rows to your Supabase <code>courses</code> table to see them here.
        </p>
      </div>
    );
  }

  return <CoursesGrid courses={courses} />;
}
