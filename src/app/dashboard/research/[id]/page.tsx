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
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { FileText, Link as LinkIcon, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
interface Finding {
  id: string;
  finding: string;
  confidence: string;
  source_id?: string;
  created_at?: string;
}

interface Source {
  id: string;
  url: string;
  title?: string;
  published_at?: string;
}

export default function ResearchDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [findings, setFindings] = React.useState<Finding[]>([
    {
      id: "f-1",
      finding: "Streetwear market in the US grew 12% YoY in 2025, driven by Gen Z demand.",
      confidence: "high",
    },
    {
      id: "f-2",
      finding: "Competitors are pricing basic tees between $28-$42; sweet spot is $35.",
      confidence: "medium",
    },
  ]);
  const [sources, setSources] = React.useState<Source[]>([
    { id: "s-1", url: "https://example.com/market-report", title: "US Streetwear Market Report 2025" },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard/research" className="text-sm text-muted-foreground hover:text-primary">
          ← Back to research
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Research Findings</h1>
          <p className="text-muted-foreground">Market research run #{id.slice(-4)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Key Findings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {findings.map((f) => (
                <div key={f.id} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <Play className="h-4 w-4 text-primary shrink-0" />
                  </div>
                  <div>
                    <p className="text-sm">{f.finding}</p>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {f.confidence} confidence
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sources.map((s) => (
                <div key={s.id} className="flex items-start gap-3 border-b pb-3 last:border-b-0 last:pb-0">
                  <LinkIcon className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{s.title || s.url}</p>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      {s.url}
                    </a>
                    {s.published_at && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Published: {s.published_at}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Run Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Status</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Findings</p>
                  <p className="text-xs text-muted-foreground">{findings.length} items</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <LinkIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Sources</p>
                  <p className="text-xs text-muted-foreground">{sources.length} items</p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              asChild
              className="w-full"
              variant="outline"
            >
              <Link href="/dashboard/strategy/new">Build Strategy from Research</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
