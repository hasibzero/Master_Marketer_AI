"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Users as UsersIcon,
  ChartNoAxesCombined,
} from "lucide-react";
import Link from "next/link";

interface Metric {
  id: string;
  platform: string;
  date: string;
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
  revenue: number;
}

const mockMetrics: Metric[] = [
  { id: "1", platform: "meta", date: "2026-12-01", impressions: 50000, clicks: 1250, spend: 450, conversions: 25, revenue: 1250 },
  { id: "2", platform: "meta", date: "2026-12-02", impressions: 55000, clicks: 1400, spend: 520, conversions: 30, revenue: 1500 },
  { id: "3", platform: "google_ads", date: "2026-12-01", impressions: 30000, clicks: 900, spend: 380, conversions: 18, revenue: 900 },
  { id: "4", platform: "google_ads", date: "2026-12-02", impressions: 32000, clicks: 1050, spend: 410, conversions: 22, revenue: 1100 },
];

const totalSpend = mockMetrics.reduce((sum, m) => sum + m.spend, 0);
const totalRevenue = mockMetrics.reduce((sum, m) => sum + m.revenue, 0);
const totalClicks = mockMetrics.reduce((sum, m) => sum + m.clicks, 0);
const totalImpressions = mockMetrics.reduce((sum, m) => sum + m.impressions, 0);
const totalConversions = mockMetrics.reduce((sum, m) => sum + m.conversions, 0);
const roas = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(2) : "0.00";
const cpa = totalConversions > 0 ? (totalSpend / totalConversions).toFixed(2) : "0.00";
const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : "0.00";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Understand advertising results and campaign performance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/dashboard/imports" className="text-sm text-muted-foreground hover:text-primary">
            Import CSV
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
            <CardIcon icon={DollarSign} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpend.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all platforms</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <CardIcon icon={TrendingUp} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROAS</CardTitle>
            <CardIcon icon={Activity} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roas}x</div>
            <p className="text-xs text-muted-foreground">Return on ad spend</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CPA</CardTitle>
            <CardIcon icon={UsersIcon} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cpa}</div>
            <p className="text-xs text-muted-foreground">Cost per acquisition</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Key metrics across all campaigns.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CTR</span>
                <span className="font-medium">{ctr}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Impressions</span>
                <span className="font-medium">{totalImpressions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Clicks</span>
                <span className="font-medium">{totalClicks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Conversions</span>
                <span className="font-medium">{totalConversions}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Breakdown</CardTitle>
            <CardDescription>Spend and revenue by platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["meta", "google_ads", "tiktok"].map((platform) => {
                const platformMetrics = mockMetrics.filter((m) => m.platform === platform);
                const spend = platformMetrics.reduce((s, m) => s + m.spend, 0);
                const revenue = platformMetrics.reduce((s, m) => s + m.revenue, 0);
                return (
                  <div key={platform} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{platform}</p>
                      <p className="text-xs text-muted-foreground">
                        {platformMetrics.length} campaigns
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">${spend.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">spend</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Metric Data</CardTitle>
          <CardDescription>Latest advertising metrics from connected sources.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-muted-foreground">
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Platform</th>
                  <th className="pb-3">Impressions</th>
                  <th className="pb-3">Clicks</th>
                  <th className="pb-3">Spend</th>
                  <th className="pb-3">Conversions</th>
                  <th className="pb-3">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {mockMetrics.map((m) => (
                  <tr key={m.id} className="border-b border-border">
                    <td className="py-3">{m.date}</td>
                    <td className="py-3">
                      <Badge variant="outline" className="text-xs">{m.platform}</Badge>
                    </td>
                    <td className="py-3">{m.impressions.toLocaleString()}</td>
                    <td className="py-3">{m.clicks.toLocaleString()}</td>
                    <td className="py-3">${m.spend}</td>
                    <td className="py-3">{m.conversions}</td>
                    <td className="py-3">${m.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CardIcon({ icon }: { icon: any }) {
  const Comp = icon;
  return <Comp className="h-4 w-4 text-muted-foreground" />;
}
