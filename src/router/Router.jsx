import { Routes, Route, Navigate } from 'react-router-dom';

import Main from '../components/layout/Main';

// SKON1
import Skon1 from '../pages/skon1/Skon1';
import Skon1_1 from '../pages/skon1/Skon1_1';
import Skon1_2 from '../pages/skon1/Skon1_2';
import Skon1_3 from '../pages/skon1/Skon1_3';
import Skon1_4 from '../pages/skon1/Skon1_4';

// SKON2
import Skon2 from '../pages/skon2/Skon2';
import Skon2_1 from '../pages/skon2/Skon2_1';
import Skon2_2 from '../pages/skon2/Skon2_2';

// SKON3
import Skon3 from '../pages/skon3/Skon3';
import Skon3_1 from '../pages/skon3/Skon3_1';
import Skon3_2 from '../pages/skon3/Skon3_2';
import Skon3_3 from '../pages/skon3/Skon3_3';
import Skon3_4 from '../pages/skon3/Skon3_4';

// SKON4
import Skon4 from '../pages/skon4/Skon4';
import Skon4_1 from '../pages/skon4/Skon4_1';
import Skon4_2 from '../pages/skon4/Skon4_2';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />}>

        {/* 전체 프로젝트 첫 화면 */}
        <Route
          index
          element={<Navigate to="/skon1/skon1_1" replace />}
        />

        {/* SKON1 */}
        <Route path="skon1" element={<Skon1 />}>
          <Route
            index
            element={<Navigate to="skon1_1" replace />}
          />

          <Route path="skon1_1" element={<Skon1_1 />} />
          <Route path="skon1_2" element={<Skon1_2 />} />
          <Route path="skon1_3" element={<Skon1_3 />} />
          <Route path="skon1_4" element={<Skon1_4 />} />
        </Route>

        {/* SKON2 */}
        <Route path="skon2" element={<Skon2 />}>
          <Route
            index
            element={<Navigate to="skon2_1" replace />}
          />

          <Route path="skon2_1" element={<Skon2_1 />} />
          <Route path="skon2_2" element={<Skon2_2 />} />
        </Route>

        {/* SKON3 */}
        <Route path="skon3" element={<Skon3 />}>
          <Route
            index
            element={<Navigate to="skon3_1" replace />}
          />

          <Route path="skon3_1" element={<Skon3_1 />} />
          <Route path="skon3_2" element={<Skon3_2 />} />
          <Route path="skon3_3" element={<Skon3_3 />} />
          <Route path="skon3_4" element={<Skon3_4 />} />
        </Route>

        {/* SKON4 */}
        <Route path="skon4" element={<Skon4 />}>
          <Route
            index
            element={<Navigate to="skon4_1" replace />}
          />

          <Route path="skon4_1" element={<Skon4_1 />} />
          <Route path="skon4_2" element={<Skon4_2 />} />
        </Route>

        {/* 존재하지 않는 주소  /skon1/skon1_1로 이동 */}
        <Route
          path="*"
          element={<Navigate to="/skon1/skon1_1" replace />}
        />

      </Route>
    </Routes>
  );
};

export default Router;