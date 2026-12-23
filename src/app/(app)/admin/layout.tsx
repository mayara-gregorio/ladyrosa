import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { HeaderAdmin } from "@/components/header/header-admin";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="[--header-height:5rem]">
      <SidebarProvider className="flex flex-col" style={{ "--sidebar-width": "12rem" } as React.CSSProperties}>
        <HeaderAdmin />
        <SidebarTrigger/>
        <div className="flex flex-1">
          <AppSidebar
            titleDropdown="teste"
          />
          <SidebarInset>
            <main className="p-4">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}