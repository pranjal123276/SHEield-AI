import { ReactNode } from "react";

interface AuthRouteLayoutProps {
  children: ReactNode;
}

export default function AuthRouteLayout({
  children,
}: AuthRouteLayoutProps) {
  return <>{children}</>;
}