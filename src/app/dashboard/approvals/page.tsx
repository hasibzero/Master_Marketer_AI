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
import { ArrowLeft, Check, X, Clock, DollarSign } from "lucide-react";
import { toast } from "sonner";

interface ApprovalRequest {
  id: string;
  business_id: string;
  user_id?: string;
  action_type: string;
  description: string;
  account_affected?: string;
  expected_spend?: number;
  reversible: boolean;
  status: string;
  decided_at?: string | null;
  decided_by?: string | null;
  audit_data: Record<string, any>;
  created_at: string;
}

const MOCK_APPROVALS: ApprovalRequest[] = [
  {
    id: "demo-approval-1",
    business_id: "demo-business-1",
    action_type: "publish_campaign",
    description: "Publish Summer Collection Launch to Meta Ads",
    account_affected: "Demo Ad Account (act_123456789)",
    expected_spend: 5000,
    reversible: true,
    status: "pending",
    audit_data: {
      platform: "meta",
      campaign_name: "Summer Collection Launch",
      objective: "sales",
      daily_budget: 100,
    },
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-approval-2",
    business_id: "demo-business-1",
    action_type: "update_budget",
    description: "Increase Winter Clearance budget from $100 to $200/day",
    account_affected: "Demo Ad Account (act_123456789)",
    expected_spend: 200,
    reversible: true,
    status: "approved",
    decided_at: new Date().toISOString(),
    decided_by: "demo-user",
    audit_data: {
      platform: "meta",
      campaign_name: "Winter Clearance",
      change: "budget_increase",
    },
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

export default function ApprovalsPage() {
  const [approvals, setApprovals] = React.useState<ApprovalRequest[]>(MOCK_APPROVALS);

  const handleDecide = (id: string, decision: "approved" | "rejected") => {
    setApprovals((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: decision,
              decided_at: new Date().toISOString(),
              decided_by: "demo-user",
            }
          : a
      )
    );
    toast.success(`Request ${decision}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Approvals</h1>
          <p className="text-muted-foreground">
            Review and approve AI-proposed actions before execution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {approvals.map((a) => (
          <Card key={a.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>{a.action_type.replace(/_/g, " ")}</CardTitle>
              <CardDescription>{a.status}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{a.description}</p>
              {a.account_affected && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4 shrink-0" />
                  <span>{a.account_affected}</span>
                </div>
              )}
              {a.expected_spend !== undefined && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-medium">${a.expected_spend}</span>
                  <span>expected spend</span>
                </div>
              )}
              <Separator />
              <div className="flex gap-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Reversible
                </p>
                <span className="text-xs">{a.reversible ? "Yes" : "No"}</span>
              </div>
            </CardContent>
            {a.status === "pending" ? (
              <CardFooter>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleDecide(a.id, "approved")}
                    className="flex-1"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => handleDecide(a.id, "rejected")}
                    className="flex-1"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </CardFooter>
            ) : (
              <CardFooter>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {a.status === "approved" ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-destructive" />
                  )}
                  <span>{a.status}</span>
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>{new Date(a.decided_at || a.created_at).toLocaleDateString()}</span>
                </div>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>

      <div className="bg-muted p-4 rounded-lg border flex items-center gap-3">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Human-in-the-loop approval</p>
          <p className="text-xs text-muted-foreground">
            No external action is taken without your explicit approval.
          </p>
        </div>
      </div>
    </div>
  );
}
