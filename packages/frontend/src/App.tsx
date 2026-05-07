import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout.tsx";
import Home from "./pages/Home.tsx";

import PolicyList from "./pages/PolicyList.tsx";
import PolicyCategory from "./pages/PolicyCategory.tsx";

import CalculatorInput from "./pages/CalculatorInput.tsx";
import CalculatorResult from "./pages/CalculatorResult";

import LocalPackage from "./pages/LocalPackage.tsx";
import LocalJobs from "./pages/LocalJobs.tsx";
import LocalGuide from "./pages/LocalGuide.tsx";

import MemberArchive from "./pages/MemberArchive.tsx";
import MemberAlert from "./pages/MemberAlert.tsx";
import MemberReport from "./pages/MemberReport.tsx";

import SystemPolicy from "./pages/SystemPolicy.tsx";
import SystemStats from "./pages/SystemStats.tsx";

import MemberProfile from "./pages/MemberProfile";
import MemberLogin from "./pages/MemberLogin.tsx";
import MemberLogout from "./pages/MemberLogout.tsx";
import MemberSignup from "./pages/MemberSignup.tsx";

import SystemSelect from "./pages/SystemSelect.tsx";
import SystemUpdate from "./pages/SystemUpdate.tsx";


function App() {
  return (
    <Routes>
      {/* 모든 페이지를 MainLayout으로 감쌉니다. */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {/* 1. 정책 탐색  */}
        <Route path="policy/list" element={<PolicyList />} />
        <Route path="policy/category" element={<PolicyCategory />} />

        {/* 2. 맞춤 설계 */}
        <Route path="calculator/input" element={<CalculatorInput />} />
        <Route path="calculator/result" element={<CalculatorResult />} />

        {/* 3. 로컬 스테이 */}
        <Route path="local/package" element={<LocalPackage />} /> {/* 지역 상품/패키지 */}
        <Route path="local/jobs" element={<LocalJobs />} /> {/* 일자리 내역/상태 */}
        <Route path="local/guide" element={<LocalGuide />} />

        {/* 4. 마이 정책 (Member) */}
        <Route path="member/archive" element={<MemberArchive/>} /> {/* 저장한 정책 */}
        <Route path="member/alert" element={<MemberAlert />} /> {/* 맞춤형 공고*/}
        <Route path="member/report" element={<MemberReport />} /> {/* 수혜 리포트 */}

        {/* 5. 시스템/관리자 */}  
        <Route path="system/policy" element={<SystemPolicy />} />
        <Route path="system/stats" element={<SystemStats />} />
        
        
        {/* 회원 관리 */}
        <Route path="member/profile/:part" element={<MemberProfile />} />
        <Route path="member/login" element={<MemberLogin />} />
        <Route path="member/logout" element={<MemberLogout />} />
        <Route path="member/signup" element={<MemberSignup />} />

    
        {/* 기존 경로 유지 (하위 호환) */}
        <Route path="system/select" element={<SystemSelect />} />
        <Route path="system/update" element={<SystemUpdate />} />

        {/* 위 경로 외 모든 요청에 대한 404 처리 */}
        <Route path="*" element={<div>404 Not Found</div>} />
      </Route>
    </Routes>
  );
}

export default App;