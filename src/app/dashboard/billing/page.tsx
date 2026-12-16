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
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft, CreditCard, DollarSign, Activity, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function BillingPage() {
  const [credits, setCredits] = React.useState(1000);
  const [plan, setPlan] = React.useState("starter");

  const PLANS = [
    { name: "Free", price: "$0", credits: 100, features: ["Basic research", "Limited creatives"] },
    { name: "Starter", price: "$29/mo", credits: 1000, features: ["Full research", "Image generation", "CSV import"] },
    { name: "Professional", price: "$99/mo", credits: 5000, features: ["Video generation", "All integrations", "Priority support"] },
    { name: "Enterprise", price: "Custom", credits: -1, features: ["Unlimited", "Custom playbooks", "Dedicated support"] },
  ];

  const handleAddCredits = () => {
    const amount = window.prompt("How many credits to add?");
    if (amount) {
      setCredits(credits + parseInt(amount));
      toast.success(`Added ${amount} credits`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard/settings" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to settings
        </Link>
      </div>

      <h1 className="text-2xl font-bold tracking-tight">Billing & Usage</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.charAt(0).toUpperCase() + plan.slice(1)}</div>
            <p className="text-xs text-muted-foreground mt-2">AdPilot AI subscription</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Credits Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{credits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-2">AI and media generation credits</p>
            <Button variant="outline" onClick={handleAddCredits} className="w-full mt-4">
              <DollarSign className="h-4 w-4 mr-2" />
              Add Credits
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Usage This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">340</div>
            <p className="text-xs text-muted-foreground mt-2">credits consumed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subscription Plans</CardTitle>
          <CardDescription>Choose a plan that fits your marketing needs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS.map((p) => (
              <Card key={p.name} className={`p-6 border ${plan === p.name.toLowerCase() ? "border-primary bg-primary/5" : "border-border"}`}>
                <CardTitle className="text-sm font-medium">{p.name}</CardTitle>
                <div className="text-2xl font-bold mt-2">{p.price}</div>
                <p className="text-xs text-muted-foreground mt-2">{p.credits === -1 ? "Unlimited" : p.credits + " credits"}</p>
                <ul className="space-y-2 mt-4 text-xs text-muted-foreground">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-1">
                      <span className="text-green-600">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  key={p.name}
                  onClick={() => setPlan(p.name.toLowerCase())}
                  variant={plan === p.name.toLowerCase() ? "default" : "outline"}
                  className="w-full mt-4"
                >
                  {plan === p.name.toLowerCase() ? "Current" : "Select"}
                </Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usage Ledger</CardTitle>
          <CardDescription>Recent AI and media generation consumption.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { provider: "OpenAI", model: "gpt-4o", cost: 0.04, credits: 4, time: "2 min ago" },
              { provider: "Kling", model: "kling-1.5", cost: 0.50, credits: 50, time: "1 hour ago" },
              { provider: "OpenAI", model: "gpt-4o", cost: 0.02, credits: 2, time: "3 hours ago" },
            ].map((u, i) => (
              <div key={i} className="flex items-center justify-between p-2 border-b border-border last:border-b-0">
                <div className="flex items-center gap-2">
                  <Activity className="h-3 w-3 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-sm">{u.provider} · {u.model}</p>
                    <p className="text-xs text-muted-foreground">{u.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">${u.cost.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">{u.credits} credits</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Usage
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
