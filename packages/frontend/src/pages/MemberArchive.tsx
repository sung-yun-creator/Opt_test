import OptBreadcrumb from "@/components/OptBreadClum";
import MemberArchiveMain from "@/sections/MemberArchiveMain";

export default function MemberArchive() {
  return (
    <div className="flex flex-col gap-4">
      {/* 브레드크럼 */}
      <OptBreadcrumb page="MemberArchive" />

      <div>
        {/* 업적 리스트 섹션 */}
        <MemberArchiveMain />
      </div>
    </div>
  );
}