import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
  variant?: "default" | "ghost" | "outline" | "secondary";
  size?: "default" | "sm" | "icon" | "icon-sm";
}

export default function Button({
  children,
  isLoading = false,
  className = "",
  disabled,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {

  const variants = {
    default:
      "bg-blue-600 text-white hover:bg-blue-700",

    ghost:
      "hover:bg-gray-100 text-gray-900",

    outline:
      "border border-gray-300 bg-transparent hover:bg-gray-100",

    secondary:
      "bg-gray-200 text-gray-900 hover:bg-gray-300",
  };


  const sizes = {
    default:
      "px-6 py-3",

    sm:
      "px-3 py-2 text-sm",

    icon:
      "h-10 w-10 p-0",

    "icon-sm":
      "h-8 w-8 p-0",
  };


  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={cn(
        "rounded-xl font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {isLoading ? "Please wait..." : children}
    </button>
  );
}