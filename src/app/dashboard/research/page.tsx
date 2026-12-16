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
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import Link from "next/link";
import { Search, Play } from "lucide-react";
import { toast } from "sonner";

interface ResearchRun {
  id: string;
  business_id: string;
  market?: string;
  industry?: string;
  country?: string;
  status?: string;
  created_at?: string;
}

export default function ResearchPage() {
  const router = useRouter();
  const [researchRuns, setResearchRuns] = React.useState<ResearchRun[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState("runs");

  React.useEffect(() => {
    fetch("/api/research?business_id=demo-business-1")
      .then((r) => r.json())
      .then((data: ResearchRun[]) => {
        setResearchRuns(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleStartResearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const body = {
      business_id: formData.get("business_id") as string,
      market: formData.get("market") as string,
      industry: formData.get("industry") as string,
      country: formData.get("country") as string,
    };

    fetch("/api/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((created: any) => {
        toast.success("Research started");
        setResearchRuns([created, ...researchRuns]);
        router.push(`/dashboard/research/${created.id}`);
      })
      .catch(() => toast.error("Failed to start research"));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Market Research</h1>
          <p className="text-muted-foreground">
            Research markets, competitors, and customer opportunities.
          </p>
        </div>
        <Button onClick={() => setTab("new")} className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          New Research
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="runs">Research Runs</TabsTrigger>
          <TabsTrigger value="new">Start Research</TabsTrigger>
        </TabsList>

        <TabsContent value="runs" className="space-y-4">
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : researchRuns.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                No research runs yet. Start your first market research.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {researchRuns.map((run) => (
                <Card key={run.id} className="cursor-pointer hover:shadow-md transition-shadow group">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle>{run.market || run.industry || "Market Research"}</CardTitle>
                    <Badge status={run.status} />
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      {run.country || "—"} · {run.industry || "—"}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Play className="h-3 w-3" />
                      <span>View findings</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="new" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Start Market Research</CardTitle>
              <CardDescription>
                Define the market you want to research.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleStartResearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="business_id">Business</Label>
                    <Input id="business_id" name="business_id" value="demo-business-1" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="market">Market</Label>
                    <Input id="market" name="market" placeholder="e.g. United States" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Input id="industry" name="industry" placeholder="e.g. Fashion" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" name="country" value="US" required />
                  </div>
                </div>
                <Button type="submit" className="w-full flex items-center justify-center gap-2">
                  <Play className="h-4 w-4" />
                  Start Research
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Badge({ status }: { status?: string }) {
  const variants: Record<string, string> = {
    queued: "bg-secondary/50 text-secondary-foreground",
    researching: "bg-primary/10 text-primary",
    ready: "bg-green/10 text-green-700",
    failed: "bg-destructive/10 text-destructive",
  };
  return (
    <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${
      variants[status || ""] || variants.queued
    }`}>
      {status || "queued"}
    </span>
  );
}
