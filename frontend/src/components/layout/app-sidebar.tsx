import React from "react";
import {
  EllipsisVertical,
  LayoutDashboard,
  Image,
  Orbit,
  Satellite,
  MirrorRound,
  BookMarked,
  Star,
  Rocket,
  BadgeAlert
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";


const exploreItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "APOD Archive", icon: Image },
  { label: "Mars Rover", icon: Orbit },
  { label: "ISS Tracker", icon: Satellite },
  { label: "EPIC Earth", icon: MirrorRound },
];

const mySpaceItems = [
  { label: "Observations", icon: BookMarked },
  { label: "Favorites", icon: Star },
  { label: "Launch Watch", icon: Rocket },
  { label: "NEO Alerts", icon: BadgeAlert },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="none" className="w-58 h-screen bg-sidebar-default border-r">
      {/* Header */}
      <SidebarHeader className="m-0 p-0 w-full border-b space-y-0 flex gap-0">
        <h2 className="text-left text-lg pl-3 pt-3 pb-0 mb-5 font-bold m-0">
          NEBULA
        </h2>
        <span className="text-left text-[12px]  m-0 font-medium pl-3 pb-2">
          NASA Explorer and Space Journal
        </span>
        <SidebarSeparator className=" m-0 p-0 w-full" />
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>
        {/* Explore Section */}
        <SidebarGroup>
          <SidebarGroupLabel>EXPLORE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {exploreItems.map(({ label, icon: Icon }) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton>
                    <Icon className="size-4" />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* My Space Section */}
        <SidebarGroup>
          <SidebarGroupLabel>MY SPACE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mySpaceItems.map(({ label, icon: Icon }) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton>
                    <Icon className="size-4" />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className=" m-0 p-0 w-full" />

      {/* Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="w-full m-0">
            <DropdownMenu>
              <DropdownMenuTrigger className="gap-4 w-full">
                <SidebarMenuButton className="flex items-center gap-4 px-2 py-6">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-left">
                  <span>John Rey</span>
                  <span className="text-xs text-muted-foreground">
                    Explorer Tier
                  </span>
                </div>
                <EllipsisVertical className="size-4 ml-auto" />
              </SidebarMenuButton>
              </DropdownMenuTrigger>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
