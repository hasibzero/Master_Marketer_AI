"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  SidebarProvider,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Building2,
  Search,
  Flag,
  LayoutGrid,
  Image,
  Play,
  BarChart3,
  MessageCircle,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Businesses", href: "/dashboard/businesses", icon: Building2 },
  { name: "Market Research", href: "/dashboard/research", icon: Search },
  { name: "Competitors", href: "/dashboard/competitors", icon: Flag },
  { name: "Marketing Strategy", href: "/dashboard/strategy", icon: LayoutGrid },
  { name: "Campaign Planner", href: "/dashboard/campaigns", icon: ShoppingCart },
  { name: "Creative Studio", href: "/dashboard/creative", icon: Image },
  { name: "Video Studio", href: "/dashboard/video", icon: Play },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "AI Agency", href: "/dashboard/agency", icon: MessageCircle },
  { name: "Integrations", href: "/dashboard/integrations", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function WorkspaceLayout() {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar className="h-full">
        <SidebarTrigger />
        <SidebarContent className="h-full flex flex-col">
          <SidebarHeader className="px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                A
              </div>
              <span className="font-semibold tracking-tight">AdPilot</span>
            </div>
          </SidebarHeader>
          <SidebarGroup className="flex-1 overflow-y-auto">
            <SidebarMenu>
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.name} className="mb-2">
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.href} className="w-full">
                        <div className="flex items-center gap-3 px-3 py-1.5 rounded-md">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="text-sm font-medium truncate">
                            {item.name}
                          </span>
                        </div>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarFooter className="px-4 py-3">
            <div className="flex items-center gap-3 px-2">
              <Users className="h-4 w-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">Workspace</p>
              </div>
            </div>
          </SidebarFooter>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full bg-background">
      <WorkspaceLayout />
      <main className="flex-1 overflow-y-auto p-6 bg-background">{children}</main>
    </div>
  );
}
