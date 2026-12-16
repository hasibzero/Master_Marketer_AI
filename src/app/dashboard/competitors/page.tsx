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
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { toast } from "sonner";

interface Competitor {
  id: string;
  business_id: string;
  name: string;
  website?: string;
  positioning?: string;
  price_position?: string;
  created_at?: string;
}

export default function CompetitorsPage() {
  const router = useRouter();
  const [competitors, setCompetitors] = React.useState<Competitor[]>([
    {
      id: "c-1",
      business_id: "demo-business-1",
      name: "Urban Rivals",
      website: "https://urbanrivals.example.com",
      positioning: "Premium streetwear",
      price_position: "high",
    },
  ]);
  const [loading, setLoading] = React.useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const body = {
      business_id: formData.get("business_id") as string,
      name: formData.get("name") as string,
      website: formData.get("website") as string,
      positioning: formData.get("positioning") as string,
      price_position: formData.get("price_position") as string,
    };

    fetch("/api/competitors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((created: Competitor) => {
        setCompetitors([...competitors, created]);
        toast.success("Competitor added");
        (e.currentTarget as HTMLFormElement).reset();
      })
      .catch(() => toast.error("Failed to add competitor"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to dashboard
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Competitors</h1>
          <p className="text-muted-foreground">
            Track competitors and their advertising strategies.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {competitors.map((c) => (
          <Card key={c.id}>
            <CardHeader>
              <CardTitle>{c.name}</CardTitle>
              <CardDescription>{c.positioning || "No positioning set"}</CardDescription>
            </CardHeader>
            <CardContent>
              {c.website && (
                <p className="text-sm text-muted-foreground mb-2">
                  <a
                    href={c.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {c.website}
                  </a>
                </p>
              )}
              {c.price_position && (
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Price position: {c.price_position}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Competitor</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Competitor Name</Label>
                <Input id="name" name="name" placeholder="e.g. Urban Rivals" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" name="website" placeholder="https://example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="positioning">Positioning</Label>
              <Input
                id="positioning"
                name="positioning"
                placeholder="e.g. Premium streetwear"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price_position">Price Position</Label>
              <Input
                id="price_position"
                name="price_position"
                placeholder="e.g. high / medium / low"
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Adding..." : "Add Competitor"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
