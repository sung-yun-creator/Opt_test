import { Save, Plus } from "lucide-react";

export default function SystemInsertMain() {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-[2rem] p-10 shadow-lg border border-gray-100">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-2xl font-black">신규 정책 등록 📑</h3>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">
          <Save className="w-4 h-4 text-white" /> 저장하기
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600">정책 명칭</label>
            <input className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 ring-blue-500" placeholder="예: 청년 월세 지원" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600">지원 카테고리</label>
            <select className="w-full p-4 bg-gray-50 rounded-xl outline-none">
              <option>주거/금융</option>
              <option>취업/창업</option>
            </select>
          </div>
        </div>
        {/* 추가 입력 필드들... */}
      </div>
    </div>
  );
}