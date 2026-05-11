"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description: string;
  trend?: { value: number; isPositive: boolean };
  gradient: string;
  iconColor: string;
  index: number;
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  gradient,
  iconColor,
  index,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group p-0">
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {title}
            </span>
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
                gradient
              )}
            >
              <Icon className={cn("h-4.5 w-4.5", iconColor)} />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        {/* Decorative gradient line at bottom */}
        <div className={cn("h-0.5 w-full", gradient)} />
      </Card>
    </motion.div>
  );
}
