import Title from "@/components/common/title";
import Account from "@/components/settings/account";
import Status from "@/components/settings/status";
import BankAccount from "@/components/settings/bank-details";
export default function page() {
  return (
    <article className="space-y-4 p-4">
      <Title>Settings</Title>
      <Account></Account>
      <Status></Status>
      <BankAccount></BankAccount>
    </article>
  );
}
