import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { Sparkles, TrendingUp, Plus, Calendar, DollarSign, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts";

export default function CalculatorResultMain() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 1. 입력 데이터 연동 (Input 페이지에서 넘어온 데이터 활용)
  const userInput = location.state || { age: "25-29", region: "순천", status: "취준", income: 3000 };

  // 2. 가짜 계산 로직 (입력값에 따라 수치가 변함)
  const basePolicyA = userInput.income < 4000 ? 360 : 240; // 소득 기준 차등
  const basePolicyB = userInput.region === "순천" ? 400 : 300; // 순천 지역 우대 (순천이면 더 높게)
  const totalBenefit = basePolicyA + basePolicyB;

  const comparisonData = [
    { name: "정책 A", value: basePolicyA * 10000 },
    { name: "정책 B", value: basePolicyB * 10000 },
    { name: "합계", value: totalBenefit * 10000 },
  ];

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 space-y-10">
      {/* 1. 헤더 섹션 (뒤로가기 제거 및 텍스트 정돈) */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">나의 맞춤 분석 리포트</h2>
        <p className="text-slate-500 font-medium">
          <span className="text-blue-600 font-bold">{userInput.region}</span> 거주, 
          <span className="text-blue-600 font-bold"> {userInput.age}세 {userInput.status}</span>님을 위한 최적 조합입니다.
        </p>
      </div>

      {/* 2. 메인 수혜 금액 카드 (피그마 디자인 이식) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden text-white"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-24 -mt-24" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full -ml-16 -mb-16" />
        
        <div className="relative z-10 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              <span className="text-xl tracking-tight text-white/90">최적 조합 분석 완료</span>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/10">
              Annual Benefit
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-white/70 text-xl font-medium ml-1">총 예상 수혜 금액</div>
            <div className="text-8xl font-black tracking-tighter mb-4 flex items-baseline">
              {totalBenefit.toLocaleString()}
              <span className="text-3xl ml-3 font-bold opacity-70">만원</span>
            </div>
            <div className="flex items-center gap-2 text-green-300 font-bold bg-black/20 w-fit px-4 py-2 rounded-xl border border-white/5">
              <TrendingUp className="w-5 h-5" />
              <span>{userInput.region === "순천" ? "순천 지역 정착 우대 혜택 적용됨" : "전국구 최적 혜택 조합"}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. 분석 및 비교 영역 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 혜택 규모 비교 차트 */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-between">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">📊 혜택 규모 비교</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontWeight: 700, fill: '#94A3B8'}} />
                <YAxis hide />
                <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={60}>
                  {comparisonData.map((_, index) => (
                    <Cell key={index} fill={index === 2 ? "#2563EB" : "#E2E8F0"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 전문 코치 분석 텍스트 */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 mb-2">📝 전문 코치 분석</h3>
          <div className="space-y-4">
            <div className="flex gap-4 p-5 bg-blue-50/50 rounded-2xl border border-blue-100/50">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {userInput.region === "순천" 
                  ? "순천시 청년 정착 정책이 포함되어, 타 지자체 대비 약 100만원 이상의 추가 혜택이 감지되었습니다." 
                  : "현재 거주지 기준으로 가장 높은 환급률을 보이는 정책들로 조합되었습니다."}
              </p>
            </div>
            <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 mt-1" />
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                연 소득 <span className="text-indigo-600 font-bold">{userInput.income.toLocaleString()}만원</span> 기준, 
                소득 제한을 통과하는 가장 안정적인 자산 형성 모델입니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. 퀵 액션 카드 (페이지 이동 로직 연결) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <QuickActionCard 
          title="추가 조합 분석" 
          desc="조건 수정 후 다시 계산하기" 
          icon={Plus} 
          color="from-blue-500 to-blue-600"
          onClick={() => navigate("/calculator/input")} 
        />
        <QuickActionCard 
          title="신청 가능 정책" 
          desc="지금 바로 신청 가능한 12건" 
          icon={Calendar} 
          color="from-emerald-500 to-emerald-600" 
          badge="12건"
          onClick={() => navigate("/policy/list")} 
        />
        <QuickActionCard 
          title="나의 수령 일정" 
          desc="정책별 지급 시기 확인" 
          icon={DollarSign} 
          color="from-purple-500 to-purple-600" 
          onClick={() => navigate("/member/report")} // 기존 수혜 리포트나 신설될 일정 페이지 연결
        />
      </div>
    </div>
  );
}

// 퀵 액션 카드 컴포넌트
function QuickActionCard({ title, desc, icon: Icon, color, badge, onClick }: any) {
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className={`bg-gradient-to-br ${color} rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden cursor-pointer group transition-all duration-300`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
      <div className="relative z-10 space-y-6">
        <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-black mb-1">{title}</h3>
          <p className="text-white/70 text-sm font-medium leading-tight">{desc}</p>
        </div>
        {badge && (
          <div className="absolute top-0 right-0 bg-white text-slate-900 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
            {badge}
          </div>
        )}
      </div>
    </motion.div>
  );
}