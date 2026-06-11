import Link from 'next/link';

// Sticky navigation bar used at the top of the shop page.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#f0dccc] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-primary text-lg font-bold text-white shadow-soft">
            LP
          </div>
          <div>
            <p className="font-prompt text-xl font-bold tracking-wide text-brand-dark">LOOK LOOK PET</p>
            <p className="text-xs uppercase tracking-[0.24em] text-brand-dark/60">Happy pets, warm hearts</p>
          </div>
        </div>
        <nav className="hidden items-center justify-center gap-6 text-sm font-semibold text-brand-dark/85 md:flex">
          <Link href="/" className="border-b-2 border-brand-primary pb-1 text-brand-dark">
            หน้าแรก
          </Link>
          <a href="#pets-grid" className="transition hover:text-brand-primary">
            ค้นหาสัตว์เลี้ยง
          </a>
          <a href="#spotlight" className="transition hover:text-brand-primary">
            บทความ
          </a>
          <a href="#spotlight" className="transition hover:text-brand-primary">
            พาร์ทเนอร์
          </a>
          <a href="#footer" className="transition hover:text-brand-primary">
            เกี่ยวกับ
          </a>
          <a href="#footer" className="transition hover:text-brand-primary">
            ติดต่อเรา
          </a>
        </nav>
        <div className="flex items-center justify-end gap-1 rounded-full bg-[#fff3ea] p-1 shadow-sm ring-1 ring-brand-primary/10">
          <span className="rounded-full px-3 py-1 text-xs font-bold text-brand-dark/60">EN</span>
          <span className="rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">TH</span>
        </div>
      </div>
    </header>
  );
}