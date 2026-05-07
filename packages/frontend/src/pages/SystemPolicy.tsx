import WdogBreadClum from "@/components/OptBreadClum";
import SystemPolicyMain from "@/sections/SystemPolicyMain";

export default function SystemPolicy() {

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <WdogBreadClum page="SystemPolicy"/> 
      </div>
      <div className="flex gap-4 w-full">
        <SystemPolicyMain />
      </div>     
    </div>
  );
}