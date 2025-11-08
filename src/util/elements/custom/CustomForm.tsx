import { FileText, Mail, User } from "lucide-react";
import { FormEvent, useState } from "react";

interface CustomFormProps<T extends Record<string, any>> {
  isPending: boolean;
  isError: boolean;
  data?: Partial<T>;
  onAction: (vals: T) => void;
  onCancel: () => void;
}

const CustomForm = <T extends Record<string, any>>({ data, onAction, onCancel, isPending, isError }: CustomFormProps<T>) => {
  const [values, setValues] = useState<T>({
    ...((data ?? {}) as T),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!values.name.trim() || !values.email.trim() || !values.address.trim()) {
      return alert("All fields are required");
    }
    onAction(values);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md bg-white">
      <h2 className="text-2xl font-semibold mb-6 text-center">{data ? "Update Post" : "Create Post"}</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
            <User size={18} />
            Name
          </label>
          <input name="name" value={values.name} onChange={handleChange} placeholder="Enter Name" className="w-full px-3 py-2 border rounded-md" />
        </div>
        <div>
          <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
            <Mail size={18} />
            Email
          </label>
          <input name="email" value={values.email} onChange={handleChange} placeholder="Enter Email" className="w-full px-3 py-2 border rounded-md" />
        </div>
        <div>
          <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
            <FileText size={18} />
            Address
          </label>
          <textarea
            name="address"
            value={values.address}
            onChange={handleChange}
            placeholder="Enter Address"
            rows={5}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
        {isError && <p className="text-red-600">Error submitting form</p>}
        <div className="flex gap-2">
          <button type="button" onClick={onCancel} className="flex-1 cursor-pointer py-2 bg-red-600 text-white rounded-md">
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className={`flex-1 py-2 text-white cursor-pointer rounded-md ${isPending ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {isPending ? "Saving…" : data ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomForm;
