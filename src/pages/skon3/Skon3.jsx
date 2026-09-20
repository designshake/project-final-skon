
import React from 'react';
import Skon3Menu from './Skon3Menu';
import { Outlet } from 'react-router-dom';


const Skon3 = () => {
  return (
    <div className='skon-layout'>
        <aside className='left'>
            <Skon3Menu/>
        </aside>
        
        <section className='content'>
            <Outlet />
        </section>
    </div>
  )
}

export default Skon3;
