"use client";

import { AuthGuard } from "@/components/auth-guard";
import { DashboardLayout } from "@/components/layout";
import type { ReactNode } from "react";

export default function DashboardRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGuard>
  );
}
