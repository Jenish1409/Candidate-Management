// ============================================================
// Type definitions for the Candidate Management Dashboard
// ============================================================

export type ApplicationStatus = "Pending" | "Interview" | "Accepted" | "Rejected";

export interface Applicant {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  image: string;
  college: string;
  skills: string[];
  experience: string;
  status: ApplicationStatus;
  appliedDate: string;
  resumeUrl: string;
  notes: string;
  education: string;
  address: string;
  age: number;
}

export interface ApplicantFormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  skills: string;
  experience: string;
  status: ApplicationStatus;
  resumeUrl: string;
  notes: string;
}

export interface User {
  email: string;
  name: string;
  avatar: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export interface ApplicantState {
  applicants: Applicant[];
  selectedApplicant: Applicant | null;
  searchQuery: string;
  statusFilter: ApplicationStatus | "All";
  skillFilter: string;
  sortOrder: "newest" | "oldest";
  currentPage: number;
  pageSize: number;
  setApplicants: (applicants: Applicant[]) => void;
  addApplicant: (applicant: Applicant) => void;
  setSelectedApplicant: (applicant: Applicant | null) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: ApplicationStatus | "All") => void;
  setSkillFilter: (skill: string) => void;
  setSortOrder: (order: "newest" | "oldest") => void;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  updateApplicantStatus: (id: number, status: ApplicationStatus) => void;
}

export interface ThemeState {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
}

// API response types
export interface DummyJSONUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  age: number;
  address: {
    address: string;
    city: string;
    state: string;
  };
  university: string;
  company: {
    title: string;
    department: string;
  };
}

export interface DummyJSONResponse {
  users: DummyJSONUser[];
  total: number;
  skip: number;
  limit: number;
}

// Dashboard stats
export interface DashboardStats {
  totalApplicants: number;
  pending: number;
  interview: number;
  accepted: number;
  rejected: number;
  recentApplicants: Applicant[];
}
