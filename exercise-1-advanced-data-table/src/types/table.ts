export interface ColumnDefinition<T = any> {
  id: string;
  header: string;
  accessor: keyof T;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  sortable?: boolean;
  filterable?: boolean;
  resizable?: boolean;
  hidden?: boolean;
  type?: 'text' | 'number' | 'date' | 'select' | 'boolean';
  filterOptions?: string[];
  render?: (value: any, row: T) => React.ReactNode;
}

export interface SortConfig {
  column: string;
  direction: 'asc' | 'desc';
}

export interface FilterConfig {
  column: string;
  value: any;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'gt' | 'lt' | 'gte' | 'lte' | 'between';
}

export interface TableState {
  sortConfig: SortConfig[];
  filters: FilterConfig[];
  selectedRows: Set<string>;
  hiddenColumns: Set<string>;
  columnOrder: string[];
  columnWidths: Record<string, number>;
  globalSearch: string;
  currentPage: number;
  pageSize: number;
}

export interface VirtualizationConfig {
  rowHeight: number;
  overscan: number;
  estimateSize?: (index: number) => number;
}

export interface TableProps<T> {
  data: T[];
  columns: ColumnDefinition<T>[];
  virtualization?: VirtualizationConfig;
  enableVirtualization?: boolean;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableSelection?: boolean;
  enableColumnManagement?: boolean;
  enableExport?: boolean;
  onRowSelect?: (selectedRows: Set<string>) => void;
  onDataChange?: (data: T[]) => void;
  className?: string;
}