import React from "react";
import { UserProfile } from "@clerk/nextjs";
import { User } from "lucide-react";

function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <User className="h-6 w-6 sm:h-7 sm:w-7 text-purple-400" />
          <h2 className="font-bold text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Manage your profile
          </h2>
        </div>

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl sm:rounded-2xl border border-gray-700/50 shadow-xl p-4 sm:p-6">
          <UserProfile routing="hash" />
        </div>
      </div>
    </div>
  );
}

export default Page;
