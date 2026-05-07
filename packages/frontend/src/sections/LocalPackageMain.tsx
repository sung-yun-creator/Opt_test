import { motion } from "framer-motion";
import { MapPin, Home, ArrowRight, Star } from "lucide-react";

const packages = [
  {
    id: "PKG001",
    title: "순천 '청년 스테이' 정착 패키지",
    desc: "순천시로 전입하는 청년을 위한 주거비와 생활 지원금 통합 패키지",
    benefits: ["월세 최대 20만원 지원", "전세보증금 대출이자 2% 지원", "순천사랑상품권 10만원"],
    price: "연 최대 360만원 혜택",
    tag: "인기",
    color: "bg-blue-600"
  },
  {
    id: "PKG002",
    title: "디지털 노마드 워케이션 패키지",
    desc: "순천만 국가정원 인근 공유 오피스와 숙박을 결합한 단기 정착 프로그램",
    benefits: ["공유오피스 무상 이용", "게스트하우스 숙박 50% 할인", "네트워킹 파티 초대"],
    price: "2주 20만원",
    tag: "NEW",
    color: "bg-indigo-600"
  }
];

export default function LocalPackageMain() {
  return (
    <div className="py-6 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-black text-slate-900">순천형 지역 패키지 🏠</h3>
          <p className="text-slate-500 font-medium mt-1">지역 안착을 돕는 'OptFit'만의 독점 큐레이션</p>
        </div>
        <button className="text-sm font-bold text-blue-600 hover:underline">전체 보기</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {packages.map((pkg, idx) => (
          <motion.div 
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`${pkg.color} text-white px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase`}>
                {pkg.tag}
              </div>
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </div>
            
            <h4 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{pkg.title}</h4>
            <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">{pkg.desc}</p>
            
            <div className="space-y-3 mb-8">
              {pkg.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-50">
                  <div className={`w-1.5 h-1.5 rounded-full ${pkg.color}`} />
                  <span className="text-sm font-bold text-slate-700">{b}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <span className="text-lg font-black text-blue-600">{pkg.price}</span>
              <div className="bg-slate-900 p-3 rounded-2xl text-white group-hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}