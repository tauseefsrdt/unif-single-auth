import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useTableInstance } from "../../hooks/tables/tableState";
import { ColumnDef } from "@tanstack/react-table";
interface PaginationProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
}

export default function Pagination<T>({ data, columns }: PaginationProps<T>) {
  const table = useTableInstance(data, columns);
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-700">
      <div className="flex items-center mb-4 sm:mb-0">
        <span className="mr-2">Items per page</span>
        <select
          className="border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
          value={pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
        >
          {[5, 10, 20, 30].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronsLeft size={20} />
        </button>
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft size={20} />
        </button>

        <span className="flex items-center">
          <input
            type="number"
            className="w-16 p-2 rounded-md border border-gray-300 text-center"
            min={1}
            max={pageCount}
            value={pageIndex + 1}
            onChange={(e) => table.setPageIndex(e.target.value ? Number(e.target.value) - 1 : 0)}
          />
          <span className="ml-1">of {pageCount}</span>
        </span>

        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight size={20} />
        </button>
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.setPageIndex(pageCount - 1)}
          disabled={!table.getCanNextPage()}
        >
          <ChevronsRight size={20} />
        </button>
      </div>
    </div>
  );
}
