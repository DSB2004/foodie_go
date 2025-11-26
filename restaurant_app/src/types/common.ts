export interface PaginatedResponse {
  page: number;
  limit: number;
  prev: number | null;
  next: number | null;
  total: number;
  totalPages: number;
}

export interface Stats {
  orderCount: number;
  paymentsCount: number;
  totalRevenue: number;
  last7DaysRevenue: number;
  last30DaysRevenue: number;
  avgRevenuePerOrder: number;
  users: number;
  dishes: number;
  graph: {
    hourlyRevenue: {
      hour: string;
      revenue: number;
      count: number;
    }[];
  };
}
