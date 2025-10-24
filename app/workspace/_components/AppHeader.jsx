import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";
import React from "react";

const AppHeader = ({ hideSidebar = false }) => {
  return (
    <div className="p-4 flex justify-between items-center shadow-sm bg-gray-800">
      {!hideSidebar && (
        <SidebarTrigger className={"text-white cursor-pointer"} />
      )}
      <UserButton />
    </div>
  );
};

export default AppHeader;
