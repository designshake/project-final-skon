<!-- // import { Routes, Route } from "react-router-dom";
// import Main from "./Main";
// import Skon1 from "./Skon1";
// import Skon1Main from "./Skon1Main";
// import Skon1Menu1 from "./Skon1Menu1";
// import Skon1Menu2 from "./Skon1Menu2";

// const SkonRouter = () => {
// return (
// <Routes>
// <Route path="/skon" element={<Main />}>
// <Route path="skon1" element={<Skon1 />}>
// <Route index element={<Skon1Main />} />
// <Route path="menu1" element={<Skon1Menu1 />} />
// <Route path="menu2" element={<Skon1Menu2 />} />
// </Route>
// </Route>
// </Routes>
// );
// };

// export default SkonRouter; -->

import { Routes, Route, Navigate } from "react-router-dom";

import Main from "../components/layout/Main";

// skon1
import Skon1 from "../pages/skon1/Skon1";
import Skon1_1 from "../pages/skon1/Skon1_1";
import Skon1_2 from "../pages/skon1/Skon1_2";
import Skon1_3 from "../pages/skon1/Skon1_3";
import Skon1_4 from "../pages/skon1/Skon1_4";

const Router = () => {
return (
<Routes>
<Route path="/" element={<Main />}>
{/_ 첫 접속 주소 이동 _/}
<Route index element={<Navigate to="skon1" replace />} />

        {/* SKON1 좌우 레이아웃 */}
        <Route path="skon1" element={<Skon1 />}>
          <Route index element={<Skon1_1 />} />
          <Route path="menu1" element={<Skon1_1 />} />
          <Route path="menu2" element={<Skon1_2 />} />
          <Route path="menu3" element={<Skon1_3 />} />
          <Route path="menu4" element={<Skon1_4 />} />
        </Route>
      </Route>
    </Routes>

);
};

export default Router;

├─

└─

│

replace는 현재방문기록 교체

SKON2 부분의 Route 구조가 잘못됐습니다. 핵심 문제는 4가지입니다.

이미 최상단에 index Route가 있는데 또 만들었습니다.
index Route는 자식 Route를 가질 수 없습니다.
Skon2를 import했지만 element={<Skon2 />}로 사용하지 않았습니다.
/skon/Skon2_1은 등록된 경로와 대소문자 및 구조가 다릅니다.
