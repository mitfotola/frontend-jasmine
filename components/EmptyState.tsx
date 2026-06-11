import Link from 'next/link';

// Empty state shown when no pets match the current filters. Encourages the
// user to clear filters to see the full catalogue.
export function EmptyState() {
  return (
    <div className="grid min-h-[50vh] place-items-center rounded-[2rem] border border-dashed border-brand-dark/20 bg-white/70 p-8 text-center">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-accent/80 text-3xl">
          🐾
        </div>
        <h2 className="text-3xl font-bold text-brand-dark">No pets found</h2>
        <p className="text-brand-dark/70">
          ยังไม่มีสัตว์เลี้ยงที่ตรงกับตัวกรองของคุณ 
        </p>
        <Link
          href="/"
          className="inline-flex rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          Clear filters
        </Link>
      </div>
    </div>
  );
}