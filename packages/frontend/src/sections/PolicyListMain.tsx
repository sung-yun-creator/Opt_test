import { useState } from "react";
import { Search, Filter, MapPin, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const mockPolicies = [
  {
    id: 1,
    category: "취업지원",
    title: "청년내일채움공제",
    desc: "중소기업 취업 청년의 장기 근속과 자산 형성을 위해 2년간 1,200만원을 지원합니다.",
    tag: "중앙정부",
    benefit: "최대 1,200만원"
  },
  {
    id: 2,
    category: "주거지원",
    title: "청년월세 특별지원",
    desc: "소득 기준을 충족하는 무주택 청년에게 월 최대 20만원의 월세를 12개월간 지원합니다.",
    tag: "중앙정부",
    benefit: "연 240만원"
  },
  {
    id: 3,
    category: "순천특화",
    title: "순천형 청년 이사비 지원",
    desc: "순천시로 전입하는 청년들에게 실비 기준 최대 50만원의 이사 비용을 지원해 드립니다.",
    tag: "순천시 전용",
    benefit: "최대 50만원"
  },
  {
    id: 4,
    category: "순천특화",
    title: "순천 청년 익사이팅 카드",
    desc: "순천 내 문화 시설, 체육 시설 이용 시 포인트를 적립하고 현금처럼 사용 가능합니다.",
    tag: "순천시 전용",
    benefit: "연 20만원"
  },
  {
    id: 5,
    category: "금융지원",
    title: "청년도약계좌",
    desc: "5년간 매월 일정 금액을 적립하면 정부 기여금을 더해 목돈을 마련할 수 있습니다.",
    tag: "중앙정부",
    benefit: "정부 기여금"
  }
];

export default function PolicyListMain() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8 py-2">
      {/* 🔍 검색 및 필터 헤더 */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-2/3">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-100 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            placeholder="찾으시는 정책 이름이나 키워드를 입력하세요..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 font-bold text-slate-600 transition-all">
          <Filter className="w-4 h-4" /> 상세 필터
        </button>
      </div>

      {/* 📊 정책 리스트 통계 (해커톤 엣지) */}
      <div className="flex items-center gap-4 px-2">
        <div className="text-sm font-medium text-slate-500">
          검색 결과 <span className="text-blue-600 font-bold">{mockPolicies.length}</span>건
        </div>
        <div className="h-1 w-1 bg-slate-300 rounded-full" />
        <div className="text-sm font-medium text-slate-500 italic">
          최근 업데이트: 2026.05.07
        </div>
      </div>

      {/* 📜 정책 카드 리스트 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockPolicies.map((policy, idx) => (
          <motion.div 
            key={policy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-8 bg-white rounded-[2rem] border border-slate-50 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer overflow-hidden"
          >
            {/* 배경 장식 아이콘 (순천 특화일 때만 노출) */}
            {policy.category === "순천특화" && (
              <MapPin className="absolute -top-4 -right-4 w-24 h-24 text-blue-50 opacity-50 group-hover:text-blue-100 transition-colors" />
            )}

            <div className="relative z-10 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider ${
                    policy.category === "순천특화" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                  }`}>
                    {policy.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400"># {policy.tag}</span>
                </div>
                {policy.category === "순천특화" && <Star className="w-4 h-4 text-amber-400 fill-amber-400" />}
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                  {policy.title}
                </h3>
                <p className="text-sm text-slate-500 mt-2 font-medium leading-relaxed line-clamp-2">
                  {policy.desc}
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Benefit</span>
                  <span className="text-base font-black text-slate-900">{policy.benefit}</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}