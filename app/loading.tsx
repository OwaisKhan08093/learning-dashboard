export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: "var(--bg-base)" }}>
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl skeleton"
          style={{ background: "var(--bg-elevated)" }}
        />
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Loading dashboard…
        </p>
      </div>
    </div>
  );
}
