import { PetCardSkeleton } from './PetCardSkeleton';

// Grid placeholder that matches the final pet card layout.
export function PetGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 12 }).map((_, index) => (
        <PetCardSkeleton key={index} />
      ))}
    </div>
  );
}