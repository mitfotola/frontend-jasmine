// Loading placeholder for the pet detail page.
export function PetDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 h-5 w-40 animate-pulse rounded-full bg-dark/10" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] animate-pulse rounded-[2rem] bg-dark/10" />
        <div className="rounded-[2rem] border border-white/80 bg-white/85 p-8 shadow-soft">
          <div className="h-10 w-2/3 animate-pulse rounded-full bg-dark/10" />
          <div className="mt-4 h-7 w-28 animate-pulse rounded-full bg-dark/10" />
          <div className="mt-8 space-y-4">
            <div className="h-4 w-40 animate-pulse rounded-full bg-dark/10" />
            <div className="h-4 w-32 animate-pulse rounded-full bg-dark/10" />
            <div className="h-4 w-48 animate-pulse rounded-full bg-dark/10" />
            <div className="h-4 w-56 animate-pulse rounded-full bg-dark/10" />
            <div className="h-24 w-full animate-pulse rounded-3xl bg-dark/10" />
          </div>
        </div>
      </div>
    </div>
  );
}