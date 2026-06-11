import { PetGridSkeleton } from '../components/PetGridSkeleton';
import { ShopHeader } from '../components/ShopHeader';
import { ShopHero } from '../components/ShopHero';

// Loading state shown while the home page data is being prepared.
export default function Loading() {
  return (
    <div className="min-h-screen">
      <ShopHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <ShopHero />
        <section className="mt-8 space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-soft">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <div className="xl:col-span-2 h-20 animate-pulse rounded-[1.5rem] bg-dark/10" />
              <div className="h-20 animate-pulse rounded-[1.5rem] bg-dark/10" />
              <div className="h-20 animate-pulse rounded-[1.5rem] bg-dark/10" />
              <div className="h-20 animate-pulse rounded-[1.5rem] bg-dark/10" />
              <div className="h-20 animate-pulse rounded-[1.5rem] bg-dark/10" />
            </div>
          </div>
          <PetGridSkeleton />
        </section>
      </main>
    </div>
  );
}