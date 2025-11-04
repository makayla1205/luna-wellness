import { 
    Sidebar, 
    SidebarHeader, 
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarContent, 
} from "@/components/ui/sidebar";
import { Newspaper, ArrowLeftToLine, LayoutDashboardIcon} from "lucide-react"
import Link from "next/link";

const items = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: LayoutDashboardIcon,
  },
  {
    title: "Blog Posts",
    url: "/admin/blog",
    icon: Newspaper,
  },
]

export default function SideBar() {
    return (
        <Sidebar collapsible="none" className="bg-resada-green h-full border-t p-5">
            <SidebarHeader>Admin Panel</SidebarHeader>
            <SidebarContent>
            <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                        <Link href={item.url}>
                        <item.icon />
                        <p >{item.title}</p>
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                  <Link href="/">
                    <SidebarMenuButton>
                      <ArrowLeftToLine/>
                      Back to Main Site
                      </SidebarMenuButton>
                  </Link>
                </SidebarMenu>
            </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
        </Sidebar>
    )
}