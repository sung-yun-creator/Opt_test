import { motion } from "framer-motion";
import { Bell, BellRing, Calendar, MessageSquare, Settings2, CheckCircle2, Zap } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "deadline",
    title: "마감 임박 알림! ⏰",
    content: "찜하신 '청년내일저축계좌' 신청 마감이 3일 남았습니다. 서두르세요!",
    time: "2시간 전",
    isRead: false,
    icon: <Calendar className="w-5 h-5 text-red-500" />,
    bgColor: "bg-red-50"
  },
  {
    id: 2,
    type: "match",
    title: "새로운 맞춤 정책 발견 ✨",
    content: "호랑이님 조건에 딱 맞는 '순천시 청년 이사비 지원' 공고가 새로 올라왔습니다.",
    time: "어제",
    isRead: true,
    icon: <Zap className="w-5 h-5 text-blue-500" />,
    bgColor: "bg-blue-50"
  },
  {
    id: 3,
    type: "system",
    title: "리포트 업데이트 완료 📊",
    content: "5월 수혜 예상 리포트가 업데이트되었습니다. 지금 바로 확인해보세요.",
    time: "3일 전",
    isRead: true,
    icon: <MessageSquare className="w-5 h-5 text-slate-500" />,
    bgColor: "bg-slate-50"
  }
];

export default function MemberAlertMain() {
  return (
    <div className="py-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* 알림 리스트 영역 */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center px-2 mb-2">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <BellRing className="w-5 h-5 text-blue-600" /> 최근 알림
          </h3>
          <button className="text-xs font-bold text-slate-400 hover:text-blue-600">모두 읽음 처리</button>
        </div>

        <div className="space-y-3">
          {alerts.map((alert, idx) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-5 rounded-[2rem] border transition-all cursor-pointer flex gap-4 ${
                alert.isRead ? "bg-white border-slate-100 opacity-70" : "bg-white border-blue-100 shadow-md shadow-blue-50/50"
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${alert.bgColor}`}>
                {alert.icon}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900">{alert.title}</h4>
                  <span className="text-[10px] font-bold text-slate-400">{alert.time}</span>
                </div>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{alert.content}</p>
              </div>
              {!alert.isRead && (
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 설정 영역 */}
      <div className="space-y-6">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <Settings2 className="w-5 h-5 text-blue-400" />
            <h4 className="text-lg font-bold text-white">알림 설정</h4>
          </div>
          
          <div className="space-y-6">
            {[
              { label: "맞춤 정책 추천 알림", desc: "내 조건에 맞는 공고 등록 시" },
              { label: "혜택 마감 임박 알림", desc: "찜한 정책 종료 3일 전" },
              { label: "리포트 갱신 알림", desc: "월간 수혜 분석 완료 시" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center">
                <div>
                  <div className="text-sm font-bold text-white">{item.label}</div>
                  <div className="text-[11px] opacity-50 text-white">{item.desc}</div>
                </div>
                <div className="w-10 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10">
            <p className="text-[11px] opacity-40 leading-relaxed text-white">
              알림은 카카오톡 알림톡 또는 서비스 내 팝업으로 발송됩니다.
            </p>
          </div>
        </div>

        {/* 안내 카드 */}
        <div className="bg-blue-50 rounded-[2rem] p-6 border border-blue-100 flex items-start gap-4">
          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
          <p className="text-xs text-blue-800 font-bold leading-relaxed">
            현재 2개의 중요한 혜택 신청 기간입니다. 놓치지 않도록 알림 설정을 켜두세요!
          </p>
        </div>
      </div>
    </div>
  );
}