import OptBreadClum from "@/components/OptBreadClum";
import MemberAlertMain from "@/sections/MemberAlertMain";

export default function MemberAlert() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadClum page="MemberAlert" />
      </div>
      <div className="flex gap-4 w-full">
        <MemberAlertMain />
      </div>
    </div>
  );
}