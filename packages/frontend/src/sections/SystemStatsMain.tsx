import { motion } from "framer-motion";
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { Users, TrendingUp, FileText, MousePointer2 } from "lucide-react";

// 가짜 데이터 세트
const visitData = [
  { name: '월', visit: 400 }, { name: '화', visit: 700 }, { name: '수', visit: 1200 },
  { name: '목', visit: 900 }, { name: '금', visit: 1500 }, { name: '토', visit: 1100 }, { name: '일', visit: 800 },
];

const categoryData = [
  { name: '취업/창업', value: 45 }, { name: '주거/금융', value: 30 },
  { name: '생활/복지', value: 15 }, { name: '교육/역량', value: 10 },
];

const COLORS = ['#2563EB', '#6366F1', '#8B5CF6', '#EC4899'];

export default function SystemStateMain() {
  return (
    <div className="py-6 space-y-8">
      {/* 1. 상단 요약 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "누적 방문자", value: "12,405명", icon: <Users className="text-blue-600" />, trend: "+12%" },
          { label: "정책 매칭 건수", value: "8,920건", icon: <TrendingUp className="text-indigo-600" />, trend: "+18%" },
          { label: "등록 정책 수", value: "154개", icon: <FileText className="text-purple-600" />, trend: "+2개" },
          { label: "평균 체류시간", value: "4분 20초", icon: <MousePointer2 className="text-pink-600" />, trend: "+30s" },
        ].map((item, i) => (
          <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl">{item.icon}</div>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">{item.trend}</span>
            </div>
            <div className="text-sm font-medium text-slate-400">{item.label}</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{item.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 2. 방문자 추이 (Line Chart) */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">주간 방문자 추이</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94A3B8'}} />
                <YAxis hide />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                <Line type="monotone" dataKey="visit" stroke="#2563EB" strokeWidth={4} dot={{ r: 6, fill: '#2563EB', strokeWidth: 0 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. 인기 카테고리 (Pie Chart) */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">카테고리별 관심도</h3>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="h-64 w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryData.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-3">
              {categoryData.map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}} />
                    <span className="text-sm font-bold text-slate-700">{item.name}</span>
                  </div>
                  <span className="text-sm font-black text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* 4. 하단 코멘트 (관리자용 팁) */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex items-center justify-between">
        <div className="space-y-1">
          <h4 className="text-lg font-bold text-white">데이터 분석 요약 💡</h4>
          <p className="text-sm opacity-60 text-white">최근 '주거/금융' 카테고리의 유입량이 급증하고 있습니다. 관련 공고를 최상단에 배치하는 것을 추천합니다.</p>
        </div>
      </div> 
    </div>
    );  };  