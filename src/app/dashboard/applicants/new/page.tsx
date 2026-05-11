"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft, Loader2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { PageTransition } from "@/components/layout";
import { useApplicantStore } from "@/store";
import { applicantSchema, type ApplicantFormData } from "@/lib/validations";
import { generateId } from "@/utils";

export default function NewApplicantPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { addApplicant } = useApplicantStore();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ApplicantFormData>({
    resolver: zodResolver(applicantSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      college: "",
      skills: "",
      experience: "",
      status: "Pending",
      resumeUrl: "",
      notes: "",
    },
  });

  const statusValue = watch("status");

  const onSubmit = async (data: ApplicantFormData) => {
    setIsSubmitting(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const nameParts = data.fullName.trim().split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ") || "";

    addApplicant({
      id: generateId(),
      firstName,
      lastName,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      image: `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(data.fullName)}`,
      college: data.college,
      skills: data.skills.split(",").map((s) => s.trim()).filter(Boolean),
      experience: data.experience,
      status: data.status,
      appliedDate: new Date().toISOString(),
      resumeUrl: data.resumeUrl || "",
      notes: data.notes || "",
      education: `Studied at ${data.college}`,
      address: "Not Specified",
      age: 0,
    });

    setIsSubmitting(false);
    toast.success("Applicant added successfully!", {
      description: `${data.fullName} has been added to the pipeline.`,
    });
    router.push("/dashboard/applicants");
  };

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

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-indigo-500" />
            Add New Applicant
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Fill in the candidate details below
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  placeholder="John Doe"
                  {...register("fullName")}
                  className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    {...register("email")}
                    className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Phone <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+1 234 567 8900"
                    {...register("phone")}
                    className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* College */}
              <div className="space-y-2">
                <Label htmlFor="college">
                  College / University <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="college"
                  placeholder="MIT, Stanford, etc."
                  {...register("college")}
                  className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                />
                {errors.college && (
                  <p className="text-xs text-red-500">{errors.college.message}</p>
                )}
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <Label htmlFor="skills">
                  Skills <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="skills"
                  placeholder="React, TypeScript, Node.js (comma-separated)"
                  {...register("skills")}
                  className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                />
                {errors.skills && (
                  <p className="text-xs text-red-500">{errors.skills.message}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Enter skills separated by commas
                </p>
              </div>

              {/* Experience & Status */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="experience">
                    Experience <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="experience"
                    placeholder="e.g., 2 years"
                    {...register("experience")}
                    className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                  />
                  {errors.experience && (
                    <p className="text-xs text-red-500">
                      {errors.experience.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>
                    Status <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={statusValue}
                    onValueChange={(value) =>
                      setValue("status", value as ApplicantFormData["status"], {
                        shouldValidate: true,
                      })
                    }
                  >
                    <SelectTrigger className="rounded-xl bg-muted/50 border-border/50" id="applicant-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Interview">Interview</SelectItem>
                      <SelectItem value="Accepted">Accepted</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="text-xs text-red-500">{errors.status.message}</p>
                  )}
                </div>
              </div>

              {/* Resume URL */}
              <div className="space-y-2">
                <Label htmlFor="resumeUrl">Resume URL</Label>
                <Input
                  id="resumeUrl"
                  placeholder="https://example.com/resume.pdf"
                  {...register("resumeUrl")}
                  className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50"
                />
                {errors.resumeUrl && (
                  <p className="text-xs text-red-500">{errors.resumeUrl.message}</p>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Additional notes about the candidate..."
                  {...register("notes")}
                  className="rounded-xl bg-muted/50 border-border/50 focus:border-indigo-500/50 min-h-[100px] resize-y"
                  rows={4}
                />
                {errors.notes && (
                  <p className="text-xs text-red-500">{errors.notes.message}</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/20 rounded-xl px-8"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <UserPlus className="h-4 w-4 mr-2" />
                  )}
                  {isSubmitting ? "Adding..." : "Add Applicant"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl border-border/50"
                  onClick={() => reset()}
                >
                  Reset
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  );
}
