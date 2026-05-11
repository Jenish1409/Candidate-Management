"use client";

import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Users,
  Clock,
  UserCheck,
  UserX,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { fetchApplicants } from "@/services/api";
import { useApplicantStore } from "@/store";
import { PageTransition } from "@/components/layout";
import { StatsCard, DashboardSkeleton, ErrorState } from "@/components/features";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/features/status-badge";
import { getInitials, formatRelativeDate } from "@/utils";

export default function DashboardPage() {
  const router = useRouter();
  const { applicants, setApplicants } = useApplicantStore();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["applicants"],
    queryFn: () => fetchApplicants(30),
  });

  useEffect(() => {
    if (data?.applicants) {
      setApplicants(data.applicants);
    }
  }, [data, setApplicants]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = applicants.length;
    const pending = applicants.filter((a) => a.status === "Pending").length;
    const interview = applicants.filter((a) => a.status === "Interview").length;
    const accepted = applicants.filter((a) => a.status === "Accepted").length;
    const rejected = applicants.filter((a) => a.status === "Rejected").length;
    return { total, pending, interview, accepted, rejected };
  }, [applicants]);

  const recentApplicants = useMemo(() => {
    return [...applicants]
      .sort(
        (a, b) =>
          new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
      )
      .slice(0, 5);
  }, [applicants]);

  if (isLoading) {
    return (
      <PageTransition>
        <div className="space-y-2 mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Overview of your recruitment pipeline</p>
        </div>
        <DashboardSkeleton />
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition>
        <ErrorState
          message="Failed to load dashboard data. Please try again."
          onRetry={() => refetch()}
        />
      </PageTransition>
    );
  }

  const statsData = [
    {
      title: "Total Applicants",
      value: stats.total,
      icon: Users,
      description: "All time candidates",
      gradient: "bg-gradient-to-br from-indigo-500 to-purple-600",
      iconColor: "text-white",
    },
    {
      title: "Pending Review",
      value: stats.pending,
      icon: Clock,
      description: "Awaiting review",
      gradient: "bg-gradient-to-br from-amber-500 to-orange-600",
      iconColor: "text-white",
    },
    {
      title: "Accepted",
      value: stats.accepted,
      icon: UserCheck,
      description: "Candidates accepted",
      gradient: "bg-gradient-to-br from-emerald-500 to-green-600",
      iconColor: "text-white",
    },
    {
      title: "In Interview",
      value: stats.interview,
      icon: TrendingUp,
      description: "Interview in progress",
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-600",
      iconColor: "text-white",
    },
  ];

  return (
    <PageTransition>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of your recruitment pipeline
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statsData.map((stat, index) => (
          <StatsCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Applicants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-0">
            <div className="p-5 pb-3 flex items-center justify-between">
              <div>
                <h2 className="font-semibold">Recent Applicants</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Latest candidates in your pipeline
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                onClick={() => router.push("/dashboard/applicants")}
              >
                View all
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
            <div className="divide-y divide-border/50">
              {recentApplicants.map((applicant, index) => (
                <motion.div
                  key={applicant.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: 0.6 + index * 0.05 }}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-muted/30 cursor-pointer transition-colors"
                  onClick={() =>
                    router.push(`/dashboard/applicants/${applicant.id}`)
                  }
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={applicant.image}
                      alt={applicant.fullName}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs">
                      {getInitials(applicant.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {applicant.fullName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {applicant.email}
                    </p>
                  </div>
                  <StatusBadge status={applicant.status} />
                  <span className="hidden sm:block text-xs text-muted-foreground whitespace-nowrap">
                    {formatRelativeDate(applicant.appliedDate)}
                  </span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Status Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-0">
            <div className="p-5 pb-3">
              <h2 className="font-semibold">Pipeline Overview</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Status distribution
              </p>
            </div>
            <div className="px-5 pb-5 space-y-4">
              {[
                {
                  label: "Pending",
                  count: stats.pending,
                  total: stats.total,
                  color: "bg-amber-500",
                  bgColor: "bg-amber-500/10",
                },
                {
                  label: "Interview",
                  count: stats.interview,
                  total: stats.total,
                  color: "bg-blue-500",
                  bgColor: "bg-blue-500/10",
                },
                {
                  label: "Accepted",
                  count: stats.accepted,
                  total: stats.total,
                  color: "bg-emerald-500",
                  bgColor: "bg-emerald-500/10",
                },
                {
                  label: "Rejected",
                  count: stats.rejected,
                  total: stats.total,
                  color: "bg-red-500",
                  bgColor: "bg-red-500/10",
                },
              ].map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">
                      {item.count}
                      <span className="text-muted-foreground font-normal ml-1">
                        ({item.total > 0
                          ? Math.round((item.count / item.total) * 100)
                          : 0}
                        %)
                      </span>
                    </span>
                  </div>
                  <div className={`h-2 rounded-full ${item.bgColor}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${
                          item.total > 0
                            ? (item.count / item.total) * 100
                            : 0
                        }%`,
                      }}
                      transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                      className={`h-full rounded-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-4 border-border/50 bg-card/50 backdrop-blur-sm p-0">
            <div className="p-5">
              <h2 className="font-semibold mb-3">Quick Actions</h2>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl border-border/50 hover:border-indigo-500/30 hover:bg-indigo-500/5"
                  onClick={() => router.push("/dashboard/applicants/new")}
                >
                  <Users className="h-4 w-4 mr-2 text-indigo-500" />
                  Add New Applicant
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl border-border/50 hover:border-indigo-500/30 hover:bg-indigo-500/5"
                  onClick={() => router.push("/dashboard/applicants")}
                >
                  <TrendingUp className="h-4 w-4 mr-2 text-indigo-500" />
                  View All Applicants
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  );
}
