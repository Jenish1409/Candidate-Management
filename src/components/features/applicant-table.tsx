"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "./status-badge";
import { getInitials, formatDate } from "@/utils";
import type { Applicant } from "@/types";

interface ApplicantTableProps {
  applicants: Applicant[];
  onRowClick: (applicant: Applicant) => void;
}

export function ApplicantTable({ applicants, onRowClick }: ApplicantTableProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead className="w-[280px] text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Applicant
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              College
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Skills
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Status
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">
              Applied
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants.map((applicant, index) => (
            <motion.tr
              key={applicant.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              onClick={() => onRowClick(applicant)}
              className="group cursor-pointer border-border/50 hover:bg-muted/50 transition-colors"
            >
              <TableCell className="py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9 ring-1 ring-border/50 group-hover:ring-indigo-500/30 transition-all">
                    <AvatarImage
                      src={applicant.image}
                      alt={applicant.fullName}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs">
                      {getInitials(applicant.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {applicant.fullName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {applicant.email}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                {applicant.college}
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {applicant.skills.slice(0, 2).map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md bg-muted/80 px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                  {applicant.skills.length > 2 && (
                    <span className="inline-flex items-center rounded-md bg-muted/80 px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      +{applicant.skills.length - 2}
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge status={applicant.status} />
              </TableCell>
              <TableCell className="text-right text-sm text-muted-foreground">
                {formatDate(applicant.appliedDate)}
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
