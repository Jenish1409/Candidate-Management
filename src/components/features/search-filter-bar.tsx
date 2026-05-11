"use client";

import { useApplicantStore } from "@/store";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApplicationStatus } from "@/types";

interface SearchFilterBarProps {
  allSkills: string[];
}

export function SearchFilterBar({ allSkills }: SearchFilterBarProps) {
  const {
    searchQuery,
    statusFilter,
    skillFilter,
    sortOrder,
    setSearchQuery,
    setStatusFilter,
    setSkillFilter,
    setSortOrder,
  } = useApplicantStore();

  const hasActiveFilters =
    searchQuery || statusFilter !== "All" || skillFilter;

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setSkillFilter("");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-muted/50 border-border/50 focus:border-indigo-500/50 focus:ring-indigo-500/20 rounded-xl"
            id="search-applicants"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Filters:</span>
          </div>

          {/* Status filter */}
          <Select
            value={statusFilter}
            onValueChange={(value) =>
              setStatusFilter(value as ApplicationStatus | "All")
            }
          >
            <SelectTrigger className="w-[130px] h-9 text-xs rounded-xl bg-muted/50 border-border/50" id="filter-status">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Interview">Interview</SelectItem>
              <SelectItem value="Accepted">Accepted</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          {/* Skills filter */}
          <Select
            value={skillFilter || "all"}
            onValueChange={(value) =>
              setSkillFilter(!value || value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[130px] h-9 text-xs rounded-xl bg-muted/50 border-border/50" id="filter-skills">
              <SelectValue placeholder="Skill" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Skills</SelectItem>
              {allSkills.map((skill) => (
                <SelectItem key={skill} value={skill}>
                  {skill}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select
            value={sortOrder}
            onValueChange={(value) =>
              setSortOrder(value as "newest" | "oldest")
            }
          >
            <SelectTrigger className="w-[120px] h-9 text-xs rounded-xl bg-muted/50 border-border/50" id="sort-order">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
            </SelectContent>
          </Select>

          {/* Clear filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-9 text-xs rounded-xl text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
