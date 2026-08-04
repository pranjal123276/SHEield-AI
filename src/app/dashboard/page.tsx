"use client";
import FeatureCard from "@/features/dashboard/components/FeatureCard";
import { Mic } from "lucide-react";
import {
  ShieldAlert,
  Users,
  MapPinned,
  Bot,
  BookOpen,
  Phone,
  FolderLock,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    title: "SOS",
    description: "Trigger emergency SOS with countdown and live location.",
    href: "/dashboard/sos",
    icon: ShieldAlert,
    color: "bg-red-500",
  },
  {
    title: "Trusted Circle",
    description: "Manage trusted emergency contacts.",
    href: "/dashboard/trusted-circle",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Safe Journey",
    description: "Share live trip with trusted contacts.",
    href: "/dashboard/safe-journey",
    icon: MapPinned,
    color: "bg-green-500",
  },
  {
    title: "AI Assistant",
    description: "Get instant AI-powered safety guidance.",
    href: "/dashboard/ai",
    icon: Bot,
    color: "bg-purple-500",
  },
  {
    title: "Learning",
    description: "Self-defence, first aid and safety guides.",
    href: "/dashboard/learning",
    icon: BookOpen,
    color: "bg-yellow-500",
  },
  {
  title: "Community",
  description: "Connect with the community for safety tips and support.",
  href: "/dashboard/community",
  icon: Users,
  color: "bg-pink-500",
},
  {
    title: "Emergency Numbers",
    description: "Quick access to emergency helplines.",
    href: "/dashboard/emergency",
    icon: Phone,
    color: "bg-orange-500",
  },
  {
    title: "Evidence Vault",
    description: "Securely store emergency evidence.",
    href: "/dashboard/evidence",
    icon: FolderLock,
    color: "bg-indigo-500",
  },
  {
    title: "Companion Mode",
    description: "Get personalized safety guidance and support.",
    href: "/dashboard/companion",
    icon: ShieldCheck,
    color: "bg-green-500",
  },
  {
    title: "Women's Wellness",
    description: "Health, mental wellness and self-care resources.",
    href: "/dashboard/wellness",
    icon: HeartPulse,
    color: "bg-teal-500",
  },
 

  {
    title: "Voice Assistant",
    description: "Interact with SHEield AI using voice commands.",
    href: "/dashboard/voice",
    icon: Mic,
    color: "bg-teal-500",
    }
];

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900">
          Welcome to SHEield AI 👋
        </h1>

        <p className="mt-3 text-slate-600">
          Your personal women safety companion.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            {...feature}
          />
        ))}
      </div>
    </div>
  );
}