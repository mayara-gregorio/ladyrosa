import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { SidebarNav } from "./sidebar-nav"

export async function AppSidebar({titleDropdown}: {titleDropdown: React.ReactNode}) {

  return (
    <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
      <SidebarContent>
        <SidebarGroup>
          <SidebarNav/>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}