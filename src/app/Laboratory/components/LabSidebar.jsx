"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LabSidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Test Requests", path: "/Laboratory/test-requests", icon: "🧪" },
    { name: "Input Results", path: "/Laboratory/input-results", icon: "📝" },
    { name: "Upload Reports", path: "/Laboratory/upload-reports", icon: "📤" },
    { name: "Notifications", path: "/Laboratory/notifications", icon: "🔔" },
  ];

  return (
    <aside className="w-64 bg-blue-700 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">Lab Dashboard</h2>

      <nav className="space-y-3">
        {menu.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`block p-3 rounded-lg transition
              ${pathname === item.path ? "bg-blue-900" : "hover:bg-blue-600"}
            `}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
