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
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import Link from "next/link";
import { Image, Play, Plus, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface Concept {
  id: string;
  creative_brief_id: string;
  business_id: string;
  title: string;
  description: string;
  copy: string;
  image_prompt: string;
  video_prompt: string;
  status: string;
  created_at: string;
}

interface Asset {
  id: string;
  creative_concept_id: string | null;
  business_id: string;
  kind: string;
  storage_path: string;
  mime_type: string;
  width?: number;
  height?: number;
  duration_seconds?: number | null;
  prompt: string;
  provider: string;
  job_id: string;
  status: string;
  created_at: string;
}

export default function CreativePage() {
  const router = useRouter();
  const [tab, setTab] = React.useState("concepts");
  const [concepts, setConcepts] = React.useState<Concept[]>([
    {
      id: "demo-concept-1",
      creative_brief_id: "demo-brief-1",
      business_id: "demo-business-1",
      title: "Urban Heat",
      description: "Bold streetwear visual with city backdrop",
      copy: "Summer 2025. Own the streets.",
      image_prompt: "Contemporary streetwear model, urban city background, bold graphics",
      video_prompt: "Fast-paced streetwear showcase, urban setting",
      status: "selected",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-concept-2",
      creative_brief_id: "demo-brief-1",
      business_id: "demo-business-1",
      title: "Minimal Drop",
      description: "Clean minimal aesthetic with product focus",
      copy: "Less is more. Summer essentials.",
      image_prompt: "Minimal studio shot, streetwear t-shirt, clean background",
      video_prompt: "Slow motion product reveal, minimal studio",
      status: "draft",
      created_at: new Date().toISOString(),
    },
  ]);
  const [assets, setAssets] = React.useState<Asset[]>([
    {
      id: "demo-asset-1",
      creative_concept_id: "demo-concept-1",
      business_id: "demo-business-1",
      kind: "image",
      storage_path: "https://placehold.co/400x400",
      mime_type: "image/png",
      width: 1080,
      height: 1080,
      duration_seconds: null,
      prompt: "Contemporary streetwear model, urban city background",
      provider: "openai",
      job_id: "job-1",
      status: "ready",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-asset-2",
      creative_concept_id: "demo-concept-1",
      business_id: "demo-business-1",
      kind: "video",
      storage_path: "https://placehold.co/400x400",
      mime_type: "video/mp4",
      width: 1080,
      height: 1920,
      duration_seconds: 15,
      prompt: "Fast-paced streetwear showcase, urban setting",
      provider: "kling",
      job_id: "job-2",
      status: "ready",
      created_at: new Date().toISOString(),
    },
  ]);

  const handleGenerateConcept = () => {
    fetch("/api/creative-concepts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        creative_brief_id: "demo-brief-1",
        business_id: "demo-business-1",
        title: "New Concept",
        description: "",
        copy: "",
        image_prompt: "",
        video_prompt: "",
        status: "draft",
      }),
    })
      .then((r) => r.json())
      .then((created: Concept) => {
        toast.success("Concept created");
        setConcepts([created, ...concepts]);
      })
      .catch(() => toast.error("Failed to create concept"));
  };

  const handleGenerateImage = () => {
    fetch("/api/generation-jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        business_id: "demo-business-1",
        kind: "image",
        prompt: "Streetwear ad image, summer collection",
        provider: "openai",
      }),
    })
      .then(() => toast.success("Image generation started"))
      .catch(() => toast.error("Failed to start generation"));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Creative Studio</h1>
          <p className="text-muted-foreground">
            Generate and edit image and video advertisements.
          </p>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="concepts">Concepts</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
        </TabsList>

        <TabsContent value="concepts" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Creative Concepts</h2>
            <Button
              onClick={handleGenerateConcept}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              New Concept
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {concepts.map((c) => (
              <Card key={c.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <CardTitle>{c.title}</CardTitle>
                  <CardDescription>{c.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {c.copy}
                  </p>
                  <div className="flex gap-2">
                    <Badge status={c.status} />
                    <span className="text-xs text-muted-foreground">
                      {c.id.slice(-4)}
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <a href={`/dashboard/creative/concepts/${c.id}`}>Open concept</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assets" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Generated Assets</h2>
            <Button
              onClick={handleGenerateImage}
              className="flex items-center gap-2"
            >
              <ImageIcon className="h-4 w-4" />
              Generate Image
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {assets.map((a) => (
              <Card key={a.id} className="relative">
                <div className="aspect-video bg-muted overflow-hidden rounded-lg">
                  <img
                    src={a.storage_path}
                    alt={a.prompt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  {a.kind === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                  )}
                  <Badge status={a.status} className="absolute top-2 left-2" />
                </div>
                <CardContent className="pt-3">
                  <p className="text-xs text-muted-foreground truncate">
                    {a.prompt}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{a.kind}</span>
                    <span className="text-xs text-muted-foreground">{a.provider}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Badge({ status, className }: { status: string; className?: string }) {
  const variants: Record<string, string> = {
    draft: "bg-secondary/50 text-secondary-foreground",
    selected: "bg-primary/10 text-primary",
    generating: "bg-blue/10 text-blue-700 animate-pulse",
    ready: "bg-green/10 text-green-700",
    failed: "bg-destructive/10 text-destructive",
  };
  return (
    <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${
      variants[status] || variants.draft
    } ${className || ""}`}>
      {status}
    </span>
  );
}
