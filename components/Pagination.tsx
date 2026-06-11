'use client';

// Simple pagination UI that updates the `page` query parameter and navigates
// without full page reloads. It preserves other search params when changing
// pages so filters remain applied.
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type PaginationProps = {
  page: number;
  totalPages: number;
};

export function Pagination({ page, totalPages }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function goTo(nextPage: number) {
    // Copy existing params and update only `page`
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(nextPage));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-white/80 bg-white/90 px-4 py-4 shadow-soft sm:flex-row sm:justify-between">
      <button
        type="button"
        onClick={() => goTo(Math.max(1, page - 1))}
        disabled={page <= 1}
        className="rounded-2xl border border-brand-dark/10 bg-brand-light px-4 py-2.5 text-sm font-semibold text-brand-dark transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
      >
        Prev
      </button>

      <p className="text-sm font-semibold text-brand-dark/70">
        Page {page} of {totalPages}
      </p>

      <button
        type="button"
        onClick={() => goTo(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
        className="rounded-2xl border border-brand-dark/10 bg-brand-dark px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}