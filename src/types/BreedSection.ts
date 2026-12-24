export interface BreedSection {
  id: string;
  name: string;
  slug: string;
  fciSectionNumber: number;
  description: string | null;
  breedGroupId: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface BreedSectionInput {
  name: string;
  fciSectionNumber: number;
  description: string | null;
  breedGroupId: string;
}
