import { useQueryClient, useQuery } from "@tanstack/react-query";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  SortingState,
  PaginationState,
  Table,
  ColumnDef,
  Updater,
} from "@tanstack/react-table";

// a tiny helper to stash any piece of state in React‑Query
function useGlobalState<T>(key: string, initial: T): [T, (updater: Updater<T>) => void] {
  const qc = useQueryClient();

  const { data = initial } = useQuery<T>({
    queryKey: ["table", key],
    queryFn: () => qc.getQueryData<T>(["table", key]) ?? initial,
    initialData: initial,
    staleTime: Infinity,
  });

  const set: (updater: Updater<T>) => void = (updater) => {
    qc.setQueryData<T>(["table", key], (old) => {
      const prev = old ?? initial;
      return typeof updater === "function" ? (updater as (old: T) => T)(prev) : updater;
    });
  };

  return [data, set];
}

// hook just for your Search
export function useGlobalFilter(): [string, (v: string) => void] {
  return useGlobalState<string>("globalFilter", "");
}

// hook just for your Pagination state
export function useGlobalPagination(): [PaginationState, (v: PaginationState) => void] {
  return useGlobalState<PaginationState>("pagination", {
    pageIndex: 0,
    pageSize: 10,
  });
}

// hook just for your Sorting state
export function useGlobalSorting(): [SortingState, (v: SortingState) => void] {
  return useGlobalState<SortingState>("sorting", []);
}

// now the reusable table‑builder hook:
// you pass in data & columns, it wires up the three global states
export function useTableInstance<T>(data: T[], columns: ColumnDef<T>[]): Table<T> {
  const [globalFilter, setGlobalFilter] = useGlobalState<string>("globalFilter", "");
  const [sorting, setSorting] = useGlobalState<SortingState>("sorting", []);
  const [pagination, setPagination] = useGlobalState<PaginationState>("pagination", { pageIndex: 0, pageSize: 10 });

  return useReactTable<T>({
    data,
    columns,
    state: { globalFilter, sorting, pagination },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });
}
