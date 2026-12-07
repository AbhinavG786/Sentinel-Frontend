export interface Paginated<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export function flattenPage<T>({ data, pagination }: Paginated<T>) {
  return { data, ...pagination };
}
