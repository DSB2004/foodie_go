import Title from "@/components/common/title";
import Search from "@/components/common/search";
import CreateDish from "@/components/menu/create";
import MenuTable from "@/components/menu/table";
export default function page() {
  return (
    <>
      <article className="space-y-4 p-4 h-full">
        <Title>Menu</Title>
        <div className="flex justify-between">
          <Search></Search>
          <CreateDish></CreateDish>
        </div>
        <MenuTable></MenuTable>
      </article>
    </>
  );
}
