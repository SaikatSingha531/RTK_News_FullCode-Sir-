export type Column<T> = {
  key: keyof T | string;
  label: string;
  align?: "left" | "center" | "right";
  render?: (row: T) => React.ReactNode;
};

export type DataTableProps<T> = {
  rows: T[];
  columns: Column<T>[];
  loading?: boolean;
  page: number;
  limit: number;
  total: number ;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  rowKey: (row: T) => string | undefined;
};