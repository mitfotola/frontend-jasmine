import Link from 'next/link';
import Image from 'next/image';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { FilterBar } from '../components/FilterBar';
import { Pagination } from '../components/Pagination';
import { PetCard } from '../components/PetCard';
import { SiteHeader } from '../components/SiteHeader';
import { fetchPets } from '../lib/api';
import type { PetFilters, PetGender, PetType } from '../lib/types';

type SearchParams = Record<string, string | string[] | undefined>;

// Returns the first value when a query parameter comes through as an array.
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

// Converts a query string number into a real number for the API filter.
function parseNumber(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

// Turns URL search params into the filter object used by fetchPets().
function parseFilters(searchParams: SearchParams): PetFilters {
  const type = first(searchParams.type) as PetType | undefined;
  const gender = first(searchParams.gender) as PetGender | undefined;

  return {
    search: first(searchParams.search) || undefined,
    type,
    gender,
    minPrice: parseNumber(first(searchParams.minPrice)),
    maxPrice: parseNumber(first(searchParams.maxPrice)),
    page: parseNumber(first(searchParams.page)) ?? 1,
  };
}

// Server page: reads filters from the URL, fetches pets, and renders results.
export default async function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const resolvedSearchParams = await searchParams;
  const filters = parseFilters(resolvedSearchParams);

  try {
    const petsResponse = await fetchPets(filters);

    return (
      <main className="min-h-screen bg-[#fffaf6] text-brand-dark">
        <SiteHeader />

        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://picsum.photos/seed/looklook-hero/1920/1200"
              alt="LOOK LOOK PET hero background"
              fill
              priority
              unoptimized
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/10 via-brand-dark/25 to-brand-dark/45" />
          </div>

          <div className="mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
            <div className="max-w-4xl self-center text-center text-white drop-shadow-[0_8px_22px_rgba(0,0,0,0.22)]">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.4em] text-white/85">LOOK LOOK PET</p>
              <h1 className="text-balance text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                วันนี้พาน้องไปหาบ้านใหม่ที่ไหนดี?
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/88 sm:text-lg">
                เลือกสัตว์เลี้ยงที่ใช่ ค้นหาได้เร็ว กรองได้ง่าย และดูข้อมูลครบในหน้าเดียว
              </p>
            </div>

            <div className="mx-auto mt-8 w-full max-w-5xl rounded-[2rem] bg-white/96 p-4 shadow-[0_24px_70px_rgba(44,62,80,0.22)] ring-1 ring-white/50 backdrop-blur">
              <FilterBar />
            </div>

            <div className="mx-auto mt-6 grid w-full max-w-4xl grid-cols-1 gap-3 rounded-[1.75rem] bg-white/20 p-4 text-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] backdrop-blur md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">สถานะ</p>
                <p className="mt-1 text-lg font-semibold">พร้อมดูแลและพร้อมย้ายบ้าน</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">รายการทั้งหมด</p>
                <p className="mt-1 text-lg font-semibold">{petsResponse.total} ตัว</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">หน้า</p>
                <p className="mt-1 text-lg font-semibold">
                  {petsResponse.page} / {petsResponse.totalPages}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="spotlight" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-3xl font-black uppercase tracking-[0.06em] text-brand-primary">
                <span className="h-10 w-3 bg-brand-primary" />
                Featured pets
              </p>
              <h2 className="mt-2 text-2xl font-bold text-brand-dark">รวมสัตว์เลี้ยงที่น่ารักที่สุดประจำสัปดาห์</h2>
            </div>
            <div className="hidden rounded-full border border-brand-primary/30 px-5 py-2 text-sm font-semibold text-brand-primary sm:block">
              PET-FRIENDLY PICKS
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {petsResponse.data.slice(0, 5).map((pet) => (
              <article
                key={`spotlight-${pet._id}`}
                className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_16px_40px_rgba(44,62,80,0.12)] ring-1 ring-black/5"
              >
                <div className="relative aspect-[1.08/1]">
                  <Image
                    src={pet.imageUrl}
                    alt={pet.name}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 1280px) 50vw, 20vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-primary">{pet.type}</p>
                  <h3 className="mt-2 text-xl font-bold text-brand-dark">{pet.name}</h3>
                  <p className="mt-2 text-sm text-brand-dark/65">{pet.breed || 'Lovely companion'}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-brand-primary/25 px-3 py-1 text-xs font-semibold text-brand-primary">
                      {pet.gender}
                    </span>
                    <span className="text-sm font-bold text-brand-dark">฿{pet.price.toLocaleString('th-TH')}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 space-y-6">
            <div className="flex items-center justify-between gap-4 px-1">
              <p className="text-sm font-semibold text-brand-dark/70">
                Showing {petsResponse.data.length} of {petsResponse.total} pets
              </p>
              <Link href="#pets-grid" className="text-sm font-semibold text-brand-primary hover:text-brand-dark">
                Jump to results
              </Link>
            </div>

            {petsResponse.data.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                <div id="pets-grid" className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                  {petsResponse.data.map((pet) => (
                    <PetCard key={pet._id} pet={pet} />
                  ))}
                </div>

                <Pagination page={petsResponse.page} totalPages={petsResponse.totalPages} />
              </>
            )}
          </div>
        </section>
      </main>
    );
  } catch {
    return (
      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <SiteHeader />
        <div className="mx-auto mt-10 max-w-7xl">
          <ErrorState />
        </div>
      </main>
    );
  }
}