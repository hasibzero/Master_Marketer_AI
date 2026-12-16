"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Play, Check, X, Image as ImageIcon, Play as PlayIcon } from "lucide-react";
import { toast } from "sonner";

interface CampaignPlan {
  id: string;
  strategy_id: string;
  business_id: string;
  name: string;
  platform: string;
  objective: string;
  audience: Record<string, any>;
  budget_daily?: number;
  creative: any[];
  destination: string;
  kpis: Record<string, any>;
  status: string;
  created_at: string;
}

export default function CampaignDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = (params as any).id as string;

  const campaign: CampaignPlan = {
    id,
    strategy_id: "demo-strategy-1",
    business_id: "demo-business-1",
    name: "Summer Collection Launch - Meta",
    platform: "meta",
    objective: "sales",
    audience: {
      primary: "Potential customers",
      secondary: "Website visitors",
    },
    budget_daily: 100,
    creative: [
      { type: "image", count: 3, status: "ready" },
      { type: "video", count: 2, status: "ready" },
    ],
    destination: "/collection/summer",
    kpis: {
      primary: "Cost per purchase",
      secondary: ["CTR", "CPC", "conversion_rate", "ROAS"],
    },
    status: "draft",
    created_at: new Date().toISOString(),
  };

  const handleSubmitForApproval = () => {
    fetch("/api/approval-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        business_id: "demo-business-1",
        action_type: "publish_campaign",
        description: `Publish ${campaign.name} to ${campaign.platform} Ads`,
        account_affected: `${campaign.platform} Ad Account`,
        expected_spend: (campaign.budget_daily || 0) * 30,
        reversible: true,
        audit_data: {
          platform: campaign.platform,
          campaign_name: campaign.name,
          objective: campaign.objective,
          daily_budget: campaign.budget_daily,
          creative_count: campaign.creative.length,
        },
      }),
    })
      .then(() => {
        toast.success("Campaign submitted for approval");
        router.push("/dashboard/approvals");
      })
      .catch(() => toast.error("Failed to submit for approval"));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard/campaigns" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to campaigns
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{campaign.name}</h1>
          <Badge variant="outline">{campaign.status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Platform</p>
                <p className="text-muted-foreground">{campaign.platform}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Objective</p>
                <p className="text-muted-foreground">{campaign.objective}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Daily Budget</p>
                <p className="text-muted-foreground">${campaign.budget_daily}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Destination</p>
                <p className="text-muted-foreground">{campaign.destination}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
                <span className="text-sm">Primary</span>
                <span className="text-sm font-medium">{campaign.audience.primary}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
                <span className="text-sm">Secondary</span>
                <span className="text-sm font-medium">{campaign.audience.secondary}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>KPIs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
                <span className="text-sm">Primary KPI</span>
                <span className="text-sm font-medium">{campaign.kpis.primary}</span>
              </div>
              {(campaign.kpis.secondary as string[]).map((kpi, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded">
                  <span className="text-sm">{kpi}</span>
                  <span className="text-sm text-muted-foreground">Secondary</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Creative Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {campaign.creative.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded">
                  <div className="flex items-center gap-2">
                    {c.type === "image" ? (
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <PlayIcon className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="text-sm">{c.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{c.count} variations</span>
                    <Badge variant="outline">{c.status}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Publish Campaign</CardTitle>
              <CardDescription>
                Submitting for approval is required before any external action.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-md bg-red-50 p-4 text-sm text-red-900">
                <p className="font-medium">⚠️ Human approval required</p>
                <p className="text-xs mt-1">
                  This will publish your campaign to live advertising accounts and
                  may spend your budget. Review carefully before approving.
                </p>
              </div>
              <Button
                onClick={handleSubmitForApproval}
                className="w-full"
              >
                <Play className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
            </CardContent>
            <CardFooter>
              <Button
                asChild
                variant="outline"
                className="w-full"
              >
                <Link href="/dashboard/approvals">View pending approvals</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
