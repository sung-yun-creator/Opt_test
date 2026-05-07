import OptBreadcrumb from "@/components/OptBreadClum";
import SystemStatsMain from "@/sections/SystemStatsMain";

export default function SystemSelect() {

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadcrumb page="SystemStats"/> 
      </div>
      <div className="flex gap-4 w-full">
        <SystemStatsMain />
      </div>     
    </div>
  );
}