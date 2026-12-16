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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { toast } from "sonner";

interface Integration {
  id: string;
  provider: string;
  account_id: string;
  account_name: string;
  status: string;
  created_at: string;
}

const PROVIDERS = [
  { value: "meta", label: "Meta Ads (Facebook/Instagram)" },
  { value: "google_ads", label: "Google Ads" },
  { value: "tiktok", label: "TikTok Ads" },
  { value: "shopify", label: "Shopify" },
  { value: "woocommerce", label: "WooCommerce" },
  { value: "ga4", label: "Google Analytics 4" },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = React.useState<Integration[]>([
    {
      id: "demo-1",
      provider: "meta",
      account_id: "act_123456789",
      account_name: "Demo Ad Account",
      status: "connected",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-2",
      provider: "ga4",
      account_id: "GA4-123",
      account_name: "Demo GA4 Property",
      status: "connected",
      created_at: new Date().toISOString(),
    },
  ]);
  const [loading, setLoading] = React.useState(false);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const body = {
      business_id: "demo-business-1",
      provider: formData.get("provider") as string,
      account_id: formData.get("account_id") as string,
      account_name: formData.get("account_name") as string,
    };

    fetch("/api/integrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((created: Integration) => {
        toast.success(`${created.provider} connected`);
        setIntegrations([created, ...integrations]);
      })
      .catch(() => toast.error("Failed to connect integration"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground">
            Connect advertising, analytics, and ecommerce platforms.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROVIDERS.map((p) => {
          const connected = integrations.some((i) => i.provider === p.value);
          return (
            <Card key={p.value} className={connected ? "border-primary bg-primary/5" : ""}>
              <CardHeader>
                <CardTitle>{p.label}</CardTitle>
                <CardDescription>
                  {connected ? "Connected" : "Not connected"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {connected ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-green-600">
                      ● Connected
                    </span>
                  </div>
                ) : (
                  <Button
                    onClick={() => {
                      const provider = p.value as string;
                      const accountId = window.prompt("Enter account ID:");
                      const accountName = window.prompt("Enter account name:");
                      if (accountId && accountName) {
                        const formData = new FormData();
                        formData.append("provider", provider);
                        formData.append("account_id", accountId);
                        formData.append("account_name", accountName);
                        const body = {
                          business_id: "demo-business-1",
                          provider,
                          account_id: accountId,
                          account_name: accountName,
                        };
                        fetch("/api/integrations", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(body),
                        })
                          .then((r) => r.json())
                          .then((created: Integration) => {
                            toast.success(`${p.label} connected`);
                            setIntegrations([created, ...integrations]);
                          })
                          .catch(() => toast.error("Failed to connect"));
                      }
                    }}
                    className="w-full"
                  >
                    Connect
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="bg-muted p-4 rounded-lg border">
        <h2 className="text-sm font-semibold mb-3">Read-only integrations</h2>
        <p className="text-xs text-muted-foreground">
          All integrations start as read-only. The AI can analyze your advertising
          results without risking your ad budgets. Write access requires explicit
          approval through the approval system.
        </p>
      </div>
    </div>
  );
}
