export default function CourseCardSkeleton() {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        minHeight: 140,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="skeleton w-10 h-10 rounded-xl" />
        <div className="skeleton w-8 h-3 rounded" />
      </div>
      <div className="flex flex-col gap-2 flex-1">
        <div className="skeleton h-3.5 w-3/4 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-1.5 w-full rounded-full mt-1" />
        <div className="skeleton h-2.5 w-1/2 rounded" />
      </div>
    </div>
  );
}
