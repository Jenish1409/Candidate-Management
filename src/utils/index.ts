import { format, formatDistanceToNow } from "date-fns";
import type { ApplicationStatus } from "@/types";

/**
 * Format a date string into a readable format
 */
export function formatDate(dateString: string): string {
  try {
    return format(new Date(dateString), "MMM dd, yyyy");
  } catch {
    return "Unknown";
  }
}

/**
 * Format date as relative time (e.g., "2 days ago")
 */
export function formatRelativeDate(dateString: string): string {
  try {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  } catch {
    return "Unknown";
  }
}

/**
 * Get status badge color classes
 */
export function getStatusColor(status: ApplicationStatus): string {
  const colors: Record<ApplicationStatus, string> = {
    Pending: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20",
    Interview: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/20",
    Accepted: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    Rejected: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/20",
  };
  return colors[status];
}

/**
 * Get status dot color
 */
export function getStatusDotColor(status: ApplicationStatus): string {
  const colors: Record<ApplicationStatus, string> = {
    Pending: "bg-amber-500",
    Interview: "bg-blue-500",
    Accepted: "bg-emerald-500",
    Rejected: "bg-red-500",
  };
  return colors[status];
}

/**
 * Get initials from a name
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Generate a unique ID
 */
export function generateId(): number {
  return Date.now() + Math.floor(Math.random() * 1000);
}
