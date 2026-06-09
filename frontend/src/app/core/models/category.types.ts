export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryPayload {
  name: string;
  slug: string;
}

export interface UpdateCategoryPayload {
  name?: string;
  slug?: string;
}
