import { motion } from "framer-motion";
import { Bookmark, Trash2, Calendar } from "lucide-react";

const savedPolicies = [
  { id: 1, name: "청년내일저축계좌", dDay: "D-7", date: "05.15 마감" },
  { id: 2, name: "순천시 청년 이사비 지원", dDay: "D-14", date: "05.22 마감" }
];

export default function MemberArchiveMain() {
  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center gap-2">
        <Bookmark className="w-6 h-6 text-blue-600 fill-blue-600" />
        <h3 className="text-2xl font-black text-slate-900">내가 찜한 정책 📌</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedPolicies.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between gap-6">
            <div className="flex justify-between items-start">
              <span className="bg-red-50 text-red-600 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{p.dDay}</span>
              <button className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black text-slate-900">{p.name}</h4>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <Calendar className="w-3 h-3" /> {p.date}
              </div>
            </div>
            <button className="w-full py-3 border border-slate-100 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">공고 확인</button>
          </div>
        ))}
      </div>
    </div>
  );
}