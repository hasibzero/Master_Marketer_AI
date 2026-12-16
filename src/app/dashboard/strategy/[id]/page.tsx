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
import { ArrowLeft, Play, TrendingUp, DollarSign, Users, Target } from "lucide-react";
import { toast } from "sonner";

export default function StrategyDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = (params as any).id as string;

  const strategy = {
    id,
    business_id: "demo-business-1",
    version: 1,
    title: "Summer Collection Launch Strategy",
    positioning: "Affordable contemporary streetwear for Gen Z urban shoppers",
    usp: "High-quality urban fashion at accessible prices",
    brand_voice: "Bold, youthful, confident",
    visual_style: "Minimalist with bold typography",
    customer_segments: [
      { name: "Gen Z urban shoppers", age: "18-25", interests: ["streetwear", "sneakers", "music"] },
      { name: "Young professionals", age: "25-35", interests: ["fashion", "lifestyle"] },
    ],
    offers: [
      { name: "20% off first order", type: "discount" },
      { name: "Free shipping over $75", type: "shipping" },
    ],
    channels: ["meta", "tiktok", "google_ads"],
    budget_recommendation: 5000,
    objectives: [{ name: "Sales", kpi: "Cost per purchase", target: 25 }],
    status: "draft",
    created_at: new Date().toISOString(),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard/strategy" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to strategies
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{strategy.title}</h1>
          <p className="text-muted-foreground">
            v{strategy.version} · <Badge variant="outline">{strategy.status}</Badge>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Positioning & USP</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Positioning</p>
                <p className="text-muted-foreground">{strategy.positioning}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Unique Selling Proposition</p>
                <p className="text-muted-foreground">{strategy.usp}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Brand Voice</p>
                <p className="text-muted-foreground">{strategy.brand_voice}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Visual Style</p>
                <p className="text-muted-foreground">{strategy.visual_style}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer Segments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {strategy.customer_segments.map((seg: any, i: number) => (
                  <Card key={i} className="border-[1px] border-secondary/20 p-4">
                    <CardTitle className="text-sm font-medium">{seg.name}</CardTitle>
                    <CardContent className="py-2">
                      <p className="text-xs text-muted-foreground">
                        Age: {seg.age} · Interests: {seg.interests.join(", ")}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${strategy.budget_recommendation?.toLocaleString()}/mo
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Recommended monthly ad spend
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Channels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {strategy.channels.map((ch: string) => (
                <div key={ch} className="flex items-center justify-between p-2 bg-secondary/50 rounded">
                  <span className="text-sm">{ch}</span>
                  <Badge variant="outline">Active</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Objectives</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {strategy.objectives.map((obj: any, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <Target className="h-4 w-4 shrink-0 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{obj.name}</p>
                    <p className="text-xs text-muted-foreground">KPI: {obj.kpi}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <CardFooter className="pt-6">
            <Button
              onClick={() => {
                toast.success("Strategy approved");
              }}
              className="w-full"
            >
              <Play className="h-4 w-4 mr-2" />
              Approve Strategy
            </Button>
          </CardFooter>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Offers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {strategy.offers.map((offer: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="text-sm font-medium">{offer.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    {offer.type}
                  </p>
                </div>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
