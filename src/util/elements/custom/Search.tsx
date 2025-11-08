import { Search as SearchIcon } from "lucide-react";
import { useGlobalFilter } from "../../hooks/tables/tableState";

export default function Search() {
  const [globalFilter, setGlobalFilter] = useGlobalFilter();
  return (
    <div className="mb-4 relative">
      <input
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Search..."
        className="w-full pl-10 pr-4 py-2 border rounded shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
      />
      <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
    </div>
  );
}
