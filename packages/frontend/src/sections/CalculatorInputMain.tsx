import { motion } from "framer-motion"; 
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, MapPin, Coins, User } from "lucide-react";

export default function CalculatorInputMain() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: "",
    region: "순천", // ✅ 기본값을 우리 타겟 지역인 '순천'으로 설정 (센스!)
    status: "",
    income: 3000,
  });

  const handleSubmit = () => {
    navigate("/calculator/result", { state: formData });
  };

  return (
    // ✅ 좌우 여백(px-4)과 상단 여백(py-10)을 줘서 화면 중앙에 안정적으로 배치
    <div className="max-w-2xl mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* 헤더 섹션 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-all active:scale-90"
            >
              <ArrowLeft className="w-6 h-6 text-slate-600" />
            </button>
            <div>
              <h2 className="text-3xl font-black text-slate-900 flex items-center gap-2 tracking-tight">
                맞춤 정보 입력 <Sparkles className="w-6 h-6 text-blue-500 fill-blue-500" />
              </h2>
              <p className="text-sm text-slate-400 font-bold mt-1">딱 30초면 최적의 정책 조합을 찾습니다.</p>
            </div>
          </div>
          <div className="hidden sm:block text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 tracking-widest">
             STEP 01
          </div>
        </div>

        {/* --- 입력 카드 섹션 --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200/50 border border-slate-50 space-y-10"
        >
          {/* 나이 선택 */}
          <div className="space-y-4">
            <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-500" /> 📅 나이
            </label>
            <div className="relative">
              <select
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-6 py-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none font-bold text-slate-700"
              >
                <option value="">나이를 선택해주세요</option>
                <option value="19-24">19-24세 (초기 청년)</option>
                <option value="25-29">25-29세 (사회 초년생)</option>
                <option value="30-34">30-34세 (완숙 청년)</option>
                <option value="35-39">35-39세 (정착 청년)</option>
              </select>
              {/* 커스텀 화살표 */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">▼</div>
            </div>
          </div>

          {/* 거주 지역 선택 */}
          <div className="space-y-4">
            <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" /> 📍 거주 지역
            </label>
            <select
              value={formData.region}
              onChange={(e) => setFormData({ ...formData, region: e.target.value })}
              className="w-full px-6 py-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none font-bold text-slate-700"
            >
              <option value="순천">순천시 (특화 혜택 적용)</option>
              <option value="서울">서울특별시</option>
              <option value="경기">경기도</option>
              <option value="인천">인천광역시</option>
              <option value="기타">기타 지역</option>
            </select>
          </div>

          {/* 현재 상태 */}
          <div className="space-y-4">
            <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
               💼 현재 상태
            </label>
            <div className="grid grid-cols-3 gap-4">
              {["취준", "직장", "창업"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFormData({ ...formData, status })}
                  className={`py-5 rounded-[1.5rem] font-black transition-all transform active:scale-90 ${
                    formData.status === status
                      ? "bg-slate-900 text-white shadow-xl shadow-slate-300"
                      : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 border border-transparent"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* 연 소득 슬라이더 */}
          <div className="space-y-4">
            <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
              <Coins className="w-4 h-4 text-blue-500" /> 💰 연 소득(예상)
            </label>
            <div className="bg-slate-50 p-8 rounded-[2rem] space-y-6">
              <input
                type="range"
                min="0"
                max="10000"
                step="500"
                value={formData.income}
                onChange={(e) => setFormData({ ...formData, income: Number(e.target.value) })}
                className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer accent-blue-600 transition-all"
              />
              <div className="flex justify-between items-center px-2">
                <span className="text-xs font-black text-slate-300 uppercase">Min 0</span>
                <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-blue-50 flex items-baseline gap-1">
                  <span className="text-blue-600 font-black text-2xl tracking-tighter">
                    {formData.income.toLocaleString()}
                  </span>
                  <span className="text-blue-600 font-bold text-sm">만원</span>
                </div>
                <span className="text-xs font-black text-slate-300 uppercase">Max 1억</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 제출 버튼 */}
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={!formData.age || !formData.region || !formData.status}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-[2rem] font-black shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-3 disabled:opacity-20 disabled:grayscale disabled:pointer-events-none"
        >
          <span className="text-2xl tracking-tight">최적의 조합 찾기</span>
          <ArrowRight className="w-7 h-7" />
        </motion.button>
      </motion.div>
    </div>
  );
}