"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDashboardSelector } from "@/lib/redux/dashboard/hooks";
export default function DashboardAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const { isAuthenticated, loading } = useDashboardSelector(
    (state) => state.auth
  );
  

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/dashboard-login");
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}