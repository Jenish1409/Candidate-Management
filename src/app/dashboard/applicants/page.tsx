"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { fetchApplicants } from "@/services/api";
import { useApplicantStore } from "@/store";
import { useFilteredApplicants } from "@/hooks";
import { PageTransition } from "@/components/layout";
import {
  ApplicantTable,
  ApplicantCard,
  SearchFilterBar,
  PaginationControls,
  ApplicantTableSkeleton,
  ApplicantCardSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/features";
import { Button } from "@/components/ui/button";
import type { Applicant } from "@/types";

export default function ApplicantsPage() {
  const router = useRouter();
  const { setApplicants } = useApplicantStore();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["applicants"],
    queryFn: () => fetchApplicants(30),
  });

  useEffect(() => {
    if (data?.applicants) {
      setApplicants(data.applicants);
    }
  }, [data, setApplicants]);

  const {
    applicants: paginatedApplicants,
    totalFiltered,
    totalPages,
    allSkills,
    isEmpty,
    isFiltered,
  } = useFilteredApplicants();

  const handleRowClick = (applicant: Applicant) => {
    router.push(`/dashboard/applicants/${applicant.id}`);
  };

  return (
    <PageTransition>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Applicants</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage and review all candidate applications
          </p>
        </div>
        <Button
          onClick={() => router.push("/dashboard/applicants/new")}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/20 rounded-xl"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Applicant
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="mb-6">
        <SearchFilterBar allSkills={allSkills} />
      </div>

      {/* Error State */}
      {error && (
        <ErrorState
          message="Failed to load applicants. Please try again."
          onRetry={() => refetch()}
        />
      )}

      {/* Loading State */}
      {isLoading && (
        <>
          {/* Desktop skeleton */}
          <div className="hidden md:block">
            <ApplicantTableSkeleton />
          </div>
          {/* Mobile skeleton */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <ApplicantCardSkeleton key={i} />
            ))}
          </div>
        </>
      )}

      {/* Content */}
      {!isLoading && !error && (
        <>
          {/* Empty state */}
          {isEmpty && (
            <EmptyState
              title="No applicants yet"
              description="Start by adding your first candidate to the pipeline."
              icon="users"
              action={{
                label: "Add Applicant",
                onClick: () => router.push("/dashboard/applicants/new"),
              }}
            />
          )}

          {/* No search results */}
          {!isEmpty && totalFiltered === 0 && isFiltered && (
            <EmptyState
              title="No results found"
              description="Try adjusting your search or filter criteria."
              icon="search"
              action={{
                label: "Clear Filters",
                onClick: () => {
                  useApplicantStore.getState().setSearchQuery("");
                  useApplicantStore.getState().setStatusFilter("All");
                  useApplicantStore.getState().setSkillFilter("");
                },
              }}
            />
          )}

          {/* Results */}
          {totalFiltered > 0 && (
            <>
              {/* Desktop table */}
              <div className="hidden md:block">
                <ApplicantTable
                  applicants={paginatedApplicants}
                  onRowClick={handleRowClick}
                />
              </div>

              {/* Mobile cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
                {paginatedApplicants.map((applicant, index) => (
                  <ApplicantCard
                    key={applicant.id}
                    applicant={applicant}
                    index={index}
                    onClick={() => handleRowClick(applicant)}
                  />
                ))}
              </div>

              {/* Pagination */}
              <PaginationControls
                totalFiltered={totalFiltered}
                totalPages={totalPages}
              />
            </>
          )}
        </>
      )}
    </PageTransition>
  );
}
