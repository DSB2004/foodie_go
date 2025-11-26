"use client";
import Title from "@/components/common/title";
import Search from "@/components/common/search";
import CreateUser from "@/components/users/create";
import UsersTable from "@/components/users/table";
export default function page() {
  return (
    <>
      <article className="space-y-4 p-4 h-full">
        <Title>Users</Title>
        <div className="flex justify-between">
          <Search></Search>
          <CreateUser></CreateUser>
        </div>
        <UsersTable></UsersTable>
      </article>
    </>
  );
}
