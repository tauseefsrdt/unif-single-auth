import { Post } from "../types/posts";
import { Edit2, Trash2 } from "lucide-react";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<Post>();

// You probably want to pass these handlers in from your parent component
// so that clicking “manage” or “delete” actually does something.
const handleManage = (postId: any) => {
  console.log("manage", postId);
  // e.g. open a modal to edit the post...
};

const handleDelete = (postId: any) => {
  console.log("delete", postId);
  // e.g. show a confirmation then call your delete API...
};

export const columns: ColumnDef<Post, any>[] = [
  columnHelper.accessor("id", {
    cell: (info) => info.getValue(),
    header: () => <span>ID</span>,
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor("title", {
    cell: (info) => <i>{info.getValue()}</i>,
    header: () => <span>Title</span>,
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor("body", {
    header: () => "Body",
    cell: (info) => (
      <div
        className="truncate w-64" // adjust w-64 (16rem) to whatever max width you need
        title={info.getValue()} // shows full text on hover
      >
        {info.getValue()}
      </div>
    ),
    footer: (info) => info.column.id,
  }),
  // ←— here’s your Actions column:
  columnHelper.display({
    id: "actions",
    header: () => <span>Actions</span>,
    cell: ({ row }) => {
      const id = row.original.id;
      return (
        <div className="flex space-x-2">
          <button onClick={() => handleManage(id)} className="p-1 rounded cursor-pointer hover:bg-gray-100" title="Manage">
            <Edit2 size={16} />
          </button>
          <button onClick={() => handleDelete(id)} className="p-1 rounded cursor-pointer hover:bg-gray-100" title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      );
    },
    footer: (info) => info.column.id,
  }),
];

export default columns;
