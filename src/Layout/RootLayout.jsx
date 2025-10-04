import React from 'react';
import Footer from '../Component/Footer';
import NavBar from '../Component/NavBar';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
          <div className=''>
            <NavBar></NavBar>
            <main className='min-h-[calc(100vh-285px)]'>



            <Outlet></Outlet>
                
            </main>
           <Footer></Footer>
            
        </div>
    );
};

export default RootLayout;