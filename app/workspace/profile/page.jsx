import React from "react";
import { UserProfile } from "@clerk/nextjs";
function Page() {
  return (
    <div>
      <h2 className='font-bold text-gray-100 text-3xl mb-7'>Manage your profile</h2>
      <UserProfile routing="hash"/>
    </div>
  );
}

export default Page;
