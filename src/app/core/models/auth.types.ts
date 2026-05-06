// ─────────────────────────────────────────────────────────────────────────────
// Auth models — matches auth.controller.js + auth routes
// POST /auth/register  (no token)
// POST /auth/login     (no token)
// ─────────────────────────────────────────────────────────────────────────────

export type UserRole = 'USER' | 'ADMIN';

/** The user object returned inside auth responses (password is stripped by backend) */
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

/** POST /auth/register — body */
export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  name?: string;
  phone?: string;
  // role?: UserRole; // defaults to 'USER' on backend
}

/** POST /auth/login — body (either email or username, plus password) */
export interface LoginPayload {
  email?: string;
  username?: string;
  password: string;
}

/** Data returned by both register and login */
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