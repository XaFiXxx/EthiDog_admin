export interface BreedGroup {
  id: string;
  name: string;
  slug: string;
  fciGroupNumber: number;
  description: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface BreedGroupInput {
  name: string;
  fciGroupNumber: number;
  description: string | null;
}
