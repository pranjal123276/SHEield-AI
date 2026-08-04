"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  title: string;
  href: string;
  icon: LucideIcon;
}

export default function SidebarItem({
  title,
  href,
  icon: Icon,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
    >
      <Icon size={20} />

      <span className="font-medium">
        {title}
      </span>
    </Link>
  );
}