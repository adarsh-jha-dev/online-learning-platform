import { PricingTable } from "@clerk/nextjs";
import React from "react";

function Billing() {
  return (
    <div className="bg-gray-700 h-screen">
      <h2 className=" font-bold text-3xl text-gray-100 mb-5">Select Plan</h2>
      <PricingTable />
    </div>
  );
}

export default Billing;
