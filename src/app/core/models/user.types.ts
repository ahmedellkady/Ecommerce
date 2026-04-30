// ─────────────────────────────────────────────────────────────────────────────
// User / Customer models — matches Customer.js model + users.js routes
//
// GET  /users/      requires ADMIN token
// GET  /users/info  requires any valid token (logged-in user's own profile)
// GET  /users/:id   requires ADMIN token
// DELETE /users/:id requires ADMIN token
// ─────────────────────────────────────────────────────────────────────────────

import { UserRole } from './auth.types';

/** Full user document as returned by the backend */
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
  // password is never included (select: false in schema)
}

/** Query params for GET /users/ */
export interface UserQueryParams {
  /** Search by username, email, name or phone */
  search?: string;
  /** MongoDB sort string, e.g. "-createdAt" or "username,-email" */
  sort?: string;
  page?: number;
  limit?: number;
}
