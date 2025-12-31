export type PriceRange = {
  min: number;
  max: number;
};

export type Pagination = {
  page: number;
  pageSize: number;
  total: number;
};

export type Option<T extends string | number = string> = {
  label: string;
  value: T;
};
