import Sidebar from "@/components/Sidebar";
import BentoGrid from "@/components/BentoGrid";
import { Suspense } from "react";
import CoursesSection from "@/components/CoursesSection";
import CourseCardSkeleton from "@/components/CourseCardSkeleton";

export default function DashboardPage() {
  const coursesFallback = (
    <>
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
    </>
  );

  const coursesSlot = (
    <Suspense fallback={coursesFallback}>
      <CoursesSection />
    </Suspense>
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <BentoGrid coursesSlot={coursesSlot} />
    </div>
  );
}