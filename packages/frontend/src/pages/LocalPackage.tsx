import OptBreadClum from "@/components/OptBreadClum";
import LocalPackageMain from "@/sections/LocalPackageMain";

export default function LocalPackage() {

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadClum page="LocalPackage"/> 
      </div>
      <div className="flex gap-4">
        <LocalPackageMain />
      </div>


    </div>
  );
}