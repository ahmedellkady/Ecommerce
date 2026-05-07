import { UserRole } from './auth.types';

export interface IUser {
  _id: string;
  username: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
