import Link from "next/link";
import { Shield } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="rounded-xl bg-blue-600 p-2 text-white">
        <Shield size={22} />
      </div>

      <div>
        <h1 className="text-xl font-bold text-blue-600">
          SHEield AI
        </h1>

        <p className="text-xs text-gray-500">
          Learn. Prepare. Protect.
        </p>
      </div>
    </Link>
  );
}