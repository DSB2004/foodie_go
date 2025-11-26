export interface PaginatedResponse {
  page: number;
  limit: number;
  prev: number | null;
  next: number | null;
  total: number;
  totalPage: number;
}
