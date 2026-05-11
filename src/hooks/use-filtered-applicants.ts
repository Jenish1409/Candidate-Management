"use client";

import { useMemo } from "react";
import { useApplicantStore } from "@/store";
import { useDebounce } from "@/hooks/use-debounce";
import type { Applicant } from "@/types";

/**
 * Custom hook for filtering, searching, sorting, and paginating applicants.
 * Returns the filtered/paginated applicants and metadata.
 */
export function useFilteredApplicants() {
  const {
    applicants,
    searchQuery,
    statusFilter,
    skillFilter,
    sortOrder,
    currentPage,
    pageSize,
  } = useApplicantStore();

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filtered = useMemo(() => {
    let result = [...applicants];

    // Search filter
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (a) =>
          a.fullName.toLowerCase().includes(query) ||
          a.email.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== "All") {
      result = result.filter((a) => a.status === statusFilter);
    }

    // Skill filter
    if (skillFilter) {
      const skill = skillFilter.toLowerCase();
      result = result.filter((a) =>
        a.skills.some((s) => s.toLowerCase().includes(skill))
      );
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.appliedDate).getTime();
      const dateB = new Date(b.appliedDate).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [applicants, debouncedSearch, statusFilter, skillFilter, sortOrder]);

  // Pagination
  const totalFiltered = filtered.length;
  const totalPages = Math.ceil(totalFiltered / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedApplicants = filtered.slice(startIndex, startIndex + pageSize);

  // Get all unique skills for the filter dropdown
  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    applicants.forEach((a) => a.skills.forEach((s) => skills.add(s)));
    return Array.from(skills).sort();
  }, [applicants]);

  return {
    applicants: paginatedApplicants,
    totalFiltered,
    totalPages,
    currentPage,
    pageSize,
    allSkills,
    isEmpty: applicants.length === 0,
    isFiltered: debouncedSearch !== "" || statusFilter !== "All" || skillFilter !== "",
  };
}
