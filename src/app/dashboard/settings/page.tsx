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
import { ArrowLeft, Building2, Users as UsersIcon, Shield, Layout } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [orgName, setOrgName] = React.useState("Demo Organization");
  const [orgSlug, setOrgSlug] = React.useState("demo-org");
  const [orgPlan, setOrgPlan] = React.useState("starter");

  const handleSave = () => {
    fetch("/api/organizations/demo-org-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: orgName, slug: orgSlug, plan: orgPlan }),
    })
      .then(() => toast.success("Organization settings saved"))
      .catch(() => toast.error("Failed to save settings"));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
      </div>

      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Organization</CardTitle>
          <CardDescription>Manage your workspace organization.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="org_name">Organization Name</Label>
            <Input
              id="org_name"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="org_slug">Slug</Label>
            <Input
              id="org_slug"
              value={orgSlug}
              onChange={(e) => setOrgSlug(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="org_plan">Plan</Label>
            <Input
              id="org_plan"
              value={orgPlan}
              onChange={(e) => setOrgPlan(e.target.value)}
            />
          </div>
          <Button onClick={handleSave} className="w-full">Save Organization</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team & Members</CardTitle>
          <CardDescription>Manage workspace members and roles.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 border-[1px] border-secondary/20">
              <CardHeader>
                <CardTitle className="text-sm font-medium">You (Owner)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">demo@local</p>
                <p className="text-xs text-muted-foreground mt-1">Role: Owner</p>
              </CardContent>
            </Card>
            <Card className="p-4 border-[1px] border-secondary/20">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Invite Member</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <UsersIcon className="h-4 w-4 mr-2" />
                  Invite
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Workspace access and data protection.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
              <div>
                <p className="text-sm font-medium">Row Level Security</p>
                <p className="text-xs text-muted-foreground">Multi-tenant data isolation</p>
              </div>
              <BadgeStatus status="active" />
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
              <div>
                <p className="text-sm font-medium">Encrypted Credentials</p>
                <p className="text-xs text-muted-foreground">Integration tokens encrypted at rest</p>
              </div>
              <BadgeStatus status="active" />
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded">
              <div>
                <p className="text-sm font-medium">Audit Logging</p>
                <p className="text-xs text-muted-foreground">All user and system actions logged</p>
              </div>
              <BadgeStatus status="active" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BadgeStatus({ status }: { status: string }) {
  const color = status === "active" ? "text-green-600 bg-green/10" : "text-muted-foreground bg-muted";
  return (
    <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${color}`}>
      {status}
    </span>
  );
}
