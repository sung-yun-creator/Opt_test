import OptBreadClum from "@/components/OptBreadClum";
import LocalGuideMain from "@/sections/LocalGuideMain";

export default function LocalGuide() {
  return (
        
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadClum page="LocalGuide"/> 
      </div>
      <div className="flex gap-4 border p-1 rounded-lg bg-condition border-primary">
        <LocalGuideMain />
      </div>        
    </div>
  );
}