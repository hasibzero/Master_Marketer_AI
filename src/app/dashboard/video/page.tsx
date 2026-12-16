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
import Link from "next/link";
import { ArrowLeft, Play, Plus, Video as VideoIcon } from "lucide-react";
import { toast } from "sonner";

interface VideoJob {
  id: string;
  business_id: string;
  kind: string;
  status: string;
  progress: number;
  result_path?: string | null;
  error?: string | null;
  created_at: string;
}

export default function VideoPage() {
  const router = useRouter();
  const [jobs, setJobs] = React.useState<VideoJob[]>([
    {
      id: "demo-video-job-1",
      business_id: "demo-business-1",
      kind: "video",
      status: "ready",
      progress: 100,
      result_path: "https://placehold.co/400x720",
      error: null,
      created_at: new Date().toISOString(),
    },
  ]);

  const handleGenerateVideo = () => {
    fetch("/api/generation-jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        business_id: "demo-business-1",
        kind: "video",
        prompt: "Commercial video ad, summer streetwear collection",
        provider: "kling",
      }),
    })
      .then((r) => r.json())
      .then((created: any) => {
        toast.success("Video generation started");
        setJobs([created, ...jobs]);
      })
      .catch(() => toast.error("Failed to start video generation"));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Video Studio</h1>
          <p className="text-muted-foreground">
            Produce commercial video advertisements with storyboards and drafts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Create Video Ad</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Video Title</Label>
                <Input id="title" placeholder="Summer Collection TVC" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="script">Script / Storyboard</Label>
                <Textarea
                  id="script"
                  rows={6}
                  placeholder="Describe scenes, camera directions, and dialogue..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aspect_ratio">Aspect Ratio</Label>
                <Input id="aspect_ratio" value="9:16" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (seconds)</Label>
                <Input id="duration" type="number" value="15" />
              </div>
              <Separator />
              <Button type="button" onClick={handleGenerateVideo} className="w-full">
                <Play className="h-4 w-4 mr-2" />
                Generate Video
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Video Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            {jobs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No video jobs yet.
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((j) => (
                  <Card key={j.id} className="border-[1px] border-secondary/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <VideoIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Video Ad #{j.id.slice(-4)}</span>
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {j.status}
                      </span>
                    </div>
                    <div className="w-full bg-secondary/20 rounded-full h-2">
                      <div
                        className="h-2 bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${j.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {j.progress}% complete
                    </p>
                    {j.result_path && (
                      <div className="mt-3">
                        <img
                          src={j.result_path}
                          alt="Video preview"
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="bg-muted p-4 rounded-lg border flex items-center gap-3">
        <Plus className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Draft-first workflow</p>
          <p className="text-xs text-muted-foreground">
            Generate low-cost drafts first, then high-quality final after approval.
          </p>
        </div>
      </div>
    </div>
  );
}
