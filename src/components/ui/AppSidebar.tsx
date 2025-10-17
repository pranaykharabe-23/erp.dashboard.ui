import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Separator } from "./separator";
import UserMenu from "./UserMenu";
import { PATH } from "@/route/constantPath";
import { useNavigate } from "react-router-dom";

// Menu items.
const items = [
  {
    title: "Home",
    url: PATH.HOME,
    icon: Home,
  },  
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  const navigate = useNavigate();
  function handleClick() {
    navigate(PATH.HOME)
  }
  return (
    <Sidebar>
      <SidebarHeader className="h-16 flex-row items-center ">
        <button onClick={handleClick} className="font-bold text-xl">Organization Name</button>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="">
        <SidebarGroup>
          <SidebarGroupContent className="">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-10 border">
                    <a href={item.url} className="h-full">
                      <item.icon className="" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pb-5">
        <UserMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
