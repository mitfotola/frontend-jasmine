import { BrandMark } from './BrandMark';

// Small header used when the app is loading or showing fallback pages.
export function ShopHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <BrandMark />
        <div className="hidden items-center gap-2 rounded-full border border-dark/10 bg-white/80 px-4 py-2 text-sm font-semibold text-dark/70 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
          Fresh pets updated from MongoDB
        </div>
      </div>
    </header>
  );
}