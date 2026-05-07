import { motion } from "framer-motion";
import { Compass, Map, Info, Star, Coffee, Utensils } from "lucide-react";

const guideTips = [
  {
    title: "동네 고르기 가이드 🏘️",
    desc: "신도심의 편리함을 원한다면 '신대지구', 낭만과 문화를 원한다면 '옥리단길' 인근을 추천해요.",
    icon: <Map className="w-5 h-5 text-blue-500" />,
    color: "bg-blue-50"
  },
  {
    title: "청년들의 성지, 옥리단길 ☕",
    desc: "순천의 가로수길! 예쁜 카페와 독립 서점이 밀집해 있어 네트워킹하기 딱 좋아요.",
    icon: <Coffee className="w-5 h-5 text-emerald-500" />,
    color: "bg-emerald-50"
  },
  {
    title: "필수 로컬 커뮤니티 🤝",
    desc: "'순천 청년센터'와 '청년권익위원회'에 가입하면 지역 정보를 가장 빠르게 얻을 수 있어요.",
    icon: <Star className="w-5 h-5 text-amber-500" />,
    color: "bg-amber-50"
  }
];

export default function LocalGuideMain() {
  return (
    <div className="py-6 space-y-10">
      {/* 히어로 섹션 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden"
      >
        <div className="relative z-10 space-y-4">
          <div className="bg-blue-600 w-fit px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
             Life in Suncheon
          </div>
          <h2 className="text-4xl font-black leading-tight text-white">
            처음 만나는<br />순천 정착 가이드 🧭
          </h2>
          <p className="opacity-70 font-medium text-white max-w-md">
            생태수도 순천에서의 새로운 시작, 낯선 환경이 설렘이 되도록 필요한 모든 정보를 담았습니다.
          </p>
        </div>
        {/* 장식용 아이콘 */}
        <Compass className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 rotate-12" />
      </motion.div>

      {/* 정착 프로세스 (Timeline 스타일) */}
      <div className="space-y-6">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 px-2">
          <Info className="w-5 h-5 text-blue-600" />
          순천 정착 3단계 프로세스
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { step: "01", title: "주거 탐색", desc: "순천 청년센터에서 '순천 한달 살기' 프로그램을 신청해 동네를 미리 경험하세요." },
            { step: "02", title: "전입 신고", desc: "행정복지센터 방문 시 '청년 전입 환영 패키지' 신청을 잊지 마세요!" },
            { step: "03", title: "혜택 챙기기", desc: "OptFit에서 추천받은 중복 수혜 가능한 정책들을 하나씩 신청하세요." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-blue-200 transition-all">
              <span className="text-6xl font-black text-slate-50 absolute -top-2 -right-2 transition-colors group-hover:text-blue-50">
                {item.step}
              </span>
              <div className="relative z-10">
                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 로컬 라이프 팁 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guideTips.map((tip, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className={`${tip.color} p-8 rounded-[2rem] space-y-4`}
          >
            <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">
              {tip.icon}
            </div>
            <h4 className="text-lg font-black text-slate-900">{tip.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">{tip.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}