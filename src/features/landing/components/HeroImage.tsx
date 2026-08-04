import { Shield } from "lucide-react";

export default function HeroImage() {
  return (
    <div className="flex items-center justify-center">
      <div className="flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 shadow-xl">
        <Shield size={120} className="text-blue-600" />
      </div>
    </div>
  );
}