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

export interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
}

export interface QueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
