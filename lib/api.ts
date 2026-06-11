// Lightweight API helpers used by the frontend to call the backend.
// Keeps URL building and simple error handling in one place.
import type { Pet, PetFilters, PetListResponse } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

function appendIfPresent(searchParams: URLSearchParams, key: string, value: unknown) {
  if (value === undefined || value === null || value === '') {
    return;
  }

  searchParams.set(key, String(value));
}

export async function fetchPets(filters: PetFilters = {}): Promise<PetListResponse> {
  const searchParams = new URLSearchParams();

  appendIfPresent(searchParams, 'search', filters.search);
  appendIfPresent(searchParams, 'type', filters.type);
  appendIfPresent(searchParams, 'gender', filters.gender);
  appendIfPresent(searchParams, 'minPrice', filters.minPrice);
  appendIfPresent(searchParams, 'maxPrice', filters.maxPrice);
  appendIfPresent(searchParams, 'page', filters.page ?? 1);
  searchParams.set('limit', '12');

  const response = await fetch(`${API_URL}/pets?${searchParams.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch pets');
  }

  return response.json();
}

export async function fetchPetById(id: string): Promise<Pet> {
  const response = await fetch(`${API_URL}/pets/${id}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Pet not found');
  }

  return response.json();
}