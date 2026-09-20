

import React from 'react'
import { Outlet } from 'react-router-dom'

import Header from './Header';
import Footer from './Footer';

const Main = () => {
  return (
    <div className='layoutCont'>
        <nav className='headerCont'>
            <Header/>
        </nav>
        <main className='mainCont'>
            {/* <Skon1/> */}
            <Outlet/> 
        </main>
        <footer className='footerCont'>
            <Footer/>
        </footer>
    </div>
  )
}

export default Main
