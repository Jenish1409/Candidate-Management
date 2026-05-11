"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function ApplicantTableSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-4 px-2">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[80px]" />
          <Skeleton className="h-4 w-[100px] ml-auto" />
        </div>
        {/* Rows */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-2 py-2">
            <Skeleton className="h-9 w-9 rounded-full shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-4 w-[180px]" />
              <Skeleton className="h-3 w-[140px]" />
            </div>
            <Skeleton className="h-4 w-[120px]" />
            <Skeleton className="h-4 w-[80px]" />
            <Skeleton className="h-6 w-[70px] rounded-full" />
            <Skeleton className="h-4 w-[80px]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ApplicantCardSkeleton() {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-0">
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-[120px]" />
              <Skeleton className="h-3 w-[160px]" />
            </div>
          </div>
          <Skeleton className="h-6 w-[70px] rounded-full" />
        </div>
        <Skeleton className="h-3 w-[180px]" />
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-[60px] rounded-md" />
          <Skeleton className="h-5 w-[50px] rounded-md" />
          <Skeleton className="h-5 w-[70px] rounded-md" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <Skeleton className="h-3 w-[100px]" />
          <Skeleton className="h-3 w-[60px]" />
        </div>
      </div>
    </Card>
  );
}

export function StatsCardSkeleton() {
  return (
    <Card className="border-border/50 bg-card/50 p-0">
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-[80px]" />
          <Skeleton className="h-9 w-9 rounded-xl" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-8 w-[60px]" />
          <Skeleton className="h-3 w-[120px]" />
        </div>
      </div>
    </Card>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatsCardSkeleton key={i} />
        ))}
      </div>
      <ApplicantTableSkeleton />
    </div>
  );
}
