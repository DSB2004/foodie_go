"use client";
import Search from "@/components/common/search";
import Create from "@/components/organisation/create";
import Table from "@/components/organisation/table";
import Title from "@/components/common/title";
export default function page() {
  return (
    <>
      <Title>
        <h2 className="font-semibold text-lg">Restaurants</h2>
      </Title>

      <article className="p-3 flex justify-between items-center">
        <Search></Search>
        <Create></Create>
      </article>

      <article className="p-3">
        <Table></Table>
      </article>
    </>
  );
}
