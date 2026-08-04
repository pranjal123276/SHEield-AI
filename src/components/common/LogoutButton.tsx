"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import Button from "@/components/ui/button";
import { AuthService } from "@/services/auth.service";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await AuthService.logout();

      toast.success("Logged out successfully");

      router.replace("/auth/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <Button
      type="button"
      onClick={handleLogout}
      className="w-auto px-8"
    >
      Logout
    </Button>
  );
}