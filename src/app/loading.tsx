export default function Loading() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-12 py-8">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col gap-2.5">
          <div className="h-8 w-48 animate-pulse bg-[var(--bg-border)]" />
          <div className="h-3 w-80 animate-pulse bg-[var(--bg-border)]" />
        </div>
        <div className="h-9 w-32 animate-pulse bg-[var(--bg-border)]" />
      </div>

      {/* Metric cards */}
      <div className="flex w-full gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-1 flex-col gap-3 border border-[var(--bg-border)] bg-[var(--bg-surface)] p-6">
            <div className="h-3 w-16 animate-pulse bg-[var(--bg-border)]" />
            <div className="h-9 w-28 animate-pulse bg-[var(--bg-border)]" />
            <div className="h-3 w-12 animate-pulse bg-[var(--bg-border)]" />
          </div>
        ))}
      </div>

      {/* Chart + panel */}
      <div className="flex w-full gap-4">
        <div className="flex flex-1 flex-col gap-5 bg-[var(--bg-surface)] p-6">
          <div className="h-5 w-40 animate-pulse bg-[var(--bg-border)]" />
          <div className="h-52 w-full animate-pulse bg-[var(--bg-border)]" />
        </div>
        <div className="flex w-72 shrink-0 flex-col gap-5 bg-[var(--bg-surface)] p-6">
          <div className="h-5 w-28 animate-pulse bg-[var(--bg-border)]" />
          <div className="h-52 w-full animate-pulse bg-[var(--bg-border)]" />
        </div>
      </div>

      {/* Table rows */}
      <div className="flex flex-col bg-[var(--bg-surface)]">
        <div className="border-b border-[var(--bg-border)] px-6 py-4">
          <div className="h-5 w-36 animate-pulse bg-[var(--bg-border)]" />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between border-b border-[var(--bg-border)] px-6 py-4"
          >
            <div className="flex items-center gap-4">
              <div className="h-4 w-4 animate-pulse bg-[var(--bg-border)]" />
              <div className="h-3.5 w-32 animate-pulse bg-[var(--bg-border)]" />
            </div>
            <div className="h-3.5 w-24 animate-pulse bg-[var(--bg-border)]" />
            <div className="h-3.5 w-20 animate-pulse bg-[var(--bg-border)]" />
            <div className="h-5 w-16 animate-pulse bg-[var(--bg-border)]" />
            <div className="h-5 w-20 animate-pulse bg-[var(--bg-border)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
