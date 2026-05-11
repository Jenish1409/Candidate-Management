"use client";

import { Badge } from "@/components/ui/badge";
import { getStatusColor, getStatusDotColor } from "@/utils";
import type { ApplicationStatus } from "@/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: ApplicationStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium border",
        getStatusColor(status),
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", getStatusDotColor(status))} />
      {status}
    </Badge>
  );
}
