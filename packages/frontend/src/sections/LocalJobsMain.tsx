import { motion } from "framer-motion";
import { Briefcase, MapPin, BadgeCheck, Zap } from "lucide-react";

const jobs = [
  {
    id: "JOB001",
    company: "(주)순천에코텍",
    title: "스마트팜 제어 시스템 엔지니어",
    tags: ["신입/경력", "기숙사제공", "청년인턴십"],
    location: "순천시 해룡면",
    salary: "연 3,800만원 이상",
    badge: "우수강소기업"
  },
  {
    id: "JOB002",
    company: "정원디자인그룹",
    title: "조경 및 공간 컨설턴트",
    tags: ["신입", "정규직", "자기계발비지원"],
    location: "순천시 국가정원길",
    salary: "연 3,200만원 + 인센티브",
    badge: "시인증업체"
  }
];

export default function LocalJobsMain() {
  return (
    <div className="py-6 space-y-8">
      <div>
        <h3 className="text-2xl font-black text-slate-900">지역 일자리 큐레이션 💼</h3>
        <p className="text-slate-500 font-medium">단순 채용을 넘어, 정착을 돕는 지역 기업을 소개합니다.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {jobs.map((job, idx) => (
          <motion.div 
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <div className="flex items-center gap-6 flex-1">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-50 transition-colors">
                <Briefcase className="w-8 h-8 text-slate-400 group-hover:text-blue-500" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-blue-600">{job.company}</span>
                  <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter flex items-center gap-1">
                    <BadgeCheck className="w-3 h-3" /> {job.badge}
                  </span>
                </div>
                <h4 className="text-lg font-black text-slate-900 leading-tight">{job.title}</h4>
                <div className="flex gap-2 pt-1">
                  {job.tags.map(tag => (
                    <span key={tag} className="text-[11px] text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
              <div className="flex flex-col items-end shrink-0">
                <div className="flex items-center gap-1 text-slate-400 text-xs mb-1">
                  <MapPin className="w-3 h-3" /> {job.location}
                </div>
                <div className="text-lg font-black text-slate-900 tracking-tight">{job.salary}</div>
              </div>
              <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-600 transition-colors shrink-0">
                지원하기
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}