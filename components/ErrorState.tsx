'use client';

// Small client-side error UI shown when fetching data fails. Provides a
// retry button that calls `router.refresh()` to re-run server-side data
// fetching for the current route.
import { useRouter } from 'next/navigation';

type ErrorStateProps = {
  message?: string;
};

export function ErrorState({ message = 'We could not load the pet catalogue right now.' }: ErrorStateProps) {
  const router = useRouter();

  return (
    <div className="grid min-h-[50vh] place-items-center rounded-[2rem] border border-white/80 bg-white/90 p-8 text-center shadow-soft">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
          !
        </div>
        <h2 className="text-3xl font-bold text-brand-dark">Something went wrong</h2>
        <p className="text-brand-dark/70">{message}</p>
        <button
          type="button"
          onClick={() => router.refresh()}
          className="rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-primary"
        >
          Retry
        </button>
      </div>
    </div>
  );
}