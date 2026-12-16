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
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface FormData {
  title: string;
  positioning: string;
  usp: string;
  brand_voice: string;
  target_audience: string;
  channels: string[];
  budget: string;
  objectives: string;
}

const CHANNELS = ["meta", "tiktok", "google_ads", "email", "sms"];

export default function NewStrategyPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState<FormData>({
    title: "",
    positioning: "",
    usp: "",
    brand_voice: "",
    target_audience: "",
    channels: [],
    budget: "",
    objectives: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const body = {
      business_id: "demo-business-1",
      title: formData.title,
      positioning: formData.positioning,
      customer_segments: [{ name: formData.target_audience }],
      offers: [{ name: formData.usp, type: "usp" }],
      channels: formData.channels,
      budget_recommendation: Number(formData.budget) || 0,
      objectives: [{ name: formData.objectives }],
      status: "draft",
    };

    fetch("/api/strategies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((created: any) => {
        toast.success("Strategy created");
        router.push(`/dashboard/strategy/${created.id}`);
      })
      .catch(() => toast.error("Failed to create strategy"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/dashboard/strategy" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to strategies
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Create Marketing Strategy</CardTitle>
          <CardDescription>
            Define your positioning, audience, channels, and budget.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Strategy Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g. Summer Collection Launch"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="positioning">Positioning Statement</Label>
              <Textarea
                id="positioning"
                name="positioning"
                value={formData.positioning}
                onChange={(e) =>
                  setFormData({ ...formData, positioning: e.target.value })
                }
                placeholder="How your brand is perceived in the market"
                className="h-32"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="usp">Unique Selling Proposition</Label>
              <Input
                id="usp"
                name="usp"
                value={formData.usp}
                onChange={(e) =>
                  setFormData({ ...formData, usp: e.target.value })
                }
                placeholder="What makes you different?"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand_voice">Brand Voice</Label>
              <Input
                id="brand_voice"
                name="brand_voice"
                value={formData.brand_voice}
                onChange={(e) =>
                  setFormData({ ...formData, brand_voice: e.target.value })
                }
                placeholder="e.g. Bold, youthful, confident"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target_audience">Target Audience</Label>
              <Input
                id="target_audience"
                name="target_audience"
                value={formData.target_audience}
                onChange={(e) =>
                  setFormData({ ...formData, target_audience: e.target.value })
                }
                placeholder="e.g. Gen Z urban shoppers, 18-25"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Channels</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {CHANNELS.map((ch) => {
                  const selected = formData.channels.includes(ch);
                  return (
                    <Button
                      key={ch}
                      onClick={() => {
                        setFormData({
                          ...formData,
                          channels: selected
                            ? formData.channels.filter((c) => c !== ch)
                            : [...formData.channels, ch],
                        });
                      }}
                      variant={selected ? "default" : "outline"}
                      className="text-sm justify-start text-left"
                    >
                      {ch}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budget">Recommended Monthly Budget ($)</Label>
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  placeholder="e.g. 5000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="objectives">Primary Objective</Label>
                <Input
                  id="objectives"
                  name="objectives"
                  value={formData.objectives}
                  onChange={(e) =>
                    setFormData({ ...formData, objectives: e.target.value })
                  }
                  placeholder="e.g. Sales, Leads, Traffic"
                />
              </div>
            </div>

            <Separator />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Create Strategy"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
