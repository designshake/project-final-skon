
import React from 'react';

import Skon1Menu from './Skon1Menu';
import { Outlet } from 'react-router-dom';

const Skon1 = () => {
  return (
    <div className='skon-layout'>
      <aside className='left'>
        <Skon1Menu/>
      </aside>

      <section className='content'>
        <Outlet />
      </section>
    </div>
  )
}

export default Skon1;