"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

const isPlaceholder =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder") ||
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("placeholder");

export default function RootPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = React.useState<Session | null>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    if (isPlaceholder) {
      setSession({ user: { id: "local-user", email: "demo@local" } } as Session);
      setReady(true);
      return;
    }
    const supabase = createBrowserSupabaseClient();
    supabase.auth
      .getSession()
      .then(({ data }: { data: { session: Session | null } }) => {
        setSession(data.session);
        setReady(true);
      })
      .catch(() => {
        setSession(null);
        setReady(true);
      });

    const { data: sub } = supabase.auth.onAuthStateChange(
      (_event: string, session: Session | null) => {
        setSession(session);
      }
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    if (session) {
      if (pathname === "/login") router.replace("/dashboard");
      else if (pathname === "/") router.replace("/dashboard");
    } else {
      if (pathname === "/dashboard") router.replace("/login");
      else if (pathname === "/") router.replace("/login");
    }
  }, [session, ready, pathname, router]);

  if (!ready) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return null;
}
