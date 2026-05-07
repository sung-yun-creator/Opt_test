import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Award, Zap, ArrowUpRight, TrendingUp, CheckCircle2 } from "lucide-react";

const data = [
  { name: '주거지원', value: 360, color: '#2563EB' },
  { name: '금융지원', value: 360, color: '#6366F1' },
  { name: '교통/기타', value: 40, color: '#CBD5E1' },
];

export default function MemberReportMain() {
  return (
    <div className="py-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {/* 왼쪽 메인 리포트 카드 */}
      <div className="lg:col-span-2 flex">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-100/50 border border-slate-100 w-full flex flex-col justify-between"
        >
          {/* 상단 텍스트 */}
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">나의 예상 수혜 리포트 📈</h3>
              <p className="text-sm text-slate-400 mt-2 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 2026년 실시간 정책 DB 기반 분석 결과입니다.
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* 차트 영역: 중앙에 총액을 배치하여 시인성 확보 */}
            <div className="relative w-full h-64 md:w-1/2 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={data} 
                    innerRadius={80} 
                    outerRadius={105} 
                    paddingAngle={8} 
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              {/* 차트 중앙 텍스트 */}
              <div className="absolute flex flex-col items-center">
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Total</span>
                <span className="text-2xl font-black text-slate-900">760만</span>
              </div>
            </div>

            {/* 상세 내역 (범례) */}
            <div className="w-full md:w-1/2 space-y-6">
              <div className="space-y-4">
                {data.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-bold text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">{item.value}만원</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-slate-100">
                <div className="text-3xl font-black text-blue-600 tracking-tighter">
                  7,600,000<span className="text-sm font-bold ml-1 text-slate-400">원 / 년</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 font-medium leading-relaxed">
                   <span className="text-blue-600 font-black">청년월세지원</span>과 <span className="text-indigo-600 font-black">내일채움공제</span>를 중복 적용한 결과입니다.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 오른쪽 AI 전략 카드 */}
      <div className="flex">
        <div className="bg-slate-900 rounded-[3rem] p-10 text-white w-full flex flex-col justify-between shadow-2xl shadow-blue-900/20 relative overflow-hidden">
          {/* 배경 패턴 효과 */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full blur-[80px] opacity-30" />
          
          <div className="space-y-6 relative z-10">
            <div className="w-14 h-14 bg-white/10 rounded-[1.5rem] flex items-center justify-center border border-white/10 shadow-inner">
              <Zap className="w-7 h-7 text-yellow-400 fill-yellow-400" />
            </div>
            <div>
              <h4 className="text-2xl font-black leading-tight text-white">AI 큐레이터의<br/>추천 전략 🤖</h4>
              <p className="text-sm opacity-60 leading-relaxed mt-4 font-medium text-blue-50">
                호랑이님! 순천시 거주 기간이 6개월을 넘으셨네요. <span className="text-yellow-400 font-bold underline underline-offset-4">지역 정착 패키지</span>의 추가 지원금을 신청하면 연간 수혜액이 820만원까지 늘어납니다!
              </p>
            </div>
            
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-400">전월 대비 15% 상승 가능</span>
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white py-5 rounded-[1.5rem] font-black flex items-center justify-center gap-2 mt-10 hover:bg-blue-700 transition-all transform active:scale-95 shadow-xl shadow-blue-900/50 relative z-10">
            상세 전략 확인하기 <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}