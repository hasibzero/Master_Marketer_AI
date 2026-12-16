"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface Business {
  id: string;
  name: string;
  industry?: string;
  country?: string;
  language?: string;
  currency?: string;
  website?: string;
  description?: string;
  logo_url?: string | null;
  created_at?: string;
}

export default function BusinessesPage() {
  const router = useRouter();
  const [businesses, setBusinesses] = React.useState<Business[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/businesses")
      .then((r) => r.json())
      .then((data: Business[]) => {
        setBusinesses(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleCreate = (name: string) => {
    fetch("/api/businesses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, industry: "", country: "", currency: "USD" }),
    })
      .then((r) => r.json())
      .then((created: Business) => {
        setBusinesses([...businesses, created]);
        router.push(`/dashboard/businesses/${created.id}`);
        toast.success("Business created");
      })
      .catch(() => toast.error("Failed to create business"));
  };

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Businesses</h1>
          <p className="text-muted-foreground">
            Manage your business profiles and brand settings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => router.push("/dashboard/businesses/new")}>
            <Plus className="h-4 w-4 mr-2" />
            New Business
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {businesses.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-muted-foreground">No businesses yet.</p>
              <Button
                onClick={() => router.push("/dashboard/businesses/new")}
                className="mt-4"
              >
                Create your first business
              </Button>
            </CardContent>
          </Card>
        ) : (
          businesses.map((b) => (
            <Card key={b.id} className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardHeader>
                <CardTitle className="text-lg">{b.name}</CardTitle>
                <CardDescription>
                  {b.industry || "No industry set"} · {b.country || "—"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {b.description || "No description"}
                </p>
                {b.website && (
                  <p className="text-xs text-primary truncate mt-2">
                    {b.website}
                  </p>
                )}
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="w-full"
                >
                  <a href={`/dashboard/businesses/${b.id}`}>Open business</a>
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>

      <div className="bg-muted p-4 rounded-lg border">
        <h2 className="text-sm font-semibold mb-3">Quick Create</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            handleCreate(formData.get("name") as string);
          }}
          className="flex flex-col sm:flex-row gap-2 items-end"
        >
          <Input
            name="name"
            placeholder="Business name"
            className="flex-1"
            required
          />
          <Button type="submit">Create</Button>
        </form>
      </div>
    </div>
  );
}
