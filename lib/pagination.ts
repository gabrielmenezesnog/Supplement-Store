import type { Pagination } from "@/types/common";

export const buildPagination = (
  total: number,
  pageSize: number,
  page: number
): Pagination => ({
  total,
  pageSize,
  page,
});

export const getTotalPages = (pagination: Pagination): number =>
  Math.max(1, Math.ceil(pagination.total / pagination.pageSize));
