import OptBreadClum from "@/components/OptBreadClum";
import CalculatorInputMain from "@/sections/CalculatorInputMain";


export default function CalculatorInput() {

  return (
    <div className="flex flex-col gap-3">
    {/* 브레드크럼 영역: DB의 NAS_PAGE와 매칭될 이름을 page 프롭으로 전달 */}
      <div>
        <OptBreadClum page="CalculatorInput"/> 
      </div>
    {/* 실제 입력 폼 섹션 */}
      <div>
       <CalculatorInputMain/>
      </div>
    </div>
  );
} 