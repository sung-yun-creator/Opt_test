import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Home, Landmark, GraduationCap, Heart, ArrowRight, Sparkles } from "lucide-react";

const categories = [
  { id: "JOB", name: "취업/창업", icon: <Briefcase className="w-5 h-5" />, color: "bg-blue-600", light: "bg-blue-50" },
  { id: "HOUSE", name: "주거/금융", icon: <Home className="w-5 h-5" />, color: "bg-emerald-600", light: "bg-emerald-50" },
  { id: "LIFE", name: "생활/복지", icon: <Heart className="w-5 h-5" />, color: "bg-rose-600", light: "bg-rose-50" },
  { id: "EDU", name: "교육/역량", icon: <GraduationCap className="w-5 h-5" />, color: "bg-purple-600", light: "bg-purple-50" },
];

// 💡 카테고리별 실제 느낌 나는 Mock Data
const policyData: Record<string, any[]> = {
  JOB: [
    { title: "청년 창업 초기 자금 지원", benefit: "최대 2,000만원", desc: "순천시 내 기술 기반 창업을 꿈꾸는 청년들에게 사업화 자금을 지원합니다.", tag: "순천특화" },
    { title: "중소기업 취업 청년 소득세 감면", benefit: "90% 감면", desc: "중소기업에 취업한 청년들의 소득세를 5년간 최대 150만원까지 감면해드립니다.", tag: "중앙정부" },
  ],
  HOUSE: [
    { title: "순천형 청년 주거 안심 패키지", benefit: "월세 20만원", desc: "순천시에 거주하는 무주택 청년들에게 월세를 1년간 지원하는 특화 사업입니다.", tag: "순천특화" },
    { title: "버팀목 전세자금 대출", benefit: "금리 1.8%~", desc: "저소득 청년들을 위한 저금리 전세자금 대출 지원 정책입니다.", tag: "중앙정부" },
  ],
  LIFE: [
    { title: "청년 문화예술 패스", benefit: "연 15만원", desc: "사회초년생들의 문화 생활을 위해 공연, 전시 관람비를 지원합니다.", tag: "중앙정부" },
    { title: "청년 마음 건강 지원 사업", benefit: "10회기 무료", desc: "심리적 어려움을 겪는 청년들에게 전문 심리상담 서비스를 제공합니다.", tag: "순천특화" },
  ],
  EDU: [
    { title: "K-Digital Training", benefit: "훈련비 100%", desc: "실무 역량 강화를 위한 디지털 분야 교육비를 전액 지원합니다.", tag: "중앙정부" },
    { title: "순천 지식 커뮤니티 지원", benefit: "팀당 100만원", desc: "청년들이 자발적으로 구성한 학습 모임 및 역량 강화 활동비를 지원합니다.", tag: "순천특화" },
  ]
};

export default function PolicyCategoryMain() {
  const [selectedCategory, setSelectedCategory] = useState("JOB");

  const activeCategory = categories.find(c => c.id === selectedCategory);
  const currentPolicies = policyData[selectedCategory] || [];

  return (
    <div className="space-y-10 py-2">
      {/* 1. 카테고리 탭 (모던한 버튼 스타일) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-[2rem] transition-all border-2 group ${
              selectedCategory === cat.id
                ? `${cat.color} text-white shadow-xl shadow-gray-200 border-transparent`
                : "bg-white text-slate-500 border-slate-50 hover:border-slate-200"
            }`}
          >
            <div className={`p-3 rounded-2xl transition-colors ${
              selectedCategory === cat.id ? "bg-white/20" : "bg-slate-50 group-hover:bg-slate-100"
            }`}>
              {cat.icon}
            </div>
            <span className="font-black text-sm">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* 2. 헤더 & 필터 정보 */}
      <div className="flex items-end justify-between px-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-black text-slate-900">
              {activeCategory?.name} 정책
            </h3>
            <Sparkles className={`w-5 h-5 ${activeCategory?.color.replace('bg-', 'text-')}`} />
          </div>
          <p className="text-sm text-slate-400 font-medium">분야별로 엄선된 맞춤형 혜택입니다.</p>
        </div>
        <div className="text-sm font-bold text-slate-400 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
           총 <span className="text-slate-900">{currentPolicies.length}</span>건 검색됨
        </div>
      </div>

      {/* 3. 리스트 영역 (애니메이션 적용) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="wait">
          {currentPolicies.map((policy, idx) => (
            <motion.div
              key={`${selectedCategory}-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className="group bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-xl hover:border-slate-100 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full text-white ${activeCategory?.color}`}>
                    {policy.tag}
                  </span>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Max Benefit</div>
                    <div className="text-lg font-black text-slate-900">{policy.benefit}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                    {policy.title}
                  </h4>
                  <p className="text-sm text-slate-500 mt-3 font-medium leading-relaxed">
                    {policy.desc}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400"># {activeCategory?.name}</span>
                <div className="flex items-center gap-1 text-blue-600 text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>자세히 보기</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}