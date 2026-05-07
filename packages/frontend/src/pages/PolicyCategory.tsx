import OptBreadClum from "@/components/OptBreadClum";
import PolicyCategoryMain from "@/sections/PolicyCategoryMain";

export default function PolicyCategory() {    

  return (
    <div className="flex flex-col gap-3">
      {/* 1. 브레드크럼 (DB의 NAS_PAGE와 매칭) */}      
      <div className="flex gap-4">
        <OptBreadClum page="PolicyCategory"/> 
      </div>

      {/* 2. 분야별 정책 섹션 */}
      <div className="flex gap-4 w-full">
        <PolicyCategoryMain/>
      </div>     
    </div>
  );
}