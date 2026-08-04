"use client";

import SidebarItem from "./SideBarItem";
import LogoutButton from "@/components/common/LogoutButton";
import { sidebarItems } from "../constants/sidebar";

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      {/* Logo */}
      <div className="border-b border-slate-200 p-6">
        <h1 className="text-2xl font-bold text-blue-600">
          🛡 SHEield AI
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Learn. Prepare. Protect.
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
          />
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-200 p-4">
        <LogoutButton />
      </div>
    </aside>
  );
}