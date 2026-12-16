import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  DollarSign,
  Users as UsersIcon,
  Image as ImageIcon,
  Play as PlayIcon,
  Building2 as BuildingIcon,
  Search as SearchIcon,
  LayoutGrid as LayoutGridIcon,
} from "lucide-react";

const statCards = [
  {
    title: "Total Businesses",
    value: "2",
    change: "+12% vs last month",
    icon: UsersIcon,
  },
  {
    title: "Active Campaigns",
    value: "4",
    change: "+3 new campaigns",
    icon: DollarSign,
  },
  {
    title: "Creatives Generated",
    value: "18",
    change: "7 this week",
    icon: ImageIcon,
  },
  {
    title: "Video Ads",
    value: "3",
    change: "1 rendering",
    icon: PlayIcon,
  },
];

const quickActions = [
  { href: "/dashboard/businesses", label: "Manage Businesses", icon: BuildingIcon },
  { href: "/dashboard/research", label: "Start Market Research", icon: SearchIcon },
  { href: "/dashboard/strategy", label: "Build Strategy", icon: LayoutGridIcon },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground">
            Monitor your businesses, campaigns, and creative performance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">New Campaign</Button>
          <Button>Create Business</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">{card.change}</p>
              </CardContent>
              <CardFooter className="pt-4">
                <div className="flex items-center gap-2 text-xs">
                  <TrendingUp className="h-3 w-3 text-green-500 shrink-0" />
                  <span className="font-medium text-green-500">{card.change}</span>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
            <CardDescription>Your most recent campaign plans.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">
                    Summer Collection Launch
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Meta • Sales objective
                  </p>
                </div>
                <span className="text-xs bg-secondary/50 rounded-full px-2 py-0.5 text-secondary-foreground">
                  Draft
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">Winter Clearance</p>
                  <p className="text-xs text-muted-foreground">
                    Google Ads • Traffic
                  </p>
                </div>
                <span className="text-xs bg-secondary/50 rounded-full px-2 py-0.5 text-secondary-foreground">
                  Proposed
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
