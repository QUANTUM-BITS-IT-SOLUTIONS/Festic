import type { Paginated } from '@festic/shared';

export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
  take: number;
}

export const resolvePagination = (page = 1, limit = 12): PaginationParams => {
  const safePage = Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
  const safeLimit = Number.isFinite(limit) ? Math.min(100, Math.max(1, Math.trunc(limit))) : 12;
  return { page: safePage, limit: safeLimit, skip: (safePage - 1) * safeLimit, take: safeLimit };
};

export const buildPaginated = <T>(
  items: T[],
  total: number,
  { page, limit }: { page: number; limit: number },
): Paginated<T> => {
  const totalPages = limit > 0 ? Math.max(1, Math.ceil(total / limit)) : 1;
  return {
    items,
    page,
    limit,
    total,
    totalPages,
    hasMore: page < totalPages,
  };
};
