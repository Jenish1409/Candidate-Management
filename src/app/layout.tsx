import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "HireDesk – Candidate Management Dashboard",
  description:
    "A modern, professional candidate management dashboard for recruiters. Track applicants, manage interviews, and streamline your hiring workflow.",
  keywords: [
    "candidate management",
    "recruiter dashboard",
    "hiring",
    "applicant tracking",
    "HR",
  ],
  authors: [{ name: "HireDesk" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              classNames: {
                toast:
                  "bg-card border-border/50 text-foreground shadow-xl",
                description: "text-muted-foreground",
              },
            }}
            richColors
            closeButton
          />
        </Providers>
      </body>
    </html>
  );
}
