// Visual card for a single pet. Uses Next/Image for optimized loading
// and renders key attributes like type badge, age, price and availability.
import Image from 'next/image';
import Link from 'next/link';
import { badgeClassesForType, formatAge, formatGender, formatPrice } from '../lib/format';
import type { Pet } from '../lib/types';

type PetCardProps = {
  pet: Pet;
};

export function PetCard({ pet }: PetCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-soft ring-1 ring-brand-dark/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(44,62,80,0.16)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={pet.imageUrl}
          alt={pet.name}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={false}
        />
        {/* Overlay a sold badge when the pet is not available */}
        {!pet.isAvailable ? (
          <div className="absolute inset-0 grid place-items-center bg-brand-dark/50">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-dark shadow-lg">
              Sold
            </span>
          </div>
        ) : null}
        <div className="absolute left-4 top-4">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ring-1 ${badgeClassesForType(pet.type)}`}
          >
            {pet.type}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-brand-dark">{pet.name}</h2>
              {pet.breed ? <p className="mt-1 text-sm text-brand-dark/60">{pet.breed}</p> : null}
            </div>
            <div className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
              {formatGender(pet.gender)}
            </div>
          </div>
        </div>

        <div className="grid gap-2 text-sm text-brand-dark/75 sm:grid-cols-2">
          <div className="rounded-2xl bg-brand-light px-3 py-2">
            <span className="block text-xs uppercase tracking-[0.16em] text-brand-dark/50">Age</span>
            <span className="font-semibold text-brand-dark">{formatAge(pet.age)}</span>
          </div>
          <div className="rounded-2xl bg-brand-light px-3 py-2">
            <span className="block text-xs uppercase tracking-[0.16em] text-brand-dark/50">Price</span>
            <span className="font-semibold text-brand-dark">{formatPrice(pet.price)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className={`text-sm font-semibold ${pet.isAvailable ? 'text-emerald-600' : 'text-rose-600'}`}>
            {pet.isAvailable ? 'Available ✓' : 'Sold'}
          </p>
          <Link
            href={`/pets/${pet._id}`}
            className="inline-flex items-center justify-center rounded-full bg-brand-primary px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}