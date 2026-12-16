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
import { ArrowLeft, Upload, FileText } from "lucide-react";
import { toast } from "sonner";

export default function ImportsPage() {
  const [loading, setLoading] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("business_id", "demo-business-1");

    fetch("/api/imports/csv", {
      method: "POST",
      body: formData,
    })
      .then((r) => r.json())
      .then((result: any) => {
        toast.success(`Imported ${result.rows_imported} rows`);
        setFile(null);
      })
      .catch(() => toast.error("Import failed"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/dashboard/analytics" className="text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to analytics
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Import Campaign Reports</CardTitle>
          <CardDescription>
            Upload CSV or Excel reports to bring historical data into AdPilot.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleImport} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file">CSV / Excel File</Label>
              <Input
                id="file"
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => {
                  if (e.target.files?.[0]) setFile(e.target.files[0]);
                }}
                className="block w-full text-sm text-muted-foreground"
              />
              {file && (
                <p className="text-xs text-muted-foreground">
                  {file.name} ({Math.round(file.size / 1024)} KB)
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Expected columns: date, platform, campaign_id, impressions,
                clicks, spend, conversions, revenue
              </p>
            </div>
            <Separator />
            <Button type="submit" className="w-full" disabled={loading || !file}>
              {loading ? "Importing..." : "Import File"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supported Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Meta Ads", icon: "M" },
              { name: "Google Ads", icon: "G" },
              { name: "TikTok Ads", icon: "T" },
              { name: "GA4", icon: "A" },
              { name: "Shopify", icon: "S" },
              { name: "WooCommerce", icon: "W" },
            ].map((p) => (
              <Card key={p.name} className="border-[1px] border-secondary/20 p-4 text-center">
                <CardContent className="py-2">
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">Read-only sync</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
