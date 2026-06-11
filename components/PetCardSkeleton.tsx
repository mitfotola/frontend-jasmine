// Single loading card that keeps the catalogue layout stable.
export function PetCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-soft">
      <div className="aspect-[4/3] animate-pulse bg-dark/10" />
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="h-7 w-2/3 animate-pulse rounded-full bg-dark/10" />
          <div className="h-4 w-1/2 animate-pulse rounded-full bg-dark/10" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="h-16 animate-pulse rounded-2xl bg-dark/10" />
          <div className="h-16 animate-pulse rounded-2xl bg-dark/10" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-5 w-24 animate-pulse rounded-full bg-dark/10" />
          <div className="h-10 w-32 animate-pulse rounded-full bg-dark/10" />
        </div>
      </div>
    </div>
  );
}