"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import Link from "next/link";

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

export default function BusinessDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [business, setBusiness] = React.useState<Business | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState("overview");

  React.useEffect(() => {
    fetch(`/api/businesses/${id}`)
      .then((r) => r.json())
      .then((data: Business) => {
        setBusiness(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const [formData, setFormData] = React.useState<{
  positioning?: string;
  usp?: string;
  brand_voice?: string;
  visual_style?: string;
  values?: string[];
}>({});

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(`/api/businesses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(() => {
        setBusiness({ ...business, ...formData } as Business);
        setTab("overview");
      });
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
          <Link href="/dashboard/businesses" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to businesses
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{business?.name || "Loading..."}</h1>
          <p className="text-muted-foreground">
            {business?.industry || "No industry"} · {business?.country || "—"}
          </p>
        </div>
        <Button onClick={() => setTab("settings")}>Edit</Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="brand">Brand Profile</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                <CardDescription>0 active</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Research Runs</CardTitle>
                <CardDescription>0 completed</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Campaigns</CardTitle>
                <CardDescription>0 drafts</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Creatives</CardTitle>
                <CardDescription>0 generated</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {business?.description || "No description available."}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="brand" className="space-y-6">
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="positioning">Positioning</Label>
              <Input
                id="positioning"
                value={formData.positioning || ""}
                onChange={(e) => setFormData({ ...formData, positioning: e.target.value })}
                placeholder="e.g. Affordable contemporary streetwear"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="usp">Unique Selling Proposition</Label>
              <Input
                id="usp"
                value={formData.usp || ""}
                onChange={(e) => setFormData({ ...formData, usp: e.target.value })}
                placeholder="What makes you different?"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand_voice">Brand Voice</Label>
              <Input
                id="brand_voice"
                value={formData.brand_voice || ""}
                onChange={(e) => setFormData({ ...formData, brand_voice: e.target.value })}
                placeholder="e.g. Bold, youthful, confident"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visual_style">Visual Style</Label>
              <Input
                id="visual_style"
                value={formData.visual_style || ""}
                onChange={(e) => setFormData({ ...formData, visual_style: e.target.value })}
                placeholder="e.g. Minimalist with bold typography"
              />
            </div>
            <Button type="submit" className="w-full">Save Brand Profile</Button>
          </form>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Products & Services</h2>
            <Button variant="outline" size="sm">Add Product</Button>
          </div>
          <div className="rounded-md border p-4 text-center text-muted-foreground">
            No products yet. Add your first product to get AI-generated ad copy and creatives.
          </div>
        </TabsContent>

        <TabsContent value="competitors" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Competitors</h2>
            <Button variant="outline" size="sm">Add Competitor</Button>
          </div>
          <div className="rounded-md border p-4 text-center text-muted-foreground">
            No competitors tracked yet.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
