export type UserRole = 'USER' | 'ADMIN';

export interface AuthUser {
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

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  name?: string;
  phone?: string;
}

export interface LoginPayload {
  email?: string;
  username?: string;
  password: string;
}

export interface AuthData {
  user: AuthUser;
  token: string;
}

export interface AuthResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: AuthData;
}