import OptBreadClum from "@/components/OptBreadClum";
import CalculatorResultMain from "@/sections/CalculatorResultMain";

export default function CalculatorResult() {

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadClum page="CalculatorResult" />
      </div>
      <div className="flex gap-4 w-full">
        <CalculatorResultMain/>
     </div>
    </div>
  );
}