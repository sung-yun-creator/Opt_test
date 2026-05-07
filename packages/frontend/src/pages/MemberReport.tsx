import OptBreadClum from "@/components/OptBreadClum";
import MemberReportMain from "@/sections/MemberReportMain";


export default function MemberReport() {

  return (
    <div className="flex flex-col gap-3">
      <div>
        <OptBreadClum page="MemberReport"/> 
      </div>
      <div>
        <MemberReportMain />
      </div>
    </div>
  );
}