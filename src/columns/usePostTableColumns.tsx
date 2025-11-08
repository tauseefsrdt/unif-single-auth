import { Test } from "../types/posts";
import { Edit2, Trash2 } from "lucide-react";
import useUIStore from "../util/hooks/ui/useUIStore";
import { deletePost } from "../modules/posts/posts.service";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import useGlobalValueStore from "../util/hooks/ui/useGlobalValueStore";

const columnHelper = createColumnHelper<Test>();

const usePostTableColumns = (): ColumnDef<Test, any>[] => {
  const { setVisibility } = useUIStore();
  const { mutate: deleteMutate } = deletePost();
  const { setGlobalValues } = useGlobalValueStore();

  const handleManage = (id: number) => {
    setGlobalValues({ selectedId: id }); // ui
    setVisibility({ isCreatePost: false, isEditPost: true }); // ui
  };

  const handleDelete = (id: number) => {
    if (!id) return;
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;
    deleteMutate(id, {
      onSuccess: () => {
        console.log("🗑️ Post deleted");
      },
      onError: (error) => {
        console.error("❌ Delete failed", error);
      },
    });
  };

  return [
    columnHelper.accessor("id", {
      header: () => "ID",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("name", {
      header: () => "Name",
      cell: (info) => <i>{info.getValue()}</i>,
    }),
    columnHelper.accessor("email", {
      header: () => "Email",
      cell: (info) => (
        <div className="truncate w-64" title={info.getValue()}>
          {info.getValue()}
        </div>
      ),
    }),

    columnHelper.accessor("address", {
      header: () => "Address",
      cell: (info) => (
        <div className="truncate w-64" title={info.getValue()}>
          {info.getValue()}
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "Actions",
      cell: ({ row }) => {
        const id: any = row.original.id;
        return (
          <div className="flex space-x-2">
            <button onClick={() => handleManage(id)} className="p-1 cursor-pointer rounded hover:bg-gray-100" title="Edit">
              <Edit2 size={16} />
            </button>
            <button onClick={() => handleDelete(id)} className="p-1 cursor-pointer rounded hover:bg-gray-100" title="Delete">
              <Trash2 size={16} />
            </button>
          </div>
        );
      },
    }),
  ];
};

export default usePostTableColumns;
