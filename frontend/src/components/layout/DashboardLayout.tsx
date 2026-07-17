import { SidebarProvider, SidebarInset} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Topbar } from "@/components/layout/TopBar";


export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <AppSidebar /> 
      <SidebarInset>
        <Topbar />
      </SidebarInset>
    </SidebarProvider>
  )
}