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
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Play } from "lucide-react";
import { toast } from "sonner";

interface CampaignPlan {
  id: string;
  strategy_id: string;
  business_id: string;
  name: string;
  platform: string;
  objective: string;
  budget_daily?: number;
  status?: string;
  created_at?: string;
}

export default function CampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = React.useState<CampaignPlan[]>([
    {
      id: "demo-campaign-1",
      strategy_id: "demo-strategy-1",
      business_id: "demo-business-1",
      name: "Summer Collection Launch - Meta",
      platform: "meta",
      objective: "sales",
      budget_daily: 100,
      status: "draft",
    },
    {
      id: "demo-campaign-2",
      strategy_id: "demo-strategy-1",
      business_id: "demo-business-1",
      name: "Summer Collection Launch - TikTok",
      platform: "tiktok",
      objective: "traffic",
      budget_daily: 75,
      status: "proposed",
    },
  ]);
  const [loading, setLoading] = React.useState(false);

  const handleCreate = () => {
    setLoading(true);
    fetch("/api/campaign-plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        strategy_id: "demo-strategy-1",
        business_id: "demo-business-1",
        name: "New Campaign",
        platform: "meta",
        objective: "sales",
        status: "draft",
      }),
    })
      .then((r) => r.json())
      .then((created: CampaignPlan) => {
        setCampaigns([...campaigns, created]);
        toast.success("Campaign plan created");
      })
      .catch(() => toast.error("Failed to create campaign"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to dashboard
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Campaign Planner</h1>
          <p className="text-muted-foreground">
            Convert your strategy into campaign drafts across platforms.
          </p>
        </div>
        <Button onClick={handleCreate} disabled={loading}>
          {loading ? "Creating..." : "New Campaign Plan"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campaigns.map((c) => (
          <Card key={c.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>{c.name}</CardTitle>
              <CardDescription>
                {c.platform} · {c.objective}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Budget/day</span>
                  <span>${c.budget_daily?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge status={c.status} />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                asChild
                variant="outline"
                className="w-full"
              >
                <Link href={`/dashboard/campaigns/${c.id}`}>View plan</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="bg-muted p-4 rounded-lg border flex items-center gap-3">
        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Campaign drafts need approval</p>
          <p className="text-xs text-muted-foreground">
            All campaign plans require explicit approval before publishing.
          </p>
        </div>
      </div>
    </div>
  );
}

function Badge({ status }: { status?: string }) {
  const variants: Record<string, string> = {
    draft: "bg-secondary/50 text-secondary-foreground",
    proposed: "bg-primary/10 text-primary",
    approved: "bg-green/10 text-green-700",
    published: "bg-blue/10 text-blue-700",
    archived: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${
      variants[status || ""] || variants.draft
    }`}>
      {status || "draft"}
    </span>
  );
}
