import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SecondaryButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function SecondaryButton({
  href,
  children,
  className,
}: SecondaryButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-xl border border-slate-300 px-6 py-3 font-semibold transition-all duration-300 hover:scale-105 hover:bg-slate-100 active:scale-95",
        className
      )}
    >
      {children}
    </Link>
  );
}