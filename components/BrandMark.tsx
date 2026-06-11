// Small branding component used in headers. Keeps logo and name together.
export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-lg font-bold text-white shadow-soft">
        LP
      </div>
      <div className="leading-tight">
        <div className="font-heading text-lg font-bold tracking-wide text-dark">LOOK LOOK PET</div>
        <div className="text-xs font-medium uppercase tracking-[0.3em] text-dark/55">pet shop</div>
      </div>
    </div>
  );
}