"use client";

import { use, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  Calendar,
  ExternalLink,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
} from "lucide-react";
import { fetchApplicants } from "@/services/api";
import { useApplicantStore } from "@/store";
import { PageTransition } from "@/components/layout";
import { StatusBadge } from "@/components/features";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/features";
import { getInitials, formatDate, formatRelativeDate } from "@/utils";
import type { ApplicationStatus } from "@/types";

export default function ApplicantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { applicants, setApplicants, updateApplicantStatus } = useApplicantStore();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["applicants"],
    queryFn: () => fetchApplicants(30),
  });

  useEffect(() => {
    if (data?.applicants && applicants.length === 0) {
      setApplicants(data.applicants);
    }
  }, [data, setApplicants, applicants.length]);

  const applicant = useMemo(() => {
    return applicants.find((a) => a.id === Number(id));
  }, [applicants, id]);

  // Timeline steps
  const timelineSteps: { status: ApplicationStatus; icon: React.ElementType; label: string }[] = [
    { status: "Pending", icon: Clock, label: "Application Received" },
    { status: "Interview", icon: MessageSquare, label: "Interview Scheduled" },
    { status: "Accepted", icon: CheckCircle2, label: "Offer Extended" },
    { status: "Rejected", icon: XCircle, label: "Application Closed" },
  ];

  const getCurrentStep = (status: ApplicationStatus) => {
    const index = timelineSteps.findIndex((s) => s.status === status);
    return index >= 0 ? index : 0;
  };

  if (isLoading) {
    return (
      <PageTransition>
        <div className="space-y-6">
          <Skeleton className="h-8 w-40" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6 border-border/50">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-20 w-20 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition>
        <ErrorState message="Failed to load applicant details." onRetry={() => refetch()} />
      </PageTransition>
    );
  }

  if (!applicant) {
    return (
      <PageTransition>
        <ErrorState
          message="Applicant not found."
          onRetry={() => router.push("/dashboard/applicants")}
        />
      </PageTransition>
    );
  }

  const currentStep = getCurrentStep(applicant.status);

  return (
    <PageTransition>
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        className="mb-4 -ml-2 text-muted-foreground hover:text-foreground rounded-xl"
        onClick={() => router.push("/dashboard/applicants")}
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Applicants
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden p-0">
              {/* Gradient banner */}
              <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoLTZWMzRoNnptMC0zMHY2aC02VjRoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
              </div>

              <div className="px-6 pb-6">
                {/* Avatar */}
                <div className="flex items-end gap-4 -mt-10">
                  <Avatar className="h-20 w-20 ring-4 ring-card border-2 border-white/20">
                    <AvatarImage src={applicant.image} alt={applicant.fullName} />
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xl font-bold">
                      {getInitials(applicant.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 pb-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h1 className="text-xl font-bold truncate">
                        {applicant.fullName}
                      </h1>
                      <StatusBadge status={applicant.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {applicant.experience} experience
                    </p>
                  </div>
                </div>

                <Separator className="my-5 bg-border/50" />

                {/* Contact Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium">{applicant.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="text-sm font-medium">{applicant.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Address</p>
                      <p className="text-sm font-medium">{applicant.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Applied</p>
                      <p className="text-sm font-medium">
                        {formatDate(applicant.appliedDate)}{" "}
                        <span className="text-muted-foreground font-normal">
                          ({formatRelativeDate(applicant.appliedDate)})
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Education & Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <GraduationCap className="h-4.5 w-4.5 text-indigo-500" />
                Education & Experience
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    Education
                  </p>
                  <p className="text-sm">{applicant.education}</p>
                </div>
                <Separator className="bg-border/50" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    College
                  </p>
                  <p className="text-sm">{applicant.college}</p>
                </div>
                <Separator className="bg-border/50" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    Experience
                  </p>
                  <p className="text-sm">{applicant.experience}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Briefcase className="h-4.5 w-4.5 text-indigo-500" />
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {applicant.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg bg-indigo-500/10 px-3 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-400 border border-indigo-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="font-semibold mb-5">Status Timeline</h2>
              <div className="space-y-0">
                {timelineSteps.map((step, index) => {
                  const isCompleted = index <= currentStep;
                  const isCurrent = index === currentStep;
                  const isRejected = applicant.status === "Rejected" && index === 3;

                  return (
                    <div key={step.status} className="flex gap-3">
                      {/* Line and dot */}
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                            isRejected
                              ? "border-red-500 bg-red-500/10"
                              : isCurrent
                              ? "border-indigo-500 bg-indigo-500/10"
                              : isCompleted
                              ? "border-emerald-500 bg-emerald-500/10"
                              : "border-border bg-muted/50"
                          }`}
                        >
                          <step.icon
                            className={`h-4 w-4 ${
                              isRejected
                                ? "text-red-500"
                                : isCurrent
                                ? "text-indigo-500"
                                : isCompleted
                                ? "text-emerald-500"
                                : "text-muted-foreground"
                            }`}
                          />
                        </motion.div>
                        {index < timelineSteps.length - 1 && (
                          <div
                            className={`w-0.5 h-8 ${
                              isCompleted && index < currentStep
                                ? "bg-emerald-500/50"
                                : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                      <div className="pb-6">
                        <p
                          className={`text-sm font-medium ${
                            isCurrent || isRejected
                              ? "text-foreground"
                              : isCompleted
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Current status
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          {/* Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="font-semibold mb-3 flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-indigo-500" />
                Resume
              </h2>
              <a
                href={applicant.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border/50 bg-background px-4 py-2 text-sm font-medium hover:bg-muted hover:border-indigo-500/30 transition-all"
              >
                <ExternalLink className="h-4 w-4" />
                View Resume
              </a>
            </Card>
          </motion.div>

          {/* Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="h-4.5 w-4.5 text-indigo-500" />
                Notes
              </h2>
              <p className="text-sm text-muted-foreground">
                {applicant.notes || "No notes added yet."}
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
