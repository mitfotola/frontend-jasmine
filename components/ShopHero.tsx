// Hero section that explains the shop and sets the tone for the page.
export function ShopHero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 px-6 py-10 shadow-soft backdrop-blur-sm sm:px-10 sm:py-12">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute -left-12 bottom-0 h-44 w-44 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative max-w-4xl">
        <span className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-primary">
          Warm, playful, modern
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-dark text-balance sm:text-5xl lg:text-6xl">
          Find the pet that fits your home, your rhythm, and your story.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-dark/70">
          LOOK LOOK PET brings a friendly, shop-like browsing experience with flexible filters, clear pricing, and a calm visual flow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-dark/70">
          <div className="rounded-full bg-white px-4 py-2 shadow-sm">Dogs, cats, rabbits, birds, fish</div>
          <div className="rounded-full bg-white px-4 py-2 shadow-sm">Shareable URL filters</div>
          <div className="rounded-full bg-white px-4 py-2 shadow-sm">Fast detail pages</div>
        </div>
      </div>
    </section>
  );
}