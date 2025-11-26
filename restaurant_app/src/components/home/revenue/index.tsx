import React from "react";
import { RevenueChart } from "./chart";
import { RevenueStats } from "./stats";
export default function Revenue() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <RevenueStats></RevenueStats>
      <RevenueChart></RevenueChart>
    </div>
  );
}
