import { ICategory } from './category.types';

export interface ProductVariant {
  _id: string;
  size: string;
  stock: number;
}

export interface IProduct {
  _id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  images: string[] ;
  rating: number;
  stock: number;
  category: ICategory | string;
  color: string | null;
  variants: ProductVariant[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductPayload {
  title: string;
  brand: string;
  description: string;
  price: number;
  images?: string[];
  stock?: number;
  category: string;
  color?: string;
  variants?: Omit<ProductVariant, '_id'>[];
  isActive?: boolean;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export interface ProductQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
