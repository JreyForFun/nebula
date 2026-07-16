import { useState } from "react";
import {
  ChevronDown,
  EllipsisVertical,
  Home,
  Settings,
  Users,
  LayoutDashboard,
  Image,
  Orbit,
  Satellite,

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const mainItems = [
  { label: "Dashboard", icon: <Home className="size-4" /> },
  { label: "Users", icon: <Users className="size-4" /> },
];

const settingsItems = [
  { label: "Profile", href: "#profile" },
  { label: "Account", href: "#account" },
  { label: "Security", href: "#security" },
];

export function AppSidebar() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);

  return (
    <Sidebar className="w-52">
      <SidebarHeader className="m-0 p-0 w-full border-b space-y-0 flex gap-0">
        <h2 className="text-left text-lg pl-3 pt-3 pb-0 mb-5 font-bold m-0">
          NEBULA
        </h2>
        <span className="text-left text-xs m-0 font-medium pl-3 pb-2">
          NASA Explorer and Space Journal
        </span>
        <SidebarSeparator className=" m-0 p-0 w-full" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>EXPLORE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <LayoutDashboard className="size-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Image className="size-1" />
                  <span>APOD Archive</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>Mars Rover</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>ISS Tracker</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>EPIC Earth</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>MY SPACE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>USER 1</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>User 2</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>User 3</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>User 4</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator className=" m-0 p-0 w-full" />
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="w-full gap-3 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-default text-sidebar-primary-foreground">
                <Users className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold text-sidebar-foreground">
                  Username
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  Administrator
                </span>
              </div>
              <EllipsisVertical className="ml-auto size-4 shrink-0 text-muted-foreground/70" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
