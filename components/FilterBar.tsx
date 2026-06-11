// Client-side filter UI for the pet catalogue.
// - Keeps local state in sync with URL search params
// - Waits for the user to click Search before updating the URL
// - Lets the server fetch fresh results only when the user confirms the filters
'use client';

import { FormEvent, useEffect, useMemo, useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { PetGender, PetType } from '../lib/types';

const typeOptions: Array<{ label: string; value: '' | PetType }> = [
  { label: 'All types', value: '' },
  { label: 'Dog', value: 'DOG' },
  { label: 'Cat', value: 'CAT' },
  { label: 'Rabbit', value: 'RABBIT' },
  { label: 'Bird', value: 'BIRD' },
  { label: 'Fish', value: 'FISH' },
  { label: 'Other', value: 'OTHER' },
];

const genderOptions: Array<{ label: string; value: '' | PetGender }> = [
  { label: 'All genders', value: '' },
  { label: 'Male', value: 'MALE' },
  { label: 'Female', value: 'FEMALE' },
];

function normalize(value: string | null) {
  // Convert a possibly-null URL param to an empty string for controlled inputs.
  return value ?? '';
}

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const searchString = useMemo(() => searchParams.toString(), [searchParams]);

  const [search, setSearch] = useState(normalize(searchParams.get('search')));
  const [type, setType] = useState(normalize(searchParams.get('type')) as '' | PetType);
  const [gender, setGender] = useState(normalize(searchParams.get('gender')) as '' | PetGender);
  const [minPrice, setMinPrice] = useState(normalize(searchParams.get('minPrice')));
  const [maxPrice, setMaxPrice] = useState(normalize(searchParams.get('maxPrice')));

  useEffect(() => {
    setSearch(normalize(searchParams.get('search')));
    setType(normalize(searchParams.get('type')) as '' | PetType);
    setGender(normalize(searchParams.get('gender')) as '' | PetGender);
    setMinPrice(normalize(searchParams.get('minPrice')));
    setMaxPrice(normalize(searchParams.get('maxPrice')));
  }, [searchString, searchParams]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextParams = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      nextParams.set('search', search.trim());
    } else {
      nextParams.delete('search');
    }

    if (type) {
      nextParams.set('type', type);
    } else {
      nextParams.delete('type');
    }

    if (gender) {
      nextParams.set('gender', gender);
    } else {
      nextParams.delete('gender');
    }

    if (minPrice.trim()) {
      nextParams.set('minPrice', minPrice.trim());
    } else {
      nextParams.delete('minPrice');
    }

    if (maxPrice.trim()) {
      nextParams.set('maxPrice', maxPrice.trim());
    } else {
      nextParams.delete('maxPrice');
    }

    nextParams.set('page', '1');

    const nextQuery = nextParams.toString();
    if (nextQuery === searchParams.toString()) {
      return;
    }

    // Mark the navigation as non-urgent so the UI stays responsive while
    // Next re-renders the page and fetches new data from the server.
    startTransition(() => {
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
    });
  }

  return (
    <form
      onSubmit={applyFilters}
      className="rounded-[2rem] border border-white/80 bg-white/92 p-4 shadow-[0_22px_60px_rgba(44,62,80,0.12)] ring-1 ring-black/5 backdrop-blur"
    >
      <div className="grid gap-3 lg:grid-cols-[1.4fr_0.9fr_0.9fr_0.72fr_0.72fr_auto]">
        <label className="lg:col-span-1">
          <span className="mb-2 block text-sm font-semibold text-brand-dark/65">ค้นหา</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="พิมพ์ชื่อสายพันธุ์ที่นี่"
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-brand-dark/80 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          />
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-brand-dark/65">ประเภท</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value as '' | PetType)}
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          >
            {typeOptions.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-brand-dark/65">เพศ</span>
          <select
            value={gender}
            onChange={(event) => setGender(event.target.value as '' | PetGender)}
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          >
            {genderOptions.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-brand-dark/65">ราคาต่ำสุด</span>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            placeholder="0"
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-brand-dark/80 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          />
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-brand-dark/65">ราคาสูงสุด</span>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            placeholder="50000"
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-brand-dark/80 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          />
        </label>

        <div className="flex items-end gap-3">
          <button
            type="submit"
            className="w-full rounded-[1.25rem] border border-brand-dark/10 bg-brand-dark px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-primary disabled:opacity-60"
            disabled={isPending}
          >
            ค้นหา
          </button>
        </div>
      </div>
    </form>
  );
}