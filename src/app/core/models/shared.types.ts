// ─────────────────────────────────────────────────────────────────────────────
// Shared / common
// ─────────────────────────────────────────────────────────────────────────────

/** Standard paginated envelope returned by every list endpoint */
export interface PaginatedResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T[];
  total: number;
  page: number | undefined;
  limit: number;
  totalPages: number;
}

/** Standard single-item envelope */
export interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
}

/** Common query params supported by every paginated list endpoint */
export interface QueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
