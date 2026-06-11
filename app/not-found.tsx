import Link from 'next/link';

// Friendly 404 page for routes that do not match a pet.
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-xl rounded-[2rem] border border-white/80 bg-white/90 p-8 text-center shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-primary">404</p>
        <h1 className="mt-4 text-4xl font-bold text-brand-dark">Pet not found</h1>
        <p className="mt-3 text-brand-dark/70">The pet you were looking for is unavailable or has been removed.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-primary"
        >
          Back to shop
        </Link>
      </div>
    </main>
  );
}