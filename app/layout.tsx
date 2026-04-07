import "./globals.css";
import type { Metadata } from "next";
import { RouteGuard } from "@/components/route-guard";

export const metadata: Metadata = {
  title: "Agile Learning & Coaching",
  description: "Client-side agile coaching MVP"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background">
        <RouteGuard>{children}</RouteGuard>
      </body>
    </html>
  );
}
