import { motion } from "framer-motion";
import OptImage from "../components/OptImage";
import { Check, Info, TrendingUp, ArrowRight, Sparkles, Wallet, PiggyBank } from 'lucide-react';
import { useNavigate } from "react-router-dom";

export default function HomeDashboard() {
  const navigate = useNavigate();
  const formatWon = (value: number) => value.toLocaleString() + '원';

  const optImage = {
    src: "home.png",
    title: "",
    titleSize: "3xl",
    description: ""
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 max-w-[1600px] mx-auto items-stretch"> 
      {/* Left Section: Visual Banner */}
      <div className="w-full lg:w-3/5">
        <OptImage optImage={optImage} />
      </div>

      {/* Right Section: Premium Analysis Panel */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-2/5 p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 bg-white flex flex-col justify-between relative overflow-hidden"
      >
        {/* 장식용 배경 (피그마 감성) */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50" />

        <div className="space-y-6 relative z-10">
          {/* Label: 유저 타겟팅 */}
          <div className="flex items-center justify-between">
            <div className="text-xs font-black text-blue-500 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 flex items-center gap-2 uppercase tracking-widest">
              <Wallet className="w-3 h-3" /> Sample Analysis
            </div>
            <span className="text-[10px] font-bold text-slate-300">25세 취준생 기준</span>
          </div>

          {/* Main Result Card: 피그마의 그라데이션 스타일 이식 */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-[2rem] shadow-xl p-8 text-white relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700" />
            
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <h2 className="text-lg font-bold text-white tracking-tight">최적 선택 조합</h2>
            </div>

            <div className="mb-6">
              <p className="text-white/70 text-xs font-medium mb-1">나에게 가장 유리한 혜택</p>
              <p className="text-xl font-black text-white leading-tight">
                청년내일저축계좌 + 월세지원
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center border border-white/20 shadow-inner">
              <p className="text-[10px] text-white/50 mb-1 font-black uppercase tracking-widest">Estimated Benefit</p>
              <motion.p 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="text-5xl font-black text-white tracking-tighter"
              >
                720<span className="text-2xl ml-1">만원</span>
              </motion.p>
            </div>
          </div>

          {/* Comparison Section: 피그마의 깔끔한 리스트 스타일 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Policy Comparison</h3>
              </div>
              <span className="text-[10px] font-bold text-slate-400">연간 수혜액 기준</span>
            </div>

            <div className="space-y-2">
              {[
                { label: "A 정책 (청년내일)", price: 3600000, icon: <PiggyBank className="w-4 h-4 text-blue-400" /> },
                { label: "B 정책 (월세지원)", price: 3600000, icon: <Check className="w-4 h-4 text-emerald-400" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all group">
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-sm font-bold text-slate-600">{item.label}</span>
                  </div>
                  <span className="font-black text-slate-900">{formatWon(item.price)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Insight Box: 가독성 보강 */}
          <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100 flex items-start gap-4">
            <Info className="w-5 h-5 text-amber-500 mt-1 shrink-0" />
            <p className="text-xs text-amber-900 leading-relaxed font-medium">
              사용자의 조건에 따라 금액이 달라질 수 있습니다. 
              최대 <span className="text-amber-700 font-black underline underline-offset-4">200만원</span>의 혜택 차이를 지금 바로 확인하세요.
            </p>
          </div>
        </div>

        {/* CTA Button: 피그마의 강렬한 버튼 스타일 */}
        <button 
          onClick={() => navigate('/calculator/input')}
          className="w-full mt-8 bg-slate-900 hover:bg-black text-white py-6 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-slate-300 transform active:scale-[0.97] transition-all"
        >
          내 조건으로 계산하기
          <ArrowRight className="w-6 h-6" />
        </button>
      </motion.div>
    </div>
  );
}