import Stats from "@/components/home/stats";
import Action from "@/components/home/actions";
import Revenue from "@/components/home/revenue";
import Title from "@/components/common/title";
export default function page() {
  return (
    <>
      <article className="space-y-4 p-4">
        <Title>Home</Title>

        <Action></Action>
        <Stats></Stats>
        <Revenue></Revenue>
      </article>
    </>
  );
}
