import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "./components/layout/app-sidebar"

import './App.css'

function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header container to keep the trigger aligned left */}
        <header className="flex h-12 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
        </header>
        
        {/* Your actual page content goes here */}
        <main className="flex-1 p-4">
          {/* Dashboard / Mars Rover / etc. content */}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App