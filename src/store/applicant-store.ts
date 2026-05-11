import { create } from "zustand";
import type { ApplicantState } from "@/types";

export const useApplicantStore = create<ApplicantState>((set) => ({
  applicants: [],
  selectedApplicant: null,
  searchQuery: "",
  statusFilter: "All",
  skillFilter: "",
  sortOrder: "newest",
  currentPage: 1,
  pageSize: 10,

  setApplicants: (applicants) => set({ applicants }),

  addApplicant: (applicant) =>
    set((state) => ({
      applicants: [applicant, ...state.applicants],
    })),

  setSelectedApplicant: (applicant) => set({ selectedApplicant: applicant }),

  setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }),

  setStatusFilter: (status) => set({ statusFilter: status, currentPage: 1 }),

  setSkillFilter: (skill) => set({ skillFilter: skill, currentPage: 1 }),

  setSortOrder: (order) => set({ sortOrder: order }),

  setCurrentPage: (page) => set({ currentPage: page }),

  setPageSize: (size) => set({ pageSize: size, currentPage: 1 }),

  updateApplicantStatus: (id, status) =>
    set((state) => ({
      applicants: state.applicants.map((a) =>
        a.id === id ? { ...a, status } : a
      ),
    })),
}));
