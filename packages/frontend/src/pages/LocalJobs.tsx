import OptBreadClum from "@/components/OptBreadClum";
import LocalJobsMain from "@/sections/LocalJobsMain";

export default function LocalJobs() {  
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4">
        <OptBreadClum page="LocalJobs"/> 
      </div>
      <LocalJobsMain />
    </div>
  );
}

