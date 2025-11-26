"use client";
import Title from "@/components/common/title";
import Search from "@/components/common/search";
import OrderTable from "@/components/orders/table";
export default function page() {
  return (
    <>
      <article className="space-y-4 p-4 h-full">
        <Title>Order</Title>
        <div className="flex justify-between">
          <Search showSearchBar={false}></Search>
        </div>
        <OrderTable></OrderTable>
      </article>
    </>
  );
}
