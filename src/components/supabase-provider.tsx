"use client";

import * as React from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

const SupabaseContext = React.createContext<
  ReturnType<typeof createBrowserSupabaseClient> | null
>(null);

export function SupabaseProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [supabase] = React.useState(() => createBrowserSupabaseClient());

  return (
    <SupabaseContext.Provider value={supabase}>{children}</SupabaseContext.Provider>
  );
}

export function useSupabase() {
  const context = React.useContext(SupabaseContext);
  if (!context) {
    throw new Error("useSupabase must be used within a SupabaseProvider");
  }
  return context;
}
