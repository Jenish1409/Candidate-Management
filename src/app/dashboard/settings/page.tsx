"use client";

import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Moon, Sun, Monitor, User, Bell, Shield, Palette } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout";
import { useAuthStore } from "@/store";
import { getInitials } from "@/utils";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { user } = useAuthStore();

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your account and preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="h-4.5 w-4.5 text-indigo-500" />
                <h2 className="font-semibold">Profile</h2>
              </div>
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 ring-2 ring-border/50">
                  <AvatarImage src={user?.avatar} alt={user?.name || "User"} />
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-lg font-bold">
                    {user ? getInitials(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{user?.name || "User"}</h3>
                  <p className="text-sm text-muted-foreground">
                    {user?.email}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {user?.role}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Palette className="h-4.5 w-4.5 text-indigo-500" />
                <h2 className="font-semibold">Appearance</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Choose how the dashboard looks to you
              </p>
              <div className="grid grid-cols-3 gap-3">
                {themeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-200",
                      theme === option.value
                        ? "border-indigo-500 bg-indigo-500/5"
                        : "border-border/50 hover:border-border hover:bg-muted/50"
                    )}
                  >
                    <option.icon
                      className={cn(
                        "h-5 w-5",
                        theme === option.value
                          ? "text-indigo-500"
                          : "text-muted-foreground"
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium",
                        theme === option.value
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-muted-foreground"
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="h-4.5 w-4.5 text-indigo-500" />
                <h2 className="font-semibold">Notifications</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Email Notifications</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Receive email alerts for new applicants
                    </p>
                  </div>
                  <Switch id="email-notifications" defaultChecked />
                </div>
                <Separator className="bg-border/50" />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Status Updates</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Get notified when applicant status changes
                    </p>
                  </div>
                  <Switch id="status-notifications" defaultChecked />
                </div>
                <Separator className="bg-border/50" />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Weekly Reports</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Receive weekly recruitment pipeline reports
                    </p>
                  </div>
                  <Switch id="weekly-reports" />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-4.5 w-4.5 text-indigo-500" />
                <h2 className="font-semibold">Security</h2>
              </div>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl border-border/50"
                  disabled
                >
                  Change Password
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl border-border/50"
                  disabled
                >
                  Two-Factor Authentication
                </Button>
                <p className="text-xs text-muted-foreground">
                  Security features are disabled in demo mode
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
