// Shared TypeScript types used across frontend components.
// Keep these aligned with the backend Pet schema to avoid runtime errors.
export type PetType = 'DOG' | 'CAT' | 'RABBIT' | 'BIRD' | 'FISH' | 'OTHER';
export type PetGender = 'MALE' | 'FEMALE';

export interface Pet {
  _id: string;
  name: string;
  type: PetType;
  breed?: string;
  gender: PetGender;
  age: number;
  price: number;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PetListResponse {
  data: Pet[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PetFilters {
  search?: string;
  type?: PetType;
  gender?: PetGender;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
}