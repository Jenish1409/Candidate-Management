import axios from "axios";
import type { DummyJSONResponse, DummyJSONUser, Applicant, ApplicationStatus } from "@/types";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

// Skills pool for random assignment
const SKILLS_POOL = [
  "React", "TypeScript", "JavaScript", "Node.js", "Python",
  "Java", "CSS", "HTML", "Next.js", "Vue.js",
  "Angular", "Docker", "AWS", "PostgreSQL", "MongoDB",
  "GraphQL", "REST API", "Git", "Figma", "TailwindCSS",
  "Redux", "Express.js", "Go", "Rust", "Swift",
];

// Status pool for random assignment
const STATUSES: ApplicationStatus[] = ["Pending", "Interview", "Accepted", "Rejected"];

// Generate random skills from pool
function getRandomSkills(): string[] {
  const count = Math.floor(Math.random() * 4) + 2;
  const shuffled = [...SKILLS_POOL].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Generate random past date within last 90 days
function getRandomDate(): string {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 90);
  const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return date.toISOString();
}

// Transform DummyJSON user to Applicant format
function transformUser(user: DummyJSONUser): Applicant {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    phone: user.phone,
    image: user.image,
    college: user.university || "Not Specified",
    skills: getRandomSkills(),
    experience: `${Math.floor(Math.random() * 5) + 1} years`,
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    appliedDate: getRandomDate(),
    resumeUrl: `https://example.com/resumes/${user.firstName.toLowerCase()}-${user.lastName.toLowerCase()}.pdf`,
    notes: "",
    education: user.university ? `B.Tech from ${user.university}` : "Not Specified",
    address: user.address
      ? `${user.address.address}, ${user.address.city}, ${user.address.state}`
      : "Not Specified",
    age: user.age,
  };
}

// Fetch applicants from DummyJSON API
export async function fetchApplicants(limit = 30, skip = 0): Promise<{
  applicants: Applicant[];
  total: number;
}> {
  const response = await api.get<DummyJSONResponse>("/users", {
    params: { limit, skip, select: "id,firstName,lastName,email,phone,image,age,address,university,company" },
  });

  const applicants = response.data.users.map(transformUser);
  return {
    applicants,
    total: response.data.total,
  };
}

// Fetch single applicant
export async function fetchApplicant(id: number): Promise<Applicant> {
  const response = await api.get<DummyJSONUser>(`/users/${id}`);
  return transformUser(response.data);
}

// Search users
export async function searchApplicants(query: string): Promise<Applicant[]> {
  const response = await api.get<DummyJSONResponse>("/users/search", {
    params: { q: query },
  });
  return response.data.users.map(transformUser);
}

export default api;
