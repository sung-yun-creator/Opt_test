import OptBreadClum from "@/components/OptBreadClum";
import PolicyListMain from "@/sections/PolicyListMain";

export default function PolicyList() {
  return (
    <div className="flex flex-col gap-4 w-full">
      {/* 1. 경로 표시 (껍데기) */}
      <div className="py-2">
        <OptBreadClum  page="PolicyList" />
      </div>
      {/* 2. 실제 본문 (알맹이) */}
      <main className="w-full">
        <PolicyListMain />
      </main>
    </div>
  );
}