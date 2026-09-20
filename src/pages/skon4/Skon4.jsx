
import React from 'react'
import { Outlet } from 'react-router-dom';
import Skon4Menu from './Skon4Menu';

const Skon4 = () => {
  return(
    <div className='skon-layout'>
      <aside className='left'>
          <Skon4Menu/>
      </aside>

      <section className='content'>
          <Outlet/>
      </section>
    </div>
  )
}

export default Skon4;
