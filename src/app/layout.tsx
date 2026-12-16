import type { Metadata } from "next";
import "./globals.css";
import { SupabaseProvider } from "@/components/supabase-provider";

export const metadata: Metadata = {
  title: "AdPilot AI",
  description: "AI-powered marketing strategy and creative production platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SupabaseProvider>{children}</SupabaseProvider>
      </body>
    </html>
  );
}
