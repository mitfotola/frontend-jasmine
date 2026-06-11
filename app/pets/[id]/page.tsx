import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchPetById } from '../../../lib/api';
import { badgeClassesForType, formatAge, formatGender, formatPrice } from '../../../lib/format';

// Detail page for one pet. Loads the item by id and shows the full profile.
export default async function PetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const pet = await fetchPetById(id);

    return (
      <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-brand-dark shadow-sm ring-1 ring-brand-dark/10 backdrop-blur transition hover:bg-brand-accent/80"
          >
            ← Back to shop
          </Link>

          <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-soft ring-1 ring-brand-dark/5">
              <div className="relative aspect-[4/3] w-full">
                <Image src={pet.imageUrl} alt={pet.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/80 bg-white/95 p-6 shadow-soft ring-1 ring-brand-dark/5 sm:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-4xl font-bold text-brand-dark sm:text-5xl">{pet.name}</h1>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ring-1 ${badgeClassesForType(pet.type)}`}>
                    {pet.type}
                  </span>
                </div>

                {pet.breed ? <p className="text-lg text-brand-dark/70">{pet.breed}</p> : null}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-brand-light px-4 py-3">
                    <span className="block text-xs uppercase tracking-[0.18em] text-brand-dark/50">Gender</span>
                    <span className="mt-1 block text-base font-semibold text-brand-dark">{formatGender(pet.gender)}</span>
                  </div>
                  <div className="rounded-2xl bg-brand-light px-4 py-3">
                    <span className="block text-xs uppercase tracking-[0.18em] text-brand-dark/50">Age</span>
                    <span className="mt-1 block text-base font-semibold text-brand-dark">{formatAge(pet.age)}</span>
                  </div>
                  <div className="rounded-2xl bg-brand-light px-4 py-3">
                    <span className="block text-xs uppercase tracking-[0.18em] text-brand-dark/50">Price</span>
                    <span className="mt-1 block text-2xl font-bold text-brand-primary">{formatPrice(pet.price)}</span>
                  </div>
                  <div className="rounded-2xl bg-brand-light px-4 py-3">
                    <span className="block text-xs uppercase tracking-[0.18em] text-brand-dark/50">Status</span>
                    <span className={`mt-1 block text-base font-semibold ${pet.isAvailable ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {pet.isAvailable ? 'Available ✓' : 'Sold'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-dark/50">Description</h2>
                  <p className="text-base leading-8 text-brand-dark/75">{pet.description}</p>
                </div>

                <button
                  type="button"
                  disabled
                  className="inline-flex w-full items-center justify-center rounded-full bg-brand-dark px-6 py-4 text-base font-bold text-white opacity-90 shadow-sm transition"
                >
                  Enquire
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  } catch {
    notFound();
  }
}