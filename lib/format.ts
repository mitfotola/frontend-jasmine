// Formatting utilities for displaying pet attributes (price, age, gender)
// and mapping pet types to badge classes used in UI.
import type { PetGender, PetType } from './types';

export function formatPrice(value: number) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatAge(months: number) {
  if (months < 12) {
    return `${months} month${months === 1 ? '' : 's'}`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (remainingMonths === 0) {
    return `${years} year${years === 1 ? '' : 's'}`;
  }

  return `${years} year${years === 1 ? '' : 's'} ${remainingMonths} month${remainingMonths === 1 ? '' : 's'}`;
}

export function formatGender(gender: PetGender) {
  return gender === 'MALE' ? 'Male ♂' : 'Female ♀';
}

export function badgeClassesForType(type: PetType) {
  const map: Record<PetType, string> = {
    DOG: 'bg-amber-100 text-amber-700 ring-amber-200',
    CAT: 'bg-purple-100 text-purple-700 ring-purple-200',
    RABBIT: 'bg-green-100 text-green-700 ring-green-200',
    BIRD: 'bg-sky-100 text-sky-700 ring-sky-200',
    FISH: 'bg-blue-100 text-blue-700 ring-blue-200',
    OTHER: 'bg-gray-100 text-gray-600 ring-gray-200',
  };

  return map[type];
}