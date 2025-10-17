import HomepageHeader from "@/components/HomepageHeader";
import { AppSidebar } from "@/components/ui/AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function HomePage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />

        <div className="flex-1 flex flex-col">
          <div className="sticky top-0 z-20 shrink-0 border-b bg-white">
            <HomepageHeader />
          </div>
          {/* Horizontal Header */}

          {/* Dashboard Content */}
          <main className="flex-1 overflow-auto p-6 bg-gray-100">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
