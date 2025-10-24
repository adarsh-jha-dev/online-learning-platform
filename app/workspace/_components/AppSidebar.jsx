"use client";
import React from "react";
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
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Book,
  Compass,
  LayoutDashboard,
  PencilRulerIcon,
  UserCircle2Icon,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AddNewCourseDialog from "./AddNewCourseDialog";

const sidebarOptions = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/workspace",
  },
  {
    title: "My Learning",
    icon: Book,
    path: "/workspace/my-learning",
  },
  {
    title: "Explore Courses",
    icon: Compass,
    path: "/workspace/explore",
  },
  {
    title: "Billing",
    icon: WalletCards,
    path: "/workspace/billing",
  },
  {
    title: "Profile",
    icon: UserCircle2Icon,
    path: "/workspace/profile",
  },
];

const AppSidebar = () => {
  const path = usePathname();

  return (
    <Sidebar className="h-screen border-r border-gray-700/50">
      <SidebarHeader className="p-5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <Link href={"/"}>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600">
            LearnAI
          </h1>
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-gradient-to-b from-gray-900 to-gray-800 px-3 py-4">
        <SidebarGroup>
          <AddNewCourseDialog>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-[1.02] cursor-pointer">
              Create New Course
            </Button>
          </AddNewCourseDialog>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {sidebarOptions.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton
                    asChild
                    className="p-0 hover:bg-transparent"
                  >
                    <Link
                      href={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-all duration-200 ${
                        path.endsWith(item.path)
                          ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 border hover:text-white border-purple-500/30 shadow-lg shadow-purple-500/10"
                          : "text-gray-400 hover:bg-purple-600/10 hover:text-white hover:shadow-md hover:shadow-purple-500/20  hover:border hover:border-purple-500/20"
                      }`}
                    >
                      <item.icon
                        className={`h-5 w-5 ${
                          path.endsWith(item.path) ? "text-purple-300" : ""
                        }`}
                      />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-gradient-to-t from-gray-900 to-gray-800 p-4" />
    </Sidebar>
  );
};

export default AppSidebar;
