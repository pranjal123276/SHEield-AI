import {
  LayoutDashboard,
  ShieldAlert,
  MapPinned,
  Users,
  Bot,
  FolderLock,
  HeartPulse,
  User,
  Settings,
  ShieldCheck,
  BookOpen,
  Phone,
} from "lucide-react";

export const sidebarItems = [
  {
  title: "Admin",
  href: "/dashboard/admin",
  icon: ShieldCheck,
},
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Smart SOS",
    href: "/dashboard/sos",
    icon: ShieldAlert,
  },
  { title: "Trusted Circle", 
    href: "/dashboard/trusted-circle", 
    icon: Users 
  },

  {
      title: "Safe Journey",
      href: "/dashboard/safe-journey",
      icon: MapPinned,
  },
  
  
  {
    title: "AI Assistant",
    href: "/dashboard/ai",
    icon: Bot,
  },
  {
  title: "Learning",
  href: "/dashboard/learning",
  icon: BookOpen,
},
  {
  title: "Community",
  href: "/dashboard/community",
  icon: Users,
},
{
    title: "Emergency Numbers",
    href: "/dashboard/emergency",
    icon: Phone,
  },

  {
    title: "Evidence Vault",
    href: "/dashboard/evidence",
    icon: FolderLock,
  },
   {
 title:"Companion Mode",
 href:"/dashboard/companion",
 icon:ShieldCheck
},
  {
    title: "Women's Wellness",
    href: "/dashboard/wellness",
    icon: HeartPulse,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
 
];