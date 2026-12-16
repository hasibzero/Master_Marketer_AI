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
import { Play, ArrowRight, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface Strategy {
  id: string;
  business_id: string;
  version: number;
  title: string;
  positioning?: string;
  channels?: string[];
  budget_recommendation?: number;
  status?: string;
  created_at?: string;
}

export default function StrategyPage() {
  const router = useRouter();
  const [strategies, setStrategies] = React.useState<Strategy[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/strategies?business_id=demo-business-1")
      .then((r) => r.json())
      .then((data: Strategy[]) => {
        setStrategies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleGenerate = () => {
    fetch("/api/strategies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        business_id: "demo-business-1",
        title: "New Marketing Strategy",
        positioning: "",
        status: "draft",
      }),
    })
      .then((r) => r.json())
      .then((created: Strategy) => {
        toast.success("Strategy generated");
        setStrategies([created, ...strategies]);
        router.push(`/dashboard/strategy/${created.id}`);
      })
      .catch(() => toast.error("Failed to generate strategy"));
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
          <h1 className="text-2xl font-bold tracking-tight">Marketing Strategy</h1>
          <p className="text-muted-foreground">
            Build positioning, audience, channels, and budget recommendations.
          </p>
        </div>
        <Button onClick={handleGenerate} className="flex items-center gap-2">
          <Play className="h-4 w-4" />
          Generate Strategy
        </Button>
      </div>

      {strategies.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No strategies yet.</p>
            <Button onClick={handleGenerate} className="mt-4">
              Create your first strategy
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strategies.map((s) => (
            <Card key={s.id} className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardHeader>
                <CardTitle>{s.title || "Untitled Strategy"}</CardTitle>
                <CardDescription>
                  v{s.version} · {s.status || "draft"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {s.positioning || "No positioning set"}
                </p>
                <div className="mt-3 flex gap-2">
                  {(s.channels || []).map((ch) => (
                    <span key={ch} className="text-xs bg-secondary/50 rounded px-2 py-0.5 text-secondary-foreground">
                      {ch}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="w-full"
                >
                  <Link href={`/dashboard/strategy/${s.id}`}>
                    <span className="flex items-center justify-between">
                      <span>View strategy</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <div className="bg-muted p-4 rounded-lg border">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-4 w-4 text-green-500" />
          <div>
            <p className="text-sm font-medium">Ready to launch?</p>
            <p className="text-xs text-muted-foreground">
              Generate a strategy from your market research to start planning campaigns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
