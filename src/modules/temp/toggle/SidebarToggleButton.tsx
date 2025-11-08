import { useToggle } from "./toggleStore";

export function SidebarToggleButton() {
  const [isOpen, toggle] = useToggle("sidebar", false);

  return <button onClick={toggle}>{isOpen ? "Close Sidebar" : "Open Sidebar"}</button>;
}
