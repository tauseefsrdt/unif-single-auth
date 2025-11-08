import { useToggle } from "./toggleStore";

export function Sidebar() {
  const [isOpen] = useToggle("sidebar", false);

  if (!isOpen) return null;
  return <aside className="w-64 bg-gray-100 p-4">…menu items…</aside>;
}
